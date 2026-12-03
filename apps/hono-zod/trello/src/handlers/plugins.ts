import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TrelloIDSchema } from '../components'

export const pluginsHandler = new Hono()
  .get('/plugins/:id/', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put('/plugins/:id/', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/plugins/:idPlugin/listings',
    sValidator('param', z.object({ idPlugin: TrelloIDSchema })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'The description to show for the given locale' })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'The locale that this listing should be displayed for.' })
          .exactOptional(),
        overview: z
          .string()
          .meta({ description: 'The overview to show for the given locale.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name to use for the given locale.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/:id/compliance/memberPrivacy',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plugins/:idPlugin/listings/:idListing',
    sValidator('param', z.object({ idPlugin: TrelloIDSchema, idListing: TrelloIDSchema })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'The description to show for the given locale' })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'The locale that this listing should be displayed for.' })
          .exactOptional(),
        overview: z
          .string()
          .meta({ description: 'The overview to show for the given locale.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name to use for the given locale.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
