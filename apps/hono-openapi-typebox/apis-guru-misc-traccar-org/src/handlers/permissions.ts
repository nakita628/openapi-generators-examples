import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PermissionSchema } from '../components'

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

export const permissionsHandler = new Hono()
  .post(
    '/permissions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PermissionSchema)) },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'No permission' },
      },
      summary: 'Link an Object to another Object',
      tags: ['Permissions'],
    }),
    validator('json', toStandardSchemaV1(PermissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permissions',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Unlink an Object from another Object',
      tags: ['Permissions'],
    }),
    validator('json', toStandardSchemaV1(PermissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
