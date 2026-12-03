import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const recipientsHandler = new Hono().post(
  '/recipients/shares/invites/:shareId',
  sValidator(
    'param',
    z.object({
      shareId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
  sValidator(
    'json',
    z.object({
      recipientId: z
        .int32()
        .meta({ description: 'ID number of recipient to send a new invitation to.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
