import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TrelloIDSchema } from '../components'

export const pluginsHandler = new Hono()
  .get('/plugins/:id/', tbValidator('param', Type.Object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put('/plugins/:id/', tbValidator('param', Type.Object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/plugins/:idPlugin/listings',
    tbValidator('param', Type.Object({ idPlugin: TrelloIDSchema })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({ description: 'The description to show for the given locale' }),
        ),
        locale: Type.Optional(
          Type.String({ description: 'The locale that this listing should be displayed for.' }),
        ),
        overview: Type.Optional(
          Type.String({ description: 'The overview to show for the given locale.' }),
        ),
        name: Type.Optional(Type.String({ description: 'The name to use for the given locale.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/:id/compliance/memberPrivacy',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plugins/:idPlugin/listings/:idListing',
    tbValidator('param', Type.Object({ idPlugin: TrelloIDSchema, idListing: TrelloIDSchema })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({ description: 'The description to show for the given locale' }),
        ),
        locale: Type.Optional(
          Type.String({ description: 'The locale that this listing should be displayed for.' }),
        ),
        overview: Type.Optional(
          Type.String({ description: 'The overview to show for the given locale.' }),
        ),
        name: Type.Optional(Type.String({ description: 'The name to use for the given locale.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
