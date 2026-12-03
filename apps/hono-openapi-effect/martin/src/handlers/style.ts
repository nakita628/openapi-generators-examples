import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { StaticStyleOverlaySchema } from '../components'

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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          z: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          format: Schema.Literals(['png', 'jpg', 'webp']).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          camera: Schema.String,
          size: Schema.String,
          format: Schema.Literals(['png', 'jpg', 'webp']).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          camera: Schema.String,
          size: Schema.String,
          format: Schema.Literals(['png', 'jpg', 'webp']).annotate({
            description: 'Image format requested in the URL.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StaticStyleOverlaySchema)),
    (c) => { throw new Error('Not implemented') },
  )
