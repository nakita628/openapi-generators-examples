import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const sdfSpriteHandler = new Hono()
  .get(
    '/sdf_sprite/:source_ids.json',
    describeRoute({
      operationId: 'get_sprite_sdf_json',
      responses: {
        '200': { content: { 'application/json': {} }, description: 'SDF sprite index JSON' },
        '404': { description: 'No matching sprite source' },
      },
      tags: ['crate::srv'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ source_ids: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sdf_sprite/:source_ids.png',
    describeRoute({
      operationId: 'get_sprite_sdf_png',
      responses: {
        '200': {
          content: { 'image/png': {} },
          description: 'Combined signed-distance-field sprite image',
        },
        '404': { description: 'No matching sprite source' },
      },
      tags: ['crate::srv'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ source_ids: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
