import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BusinessNameSchema, NotFoundResponse, UnauthenticatedResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const businessNamesHandler = new Hono().get(
  '/business-names',
  describeRoute({
    description: 'Retrieve a list of business names\n',
    responses: {
      '200': {
        description: 'A list of business names was retrieved successfully',
        headers: {
          Link: {
            description:
              'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
            schema: { type: 'string' },
          },
        },
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(BusinessNameSchema))),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '404': NotFoundResponse,
    },
    summary: 'Retrieve a list of business names',
    tags: ['Business Names'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
