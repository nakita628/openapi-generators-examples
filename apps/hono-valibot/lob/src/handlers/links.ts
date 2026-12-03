import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CampaignIdSchema, LinkUpdateSchema, LinkSingleSchema } from '../components'

export const linksHandler = new Hono()
  .get('/links/:link_id', sValidator('param', v.object({ link_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/links/:link_id', sValidator('param', v.object({ link_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/links/:link_id',
    sValidator('param', v.object({ link_id: v.string() })),
    sValidator('json', LinkUpdateSchema),
    sValidator('form', LinkUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/links',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        campaign_id: v.optional(CampaignIdSchema),
        domain_id: v.optional(v.pipe(v.string(), v.regex(/^(dom)_[a-zA-Z0-9]+$/))),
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
