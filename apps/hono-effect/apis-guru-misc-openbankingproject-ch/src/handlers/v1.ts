import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withBalance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'consent-id': ConsentIdSchema,
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'account-id': AccountIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withBalance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'consent-id': ConsentIdSchema,
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id/balances',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'account-id': AccountIdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'consent-id': ConsentIdSchema,
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'account-id': AccountIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          dateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          entryReferenceFrom: Schema.optionalKey(Schema.String),
          bookingStatus: Schema.Literals(['information', 'booked', 'pending', 'both']),
          deltaList: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          withBalance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'consent-id': ConsentIdSchema,
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account-id/transactions/:transactionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'account-id': AccountIdSchema, transactionId: TransactionIdSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'consent-id': ConsentIdSchema,
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/consents',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-id': Schema.optionalKey(Schema.String),
          'psu-id-type': Schema.optionalKey(Schema.String),
          'psu-corporate-id': Schema.optionalKey(Schema.String),
          'psu-corporate-id-type': Schema.optionalKey(Schema.String),
          'tpp-redirect-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'tpp-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-nok-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-explicit-authorisation-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'tpp-brand-logging-information': Schema.optionalKey(Schema.String),
          'tpp-notification-uri': Schema.optionalKey(Schema.String),
          'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsentsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/consents/:consentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId/authorisations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/consents/:consentId/authorisations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-id': Schema.optionalKey(Schema.String),
          'psu-id-type': Schema.optionalKey(Schema.String),
          'psu-corporate-id': Schema.optionalKey(Schema.String),
          'psu-corporate-id-type': Schema.optionalKey(Schema.String),
          'tpp-redirect-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'tpp-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-nok-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-notification-uri': Schema.optionalKey(Schema.String),
          'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Unknown,
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId/authorisations/:authorisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/consents/:consentId/authorisations/:authorisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-id': Schema.optionalKey(Schema.String),
          'psu-id-type': Schema.optionalKey(Schema.String),
          'psu-corporate-id': Schema.optionalKey(Schema.String),
          'psu-corporate-id-type': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Unknown,
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
          AuthorisationConfirmationSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/funds-confirmations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          authorization: Schema.optionalKey(AuthorizationSchema),
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConfirmationOfFundsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signing-baskets',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-id': Schema.optionalKey(Schema.String),
          'psu-id-type': Schema.optionalKey(Schema.String),
          'psu-corporate-id': Schema.optionalKey(Schema.String),
          'psu-corporate-id-type': Schema.optionalKey(Schema.String),
          'consent-id': Schema.optionalKey(ConsentIdSchema),
          'psu-ip-address': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
          'tpp-redirect-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'tpp-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-nok-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-explicit-authorisation-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'tpp-notification-uri': Schema.optionalKey(Schema.String),
          'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SigningBasketSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/signing-baskets/:basketId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId/authorisations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signing-baskets/:basketId/authorisations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-id': Schema.optionalKey(Schema.String),
          'psu-id-type': Schema.optionalKey(Schema.String),
          'psu-corporate-id': Schema.optionalKey(Schema.String),
          'psu-corporate-id-type': Schema.optionalKey(Schema.String),
          'tpp-redirect-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'tpp-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-nok-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-notification-uri': Schema.optionalKey(Schema.String),
          'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Unknown,
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId/authorisations/:authorisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/signing-baskets/:basketId/authorisations/:authorisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-id': Schema.optionalKey(Schema.String),
          'psu-id-type': Schema.optionalKey(Schema.String),
          'psu-corporate-id': Schema.optionalKey(Schema.String),
          'psu-corporate-id-type': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Unknown,
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
          AuthorisationConfirmationSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-id': Schema.optionalKey(Schema.String),
          'psu-id-type': Schema.optionalKey(Schema.String),
          'psu-corporate-id': Schema.optionalKey(Schema.String),
          'psu-corporate-id-type': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:payment-service/:payment-product',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-id': Schema.optionalKey(Schema.String),
          'psu-id-type': Schema.optionalKey(Schema.String),
          'psu-corporate-id': Schema.optionalKey(Schema.String),
          'psu-corporate-id-type': Schema.optionalKey(Schema.String),
          'consent-id': Schema.optionalKey(ConsentIdSchema),
          'psu-ip-address': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
          'tpp-redirect-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'tpp-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-nok-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-explicit-authorisation-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'tpp-rejection-nofunds-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'tpp-brand-logging-information': Schema.optionalKey(Schema.String),
          'tpp-notification-uri': Schema.optionalKey(Schema.String),
          'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          PaymentInitiationJsonSchema,
          PeriodicPaymentInitiationJsonSchema,
          BulkPaymentInitiationJsonSchema,
        ]),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(PeriodicPaymentInitiationMultipartBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:payment-service/:payment-product/:paymentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'tpp-redirect-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'tpp-nok-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-explicit-authorisation-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          'psu-id': Schema.optionalKey(Schema.String),
          'psu-id-type': Schema.optionalKey(Schema.String),
          'psu-corporate-id': Schema.optionalKey(Schema.String),
          'psu-corporate-id-type': Schema.optionalKey(Schema.String),
          'tpp-redirect-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'tpp-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-nok-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-notification-uri': Schema.optionalKey(Schema.String),
          'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Unknown,
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations/:authorisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:payment-service/:payment-product/:paymentId/authorisations/:authorisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-id': Schema.optionalKey(Schema.String),
          'psu-id-type': Schema.optionalKey(Schema.String),
          'psu-corporate-id': Schema.optionalKey(Schema.String),
          'psu-corporate-id-type': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Unknown,
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
          AuthorisationConfirmationSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-id': Schema.optionalKey(Schema.String),
          'psu-id-type': Schema.optionalKey(Schema.String),
          'psu-corporate-id': Schema.optionalKey(Schema.String),
          'psu-corporate-id-type': Schema.optionalKey(Schema.String),
          'tpp-redirect-preferred': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'tpp-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-nok-redirect-uri': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          'tpp-notification-uri': Schema.optionalKey(Schema.String),
          'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Unknown,
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations/:authorisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:payment-service/:payment-product/:paymentId/cancellation-authorisations/:authorisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-id': Schema.optionalKey(Schema.String),
          'psu-id-type': Schema.optionalKey(Schema.String),
          'psu-corporate-id': Schema.optionalKey(Schema.String),
          'psu-corporate-id-type': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Unknown,
          UpdatePsuAuthenticationSchema,
          SelectPsuAuthenticationMethodSchema,
          TransactionAuthorisationSchema,
          AuthorisationConfirmationSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
          'payment-product': Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.String,
          digest: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
          'tpp-signature-certificate': Schema.optionalKey(Schema.String),
          'psu-ip-address': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ),
          'psu-ip-port': Schema.optionalKey(Schema.String),
          'psu-accept': Schema.optionalKey(Schema.String),
          'psu-accept-charset': Schema.optionalKey(Schema.String),
          'psu-accept-encoding': Schema.optionalKey(Schema.String),
          'psu-accept-language': Schema.optionalKey(Schema.String),
          'psu-user-agent': Schema.optionalKey(Schema.String),
          'psu-http-method': Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          'psu-device-id': Schema.optionalKey(Schema.String),
          'psu-geo-location': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
