import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProjectUsersSchema, _400ErrorResponse } from '../components'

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

export const projectsUsersHandler = new Hono().get(
  '/ProjectsUsers',
  describeRoute({
    security: [{ OAuth2: ['projects', 'projects.read'] }],
    tags: ['Project'],
    summary: 'Retrieves a list of all project users',
    operationId: 'getProjectUsers',
    description: 'Allows you to retrieve the users on a projects.',
    responses: {
      '200': {
        description: 'OK/success, returns a list of project users',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ProjectUsersSchema)),
            example: {
              pagination: { page: 1, pageSize: 50, pageCount: 1, itemCount: 2 },
              items: [
                {
                  userId: '740add2a-a703-4b8a-a670-1093919c2040',
                  name: 'Test User',
                  email: 'test@xero.com',
                },
                {
                  userId: '00000000-0000-0000-0000-000000000000',
                  name: 'API Team',
                  email: 'api@xero.com',
                },
              ],
            },
          },
        },
      },
      '400': _400ErrorResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ examples: ['1'], pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: ['100'], pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
