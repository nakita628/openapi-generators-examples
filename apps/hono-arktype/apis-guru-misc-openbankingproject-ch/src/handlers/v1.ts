import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator(
      'query',
      type({
        'withBalance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'consent-id': ConsentIdSchema,
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id',
    sValidator('param', type({ 'account-id': AccountIdSchema })),
    sValidator(
      'query',
      type({
        'withBalance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'consent-id': ConsentIdSchema,
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id/balances',
    sValidator('param', type({ 'account-id': AccountIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'consent-id': ConsentIdSchema,
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id/transactions',
    sValidator('param', type({ 'account-id': AccountIdSchema })),
    sValidator(
      'query',
      type({
        'dateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'dateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'entryReferenceFrom?': 'string',
        bookingStatus: "'information' | 'booked' | 'pending' | 'both'",
        'deltaList?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'withBalance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'consent-id': ConsentIdSchema,
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id/transactions/:transactionId',
    sValidator(
      'param',
      type({ 'account-id': AccountIdSchema, transactionId: TransactionIdSchema }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'consent-id': ConsentIdSchema,
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/consents',
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'tpp-redirect-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-redirect-uri?': 'string.url',
        'tpp-nok-redirect-uri?': 'string.url',
        'tpp-explicit-authorisation-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-brand-logging-information?': 'string',
        'tpp-notification-uri?': 'string',
        'tpp-notification-content-preferred?': 'string',
        'psu-ip-port?': 'string',
        'psu-ip-address': 'string.ip.v4',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    sValidator('json', ConsentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId',
    sValidator('param', type({ consentId: ConsentIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/consents/:consentId',
    sValidator('param', type({ consentId: ConsentIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId/authorisations',
    sValidator('param', type({ consentId: ConsentIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/consents/:consentId/authorisations',
    sValidator('param', type({ consentId: ConsentIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'tpp-redirect-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-redirect-uri?': 'string.url',
        'tpp-nok-redirect-uri?': 'string.url',
        'tpp-notification-uri?': 'string',
        'tpp-notification-content-preferred?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    sValidator(
      'json',
      type(
        type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
          SelectPsuAuthenticationMethodSchema,
        ),
      ).or(TransactionAuthorisationSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId/authorisations/:authorisationId',
    sValidator(
      'param',
      type({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/consents/:consentId/authorisations/:authorisationId',
    sValidator(
      'param',
      type({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    sValidator(
      'json',
      type(
        type(
          type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
            SelectPsuAuthenticationMethodSchema,
          ),
        ).or(TransactionAuthorisationSchema),
      ).or(AuthorisationConfirmationSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId/status',
    sValidator('param', type({ consentId: ConsentIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/funds-confirmations',
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'authorization?': AuthorizationSchema,
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
      }),
    ),
    sValidator('json', ConfirmationOfFundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signing-baskets',
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'consent-id?': ConsentIdSchema,
        'psu-ip-address': 'string.ip.v4',
        'tpp-redirect-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-redirect-uri?': 'string.url',
        'tpp-nok-redirect-uri?': 'string.url',
        'tpp-explicit-authorisation-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-notification-uri?': 'string',
        'tpp-notification-content-preferred?': 'string',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    sValidator('json', SigningBasketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId',
    sValidator('param', type({ basketId: BasketIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/signing-baskets/:basketId',
    sValidator('param', type({ basketId: BasketIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId/authorisations',
    sValidator('param', type({ basketId: BasketIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signing-baskets/:basketId/authorisations',
    sValidator('param', type({ basketId: BasketIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'tpp-redirect-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-redirect-uri?': 'string.url',
        'tpp-nok-redirect-uri?': 'string.url',
        'tpp-notification-uri?': 'string',
        'tpp-notification-content-preferred?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    sValidator(
      'json',
      type(
        type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
          SelectPsuAuthenticationMethodSchema,
        ),
      ).or(TransactionAuthorisationSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId/authorisations/:authorisationId',
    sValidator('param', type({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/signing-baskets/:basketId/authorisations/:authorisationId',
    sValidator('param', type({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    sValidator(
      'json',
      type(
        type(
          type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
            SelectPsuAuthenticationMethodSchema,
          ),
        ).or(TransactionAuthorisationSchema),
      ).or(AuthorisationConfirmationSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId/status',
    sValidator('param', type({ basketId: BasketIdSchema })),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:payment-service/:payment-product',
    sValidator(
      'param',
      type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'consent-id?': ConsentIdSchema,
        'psu-ip-address': 'string.ip.v4',
        'tpp-redirect-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-redirect-uri?': 'string.url',
        'tpp-nok-redirect-uri?': 'string.url',
        'tpp-explicit-authorisation-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-rejection-nofunds-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-brand-logging-information?': 'string',
        'tpp-notification-uri?': 'string',
        'tpp-notification-content-preferred?': 'string',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    sValidator(
      'json',
      type(type(PaymentInitiationJsonSchema).or(PeriodicPaymentInitiationJsonSchema)).or(
        BulkPaymentInitiationJsonSchema,
      ),
    ),
    sValidator('form', PeriodicPaymentInitiationMultipartBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId',
    sValidator(
      'param',
      type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:payment-service/:payment-product/:paymentId',
    sValidator(
      'param',
      type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'tpp-redirect-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-nok-redirect-uri?': 'string.url',
        'tpp-redirect-uri?': 'string.url',
        'tpp-explicit-authorisation-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations',
    sValidator(
      'param',
      type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations',
    sValidator(
      'param',
      type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'tpp-redirect-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-redirect-uri?': 'string.url',
        'tpp-nok-redirect-uri?': 'string.url',
        'tpp-notification-uri?': 'string',
        'tpp-notification-content-preferred?': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    sValidator(
      'json',
      type(
        type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
          SelectPsuAuthenticationMethodSchema,
        ),
      ).or(TransactionAuthorisationSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations/:authorisationId',
    sValidator(
      'param',
      type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations/:authorisationId',
    sValidator(
      'param',
      type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    sValidator(
      'json',
      type(
        type(
          type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
            SelectPsuAuthenticationMethodSchema,
          ),
        ).or(TransactionAuthorisationSchema),
      ).or(AuthorisationConfirmationSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations',
    sValidator(
      'param',
      type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations',
    sValidator(
      'param',
      type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'tpp-redirect-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-redirect-uri?': 'string.url',
        'tpp-nok-redirect-uri?': 'string.url',
        'tpp-notification-uri?': 'string',
        'tpp-notification-content-preferred?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    sValidator(
      'json',
      type(
        type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
          SelectPsuAuthenticationMethodSchema,
        ),
      ).or(TransactionAuthorisationSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations/:authorisationId',
    sValidator(
      'param',
      type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations/:authorisationId',
    sValidator(
      'param',
      type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    sValidator(
      'json',
      type(
        type(
          type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
            SelectPsuAuthenticationMethodSchema,
          ),
        ).or(TransactionAuthorisationSchema),
      ).or(AuthorisationConfirmationSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/status',
    sValidator(
      'param',
      type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
