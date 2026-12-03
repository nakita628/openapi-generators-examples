import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'after?': 'string',
        'campaignName?': 'string',
        'emailCampaignId?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    sValidator('param', type({ tokenId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId',
    sValidator('param', type({ tokenId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId/password-reset',
    sValidator('param', type({ tokenId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
