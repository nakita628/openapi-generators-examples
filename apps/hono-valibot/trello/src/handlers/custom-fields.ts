import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PosStringOrNumberSchema, TrelloIDSchema } from '../components'

export const customFieldsHandler = new Hono()
  .post(
    '/customFields',
    sValidator(
      'json',
      v.object({
        idModel: v.pipe(
          TrelloIDSchema,
          v.description(
            'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
          ),
        ),
        modelType: v.pipe(
          v.literal('board'),
          v.description(
            'The type of model that the Custom Field is being defined on. This should always be `board`.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the Custom Field')),
        type: v.pipe(
          v.picklist(['checkbox', 'list', 'number', 'text', 'date']),
          v.description('The type of Custom Field to create.'),
        ),
        options: v.optional(v.pipe(v.string(), v.description('If the type is `checkbox` '))),
        pos: v.pipe(PosStringOrNumberSchema, v.description('')),
        display_cardFront: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether this Custom Field should be shown on the front of Cards'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/customFields/:id', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/customFields/:id',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the Custom Field')),
          pos: PosStringOrNumberSchema,
          'display/cardFront': v.pipe(
            v.boolean(),
            v.description('Whether to display this custom field on the front of cards'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/customFields/:id', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/customFields/:id/options',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customFields/:id/options',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customFields/:id/options/:idCustomFieldOption',
    sValidator('param', v.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customFields/:id/options/:idCustomFieldOption',
    sValidator('param', v.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
