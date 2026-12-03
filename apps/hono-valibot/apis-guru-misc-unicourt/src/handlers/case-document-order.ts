import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CaseDocumentOrderRequestSchema } from '../components'

export const caseDocumentOrderHandler = new Hono()
  .put('/caseDocumentOrder', sValidator('json', CaseDocumentOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/caseDocumentOrder/callbacks',
    sValidator(
      'query',
      v.object({
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.codePoints(25),
          ),
        ),
        status: v.optional(v.picklist(['IN_PROGRESS', 'COMPLETE', 'FAILURE'])),
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseDocumentOrder/callbacks/:caseDocumentOrderCallbackId',
    sValidator(
      'param',
      v.object({ caseDocumentOrderCallbackId: v.pipe(v.string(), v.codePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
