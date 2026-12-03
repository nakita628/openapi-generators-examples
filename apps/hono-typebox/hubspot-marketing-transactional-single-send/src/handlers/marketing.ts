import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PublicSingleSendRequestEggSchema, SmtpApiTokenRequestEggSchema } from '../components'

export const marketingHandler = new Hono()
  .post(
    '/marketing/transactional/2026-09/single-email/send',
    tbValidator('json', PublicSingleSendRequestEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/transactional/2026-09/smtp-tokens',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        campaignName: Type.Optional(Type.String({ examples: [null] })),
        emailCampaignId: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/transactional/2026-09/smtp-tokens',
    tbValidator('json', SmtpApiTokenRequestEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId',
    tbValidator('param', Type.Object({ tokenId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId',
    tbValidator('param', Type.Object({ tokenId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId/password-reset',
    tbValidator('param', Type.Object({ tokenId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
