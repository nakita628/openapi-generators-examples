import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AirtravelMultilegRequestSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('json', toStandardSchemaV1(AirtravelMultilegRequestSchema)),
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
      toStandardSchemaV1(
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
            examples: ['60a75c0e94c8cb95a6d0e02e'],
          }),
        }),
      ),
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
      toStandardSchemaV1(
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
            examples: ['60a75c0e94c8cb95a6d0e02e'],
          }),
        }),
      ),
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
      toStandardSchemaV1(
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
            examples: ['60a75c0e94c8cb95a6d0e02e'],
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          confirmTransaction: Type.String({
            description: 'Confirm Payment Of Transaction (Value = y/n)',
            examples: ['y'],
          }),
          transaction_id: Type.String({
            description: 'transaction_id',
            examples: ['60a75c0e94c8cb95a6d0e02e'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
