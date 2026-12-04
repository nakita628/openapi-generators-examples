import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreditorAccountWriteRequestSchema,
  EndUserAgreementRequestSchema,
  EnduserAcceptanceDetailsRequestSchema,
  JWTObtainPairRequestSchema,
  JWTRefreshRequestSchema,
  PaymentWriteRequestSchema,
  RequisitionV2RequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/accounts/premium/:id/transactions/',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        country: z.string().exactOptional(),
        date_from: z.iso.date().exactOptional(),
        date_to: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/balances/',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/details/',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/transactions/',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
    ),
    sValidator(
      'query',
      z.object({ date_from: z.iso.date().exactOptional(), date_to: z.iso.date().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agreements/enduser/',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/agreements/enduser/',
    sValidator('json', EndUserAgreementRequestSchema),
    sValidator(
      'form',
      z
        .object({
          access_scope: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.any().default(['balances', 'details', 'transactions'])),
                ),
              ),
            )
            .meta({
              description:
                "Array containing one or several values of ['balances', 'details', 'transactions']",
            })
            .exactOptional(),
          access_valid_for_days: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(90),
            )
            .default(90)
            .meta({ description: 'Number of days from acceptance that the access can be used.' })
            .exactOptional(),
          institution_id: z.string().meta({ description: 'an Institution ID for this EUA' }),
          max_historical_days: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(730),
            )
            .default(90)
            .meta({ description: 'Maximum number of days of transaction data to retrieve.' })
            .exactOptional(),
        })
        .meta({ description: 'EndUserAgreement.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agreements/enduser/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/agreements/enduser/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/agreements/enduser/:id/accept/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', EnduserAcceptanceDetailsRequestSchema),
    sValidator('form', EnduserAcceptanceDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/institutions/',
    sValidator(
      'query',
      z.object({
        country: z.string().exactOptional(),
        payments_enabled: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/institutions/:id/', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/payments/',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/payments/',
    sValidator('json', PaymentWriteRequestSchema),
    sValidator('form', PaymentWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/payments/account/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/payments/creditors/',
    sValidator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        address_country: z.string().exactOptional(),
        agent: z.string().exactOptional(),
        currency: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/payments/creditors/',
    sValidator('json', CreditorAccountWriteRequestSchema),
    sValidator('form', CreditorAccountWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/creditors/:id/',
    sValidator('param', z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/payments/creditors/:id/',
    sValidator('param', z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/fields/:institution_id/',
    sValidator('param', z.object({ institution_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/:id/',
    sValidator('param', z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/payments/:id/',
    sValidator('param', z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requisitions/',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/requisitions/',
    sValidator('json', RequisitionV2RequestSchema),
    sValidator(
      'form',
      z
        .object({
          account_selection: z
            .stringbool()
            .default(false)
            .meta({ description: 'option to enable account selection view for the end user' })
            .exactOptional(),
          agreement: z
            .uuid()
            .meta({ description: 'EUA associated with this requisition' })
            .exactOptional(),
          institution_id: z
            .string()
            .meta({ description: 'an Institution ID for this Requisition' }),
          redirect: z
            .url()
            .max(1024)
            .nullable()
            .meta({
              description:
                'redirect URL to your application after end-user authorization with ASPSP',
            }),
          redirect_immediate: z
            .stringbool()
            .default(false)
            .meta({ description: 'enable redirect back to the client after account list received' })
            .exactOptional(),
          reference: z
            .string()
            .max(256)
            .meta({ description: 'additional ID to identify the end user' })
            .exactOptional(),
          ssn: z
            .string()
            .max(64)
            .meta({ description: 'optional SSN field to verify ownership of the account' })
            .exactOptional(),
          user_language: z
            .string()
            .max(5)
            .meta({ description: 'A two-letter country code (ISO 639-1)' })
            .exactOptional(),
        })
        .meta({ description: 'RequisitionV2Serializer.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/requisitions/:id/', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/requisitions/:id/', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/token/new/',
    sValidator('json', JWTObtainPairRequestSchema),
    sValidator('form', JWTObtainPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/token/refresh/',
    sValidator('json', JWTRefreshRequestSchema),
    sValidator('form', JWTRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
