import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AccountIdSchema,
  AuthorisationConfirmationSchema,
  AuthorisationIdSchema,
  AuthorizationSchema,
  BasketIdSchema,
  BulkPaymentInitiationJsonSchema,
  ConfirmationOfFundsSchema,
  ConsentIdSchema,
  ConsentsSchema,
  PaymentIdSchema,
  PaymentInitiationJsonSchema,
  PeriodicPaymentInitiationMultipartBodySchema,
  PeriodicPaymentInitiationJsonSchema,
  SelectPsuAuthenticationMethodSchema,
  SigningBasketSchema,
  TransactionAuthorisationSchema,
  TransactionIdSchema,
  UpdatePsuAuthenticationSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    tbValidator(
      'query',
      Type.Object({
        withBalance: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'consent-id': ConsentIdSchema,
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id',
    tbValidator('param', Type.Object({ 'account-id': AccountIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        withBalance: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'consent-id': ConsentIdSchema,
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id/balances',
    tbValidator('param', Type.Object({ 'account-id': AccountIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'consent-id': ConsentIdSchema,
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id/transactions',
    tbValidator('param', Type.Object({ 'account-id': AccountIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        dateFrom: Type.Optional(Type.String({ format: 'date' })),
        dateTo: Type.Optional(Type.String({ format: 'date' })),
        entryReferenceFrom: Type.Optional(Type.String()),
        bookingStatus: Type.Union([
          Type.Literal('information'),
          Type.Literal('booked'),
          Type.Literal('pending'),
          Type.Literal('both'),
        ]),
        deltaList: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        withBalance: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'consent-id': ConsentIdSchema,
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id/transactions/:transactionId',
    tbValidator(
      'param',
      Type.Object({ 'account-id': AccountIdSchema, transactionId: TransactionIdSchema }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'consent-id': ConsentIdSchema,
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/consents',
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-id': Type.Optional(Type.String()),
        'psu-id-type': Type.Optional(Type.String()),
        'psu-corporate-id': Type.Optional(Type.String()),
        'psu-corporate-id-type': Type.Optional(Type.String()),
        'tpp-redirect-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'tpp-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-nok-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-explicit-authorisation-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'tpp-brand-logging-information': Type.Optional(Type.String()),
        'tpp-notification-uri': Type.Optional(Type.String()),
        'tpp-notification-content-preferred': Type.Optional(Type.String()),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-ip-address': Type.String({ format: 'ipv4' }),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    tbValidator('json', ConsentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId',
    tbValidator('param', Type.Object({ consentId: ConsentIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/consents/:consentId',
    tbValidator('param', Type.Object({ consentId: ConsentIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId/authorisations',
    tbValidator('param', Type.Object({ consentId: ConsentIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/consents/:consentId/authorisations',
    tbValidator('param', Type.Object({ consentId: ConsentIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-id': Type.Optional(Type.String()),
        'psu-id-type': Type.Optional(Type.String()),
        'psu-corporate-id': Type.Optional(Type.String()),
        'psu-corporate-id-type': Type.Optional(Type.String()),
        'tpp-redirect-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'tpp-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-nok-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-notification-uri': Type.Optional(Type.String()),
        'tpp-notification-content-preferred': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Any(),
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId/authorisations/:authorisationId',
    tbValidator(
      'param',
      Type.Object({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/consents/:consentId/authorisations/:authorisationId',
    tbValidator(
      'param',
      Type.Object({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-id': Type.Optional(Type.String()),
        'psu-id-type': Type.Optional(Type.String()),
        'psu-corporate-id': Type.Optional(Type.String()),
        'psu-corporate-id-type': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Any(),
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
        AuthorisationConfirmationSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId/status',
    tbValidator('param', Type.Object({ consentId: ConsentIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/funds-confirmations',
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        authorization: Type.Optional(AuthorizationSchema),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ConfirmationOfFundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signing-baskets',
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-id': Type.Optional(Type.String()),
        'psu-id-type': Type.Optional(Type.String()),
        'psu-corporate-id': Type.Optional(Type.String()),
        'psu-corporate-id-type': Type.Optional(Type.String()),
        'consent-id': Type.Optional(ConsentIdSchema),
        'psu-ip-address': Type.String({ format: 'ipv4' }),
        'tpp-redirect-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'tpp-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-nok-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-explicit-authorisation-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'tpp-notification-uri': Type.Optional(Type.String()),
        'tpp-notification-content-preferred': Type.Optional(Type.String()),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    tbValidator('json', SigningBasketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId',
    tbValidator('param', Type.Object({ basketId: BasketIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/signing-baskets/:basketId',
    tbValidator('param', Type.Object({ basketId: BasketIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId/authorisations',
    tbValidator('param', Type.Object({ basketId: BasketIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signing-baskets/:basketId/authorisations',
    tbValidator('param', Type.Object({ basketId: BasketIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-id': Type.Optional(Type.String()),
        'psu-id-type': Type.Optional(Type.String()),
        'psu-corporate-id': Type.Optional(Type.String()),
        'psu-corporate-id-type': Type.Optional(Type.String()),
        'tpp-redirect-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'tpp-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-nok-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-notification-uri': Type.Optional(Type.String()),
        'tpp-notification-content-preferred': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Any(),
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId/authorisations/:authorisationId',
    tbValidator(
      'param',
      Type.Object({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/signing-baskets/:basketId/authorisations/:authorisationId',
    tbValidator(
      'param',
      Type.Object({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-id': Type.Optional(Type.String()),
        'psu-id-type': Type.Optional(Type.String()),
        'psu-corporate-id': Type.Optional(Type.String()),
        'psu-corporate-id-type': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Any(),
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
        AuthorisationConfirmationSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId/status',
    tbValidator('param', Type.Object({ basketId: BasketIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-id': Type.Optional(Type.String()),
        'psu-id-type': Type.Optional(Type.String()),
        'psu-corporate-id': Type.Optional(Type.String()),
        'psu-corporate-id-type': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:payment-service/:payment-product',
    tbValidator(
      'param',
      Type.Object({
        'payment-service': Type.Union([
          Type.Literal('payments'),
          Type.Literal('bulk-payments'),
          Type.Literal('periodic-payments'),
        ]),
        'payment-product': Type.Union([
          Type.Literal('domestic-swiss-credit-transfers-isr'),
          Type.Literal('domestic-swiss-credit-transfers'),
          Type.Literal('domestic-swiss-credit-transfers-qr'),
          Type.Literal('domestic-swiss-foreign-credit-transfers'),
          Type.Literal('swiss-sepa-credit-transfers'),
          Type.Literal('swiss-cross-border-credit-transfers'),
          Type.Literal('pain.001-sepa-credit-transfers'),
          Type.Literal('pain.001-cross-border-credit-transfers'),
          Type.Literal('pain.001-swiss-six-credit-transfers'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-id': Type.Optional(Type.String()),
        'psu-id-type': Type.Optional(Type.String()),
        'psu-corporate-id': Type.Optional(Type.String()),
        'psu-corporate-id-type': Type.Optional(Type.String()),
        'consent-id': Type.Optional(ConsentIdSchema),
        'psu-ip-address': Type.String({ format: 'ipv4' }),
        'tpp-redirect-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'tpp-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-nok-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-explicit-authorisation-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'tpp-rejection-nofunds-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'tpp-brand-logging-information': Type.Optional(Type.String()),
        'tpp-notification-uri': Type.Optional(Type.String()),
        'tpp-notification-content-preferred': Type.Optional(Type.String()),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        PaymentInitiationJsonSchema,
        PeriodicPaymentInitiationJsonSchema,
        BulkPaymentInitiationJsonSchema,
      ]),
    ),
    tbValidator('form', PeriodicPaymentInitiationMultipartBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId',
    tbValidator(
      'param',
      Type.Object({
        'payment-service': Type.Union([
          Type.Literal('payments'),
          Type.Literal('bulk-payments'),
          Type.Literal('periodic-payments'),
        ]),
        'payment-product': Type.Union([
          Type.Literal('domestic-swiss-credit-transfers-isr'),
          Type.Literal('domestic-swiss-credit-transfers'),
          Type.Literal('domestic-swiss-credit-transfers-qr'),
          Type.Literal('domestic-swiss-foreign-credit-transfers'),
          Type.Literal('swiss-sepa-credit-transfers'),
          Type.Literal('swiss-cross-border-credit-transfers'),
          Type.Literal('pain.001-sepa-credit-transfers'),
          Type.Literal('pain.001-cross-border-credit-transfers'),
          Type.Literal('pain.001-swiss-six-credit-transfers'),
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:payment-service/:payment-product/:paymentId',
    tbValidator(
      'param',
      Type.Object({
        'payment-service': Type.Union([
          Type.Literal('payments'),
          Type.Literal('bulk-payments'),
          Type.Literal('periodic-payments'),
        ]),
        'payment-product': Type.Union([
          Type.Literal('domestic-swiss-credit-transfers-isr'),
          Type.Literal('domestic-swiss-credit-transfers'),
          Type.Literal('domestic-swiss-credit-transfers-qr'),
          Type.Literal('domestic-swiss-foreign-credit-transfers'),
          Type.Literal('swiss-sepa-credit-transfers'),
          Type.Literal('swiss-cross-border-credit-transfers'),
          Type.Literal('pain.001-sepa-credit-transfers'),
          Type.Literal('pain.001-cross-border-credit-transfers'),
          Type.Literal('pain.001-swiss-six-credit-transfers'),
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'tpp-redirect-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'tpp-nok-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-explicit-authorisation-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations',
    tbValidator(
      'param',
      Type.Object({
        'payment-service': Type.Union([
          Type.Literal('payments'),
          Type.Literal('bulk-payments'),
          Type.Literal('periodic-payments'),
        ]),
        'payment-product': Type.Union([
          Type.Literal('domestic-swiss-credit-transfers-isr'),
          Type.Literal('domestic-swiss-credit-transfers'),
          Type.Literal('domestic-swiss-credit-transfers-qr'),
          Type.Literal('domestic-swiss-foreign-credit-transfers'),
          Type.Literal('swiss-sepa-credit-transfers'),
          Type.Literal('swiss-cross-border-credit-transfers'),
          Type.Literal('pain.001-sepa-credit-transfers'),
          Type.Literal('pain.001-cross-border-credit-transfers'),
          Type.Literal('pain.001-swiss-six-credit-transfers'),
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations',
    tbValidator(
      'param',
      Type.Object({
        'payment-service': Type.Union([
          Type.Literal('payments'),
          Type.Literal('bulk-payments'),
          Type.Literal('periodic-payments'),
        ]),
        'payment-product': Type.Union([
          Type.Literal('domestic-swiss-credit-transfers-isr'),
          Type.Literal('domestic-swiss-credit-transfers'),
          Type.Literal('domestic-swiss-credit-transfers-qr'),
          Type.Literal('domestic-swiss-foreign-credit-transfers'),
          Type.Literal('swiss-sepa-credit-transfers'),
          Type.Literal('swiss-cross-border-credit-transfers'),
          Type.Literal('pain.001-sepa-credit-transfers'),
          Type.Literal('pain.001-cross-border-credit-transfers'),
          Type.Literal('pain.001-swiss-six-credit-transfers'),
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        'psu-id': Type.Optional(Type.String()),
        'psu-id-type': Type.Optional(Type.String()),
        'psu-corporate-id': Type.Optional(Type.String()),
        'psu-corporate-id-type': Type.Optional(Type.String()),
        'tpp-redirect-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'tpp-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-nok-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-notification-uri': Type.Optional(Type.String()),
        'tpp-notification-content-preferred': Type.Optional(Type.String()),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Any(),
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations/:authorisationId',
    tbValidator(
      'param',
      Type.Object({
        'payment-service': Type.Union([
          Type.Literal('payments'),
          Type.Literal('bulk-payments'),
          Type.Literal('periodic-payments'),
        ]),
        'payment-product': Type.Union([
          Type.Literal('domestic-swiss-credit-transfers-isr'),
          Type.Literal('domestic-swiss-credit-transfers'),
          Type.Literal('domestic-swiss-credit-transfers-qr'),
          Type.Literal('domestic-swiss-foreign-credit-transfers'),
          Type.Literal('swiss-sepa-credit-transfers'),
          Type.Literal('swiss-cross-border-credit-transfers'),
          Type.Literal('pain.001-sepa-credit-transfers'),
          Type.Literal('pain.001-cross-border-credit-transfers'),
          Type.Literal('pain.001-swiss-six-credit-transfers'),
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations/:authorisationId',
    tbValidator(
      'param',
      Type.Object({
        'payment-service': Type.Union([
          Type.Literal('payments'),
          Type.Literal('bulk-payments'),
          Type.Literal('periodic-payments'),
        ]),
        'payment-product': Type.Union([
          Type.Literal('domestic-swiss-credit-transfers-isr'),
          Type.Literal('domestic-swiss-credit-transfers'),
          Type.Literal('domestic-swiss-credit-transfers-qr'),
          Type.Literal('domestic-swiss-foreign-credit-transfers'),
          Type.Literal('swiss-sepa-credit-transfers'),
          Type.Literal('swiss-cross-border-credit-transfers'),
          Type.Literal('pain.001-sepa-credit-transfers'),
          Type.Literal('pain.001-cross-border-credit-transfers'),
          Type.Literal('pain.001-swiss-six-credit-transfers'),
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-id': Type.Optional(Type.String()),
        'psu-id-type': Type.Optional(Type.String()),
        'psu-corporate-id': Type.Optional(Type.String()),
        'psu-corporate-id-type': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Any(),
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
        AuthorisationConfirmationSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations',
    tbValidator(
      'param',
      Type.Object({
        'payment-service': Type.Union([
          Type.Literal('payments'),
          Type.Literal('bulk-payments'),
          Type.Literal('periodic-payments'),
        ]),
        'payment-product': Type.Union([
          Type.Literal('domestic-swiss-credit-transfers-isr'),
          Type.Literal('domestic-swiss-credit-transfers'),
          Type.Literal('domestic-swiss-credit-transfers-qr'),
          Type.Literal('domestic-swiss-foreign-credit-transfers'),
          Type.Literal('swiss-sepa-credit-transfers'),
          Type.Literal('swiss-cross-border-credit-transfers'),
          Type.Literal('pain.001-sepa-credit-transfers'),
          Type.Literal('pain.001-cross-border-credit-transfers'),
          Type.Literal('pain.001-swiss-six-credit-transfers'),
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations',
    tbValidator(
      'param',
      Type.Object({
        'payment-service': Type.Union([
          Type.Literal('payments'),
          Type.Literal('bulk-payments'),
          Type.Literal('periodic-payments'),
        ]),
        'payment-product': Type.Union([
          Type.Literal('domestic-swiss-credit-transfers-isr'),
          Type.Literal('domestic-swiss-credit-transfers'),
          Type.Literal('domestic-swiss-credit-transfers-qr'),
          Type.Literal('domestic-swiss-foreign-credit-transfers'),
          Type.Literal('swiss-sepa-credit-transfers'),
          Type.Literal('swiss-cross-border-credit-transfers'),
          Type.Literal('pain.001-sepa-credit-transfers'),
          Type.Literal('pain.001-cross-border-credit-transfers'),
          Type.Literal('pain.001-swiss-six-credit-transfers'),
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-id': Type.Optional(Type.String()),
        'psu-id-type': Type.Optional(Type.String()),
        'psu-corporate-id': Type.Optional(Type.String()),
        'psu-corporate-id-type': Type.Optional(Type.String()),
        'tpp-redirect-preferred': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'tpp-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-nok-redirect-uri': Type.Optional(Type.String({ format: 'uri' })),
        'tpp-notification-uri': Type.Optional(Type.String()),
        'tpp-notification-content-preferred': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Any(),
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations/:authorisationId',
    tbValidator(
      'param',
      Type.Object({
        'payment-service': Type.Union([
          Type.Literal('payments'),
          Type.Literal('bulk-payments'),
          Type.Literal('periodic-payments'),
        ]),
        'payment-product': Type.Union([
          Type.Literal('domestic-swiss-credit-transfers-isr'),
          Type.Literal('domestic-swiss-credit-transfers'),
          Type.Literal('domestic-swiss-credit-transfers-qr'),
          Type.Literal('domestic-swiss-foreign-credit-transfers'),
          Type.Literal('swiss-sepa-credit-transfers'),
          Type.Literal('swiss-cross-border-credit-transfers'),
          Type.Literal('pain.001-sepa-credit-transfers'),
          Type.Literal('pain.001-cross-border-credit-transfers'),
          Type.Literal('pain.001-swiss-six-credit-transfers'),
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations/:authorisationId',
    tbValidator(
      'param',
      Type.Object({
        'payment-service': Type.Union([
          Type.Literal('payments'),
          Type.Literal('bulk-payments'),
          Type.Literal('periodic-payments'),
        ]),
        'payment-product': Type.Union([
          Type.Literal('domestic-swiss-credit-transfers-isr'),
          Type.Literal('domestic-swiss-credit-transfers'),
          Type.Literal('domestic-swiss-credit-transfers-qr'),
          Type.Literal('domestic-swiss-foreign-credit-transfers'),
          Type.Literal('swiss-sepa-credit-transfers'),
          Type.Literal('swiss-cross-border-credit-transfers'),
          Type.Literal('pain.001-sepa-credit-transfers'),
          Type.Literal('pain.001-cross-border-credit-transfers'),
          Type.Literal('pain.001-swiss-six-credit-transfers'),
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-id': Type.Optional(Type.String()),
        'psu-id-type': Type.Optional(Type.String()),
        'psu-corporate-id': Type.Optional(Type.String()),
        'psu-corporate-id-type': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Any(),
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
        AuthorisationConfirmationSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/status',
    tbValidator(
      'param',
      Type.Object({
        'payment-service': Type.Union([
          Type.Literal('payments'),
          Type.Literal('bulk-payments'),
          Type.Literal('periodic-payments'),
        ]),
        'payment-product': Type.Union([
          Type.Literal('domestic-swiss-credit-transfers-isr'),
          Type.Literal('domestic-swiss-credit-transfers'),
          Type.Literal('domestic-swiss-credit-transfers-qr'),
          Type.Literal('domestic-swiss-foreign-credit-transfers'),
          Type.Literal('swiss-sepa-credit-transfers'),
          Type.Literal('swiss-cross-border-credit-transfers'),
          Type.Literal('pain.001-sepa-credit-transfers'),
          Type.Literal('pain.001-cross-border-credit-transfers'),
          Type.Literal('pain.001-swiss-six-credit-transfers'),
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.String(),
        digest: Type.Optional(Type.String()),
        signature: Type.Optional(Type.String()),
        'tpp-signature-certificate': Type.Optional(Type.String()),
        'psu-ip-address': Type.Optional(Type.String({ format: 'ipv4' })),
        'psu-ip-port': Type.Optional(Type.String()),
        'psu-accept': Type.Optional(Type.String()),
        'psu-accept-charset': Type.Optional(Type.String()),
        'psu-accept-encoding': Type.Optional(Type.String()),
        'psu-accept-language': Type.Optional(Type.String()),
        'psu-user-agent': Type.Optional(Type.String()),
        'psu-http-method': Type.Optional(
          Type.Union([
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
            Type.Literal('PATCH'),
            Type.Literal('DELETE'),
          ]),
        ),
        'psu-device-id': Type.Optional(Type.String()),
        'psu-geo-location': Type.Optional(
          Type.String({ pattern: 'GEO:-?[0-9]{1,2}\\.[0-9]{6};-?[0-9]{1,3}\\.[0-9]{6}' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
