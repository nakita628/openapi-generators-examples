import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, PaginatedPullrequestsSchema } from '../components'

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

export const pullrequestsHandler = new Hono().get(
  '/pullrequests/:selected_user',
  describeRoute({
    description:
      'Returns all pull requests authored by the specified user.\n\nBy default only open pull requests are returned. This can be controlled\nusing the `state` query parameter. To retrieve pull requests that are\nin one of multiple states, repeat the `state` parameter for each\nindividual state.\n\nThis endpoint also supports filtering and sorting of the results. See\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PaginatedPullrequestsSchema)) },
        },
        description: 'All pull requests authored by the specified user.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'If the specified user does not exist.',
      },
    },
    security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    summary: 'List pull requests for a user',
    tags: ['Pullrequests'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ selected_user: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        state: Type.Optional(
          Type.Union([
            Type.Literal('OPEN'),
            Type.Literal('MERGED'),
            Type.Literal('DECLINED'),
            Type.Literal('SUPERSEDED'),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
