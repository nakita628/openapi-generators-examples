import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const roadDistanceHandler = new Hono()
  .post(
    '/roadDistance',
    tbValidator(
      'form',
      Type.Object({
        apiKey_l1: Type.String({
          description: 'Client Api Key',
          examples: ['d95fead6-e8a6-4547-9fb9-7835101a3960'],
        }),
        apiKey_l2: Type.String({
          description: 'Integration Partner Api Key',
          examples: ['c60f8db5-7204-4427-960d-27400c38b166'],
        }),
        travel_distance: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        trip_end: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        trip_start: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        vehicle_make: Type.Optional(
          Type.String({
            description:
              "vehicle make (like: Honda, Toyota, Smart), Required only when vehicle_type is 'personal car' ",
            examples: ['Honda'],
          }),
        ),
        vehicle_type: Type.String({
          description: "Vehicle type can be 'personal car', 'light truck' or 'heavy-duty truck'",
          examples: ['personal car'],
        }),
        vehicle_year: Type.Optional(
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
  .patch(
    '/roadDistance/confirmCarbonOffset',
    tbValidator(
      'form',
      Type.Object({
        carbonOffset: Type.String({
          description: 'Confirm Carbon Offset (Value = y/n)',
          examples: ['y'],
        }),
        contactEmail: Type.Optional(
          Type.String({ description: 'Contact email', examples: ['example@example.com'] }),
        ),
        contactFirstName: Type.Optional(
          Type.String({ description: 'Contact first name', examples: ['abc'] }),
        ),
        contactLastName: Type.Optional(
          Type.String({ description: 'Contact last name', examples: ['xyz'] }),
        ),
        transaction_id: Type.String({
          description: 'transaction_id',
          examples: ['60a7823401d88997746c91a7'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roadDistance/confirmPayment',
    tbValidator(
      'form',
      Type.Object({
        apiKey_l1: Type.String({
          description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
          examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
        }),
        apiKey_l2: Type.String({
          description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
          examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
        }),
        confirmPayment: Type.String({
          description: 'Confirm Payment (Value = y/n)',
          examples: ['y'],
        }),
        paymentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        transaction_id: Type.String({
          description: 'transaction_id',
          examples: ['60a7823401d88997746c91a7'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roadDistance/confirmPlanting',
    tbValidator(
      'form',
      Type.Object({
        apiKey_l1: Type.String({
          description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
          examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
        }),
        apiKey_l2: Type.String({
          description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
          examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
        }),
        confirmPlanting: Type.String({
          description: 'Confirm Planting (Value = y/n)',
          examples: ['y'],
        }),
        transaction_id: Type.String({
          description: 'transaction_id',
          examples: ['60a7823401d88997746c91a7'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roadDistance/confirmTransaction',
    tbValidator(
      'form',
      Type.Object({
        confirmTransaction: Type.String({
          description: 'Confirm Payment Of Transaction (Value = y/n)',
          examples: ['y'],
        }),
        transaction_id: Type.String({
          description: 'transaction_id',
          examples: ['60a7823401d88997746c91a7'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
