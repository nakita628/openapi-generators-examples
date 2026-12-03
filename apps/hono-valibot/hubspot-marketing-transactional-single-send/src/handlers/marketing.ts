import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          campaignName: v.pipe(v.string(), v.metadata({ examples: [null] })),
          emailCampaignId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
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
    sValidator(
      'param',
      v.object({ tokenId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId',
    sValidator(
      'param',
      v.object({ tokenId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId/password-reset',
    sValidator(
      'param',
      v.object({ tokenId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
