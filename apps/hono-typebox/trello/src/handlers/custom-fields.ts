import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PosStringOrNumberSchema, TrelloIDSchema } from '../components'

export const customFieldsHandler = new Hono()
  .post(
    '/customFields',
    tbValidator(
      'json',
      Type.Object({
        idModel: TrelloIDSchema,
        modelType: Type.Literal('board', {
          description:
            'The type of model that the Custom Field is being defined on. This should always be `board`.',
        }),
        name: Type.String({ description: 'The name of the Custom Field' }),
        type: Type.Union(
          [
            Type.Literal('checkbox'),
            Type.Literal('list'),
            Type.Literal('number'),
            Type.Literal('text'),
            Type.Literal('date'),
          ],
          { description: 'The type of Custom Field to create.' },
        ),
        options: Type.Optional(Type.String({ description: 'If the type is `checkbox` ' })),
        pos: PosStringOrNumberSchema,
        display_cardFront: Type.Optional(
          Type.Boolean({
            description: 'Whether this Custom Field should be shown on the front of Cards',
            default: true,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/customFields/:id', tbValidator('param', Type.Object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/customFields/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'The name of the Custom Field' })),
        pos: Type.Optional(PosStringOrNumberSchema),
        'display/cardFront': Type.Optional(
          Type.Boolean({
            description: 'Whether to display this custom field on the front of cards',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/customFields/:id', tbValidator('param', Type.Object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/customFields/:id/options',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customFields/:id/options',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customFields/:id/options/:idCustomFieldOption',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customFields/:id/options/:idCustomFieldOption',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
