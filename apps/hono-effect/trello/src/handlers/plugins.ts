import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TrelloIDSchema } from '../components'

export const pluginsHandler = new Hono()
  .get(
    '/plugins/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plugins/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plugins/:idPlugin/listings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idPlugin: TrelloIDSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description to show for the given locale' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale that this listing should be displayed for.',
            }),
          ),
          overview: Schema.optionalKey(
            Schema.String.annotate({ description: 'The overview to show for the given locale.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name to use for the given locale.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/:id/compliance/memberPrivacy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plugins/:idPlugin/listings/:idListing',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idPlugin: TrelloIDSchema, idListing: TrelloIDSchema }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description to show for the given locale' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale that this listing should be displayed for.',
            }),
          ),
          overview: Schema.optionalKey(
            Schema.String.annotate({ description: 'The overview to show for the given locale.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name to use for the given locale.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
