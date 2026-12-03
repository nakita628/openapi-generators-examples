import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AcceptOfferSchema,
  AdjudicateSchema,
  DenyOfferSchema,
  EscalateSchema,
  MakeOfferSchema,
  PatchSchema,
  PatchRequestSchema,
  RequireEvidenceSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/customer/disputes',
    sValidator(
      'query',
      z.object({
        start_time: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64)
          .default('Current date and time')
          .exactOptional(),
        disputed_transaction_id: z
          .string()
          .regex(/^[0-9A-Z_]+$/)
          .min(1)
          .max(255)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(10)
          .exactOptional(),
        next_page_token: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]+$/)
          .min(1)
          .max(255)
          .default('The first page of data')
          .exactOptional(),
        dispute_state: z
          .string()
          .regex(/^[0-9A-Z_]+$/)
          .min(1)
          .max(2000)
          .exactOptional(),
        update_time_before: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64)
          .exactOptional(),
        update_time_after: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customer/disputes/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/customer/disputes/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator('json', PatchRequestSchema),
    sValidator(
      'form',
      z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PatchSchema),
        )
        .meta({
          description: 'An array of JSON patch objects to apply partial updates to resources.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/provide-evidence',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'form',
      z.object({
        'evidence-file': z.file().meta({ description: 'A file with evidence.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/appeal',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'form',
      z.object({
        'evidence-file': z.file().meta({ description: 'A file with evidence.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/accept-claim',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'form',
      z.object({
        'accept-claim-document': z
          .file()
          .meta({ description: 'A file with evidence.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/adjudicate',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator('json', AdjudicateSchema),
    sValidator('form', AdjudicateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/require-evidence',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator('json', RequireEvidenceSchema),
    sValidator('form', RequireEvidenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/escalate',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator('json', EscalateSchema),
    sValidator('form', EscalateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/send-message',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'form',
      z.object({
        message_document: z
          .file()
          .meta({
            description: 'A file that contains any additional info about the message posted.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/make-offer',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator('json', MakeOfferSchema),
    sValidator('form', MakeOfferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/accept-offer',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator('json', AcceptOfferSchema),
    sValidator('form', AcceptOfferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/deny-offer',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator('json', DenyOfferSchema),
    sValidator('form', DenyOfferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/acknowledge-return-item',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'form',
      z.object({
        acknowledgement_document: z
          .file()
          .meta({ description: 'A file with evidence.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/provide-supporting-info',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'form',
      z.object({
        'supporting document': z
          .file()
          .meta({ description: 'A file with evidence.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
