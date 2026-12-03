import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PublicSingleSendRequestEggSchema, SmtpApiTokenRequestEggSchema } from '../components'

export const marketingHandler = new Hono()
  .post(
    '/marketing/transactional/2026-09/single-email/send',
    sValidator('json', PublicSingleSendRequestEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/transactional/2026-09/smtp-tokens',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        campaignName: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        emailCampaignId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/transactional/2026-09/smtp-tokens',
    sValidator('json', SmtpApiTokenRequestEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId',
    sValidator('param', z.object({ tokenId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId',
    sValidator('param', z.object({ tokenId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId/password-reset',
    sValidator('param', z.object({ tokenId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
