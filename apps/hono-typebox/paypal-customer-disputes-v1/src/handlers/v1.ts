import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AcceptOfferSchema,
  AdjudicateSchema,
  DenyOfferSchema,
  EscalateSchema,
  MakeOfferSchema,
  PatchRequestSchema,
  RequireEvidenceSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/customer/disputes',
    tbValidator(
      'query',
      Type.Object({
        start_time: Type.Optional(
          Type.String({
            pattern:
              '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
            minLength: 20,
            maxLength: 64,
            default: 'Current date and time',
          }),
        ),
        disputed_transaction_id: Type.Optional(
          Type.String({ pattern: '^[0-9A-Z_]+$', minLength: 1, maxLength: 255 }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9+\\/=]+$',
            minLength: 1,
            maxLength: 255,
            default: 'The first page of data',
          }),
        ),
        dispute_state: Type.Optional(
          Type.String({ pattern: '^[0-9A-Z_]+$', minLength: 1, maxLength: 2000 }),
        ),
        update_time_before: Type.Optional(
          Type.String({
            pattern:
              '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
            minLength: 20,
            maxLength: 64,
          }),
        ),
        update_time_after: Type.Optional(
          Type.String({
            pattern:
              '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
            minLength: 20,
            maxLength: 64,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customer/disputes/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/customer/disputes/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator('json', PatchRequestSchema),
    tbValidator('form', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/provide-evidence',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        'evidence-file': Type.Optional(Type.String({ description: 'A file with evidence.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/appeal',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        'evidence-file': Type.Optional(Type.String({ description: 'A file with evidence.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/accept-claim',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        'accept-claim-document': Type.Optional(
          Type.String({ description: 'A file with evidence.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/adjudicate',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator('json', AdjudicateSchema),
    tbValidator('form', AdjudicateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/require-evidence',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator('json', RequireEvidenceSchema),
    tbValidator('form', RequireEvidenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/escalate',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator('json', EscalateSchema),
    tbValidator('form', EscalateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/send-message',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        message_document: Type.Optional(
          Type.String({
            description: 'A file that contains any additional info about the message posted.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/make-offer',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator('json', MakeOfferSchema),
    tbValidator('form', MakeOfferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/accept-offer',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator('json', AcceptOfferSchema),
    tbValidator('form', AcceptOfferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/deny-offer',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator('json', DenyOfferSchema),
    tbValidator('form', DenyOfferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/acknowledge-return-item',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        acknowledgement_document: Type.Optional(
          Type.String({ description: 'A file with evidence.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/provide-supporting-info',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        'supporting document': Type.Optional(Type.String({ description: 'A file with evidence.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
