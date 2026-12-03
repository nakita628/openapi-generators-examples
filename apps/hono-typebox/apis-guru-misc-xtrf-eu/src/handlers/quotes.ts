import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        updatedSince: Type.Optional(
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
  .get(
    '/quotes/:quoteId',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('query', Type.Object({ embed: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/confirmation/send',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/customFields',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/customFields',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/dates',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/finance',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/finance/payables',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/finance/payables/:payableId',
    tbValidator(
      'param',
      Type.Object({
        quoteId: Type.String(),
        payableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId/finance/payables/:payableId',
    tbValidator(
      'param',
      Type.Object({
        quoteId: Type.String(),
        payableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/finance/receivables',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/finance/receivables/:receivableId',
    tbValidator(
      'param',
      Type.Object({
        quoteId: Type.String(),
        receivableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId/finance/receivables/:receivableId',
    tbValidator(
      'param',
      Type.Object({
        quoteId: Type.String(),
        receivableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/instructions',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/instructions',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/languageCombinations',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', CommonLanguageCombinationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/start',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/tasks',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', TaskDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
