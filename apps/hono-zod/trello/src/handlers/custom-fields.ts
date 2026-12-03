import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PosStringOrNumberSchema, TrelloIDSchema } from '../components'

export const customFieldsHandler = new Hono()
  .post(
    '/customFields',
    sValidator(
      'json',
      z.object({
        idModel: TrelloIDSchema.meta({
          description:
            'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
        }),
        modelType: z
          .literal('board')
          .meta({
            description:
              'The type of model that the Custom Field is being defined on. This should always be `board`.',
          }),
        name: z.string().meta({ description: 'The name of the Custom Field' }),
        type: z
          .enum(['checkbox', 'list', 'number', 'text', 'date'])
          .meta({ description: 'The type of Custom Field to create.' }),
        options: z.string().meta({ description: 'If the type is `checkbox` ' }).exactOptional(),
        pos: PosStringOrNumberSchema.meta({ description: '' }),
        display_cardFront: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether this Custom Field should be shown on the front of Cards' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/customFields/:id', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/customFields/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The name of the Custom Field' }).exactOptional(),
        pos: PosStringOrNumberSchema.exactOptional(),
        'display/cardFront': z
          .boolean()
          .meta({ description: 'Whether to display this custom field on the front of cards' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/customFields/:id', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/customFields/:id/options',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customFields/:id/options',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customFields/:id/options/:idCustomFieldOption',
    sValidator('param', z.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customFields/:id/options/:idCustomFieldOption',
    sValidator('param', z.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
