import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const partnerSettingsHandler = new Hono()
  .get(
    '/partner_settings',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/partner_settings/new_relic',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/partner_settings/new_relic',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          enable_subuser_statistics: z
            .boolean()
            .meta({
              description:
                'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
            })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Indicates if this partner setting is enabled.' })
            .exactOptional(),
          license_key: z
            .string()
            .meta({ description: 'The license key for your New Relic account.' })
            .exactOptional(),
        })
        .meta({ examples: [{ enable_subuser_statistics: true, enabled: true, license_key: '' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
