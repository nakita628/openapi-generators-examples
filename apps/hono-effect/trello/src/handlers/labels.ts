import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { TrelloIDSchema, ColorSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(ColorSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:id/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, field: Schema.Literals(['color', 'name']) }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/labels',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, color: ColorSchema, idBoard: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
