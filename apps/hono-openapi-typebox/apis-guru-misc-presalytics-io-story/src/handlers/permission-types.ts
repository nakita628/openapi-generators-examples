import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PermissionTypeSchema,
  ForbiddenResponse,
  NotfoundResponse,
  UnauthorizedResponse,
} from '../components'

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

export const permissionTypesHandler = new Hono().get(
  '/permission_types',
  describeRoute({
    description: 'Returns a list of possible user permission types',
    operationId: 'story_permission_types_get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(PermissionTypeSchema))),
          },
        },
        description: 'Array of all possible permission types',
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotfoundResponse,
    },
    summary: 'Permissions: List Permission Types',
    tags: ['Permissions'],
  }),
  (c) => { throw new Error('Not implemented') },
)
