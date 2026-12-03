import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CommonLanguageCombinationDTOSchema,
  CustomFieldsDTOSchema,
  InstructionsDTOSchema,
  PayableCreateDTOSchema,
  PayableDTOSchema,
  ReceivableCreateDTOSchema,
  ReceivableDTOSchema,
  TaskDTOSchema,
} from '../components'

export const quotesHandler = new Hono()
  .get(
    '/quotes/ids',
    sValidator(
      'query',
      v.partial(
        v.object({
          updatedSince: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('query', v.partial(v.object({ embed: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quotes/:quoteId', sValidator('param', v.object({ quoteId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/quotes/:quoteId/confirmation/send',
    sValidator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/customFields',
    sValidator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/customFields',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/quotes/:quoteId/dates', sValidator('param', v.object({ quoteId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quotes/:quoteId/finance',
    sValidator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/finance/payables',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/finance/payables/:payableId',
    sValidator(
      'param',
      v.object({
        quoteId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId/finance/payables/:payableId',
    sValidator(
      'param',
      v.object({
        quoteId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/finance/receivables',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/finance/receivables/:receivableId',
    sValidator(
      'param',
      v.object({
        quoteId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId/finance/receivables/:receivableId',
    sValidator(
      'param',
      v.object({
        quoteId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/instructions',
    sValidator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/instructions',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/languageCombinations',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', CommonLanguageCombinationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/quotes/:quoteId/start', sValidator('param', v.object({ quoteId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/quotes/:quoteId/tasks',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', TaskDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
