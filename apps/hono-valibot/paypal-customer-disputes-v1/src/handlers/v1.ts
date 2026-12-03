import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(64),
          ),
          'Current date and time',
        ),
        disputed_transaction_id: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9A-Z_]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        next_page_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          'The first page of data',
        ),
        dispute_state: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9A-Z_]+$/), v.minCodePoints(1), v.maxCodePoints(2000)),
        ),
        update_time_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(64),
          ),
        ),
        update_time_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(64),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customer/disputes/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/customer/disputes/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator('json', PatchRequestSchema),
    sValidator(
      'form',
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PatchSchema),
        ),
        v.description('An array of JSON patch objects to apply partial updates to resources.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/provide-evidence',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({ 'evidence-file': v.pipe(v.file(), v.description('A file with evidence.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/appeal',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({ 'evidence-file': v.pipe(v.file(), v.description('A file with evidence.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/accept-claim',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          'accept-claim-document': v.pipe(v.file(), v.description('A file with evidence.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/adjudicate',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          message_document: v.pipe(
            v.file(),
            v.description('A file that contains any additional info about the message posted.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/make-offer',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          acknowledgement_document: v.pipe(v.file(), v.description('A file with evidence.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/provide-supporting-info',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          'supporting document': v.pipe(v.file(), v.description('A file with evidence.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
