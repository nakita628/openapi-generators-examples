import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CampaignIdSchema, LinkUpdateSchema, LinkSingleSchema } from '../components'

export const linksHandler = new Hono()
  .get('/links/:link_id', sValidator('param', type({ link_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/links/:link_id', sValidator('param', type({ link_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/links/:link_id',
    sValidator('param', type({ link_id: 'string' })),
    sValidator('json', LinkUpdateSchema),
    sValidator('form', LinkUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/links',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'campaign_id?': CampaignIdSchema,
        'domain_id?': type('string').and(/^(dom)_[a-zA-Z0-9]+$/),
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
