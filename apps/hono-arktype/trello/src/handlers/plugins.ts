import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TrelloIDSchema } from '../components'

export const pluginsHandler = new Hono()
  .get('/plugins/:id/', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put('/plugins/:id/', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/plugins/:idPlugin/listings',
    sValidator('param', type({ idPlugin: TrelloIDSchema })),
    sValidator(
      'json',
      type({
        'description?': type('string').describe('The description to show for the given locale'),
        'locale?': type('string').describe('The locale that this listing should be displayed for.'),
        'overview?': type('string').describe('The overview to show for the given locale.'),
        'name?': type('string').describe('The name to use for the given locale.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/:id/compliance/memberPrivacy',
    sValidator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plugins/:idPlugin/listings/:idListing',
    sValidator('param', type({ idPlugin: TrelloIDSchema, idListing: TrelloIDSchema })),
    sValidator(
      'json',
      type({
        'description?': type('string').describe('The description to show for the given locale'),
        'locale?': type('string').describe('The locale that this listing should be displayed for.'),
        'overview?': type('string').describe('The overview to show for the given locale.'),
        'name?': type('string').describe('The name to use for the given locale.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
