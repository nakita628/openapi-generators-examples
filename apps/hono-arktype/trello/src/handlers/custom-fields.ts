import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PosStringOrNumberSchema, TrelloIDSchema } from '../components'

export const customFieldsHandler = new Hono()
  .post(
    '/customFields',
    sValidator(
      'json',
      type({
        idModel: TrelloIDSchema.describe(
          'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
        ),
        modelType: type("'board'").describe(
          'The type of model that the Custom Field is being defined on. This should always be `board`.',
        ),
        name: type('string').describe('The name of the Custom Field'),
        type: type("'checkbox' | 'list' | 'number' | 'text' | 'date'").describe(
          'The type of Custom Field to create.',
        ),
        'options?': type('string').describe('If the type is `checkbox` '),
        pos: PosStringOrNumberSchema.describe(''),
        'display_cardFront?': type('boolean').describe(
          'Whether this Custom Field should be shown on the front of Cards',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/customFields/:id', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/customFields/:id',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the Custom Field'),
        'pos?': PosStringOrNumberSchema,
        'display/cardFront?': type('boolean').describe(
          'Whether to display this custom field on the front of cards',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/customFields/:id', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get('/customFields/:id/options', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post('/customFields/:id/options', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/customFields/:id/options/:idCustomFieldOption',
    sValidator('param', type({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customFields/:id/options/:idCustomFieldOption',
    sValidator('param', type({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
