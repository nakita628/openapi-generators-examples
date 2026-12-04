import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', description: 'A UUID string identifying this account.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        country: Type.Optional(Type.String()),
        date_from: Type.Optional(Type.String({ format: 'date' })),
        date_to: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', description: 'A UUID string identifying this account.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/balances/',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', description: 'A UUID string identifying this account.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/details/',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', description: 'A UUID string identifying this account.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/transactions/',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', description: 'A UUID string identifying this account.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        date_from: Type.Optional(Type.String({ format: 'date' })),
        date_to: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agreements/enduser/',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/agreements/enduser/',
    tbValidator('json', EndUserAgreementRequestSchema),
    tbValidator(
      'form',
      Type.Object(
        {
          access_scope: Type.Optional(
            Type.Array(
              Type.Array(
                Type.Optional(Type.Any({ default: ['balances', 'details', 'transactions'] })),
              ),
              {
                description:
                  "Array containing one or several values of ['balances', 'details', 'transactions']",
              },
            ),
          ),
          access_valid_for_days: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      description: 'Number of days from acceptance that the access can be used.',
                      pattern: '^-?(?:0|[1-9]\\d*)$',
                      default: '90',
                    }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 90,
                () => 'must be <= 90',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          institution_id: Type.String({ description: 'an Institution ID for this EUA' }),
          max_historical_days: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      description: 'Maximum number of days of transaction data to retrieve.',
                      pattern: '^-?(?:0|[1-9]\\d*)$',
                      default: '90',
                    }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 730,
                () => 'must be <= 730',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        },
        { description: 'EndUserAgreement.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agreements/enduser/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/agreements/enduser/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/agreements/enduser/:id/accept/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', EnduserAcceptanceDetailsRequestSchema),
    tbValidator('form', EnduserAcceptanceDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/institutions/',
    tbValidator(
      'query',
      Type.Object({
        country: Type.Optional(Type.String()),
        payments_enabled: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/institutions/:id/',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/payments/',
    tbValidator('json', PaymentWriteRequestSchema),
    tbValidator('form', PaymentWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/payments/account/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/payments/creditors/',
    tbValidator(
      'query',
      Type.Object({
        account: Type.Optional(Type.String()),
        address_country: Type.Optional(Type.String()),
        agent: Type.Optional(Type.String()),
        currency: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/payments/creditors/',
    tbValidator('json', CreditorAccountWriteRequestSchema),
    tbValidator('form', CreditorAccountWriteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/creditors/:id/',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid', description: 'Unique entry ID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/payments/creditors/:id/',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid', description: 'Unique entry ID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/fields/:institution_id/',
    tbValidator('param', Type.Object({ institution_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/:id/',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid', description: 'Unique entry ID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/payments/:id/',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid', description: 'Unique entry ID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requisitions/',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/requisitions/',
    tbValidator('json', RequisitionV2RequestSchema),
    tbValidator(
      'form',
      Type.Object(
        {
          account_selection: Type.Optional(
            Codec(
              Type.String({
                description: 'option to enable account selection view for the end user',
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          agreement: Type.Optional(
            Type.String({ format: 'uuid', description: 'EUA associated with this requisition' }),
          ),
          institution_id: Type.String({ description: 'an Institution ID for this Requisition' }),
          redirect: Type.Union([
            Type.String({
              format: 'uri',
              maxLength: 1024,
              description:
                'redirect URL to your application after end-user authorization with ASPSP',
            }),
            Type.Null(),
          ]),
          redirect_immediate: Type.Optional(
            Codec(
              Type.String({
                description: 'enable redirect back to the client after account list received',
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          reference: Type.Optional(
            Type.String({ maxLength: 256, description: 'additional ID to identify the end user' }),
          ),
          ssn: Type.Optional(
            Type.String({
              maxLength: 64,
              description: 'optional SSN field to verify ownership of the account',
            }),
          ),
          user_language: Type.Optional(
            Type.String({ maxLength: 5, description: 'A two-letter country code (ISO 639-1)' }),
          ),
        },
        { description: 'RequisitionV2Serializer.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requisitions/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/requisitions/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/token/new/',
    tbValidator('json', JWTObtainPairRequestSchema),
    tbValidator('form', JWTObtainPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/token/refresh/',
    tbValidator('json', JWTRefreshRequestSchema),
    tbValidator('form', JWTRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
