import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ComicSchema } from '../components'

export const comicIdHandler = new Hono().get(
  '/:comicId/info.0.json',
  describeRoute({
    description: 'Fetch comics and metadata  by comic id.\n',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ComicSchema)) } },
        description: 'OK',
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        comicId: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
