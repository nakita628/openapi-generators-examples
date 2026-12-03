import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const ecommerceDeliveryHandler = new Hono()
  .post(
    '/ecommerceDelivery',
    describeRoute({
      deprecated: false,
      operationId: 'ecommerceDelivery',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'ecommerceDelivery',
      tags: ['EcommerceDelivery'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/x-www-form-urlencoded'] }),
      }),
    ),
    validator(
      'form',
      z.object({
        apiKey_l1: z
          .string()
          .meta({
            description: 'Client Api Key',
            examples: ['d95fead6-e8a6-4547-9fb9-7835101a3960'],
          }),
        apiKey_l2: z
          .string()
          .meta({
            description: 'Integration Partner Api Key',
            examples: ['c60f8db5-7204-4427-960d-27400c38b166'],
          }),
        destination_airport_code: z
          .string()
          .meta({ description: 'valid airport code of destination', examples: ['BRU'] })
          .exactOptional(),
        destination_latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'valid latitude of destination', examples: [50.870752] }),
        destination_longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'valid longitude of destination', examples: [4.66949] }),
        origin_airport_code: z
          .string()
          .meta({ description: 'valid airport code of origin', examples: ['KHI'] })
          .exactOptional(),
        origin_latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'valid latitude of origin', examples: [23.372628] }),
        origin_longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'valid longitude of origin', examples: [113.159339] }),
        volumetric_weight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: "Volumetric weight' (like:2.70)", examples: [2.7] }),
        waybill_type: z
          .string()
          .meta({
            description: "this can be 'air only', 'road only' or 'air and road'",
            examples: ['road only'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ecommerceDelivery/confirmCarbonOffset',
    describeRoute({
      deprecated: false,
      operationId: 'confirmCarbonOffset1',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmCarbonOffset',
      tags: ['EcommerceDelivery'],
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
          .meta({ description: 'transaction_id', examples: ['60a766d401d88997746c91a0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ecommerceDelivery/confirmPayment',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPayment1',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPayment',
      tags: ['EcommerceDelivery'],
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
          .meta({ description: 'transaction_id', examples: ['60a766d401d88997746c91a0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ecommerceDelivery/confirmPlanting',
    describeRoute({
      deprecated: false,
      operationId: 'confirmsPlanting2',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPlanting',
      tags: ['EcommerceDelivery'],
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
          .meta({ description: 'transaction_id', examples: ['60a766d401d88997746c91a0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ecommerceDelivery/confirmTransaction',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPaymentOfTransaction1',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmTransaction',
      tags: ['EcommerceDelivery'],
    }),
    validator(
      'form',
      z.object({
        confirmTransaction: z
          .string()
          .meta({ description: 'Confirm Payment Of Transaction (Value = y/n)', examples: ['y'] }),
        transaction_id: z
          .string()
          .meta({ description: 'transaction_id', examples: ['60a766d401d88997746c91a0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
