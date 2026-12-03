import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const airtravelCoordinatesHandler = new Hono()
  .post(
    '/airtravelCoordinates',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/x-www-form-urlencoded'] }),
      }),
    ),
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
        destination_airport_latitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        destination_airport_longitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        number_of_passengers: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        origin_airport_latitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        origin_airport_longitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        travel_class: Type.String({
          description:
            "Travel class can be 'First Class', 'Economy', 'Business' or 'Premium Economy'",
          examples: ['Economy'],
        }),
        travel_mode: Type.String({
          description: "Travel mode can be 'one way' or 'round trip'",
          examples: ['round trip'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelCoordinates/confirmCarbonOffset',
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
          examples: ['60a78ed201d88997746c91b5'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelCoordinates/confirmPayment',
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
          examples: ['60a78ed201d88997746c91b5'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelCoordinates/confirmPlanting',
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
          examples: ['60a78ed201d88997746c91b5'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelCoordinates/confirmTransaction',
    tbValidator(
      'form',
      Type.Object({
        confirmTransaction: Type.String({
          description: 'Confirm Payment Of Transaction (Value = y/n)',
          examples: ['y'],
        }),
        transaction_id: Type.String({
          description: 'transaction_id',
          examples: ['60a78ed201d88997746c91b5'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
