import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountTicketSchema, AccountTreeRequestSchema } from '../components'

export const provisioningHandler = new Hono()
  .post(
    '/provisioning/createAccountTicket',
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    sValidator('json', AccountTicketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/provisioning/createAccountTree',
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    sValidator('json', AccountTreeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
