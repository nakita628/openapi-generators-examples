import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TrelloIDSchema } from '../components'

export const pluginsHandler = new Hono()
  .get('/plugins/:id/', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put('/plugins/:id/', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/plugins/:idPlugin/listings',
    sValidator('param', v.object({ idPlugin: TrelloIDSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('The description to show for the given locale'),
          ),
          locale: v.pipe(
            v.string(),
            v.description('The locale that this listing should be displayed for.'),
          ),
          overview: v.pipe(v.string(), v.description('The overview to show for the given locale.')),
          name: v.pipe(v.string(), v.description('The name to use for the given locale.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/:id/compliance/memberPrivacy',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plugins/:idPlugin/listings/:idListing',
    sValidator('param', v.object({ idPlugin: TrelloIDSchema, idListing: TrelloIDSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('The description to show for the given locale'),
          ),
          locale: v.pipe(
            v.string(),
            v.description('The locale that this listing should be displayed for.'),
          ),
          overview: v.pipe(v.string(), v.description('The overview to show for the given locale.')),
          name: v.pipe(v.string(), v.description('The name to use for the given locale.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
