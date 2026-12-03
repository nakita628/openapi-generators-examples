import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('query', z.object({ embed: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quotes/:quoteId', sValidator('param', z.object({ quoteId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/quotes/:quoteId/confirmation/send',
    sValidator('param', z.object({ quoteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/customFields',
    sValidator('param', z.object({ quoteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/customFields',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/quotes/:quoteId/dates', sValidator('param', z.object({ quoteId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quotes/:quoteId/finance',
    sValidator('param', z.object({ quoteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/finance/payables',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/finance/payables/:payableId',
    sValidator(
      'param',
      z.object({ quoteId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId/finance/payables/:payableId',
    sValidator(
      'param',
      z.object({ quoteId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/finance/receivables',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/finance/receivables/:receivableId',
    sValidator(
      'param',
      z.object({ quoteId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId/finance/receivables/:receivableId',
    sValidator(
      'param',
      z.object({ quoteId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/instructions',
    sValidator('param', z.object({ quoteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/instructions',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/languageCombinations',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', CommonLanguageCombinationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/quotes/:quoteId/start', sValidator('param', z.object({ quoteId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/quotes/:quoteId/tasks',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', TaskDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
