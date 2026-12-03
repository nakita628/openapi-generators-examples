import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const recipientsHandler = new Hono().post(
  '/recipients/shares/invites/:shareId',
  sValidator(
    'param',
    v.object({
      shareId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
  sValidator(
    'json',
    v.partial(
      v.object({
        recipientId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('ID number of recipient to send a new invitation to.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
