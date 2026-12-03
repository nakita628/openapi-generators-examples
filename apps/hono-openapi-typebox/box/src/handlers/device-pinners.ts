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
      operationId: 'get_device_pinners_id',
      summary: 'Get device pin',
      description: 'Retrieves information about an individual device pin.',
      responses: {
        '200': {
          description: 'Returns information about a single device pin.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DevicePinnerSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Device pinners'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ device_pinner_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device_pinners/:device_pinner_id',
    describeRoute({
      operationId: 'delete_device_pinners_id',
      summary: 'Remove device pin',
      description: 'Deletes an individual device pin.',
      responses: {
        '204': { description: 'Returns an empty response when the pin has been deleted.' },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Device pinners'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ device_pinner_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
