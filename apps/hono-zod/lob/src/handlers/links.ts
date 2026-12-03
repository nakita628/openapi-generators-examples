import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CampaignIdSchema, LinkUpdateSchema, LinkSingleSchema } from '../components'

export const linksHandler = new Hono()
  .get('/links/:link_id', sValidator('param', z.object({ link_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/links/:link_id', sValidator('param', z.object({ link_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/links/:link_id',
    sValidator('param', z.object({ link_id: z.string() })),
    sValidator('json', LinkUpdateSchema),
    sValidator('form', LinkUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/links',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        campaign_id: CampaignIdSchema.exactOptional(),
        domain_id: z
          .string()
          .regex(/^(dom)_[a-zA-Z0-9]+$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/links',
    sValidator('json', LinkSingleSchema),
    sValidator('form', LinkSingleSchema),
    (c) => { throw new Error('Not implemented') },
  )
