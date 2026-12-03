import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SIMCardGroupCreateSchema, SIMCardGroupPatchSchema } from '../components'

export const simCardGroupsHandler = new Hono()
  .get(
    '/sim_card_groups',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[name]': z
          .uuid()
          .meta({ examples: ['My Test Group'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sim_card_groups', sValidator('json', SIMCardGroupCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sim_card_groups/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_card_groups/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sim_card_groups/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    sValidator('json', SIMCardGroupPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_card_groups/:id/actions/remove_private_wireless_gateway',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_card_groups/:id/actions/set_private_wireless_gateway',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    sValidator(
      'json',
      z.object({
        private_wireless_gateway_id: z
          .uuid()
          .meta({
            description: 'The identification of the related Private Wireless Gateway resource.',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
