import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, DevicePinnerSchema } from '../components'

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

export const devicePinnersHandler = new Hono()
  .get(
    '/device_pinners/:device_pinner_id',
    describeRoute({
      description: 'Retrieves information about an individual device pin.',
      operationId: 'get_device_pinners_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DevicePinnerSchema)) },
          },
          description: 'Returns information about a single device pin.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get device pin',
      tags: ['Device pinners'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ device_pinner_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device_pinners/:device_pinner_id',
    describeRoute({
      description: 'Deletes an individual device pin.',
      operationId: 'delete_device_pinners_id',
      responses: {
        '204': { description: 'Returns an empty response when the pin has been deleted.' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove device pin',
      tags: ['Device pinners'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ device_pinner_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
