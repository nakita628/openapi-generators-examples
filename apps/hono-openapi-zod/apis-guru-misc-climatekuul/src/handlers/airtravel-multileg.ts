import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        carbonOffset: z
          .string()
          .meta({ description: 'Confirm Carbon Offset (Value = y/n)', examples: ['y'] }),
        contactEmail: z
          .string()
          .meta({ description: 'Contact email', examples: ['example@example.com'] })
          .exactOptional(),
        contactFirstName: z
          .string()
          .meta({ description: 'Contact first name', examples: ['abc'] })
          .exactOptional(),
        contactLastName: z
          .string()
          .meta({ description: 'Contact last name', examples: ['xyz'] })
          .exactOptional(),
        transaction_id: z
          .string()
          .meta({ description: 'transaction_id', examples: ['60a75c0e94c8cb95a6d0e02e'] }),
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
      z.object({
        apiKey_l1: z
          .string()
          .meta({
            description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
            examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
          }),
        apiKey_l2: z
          .string()
          .meta({
            description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
            examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
          }),
        confirmPayment: z
          .string()
          .meta({ description: 'Confirm Payment (Value = y/n)', examples: ['y'] }),
        paymentID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Payment Id', examples: [34567878] }),
        transaction_id: z
          .string()
          .meta({ description: 'transaction_id', examples: ['60a75c0e94c8cb95a6d0e02e'] }),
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
      z.object({
        apiKey_l1: z
          .string()
          .meta({
            description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
            examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
          }),
        apiKey_l2: z
          .string()
          .meta({
            description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
            examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
          }),
        confirmPlanting: z
          .string()
          .meta({ description: 'Confirm Planting (Value = y/n)', examples: ['y'] }),
        transaction_id: z
          .string()
          .meta({ description: 'transaction_id', examples: ['60a75c0e94c8cb95a6d0e02e'] }),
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
      z.object({
        confirmTransaction: z
          .string()
          .meta({ description: 'Confirm Payment Of Transaction (Value = y/n)', examples: ['y'] }),
        transaction_id: z
          .string()
          .meta({ description: 'transaction_id', examples: ['60a75c0e94c8cb95a6d0e02e'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
