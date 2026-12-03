import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { PosStringOrNumberSchema, TrelloIDSchema } from '../components'

export const customFieldsHandler = new Hono()
  .post(
    '/customFields',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idModel: TrelloIDSchema.annotate({
            description:
              'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
          }),
          modelType: Schema.Literal('board').annotate({
            description:
              'The type of model that the Custom Field is being defined on. This should always be `board`.',
          }),
          name: Schema.String.annotate({ description: 'The name of the Custom Field' }),
          type: Schema.Literals(['checkbox', 'list', 'number', 'text', 'date']).annotate({
            description: 'The type of Custom Field to create.',
          }),
          options: Schema.optionalKey(
            Schema.String.annotate({ description: 'If the type is `checkbox` ' }),
          ),
          pos: PosStringOrNumberSchema.annotate({ description: '' }),
          display_cardFront: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Whether this Custom Field should be shown on the front of Cards',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customFields/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customFields/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the Custom Field' }),
          ),
          pos: Schema.optionalKey(PosStringOrNumberSchema),
          'display/cardFront': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to display this custom field on the front of cards',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customFields/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customFields/:id/options',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customFields/:id/options',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customFields/:id/options/:idCustomFieldOption',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customFields/:id/options/:idCustomFieldOption',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
