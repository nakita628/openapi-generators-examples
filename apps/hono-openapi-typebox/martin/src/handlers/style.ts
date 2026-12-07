import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { StaticStyleOverlaySchema } from '../components'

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

export const styleHandler = new Hono()
  .get(
    '/style/:style_id',
    describeRoute({
      operationId: 'get_style_json',
      responses: {
        '200': {
          content: { 'application/json': {} },
          description: 'MapLibre Style Spec JSON document',
        },
        '400': { description: 'Style file is malformed' },
        '404': { description: 'No matching style' },
      },
      tags: ['crate::srv'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/style/:style_id/:z/:x/:y.:format',
    describeRoute({
      description:
        'Append `@{n}x` to `{y}` (`/style/{style_id}/{z}/{x}/{y}@2x.png`) to draw the tile at `n` times the pixels.',
      operationId: 'get_rendered_tile_style',
      responses: {
        '200': { description: 'Server-side rendered style tile (PNG/JPEG/WebP)' },
        '400': {
          description: 'Invalid tile coordinates, or a pixel ratio not listed in `pixel_ratios`',
        },
        '403': { description: 'Rendering is disabled' },
        '404': { description: 'No matching style' },
        '500': { description: 'Renderer or encoder failure' },
      },
      tags: ['crate::srv'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          style_id: Type.String(),
          z: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          x: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          y: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          format: Type.Union([Type.Literal('png'), Type.Literal('jpg'), Type.Literal('webp')], {
            description: 'Image format requested in the URL.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/style/:style_id/static/:camera/:size.:format',
    describeRoute({
      operationId: 'get_rendered_static_style',
      responses: {
        '200': {
          content: { 'image/jpeg': {}, 'image/png': {}, 'image/webp': {} },
          description: 'Rendered static map image',
        },
        '400': {
          description: 'Invalid params or size, or a pixel ratio not listed in `pixel_ratios`',
        },
        '403': { description: 'Rendering is disabled' },
        '404': { description: 'No matching style' },
        '500': { description: 'Renderer or encoder failure' },
      },
      summary: 'Render a static map image at an arbitrary camera into `{size}.{format}`.',
      tags: ['crate::srv'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          style_id: Type.String(),
          camera: Type.String(),
          size: Type.String(),
          format: Type.Union([Type.Literal('png'), Type.Literal('jpg'), Type.Literal('webp')], {
            description: 'Image format requested in the URL.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/style/:style_id/static/:camera/:size.:format',
    describeRoute({
      description: 'An empty or missing body renders the base map alone.',
      operationId: 'post_rendered_static_style',
      responses: {
        '200': {
          content: { 'image/jpeg': {}, 'image/png': {}, 'image/webp': {} },
          description: 'Rendered static map image',
        },
        '400': { description: 'Invalid params, size, or overlay body' },
        '403': { description: 'Rendering is disabled' },
        '404': { description: 'No matching style' },
        '500': { description: 'Renderer or encoder failure' },
      },
      summary:
        'Render a static map image with optional vector overlays.\nSee [our documentation](https://maplibre.org/martin/sources-styles/) for\nthe supported overlay body -- a `GeoJSON` `FeatureCollection` with style\nproperties on each feature.',
      tags: ['crate::srv'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          style_id: Type.String(),
          camera: Type.String(),
          size: Type.String(),
          format: Type.Union([Type.Literal('png'), Type.Literal('jpg'), Type.Literal('webp')], {
            description: 'Image format requested in the URL.',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StaticStyleOverlaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
