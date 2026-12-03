import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AirtravelMultilegRequestSchema } from '../components'

export const airtravelMultilegHandler = new Hono()
  .post(
    '/airtravelMultileg',
    describeRoute({
      deprecated: false,
      operationId: 'airtravelMultileg',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'airtravelMultileg',
      tags: ['airtravelMultileg'],
    }),
    validator('json', AirtravelMultilegRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelMultileg/confirmCarbonOffset',
    describeRoute({
      deprecated: false,
      operationId: 'confirmCarbonOffset3',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmCarbonOffset',
      tags: ['airtravelMultileg'],
    }),
    validator(
      'form',
      v.object({
        carbonOffset: v.pipe(
          v.string(),
          v.description('Confirm Carbon Offset (Value = y/n)'),
          v.metadata({ examples: ['y'] }),
        ),
        contactEmail: v.optional(
          v.pipe(
            v.string(),
            v.description('Contact email'),
            v.metadata({ examples: ['example@example.com'] }),
          ),
        ),
        contactFirstName: v.optional(
          v.pipe(
            v.string(),
            v.description('Contact first name'),
            v.metadata({ examples: ['abc'] }),
          ),
        ),
        contactLastName: v.optional(
          v.pipe(v.string(), v.description('Contact last name'), v.metadata({ examples: ['xyz'] })),
        ),
        transaction_id: v.pipe(
          v.string(),
          v.description('transaction_id'),
          v.metadata({ examples: ['60a75c0e94c8cb95a6d0e02e'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelMultileg/confirmPayment',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPayment3',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPayment',
      tags: ['airtravelMultileg'],
    }),
    validator(
      'form',
      v.object({
        apiKey_l1: v.pipe(
          v.string(),
          v.description('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
          v.metadata({ examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'] }),
        ),
        apiKey_l2: v.pipe(
          v.string(),
          v.description('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
          v.metadata({ examples: ['c60f8db5-7904-4227-960d-27400c38b166'] }),
        ),
        confirmPayment: v.pipe(
          v.string(),
          v.description('Confirm Payment (Value = y/n)'),
          v.metadata({ examples: ['y'] }),
        ),
        paymentID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('Payment Id'),
          v.metadata({ examples: [34567878] }),
        ),
        transaction_id: v.pipe(
          v.string(),
          v.description('transaction_id'),
          v.metadata({ examples: ['60a75c0e94c8cb95a6d0e02e'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelMultileg/confirmPlanting',
    describeRoute({
      deprecated: false,
      operationId: 'confirmsPlanting3',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPlanting',
      tags: ['airtravelMultileg'],
    }),
    validator(
      'form',
      v.object({
        apiKey_l1: v.pipe(
          v.string(),
          v.description('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
          v.metadata({ examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'] }),
        ),
        apiKey_l2: v.pipe(
          v.string(),
          v.description('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
          v.metadata({ examples: ['c60f8db5-7904-4227-960d-27400c38b166'] }),
        ),
        confirmPlanting: v.pipe(
          v.string(),
          v.description('Confirm Planting (Value = y/n)'),
          v.metadata({ examples: ['y'] }),
        ),
        transaction_id: v.pipe(
          v.string(),
          v.description('transaction_id'),
          v.metadata({ examples: ['60a75c0e94c8cb95a6d0e02e'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelMultileg/confirmTransaction',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPaymentOfTransaction3',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmTransaction',
      tags: ['airtravelMultileg'],
    }),
    validator(
      'form',
      v.object({
        confirmTransaction: v.pipe(
          v.string(),
          v.description('Confirm Payment Of Transaction (Value = y/n)'),
          v.metadata({ examples: ['y'] }),
        ),
        transaction_id: v.pipe(
          v.string(),
          v.description('transaction_id'),
          v.metadata({ examples: ['60a75c0e94c8cb95a6d0e02e'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
