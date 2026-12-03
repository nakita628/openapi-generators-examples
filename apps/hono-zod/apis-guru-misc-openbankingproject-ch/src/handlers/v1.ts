import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  PaymentInitiationCrossBorderPain001Schema,
  PaymentInitiationSctInstPain001Schema,
  PaymentInitiationSctPain001Schema,
  PaymentInitiationSwissSixPain001Schema,
  PaymentInitiationTarget2Pain001Schema,
  PaymentInitiationJsonSchema,
  PeriodicPaymentInitiationJsonSchema,
  PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema,
  SelectPsuAuthenticationMethodSchema,
  SigningBasketSchema,
  TransactionAuthorisationSchema,
  TransactionIdSchema,
  UpdatePsuAuthenticationSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    sValidator('query', z.object({ withBalance: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'consent-id': ConsentIdSchema,
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id',
    sValidator('param', z.object({ 'account-id': AccountIdSchema })),
    sValidator('query', z.object({ withBalance: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'consent-id': ConsentIdSchema,
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id/balances',
    sValidator('param', z.object({ 'account-id': AccountIdSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'consent-id': ConsentIdSchema,
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id/transactions',
    sValidator('param', z.object({ 'account-id': AccountIdSchema })),
    sValidator(
      'query',
      z.object({
        dateFrom: z.iso.date().exactOptional(),
        dateTo: z.iso.date().exactOptional(),
        entryReferenceFrom: z.string().exactOptional(),
        bookingStatus: z.enum(['information', 'booked', 'pending', 'both']),
        deltaList: z.stringbool().exactOptional(),
        withBalance: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'consent-id': ConsentIdSchema,
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id/transactions/:transactionId',
    sValidator(
      'param',
      z.object({ 'account-id': AccountIdSchema, transactionId: TransactionIdSchema }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'consent-id': ConsentIdSchema,
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/consents',
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-id': z.string().exactOptional(),
        'psu-id-type': z.string().exactOptional(),
        'psu-corporate-id': z.string().exactOptional(),
        'psu-corporate-id-type': z.string().exactOptional(),
        'tpp-redirect-preferred': z.stringbool().exactOptional(),
        'tpp-redirect-uri': z.url().exactOptional(),
        'tpp-nok-redirect-uri': z.url().exactOptional(),
        'tpp-explicit-authorisation-preferred': z.stringbool().exactOptional(),
        'tpp-brand-logging-information': z.string().exactOptional(),
        'tpp-notification-uri': z.string().exactOptional(),
        'tpp-notification-content-preferred': z.string().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-ip-address': z.ipv4(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    sValidator('json', ConsentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId',
    sValidator('param', z.object({ consentId: ConsentIdSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/consents/:consentId',
    sValidator('param', z.object({ consentId: ConsentIdSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId/authorisations',
    sValidator('param', z.object({ consentId: ConsentIdSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/consents/:consentId/authorisations',
    sValidator('param', z.object({ consentId: ConsentIdSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-id': z.string().exactOptional(),
        'psu-id-type': z.string().exactOptional(),
        'psu-corporate-id': z.string().exactOptional(),
        'psu-corporate-id-type': z.string().exactOptional(),
        'tpp-redirect-preferred': z.stringbool().exactOptional(),
        'tpp-redirect-uri': z.url().exactOptional(),
        'tpp-nok-redirect-uri': z.url().exactOptional(),
        'tpp-notification-uri': z.string().exactOptional(),
        'tpp-notification-content-preferred': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.any(),
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId/authorisations/:authorisationId',
    sValidator(
      'param',
      z.object({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/consents/:consentId/authorisations/:authorisationId',
    sValidator(
      'param',
      z.object({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-id': z.string().exactOptional(),
        'psu-id-type': z.string().exactOptional(),
        'psu-corporate-id': z.string().exactOptional(),
        'psu-corporate-id-type': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.any(),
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
    sValidator('param', z.object({ consentId: ConsentIdSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/funds-confirmations',
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        authorization: AuthorizationSchema.exactOptional(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ConfirmationOfFundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signing-baskets',
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-id': z.string().exactOptional(),
        'psu-id-type': z.string().exactOptional(),
        'psu-corporate-id': z.string().exactOptional(),
        'psu-corporate-id-type': z.string().exactOptional(),
        'consent-id': ConsentIdSchema.exactOptional(),
        'psu-ip-address': z.ipv4(),
        'tpp-redirect-preferred': z.stringbool().exactOptional(),
        'tpp-redirect-uri': z.url().exactOptional(),
        'tpp-nok-redirect-uri': z.url().exactOptional(),
        'tpp-explicit-authorisation-preferred': z.stringbool().exactOptional(),
        'tpp-notification-uri': z.string().exactOptional(),
        'tpp-notification-content-preferred': z.string().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    sValidator('json', SigningBasketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId',
    sValidator('param', z.object({ basketId: BasketIdSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/signing-baskets/:basketId',
    sValidator('param', z.object({ basketId: BasketIdSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId/authorisations',
    sValidator('param', z.object({ basketId: BasketIdSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signing-baskets/:basketId/authorisations',
    sValidator('param', z.object({ basketId: BasketIdSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-id': z.string().exactOptional(),
        'psu-id-type': z.string().exactOptional(),
        'psu-corporate-id': z.string().exactOptional(),
        'psu-corporate-id-type': z.string().exactOptional(),
        'tpp-redirect-preferred': z.stringbool().exactOptional(),
        'tpp-redirect-uri': z.url().exactOptional(),
        'tpp-nok-redirect-uri': z.url().exactOptional(),
        'tpp-notification-uri': z.string().exactOptional(),
        'tpp-notification-content-preferred': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.any(),
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId/authorisations/:authorisationId',
    sValidator(
      'param',
      z.object({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/signing-baskets/:basketId/authorisations/:authorisationId',
    sValidator(
      'param',
      z.object({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-id': z.string().exactOptional(),
        'psu-id-type': z.string().exactOptional(),
        'psu-corporate-id': z.string().exactOptional(),
        'psu-corporate-id-type': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.any(),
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
    sValidator('param', z.object({ basketId: BasketIdSchema })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-id': z.string().exactOptional(),
        'psu-id-type': z.string().exactOptional(),
        'psu-corporate-id': z.string().exactOptional(),
        'psu-corporate-id-type': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:payment-service/:payment-product',
    sValidator(
      'param',
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-id': z.string().exactOptional(),
        'psu-id-type': z.string().exactOptional(),
        'psu-corporate-id': z.string().exactOptional(),
        'psu-corporate-id-type': z.string().exactOptional(),
        'consent-id': ConsentIdSchema.exactOptional(),
        'psu-ip-address': z.ipv4(),
        'tpp-redirect-preferred': z.stringbool().exactOptional(),
        'tpp-redirect-uri': z.url().exactOptional(),
        'tpp-nok-redirect-uri': z.url().exactOptional(),
        'tpp-explicit-authorisation-preferred': z.stringbool().exactOptional(),
        'tpp-rejection-nofunds-preferred': z.stringbool().exactOptional(),
        'tpp-brand-logging-information': z.string().exactOptional(),
        'tpp-notification-uri': z.string().exactOptional(),
        'tpp-notification-content-preferred': z.string().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        PaymentInitiationJsonSchema,
        PeriodicPaymentInitiationJsonSchema,
        BulkPaymentInitiationJsonSchema,
      ]),
    ),
    sValidator(
      'form',
      z
        .object({
          json_standingorderType:
            PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema.exactOptional(),
          xml_sct: z
            .union([
              PaymentInitiationSctPain001Schema,
              PaymentInitiationSctInstPain001Schema,
              PaymentInitiationTarget2Pain001Schema,
              PaymentInitiationCrossBorderPain001Schema,
              PaymentInitiationSwissSixPain001Schema,
            ])
            .exactOptional(),
        })
        .meta({
          description:
            'The multipart message definition for the initiation of a periodic payment initiation \nwhere the information of the payment is contained in a pain.001 message (Part 1) and \nthe additional informations related to the periodic payment is an additional JSON message (Part 2).\n',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId',
    sValidator(
      'param',
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:payment-service/:payment-product/:paymentId',
    sValidator(
      'param',
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'tpp-redirect-preferred': z.stringbool().exactOptional(),
        'tpp-nok-redirect-uri': z.url().exactOptional(),
        'tpp-redirect-uri': z.url().exactOptional(),
        'tpp-explicit-authorisation-preferred': z.stringbool().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations',
    sValidator(
      'param',
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations',
    sValidator(
      'param',
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        'psu-id': z.string().exactOptional(),
        'psu-id-type': z.string().exactOptional(),
        'psu-corporate-id': z.string().exactOptional(),
        'psu-corporate-id-type': z.string().exactOptional(),
        'tpp-redirect-preferred': z.stringbool().exactOptional(),
        'tpp-redirect-uri': z.url().exactOptional(),
        'tpp-nok-redirect-uri': z.url().exactOptional(),
        'tpp-notification-uri': z.string().exactOptional(),
        'tpp-notification-content-preferred': z.string().exactOptional(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.any(),
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations/:authorisationId',
    sValidator(
      'param',
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations/:authorisationId',
    sValidator(
      'param',
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-id': z.string().exactOptional(),
        'psu-id-type': z.string().exactOptional(),
        'psu-corporate-id': z.string().exactOptional(),
        'psu-corporate-id-type': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.any(),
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
    sValidator(
      'param',
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations',
    sValidator(
      'param',
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-id': z.string().exactOptional(),
        'psu-id-type': z.string().exactOptional(),
        'psu-corporate-id': z.string().exactOptional(),
        'psu-corporate-id-type': z.string().exactOptional(),
        'tpp-redirect-preferred': z.stringbool().exactOptional(),
        'tpp-redirect-uri': z.url().exactOptional(),
        'tpp-nok-redirect-uri': z.url().exactOptional(),
        'tpp-notification-uri': z.string().exactOptional(),
        'tpp-notification-content-preferred': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.any(),
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations/:authorisationId',
    sValidator(
      'param',
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations/:authorisationId',
    sValidator(
      'param',
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-id': z.string().exactOptional(),
        'psu-id-type': z.string().exactOptional(),
        'psu-corporate-id': z.string().exactOptional(),
        'psu-corporate-id-type': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.any(),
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
    sValidator(
      'param',
      z.object({
        'payment-service': z.enum(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': z.enum([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string(),
        digest: z.string().exactOptional(),
        signature: z.string().exactOptional(),
        'tpp-signature-certificate': z.string().exactOptional(),
        'psu-ip-address': z.ipv4().exactOptional(),
        'psu-ip-port': z.string().exactOptional(),
        'psu-accept': z.string().exactOptional(),
        'psu-accept-charset': z.string().exactOptional(),
        'psu-accept-encoding': z.string().exactOptional(),
        'psu-accept-language': z.string().exactOptional(),
        'psu-user-agent': z.string().exactOptional(),
        'psu-http-method': z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        'psu-device-id': z.string().exactOptional(),
        'psu-geo-location': z
          .string()
          .regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
