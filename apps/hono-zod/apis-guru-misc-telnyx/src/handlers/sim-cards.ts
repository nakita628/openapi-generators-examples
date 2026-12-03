import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MobileOperatorNetworkPreferencesRequestSchema, SIMCardSchema } from '../components'

export const simCardsHandler = new Hono()
  .get(
    '/sim_cards',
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
        include_sim_card_group: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
        'filter[sim_card_group_id]': z
          .uuid()
          .meta({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] })
          .exactOptional(),
        'filter[tags]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['personal', 'customers', 'active-customers']] })
          .exactOptional(),
        'filter[iccid]': z
          .string()
          .meta({ examples: ['89310410106543789301'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/actions/validate_registration_codes',
    sValidator(
      'json',
      z
        .object({ registration_codes: z.array(z.string()).exactOptional() })
        .meta({
          description: 'The object containing the Array of SIM card registration codes.',
          examples: [{ registration_codes: ['123456780', '1231231230'] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        include_sim_card_group: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_cards/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sim_cards/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    sValidator('json', SIMCardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:id/actions/disable',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:id/actions/enable',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:id/actions/set_standby',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:sim_card_id/network_preferences',
    sValidator(
      'param',
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include_ota_updates: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sim_cards/:sim_card_id/network_preferences',
    sValidator(
      'param',
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        mobile_operator_networks_preferences: z
          .array(MobileOperatorNetworkPreferencesRequestSchema)
          .meta({
            description:
              'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_cards/:sim_card_id/network_preferences',
    sValidator(
      'param',
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:sim_card_id/public_ip',
    sValidator(
      'param',
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:sim_card_id/public_ip',
    sValidator(
      'param',
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_cards/:sim_card_id/public_ip',
    sValidator(
      'param',
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:sim_card_id/wireless_connectivity_logs',
    sValidator(
      'param',
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
