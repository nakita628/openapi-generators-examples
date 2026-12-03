import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
  BADREQUEST400AISResponse,
  BADREQUEST400PIISResponse,
  BADREQUEST400PISResponse,
  BADREQUEST400SBSResponse,
  CONFLICT409AISResponse,
  CONFLICT409PIISResponse,
  CONFLICT409PISResponse,
  CONFLICT409SBSResponse,
  CREATED201ConsentsResponse,
  CREATED201PaymentInitiationResponse,
  CREATED201SigningBasketResponse,
  CREATED201StartScaProcessResponse,
  FORBIDDEN403AISResponse,
  FORBIDDEN403PIISResponse,
  FORBIDDEN403PISResponse,
  FORBIDDEN403SBSResponse,
  INTERNALSERVERERROR500AISResponse,
  INTERNALSERVERERROR500PIISResponse,
  INTERNALSERVERERROR500PISResponse,
  INTERNALSERVERERROR500SBSResponse,
  METHODNOTALLOWED405AISResponse,
  METHODNOTALLOWED405PIISResponse,
  METHODNOTALLOWED405PISResponse,
  METHODNOTALLOWED405PISCANCResponse,
  METHODNOTALLOWED405SBSResponse,
  NOTACCEPTABLE406AISResponse,
  NOTACCEPTABLE406PIISResponse,
  NOTACCEPTABLE406PISResponse,
  NOTACCEPTABLE406SBSResponse,
  NOTFOUND404AISResponse,
  NOTFOUND404PIISResponse,
  NOTFOUND404PISResponse,
  NOTFOUND404SBSResponse,
  NOCONTENT204ConsentsResponse,
  NOCONTENT204PaymentInitiationCancelResponse,
  NOCONTENT204SigningBasketResponse,
  OK200AccountDetailsResponse,
  OK200AccountListResponse,
  OK200AccountsTransactionsResponse,
  OK200AuthorisationsResponse,
  OK200BalancesResponse,
  OK200ConfirmationOfFundsResponse,
  OK200ConsentInformationResponse,
  OK200ConsentStatusResponse,
  OK200GetSigningBasketResponse,
  OK200PaymentInitiationInformationResponse,
  OK200PaymentInitiationStatusResponse,
  OK200ScaStatusResponse,
  OK200SigningBasketStatusResponse,
  OK200TransactionDetailsResponse,
  OK200UpdatePsuDataResponse,
  RECEIVED202PaymentInitiationCancelResponse,
  REQUESTTIMEOUT408AISResponse,
  REQUESTTIMEOUT408PIISResponse,
  REQUESTTIMEOUT408PISResponse,
  REQUESTTIMEOUT408SBSResponse,
  SERVICEUNAVAILABLE503AISResponse,
  SERVICEUNAVAILABLE503PIISResponse,
  SERVICEUNAVAILABLE503PISResponse,
  SERVICEUNAVAILABLE503SBSResponse,
  TOOMANYREQUESTS429AISResponse,
  TOOMANYREQUESTS429PIISResponse,
  TOOMANYREQUESTS429PISResponse,
  TOOMANYREQUESTS429SBSResponse,
  UNAUTHORIZED401AISResponse,
  UNAUTHORIZED401PIISResponse,
  UNAUTHORIZED401PISResponse,
  UNAUTHORIZED401SBSResponse,
  UNSUPPORTEDMEDIATYPE415AISResponse,
  UNSUPPORTEDMEDIATYPE415PIISResponse,
  UNSUPPORTEDMEDIATYPE415PISResponse,
  UNSUPPORTEDMEDIATYPE415SBSResponse,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    describeRoute({
      description:
        'Read the identifiers of the available payment account together with \nbooking balance information, depending on the consent granted.\n\nIt is assumed that a consent of the PSU to this access is already given and stored on the ASPSP system.\nThe addressed list of accounts depends then on the PSU ID and the stored consent addressed by consentId,\nrespectively the OAuth2 access token.\n\nReturns all identifiers of the accounts, to which an account access has been granted to through\nthe /consents endpoint by the PSU.\nIn addition, relevant information about the accounts and hyperlinks to corresponding account\ninformation resources are provided if a related consent has been already granted.\n\nRemark: Note that the /consents endpoint optionally offers to grant an access on all available\npayment accounts of a PSU.\nIn this case, this endpoint will deliver the information about all available payment accounts\nof the PSU at this ASPSP.\n',
      operationId: 'getAccountList',
      responses: {
        '200': OK200AccountListResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Read account list',
      tags: ['Account Information Service (AIS)'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Reads details about an account, with balances where required. \nIt is assumed that a consent of the PSU to \nthis access is already given and stored on the ASPSP system. \nThe addressed details of this account depends then on the stored consent addressed by consentId, \nrespectively the OAuth2 access token.\n\n**NOTE:** The account-id can represent a multicurrency account.\nIn this case the currency code is set to "XXX".\n\nGive detailed information about the addressed account.\n\nGive detailed information about the addressed account together with balance information\n',
      operationId: 'readAccountDetails',
      responses: {
        '200': OK200AccountDetailsResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Read account details',
      tags: ['Account Information Service (AIS)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'account-id': AccountIdSchema }))),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Reads account data from a given account addressed by "account-id". \n\n**Remark:** This account-id can be a tokenised identification due to data protection reason since the path \ninformation might be logged on intermediary servers within the ASPSP sphere. \nThis account-id then can be retrieved by the "Get account list" call.\n\nThe account-id is constant at least throughout the lifecycle of a given consent.\n',
      operationId: 'getBalances',
      responses: {
        '200': OK200BalancesResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Read balance',
      tags: ['Account Information Service (AIS)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'account-id': AccountIdSchema }))),
    validator(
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
    describeRoute({
      description:
        'Read transaction reports or transaction lists of a given account ddressed by "account-id", depending on the steering parameter\n"bookingStatus" together with balances.\n\nFor a given account, additional parameters are e.g. the attributes "dateFrom" and "dateTo".\nThe ASPSP might add balance information, if transaction lists without balances are not supported.\n',
      operationId: 'getTransactionList',
      responses: {
        '200': OK200AccountsTransactionsResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Read transaction list of an account',
      tags: ['Account Information Service (AIS)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'account-id': AccountIdSchema }))),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Reads transaction details from a given transaction addressed by "transactionId" on a given account addressed by "account-id".\nThis call is only available on transactions as reported in a JSON format.\n\n**Remark:** Please note that the PATH might be already given in detail by the corresponding entry of the response of the\n"Read Transaction List" call within the _links subfield.\n',
      operationId: 'getTransactionDetails',
      responses: {
        '200': OK200TransactionDetailsResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Read transaction details',
      tags: ['Account Information Service (AIS)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'account-id': AccountIdSchema, transactionId: TransactionIdSchema }),
      ),
    ),
    validator(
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
    describeRoute({
      description:
        'This method create a consent resource, defining access rights to dedicated accounts of \na given PSU-ID. These accounts are addressed explicitly in the method as \nparameters as a core function.\n\n**Side Effects**\nWhen this consent request is a request where the "recurringIndicator" equals "true",\nand if it exists already a former consent for recurring access on account information \nfor the addressed PSU, then the former consent automatically expires as soon as the new \nconsent request is authorised by the PSU.\n\nOptional Extension:\nAs an option, an ASPSP might optionally accept a specific access right on the access on all PSD2 related services for all available accounts.\n\nAs another option an ASPSP might optionally also accept a command, where only access rights are inserted without mentioning the addressed account. \nThe relation to accounts is then handled afterwards between PSU and ASPSP. \nThis option is not supported for the Embedded SCA Approach. \nAs a last option, an ASPSP might in addition accept a command with access rights\n  * to see the list of available payment accounts or\n  * to see the list of available payment accounts with balances.\n',
      operationId: 'createConsent',
      responses: {
        '201': CREATED201ConsentsResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Create consent',
      tags: ['Account Information Service (AIS)'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(ConsentsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/consents/:consentId',
    describeRoute({
      description:
        'Returns the content of an account information consent object. \nThis is returning the data for the TPP especially in cases, \nwhere the consent was directly managed between ASPSP and PSU e.g. in a redirect SCA Approach.\n',
      operationId: 'getConsentInformation',
      responses: {
        '200': OK200ConsentInformationResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Get consent request',
      tags: ['Account Information Service (AIS)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema }))),
    validator(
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
    describeRoute({
      description: 'The TPP can delete an account information consent object if needed.',
      operationId: 'deleteConsent',
      responses: {
        '204': NOCONTENT204ConsentsResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Delete Consent',
      tags: ['Account Information Service (AIS)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema }))),
    validator(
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
    describeRoute({
      description:
        'Return a list of all authorisation subresources IDs which have been created.\n\nThis function returns an array of hyperlinks to all generated authorisation sub-resources.\n',
      operationId: 'getConsentAuthorisation',
      responses: {
        '200': OK200AuthorisationsResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Get consent authorisation sub-resources request',
      tags: ['Account Information Service (AIS)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema }))),
    validator(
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
    describeRoute({
      description:
        "Create an authorisation sub-resource and start the authorisation process of a consent.\nThe message might in addition transmit authentication and authorisation related data.\n\nhis method is iterated n times for a n times SCA authorisation in a\ncorporate context, each creating an own authorisation sub-endpoint for\nthe corresponding PSU authorising the consent.\n\nThe ASPSP might make the usage of this access method unnecessary,\nsince the related authorisation resource will be automatically created by\nthe ASPSP after the submission of the consent data with the first POST consents call.\n\nThe start authorisation process is a process which is needed for creating a new authorisation\nor cancellation sub-resource.\n\nThis applies in the following scenarios:\n\n  * The ASPSP has indicated with an 'startAuthorisation' hyperlink in the preceding Payment \n    initiation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be \n    uploaded by using the extended forms:\n    * 'startAuthorisationWithPsuIdentfication', \n    * 'startAuthorisationWithPsuAuthentication' \n    * 'startAuthorisationWithEncryptedPsuAuthentication'\n    * 'startAuthorisationWithAuthentciationMethodSelection'\n  * The related payment initiation cannot yet be executed since a multilevel SCA is mandated.\n  * The ASPSP has indicated with an 'startAuthorisation' hyperlink in the preceding \n    payment cancellation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be uploaded \n    by using the extended forms as indicated above.\n  * The related payment cancellation request cannot be applied yet since a multilevel SCA is mandate for\n    executing the cancellation.\n  * The signing basket needs to be authorised yet.\n",
      operationId: 'startConsentAuthorisation',
      responses: {
        '201': CREATED201StartScaProcessResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Start the authorisation process for a consent',
      tags: ['Account Information Service (AIS)', 'Common Services'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema }))),
    validator(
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
    validator(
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
    describeRoute({
      description:
        "This method returns the SCA status of a consent initiation's authorisation sub-resource.\n",
      operationId: 'getConsentScaStatus',
      responses: {
        '200': OK200ScaStatusResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Read the SCA status of the consent authorisation',
      tags: ['Account Information Service (AIS)', 'Common Services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
      ),
    ),
    validator(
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
    describeRoute({
      description:
        'This method update PSU data on the consents  resource if needed.\nIt may authorise a consent within the Embedded SCA Approach where needed.\n\nIndependently from the SCA Approach it supports e.g. the selection of\nthe authentication method and a non-SCA PSU authentication.\n\nThere are several possible update PSU data requests in the context of a consent request if needed, \nwhich depends on the SCA approach:\n\n* Redirect SCA Approach:\n  A specific Update PSU data request is applicable for \n    * the selection of authentication methods, before choosing the actual SCA approach.\n* Decoupled SCA Approach:\n  A specific update PSU data request is only applicable for\n  * adding the PSU Identification, if not provided yet in the payment initiation request or the Account Information Consent Request, or if no OAuth2 access token is used, or\n  * the selection of authentication methods.\n* Embedded SCA Approach: \n  The Update PSU data request might be used \n  * to add credentials as a first factor authentication data of the PSU and\n  * to select the authentication method and\n  * transaction authorisation.\n\nThe SCA Approach might depend on the chosen SCA method. \nFor that reason, the following possible update PSU data request can apply to all SCA approaches:\n\n* Select an SCA method in case of several SCA methods are available for the customer.\n\nThere are the following request types on this access path:\n  * Update PSU identification\n  * Update PSU authentication\n  * Select PSU autorization method \n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n  * Transaction Authorisation\n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n',
      operationId: 'updateConsentsPsuData',
      responses: {
        '200': OK200UpdatePsuDataResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Update PSU Data for consents',
      tags: ['Account Information Service (AIS)', 'Common Services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Read the status of an account information consent resource.',
      operationId: 'getConsentStatus',
      responses: {
        '200': OK200ConsentStatusResponse,
        '400': BADREQUEST400AISResponse,
        '401': UNAUTHORIZED401AISResponse,
        '403': FORBIDDEN403AISResponse,
        '404': NOTFOUND404AISResponse,
        '405': METHODNOTALLOWED405AISResponse,
        '406': NOTACCEPTABLE406AISResponse,
        '408': REQUESTTIMEOUT408AISResponse,
        '409': CONFLICT409AISResponse,
        '415': UNSUPPORTEDMEDIATYPE415AISResponse,
        '429': TOOMANYREQUESTS429AISResponse,
        '500': INTERNALSERVERERROR500AISResponse,
        '503': SERVICEUNAVAILABLE503AISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Consent status request',
      tags: ['Account Information Service (AIS)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema }))),
    validator(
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
    describeRoute({
      description:
        'Creates a confirmation of funds request at the ASPSP. Checks whether a specific amount is available at point of time of the request on an account linked to a given tuple card issuer(TPP)/card number, or addressed by IBAN and TPP respectively.\nIf the related extended services are used a conditional Consent-ID is contained in the header. This field is contained but commented out in this specification.',
      operationId: 'checkAvailabilityOfFunds',
      responses: {
        '200': OK200ConfirmationOfFundsResponse,
        '400': BADREQUEST400PIISResponse,
        '401': UNAUTHORIZED401PIISResponse,
        '403': FORBIDDEN403PIISResponse,
        '404': NOTFOUND404PIISResponse,
        '405': METHODNOTALLOWED405PIISResponse,
        '406': NOTACCEPTABLE406PIISResponse,
        '408': REQUESTTIMEOUT408PIISResponse,
        '409': CONFLICT409PIISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PIISResponse,
        '429': TOOMANYREQUESTS429PIISResponse,
        '500': INTERNALSERVERERROR500PIISResponse,
        '503': SERVICEUNAVAILABLE503PIISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Confirmation of funds request',
      tags: ['Confirmation of Funds Service (PIIS)'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(ConfirmationOfFundsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signing-baskets',
    describeRoute({
      description:
        'Create a signing basket resource for authorising several transactions with one SCA method. \nThe resource identifications of these transactions are contained in the payload of this access method\n',
      operationId: 'createSigningBasket',
      responses: {
        '201': CREATED201SigningBasketResponse,
        '400': BADREQUEST400SBSResponse,
        '401': UNAUTHORIZED401SBSResponse,
        '403': FORBIDDEN403SBSResponse,
        '404': NOTFOUND404SBSResponse,
        '405': METHODNOTALLOWED405SBSResponse,
        '406': NOTACCEPTABLE406SBSResponse,
        '408': REQUESTTIMEOUT408SBSResponse,
        '409': CONFLICT409SBSResponse,
        '415': UNSUPPORTEDMEDIATYPE415SBSResponse,
        '429': TOOMANYREQUESTS429SBSResponse,
        '500': INTERNALSERVERERROR500SBSResponse,
        '503': SERVICEUNAVAILABLE503SBSResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Create a signing basket resource',
      tags: ['Signing Baskets Service (SBS)'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(SigningBasketSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/signing-baskets/:basketId',
    describeRoute({
      description: 'Returns the content of a signing basket object.',
      operationId: 'getSigningBasket',
      responses: {
        '200': OK200GetSigningBasketResponse,
        '400': BADREQUEST400SBSResponse,
        '401': UNAUTHORIZED401SBSResponse,
        '403': FORBIDDEN403SBSResponse,
        '404': NOTFOUND404SBSResponse,
        '405': METHODNOTALLOWED405SBSResponse,
        '406': NOTACCEPTABLE406SBSResponse,
        '408': REQUESTTIMEOUT408SBSResponse,
        '409': CONFLICT409SBSResponse,
        '415': UNSUPPORTEDMEDIATYPE415SBSResponse,
        '429': TOOMANYREQUESTS429SBSResponse,
        '500': INTERNALSERVERERROR500SBSResponse,
        '503': SERVICEUNAVAILABLE503SBSResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Returns the content of an signing basket object',
      tags: ['Signing Baskets Service (SBS)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema }))),
    validator(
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
    describeRoute({
      description:
        'Delete the signing basket structure as long as no (partial) authorisation has yet been applied.\nThe undlerying transactions are not affected by this deletion.\n\nRemark: The signing basket as such is not deletable after a first (partial) authorisation has been applied.\nNevertheless, single transactions might be cancelled on an individual basis on the XS2A interface.\n',
      operationId: 'deleteSigningBasket',
      responses: {
        '204': NOCONTENT204SigningBasketResponse,
        '400': BADREQUEST400SBSResponse,
        '401': UNAUTHORIZED401SBSResponse,
        '403': FORBIDDEN403SBSResponse,
        '404': NOTFOUND404SBSResponse,
        '405': METHODNOTALLOWED405SBSResponse,
        '406': NOTACCEPTABLE406SBSResponse,
        '408': REQUESTTIMEOUT408SBSResponse,
        '409': CONFLICT409SBSResponse,
        '415': UNSUPPORTEDMEDIATYPE415SBSResponse,
        '429': TOOMANYREQUESTS429SBSResponse,
        '500': INTERNALSERVERERROR500SBSResponse,
        '503': SERVICEUNAVAILABLE503SBSResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Delete the signing basket',
      tags: ['Signing Baskets Service (SBS)', 'Common Services'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema }))),
    validator(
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
    describeRoute({
      description:
        'Read a list of all authorisation subresources IDs which have been created.\n\nThis function returns an array of hyperlinks to all generated authorisation sub-resources.\n',
      operationId: 'getSigningBasketAuthorisation',
      responses: {
        '200': OK200AuthorisationsResponse,
        '400': BADREQUEST400SBSResponse,
        '401': UNAUTHORIZED401SBSResponse,
        '403': FORBIDDEN403SBSResponse,
        '404': NOTFOUND404SBSResponse,
        '405': METHODNOTALLOWED405SBSResponse,
        '406': NOTACCEPTABLE406SBSResponse,
        '408': REQUESTTIMEOUT408SBSResponse,
        '409': CONFLICT409SBSResponse,
        '415': UNSUPPORTEDMEDIATYPE415SBSResponse,
        '429': TOOMANYREQUESTS429SBSResponse,
        '500': INTERNALSERVERERROR500SBSResponse,
        '503': SERVICEUNAVAILABLE503SBSResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Get signing basket authorisation sub-resources request',
      tags: ['Signing Baskets Service (SBS)', 'Common Services'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema }))),
    validator(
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
    describeRoute({
      description:
        "Create an authorisation sub-resource and start the authorisation process of a signing basket.\nThe message might in addition transmit authentication and authorisation related data.\n\nThis method is iterated n times for a n times SCA authorisation in a\ncorporate context, each creating an own authorisation sub-endpoint for\nthe corresponding PSU authorising the signing-baskets.\n\nThe ASPSP might make the usage of this access method unnecessary in case\nof only one SCA process needed, since the related authorisation resource\nmight be automatically created by the ASPSP after the submission of the\npayment data with the first POST signing basket call.\n\nThe start authorisation process is a process which is needed for creating a new authorisation\nor cancellation sub-resource.\n\nThis applies in the following scenarios:\n\n  * The ASPSP has indicated with a 'startAuthorisation' hyperlink in the preceding payment \n    initiation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be \n    uploaded by using the extended forms:\n    * 'startAuthorisationWithPsuIdentfication', \n    * 'startAuthorisationWithPsuAuthentication' \n    * 'startAuthorisationWithEncryptedPsuAuthentication'\n    * 'startAuthorisationWithAuthentciationMethodSelection'\n  * The related payment initiation cannot yet be executed since a multilevel SCA is mandated.\n  * The ASPSP has indicated with a 'startAuthorisation' hyperlink in the preceding \n    payment cancellation response that an explicit start of the authorisation process is needed by the TPP.\n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be uploaded\n    by using the extended forms as indicated above.\n  * The related payment cancellation request cannot be applied yet since a multilevel SCA is mandate for\n    executing the cancellation.\n  * The signing basket needs to be authorised yet.\n",
      operationId: 'startSigningBasketAuthorisation',
      responses: {
        '201': CREATED201StartScaProcessResponse,
        '400': BADREQUEST400SBSResponse,
        '401': UNAUTHORIZED401SBSResponse,
        '403': FORBIDDEN403SBSResponse,
        '404': NOTFOUND404SBSResponse,
        '405': METHODNOTALLOWED405SBSResponse,
        '406': NOTACCEPTABLE406SBSResponse,
        '408': REQUESTTIMEOUT408SBSResponse,
        '409': CONFLICT409SBSResponse,
        '415': UNSUPPORTEDMEDIATYPE415SBSResponse,
        '429': TOOMANYREQUESTS429SBSResponse,
        '500': INTERNALSERVERERROR500SBSResponse,
        '503': SERVICEUNAVAILABLE503SBSResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Start the authorisation process for a signing basket',
      tags: ['Signing Baskets Service (SBS)', 'Common Services'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema }))),
    validator(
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
    validator(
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
    describeRoute({
      description:
        "This method returns the SCA status of a signing basket's authorisation sub-resource.\n",
      operationId: 'getSigningBasketScaStatus',
      responses: {
        '200': OK200ScaStatusResponse,
        '400': BADREQUEST400SBSResponse,
        '401': UNAUTHORIZED401SBSResponse,
        '403': FORBIDDEN403SBSResponse,
        '404': NOTFOUND404SBSResponse,
        '405': METHODNOTALLOWED405SBSResponse,
        '406': NOTACCEPTABLE406SBSResponse,
        '408': REQUESTTIMEOUT408SBSResponse,
        '409': CONFLICT409SBSResponse,
        '415': UNSUPPORTEDMEDIATYPE415SBSResponse,
        '429': TOOMANYREQUESTS429SBSResponse,
        '500': INTERNALSERVERERROR500SBSResponse,
        '503': SERVICEUNAVAILABLE503SBSResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Read the SCA status of the signing basket authorisation',
      tags: ['Signing Baskets Service (SBS)', 'Common Services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
      ),
    ),
    validator(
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
    describeRoute({
      description:
        'This method update PSU data on the signing basket resource if needed. \nIt may authorise a igning basket within the embedded SCA approach where needed.\n\nIndependently from the SCA Approach it supports e.g. the selection of \nthe authentication method and a non-SCA PSU authentication.\n\nThere are several possible update PSU data requests in the context of a consent request if needed, \nwhich depends on the SCA approach:\n\n* Redirect SCA Approach:\n  A specific Update PSU data request is applicable for \n    * the selection of authentication methods, before choosing the actual SCA approach.\n* Decoupled SCA Approach:\n  A specific Update PSU data request is only applicable for\n  * adding the PSU Identification, if not provided yet in the payment initiation request or the account information consent request, or if no OAuth2 access token is used, or\n  * the selection of authentication methods.\n* Embedded SCA Approach: \n  The update PSU data request might be used \n  * to add credentials as a first factor authentication data of the PSU and\n  * to select the authentication method and\n  * transaction authorisation.\n\nThe SCA approach might depend on the chosen SCA method. \nFor that reason, the following possible update PSU data request can apply to all SCA approaches:\n\n* Select an SCA method in case of several SCA methods are available for the customer.\n\nThere are the following request types on this access path:\n  * Update PSU identification\n  * Update PSU authentication\n  * Select PSU autorization Method \n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n  * Transaction Authorisation\n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n',
      operationId: 'updateSigningBasketPsuData',
      responses: {
        '200': OK200UpdatePsuDataResponse,
        '400': BADREQUEST400SBSResponse,
        '401': UNAUTHORIZED401SBSResponse,
        '403': FORBIDDEN403SBSResponse,
        '404': NOTFOUND404SBSResponse,
        '405': METHODNOTALLOWED405SBSResponse,
        '406': NOTACCEPTABLE406SBSResponse,
        '408': REQUESTTIMEOUT408SBSResponse,
        '409': CONFLICT409SBSResponse,
        '415': UNSUPPORTEDMEDIATYPE415SBSResponse,
        '429': TOOMANYREQUESTS429SBSResponse,
        '500': INTERNALSERVERERROR500SBSResponse,
        '503': SERVICEUNAVAILABLE503SBSResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Update PSU data for signing basket',
      tags: ['Signing Baskets Service (SBS)', 'Common Services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Returns the status of a signing basket object.\n',
      operationId: 'getSigningBasketStatus',
      responses: {
        '200': OK200SigningBasketStatusResponse,
        '400': BADREQUEST400SBSResponse,
        '401': UNAUTHORIZED401SBSResponse,
        '403': FORBIDDEN403SBSResponse,
        '404': NOTFOUND404SBSResponse,
        '405': METHODNOTALLOWED405SBSResponse,
        '406': NOTACCEPTABLE406SBSResponse,
        '408': REQUESTTIMEOUT408SBSResponse,
        '409': CONFLICT409SBSResponse,
        '415': UNSUPPORTEDMEDIATYPE415SBSResponse,
        '429': TOOMANYREQUESTS429SBSResponse,
        '500': INTERNALSERVERERROR500SBSResponse,
        '503': SERVICEUNAVAILABLE503SBSResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Read the status of the signing basket',
      tags: ['Signing Baskets Service (SBS)', 'Common Services'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema }))),
    validator(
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
    describeRoute({
      description:
        "This method is used to initiate a payment at the ASPSP.\n\n## Variants of payment initiation requests\n\nThis method to initiate a payment initiation at the ASPSP can be sent with either a JSON body or an pain.001 body depending on the payment product in the path.\n\nThere are the following **payment products**:\n\n  - Payment products with payment information in *JSON* format:\n    - ***domestic-swiss-credit-transfers-isr***\n    - ***domestic-swiss-credit-transfers***\n    - ***domestic-swiss-credit-transfers-qr***\n    - ***domestic-swiss-foreign-credit-transfers***\n    - ***swiss-sepa-credit-transfers***\n    - ***swiss-cross-border-credit-transfers***\n  - Payment products with payment information in *SIX pain.001* XML format:\n    - ***pain.001-sepa-credit-transfers***\n    - ***pain.001-cross-border-credit-transfers***\n    - ***pain.001-swiss-six-credit-transfers***\n\nFurthermore the request body depends on the **payment-service**:\n  * ***payments***: A single payment initiation request.\n  * ***bulk-payments***: A collection of several payment initiation requests.\n  \n    In case of a *pain.001* message there are more than one payments contained in the *pain.001 message.\n\n    In case of a *JSON* there are several JSON payment blocks contained in a joining list.\n  * ***periodic-payments***:\n    Create a standing order initiation resource for recurrent i.e. periodic payments addressable under {paymentId}\n     with all data relevant for the corresponding payment product and the execution of the standing order contained in a JSON body.\n\nThis is the first step in the API to initiate the related recurring/periodic payment.\n\n## Single and mulitilevel SCA Processes\n\nThe payment initiation requests are independent from the need of one or multilevel \nSCA processing, i.e. independent from the number of authorisations needed for the execution of payments. \n\nBut the response messages are specific to either one SCA processing or multilevel SCA processing. \n\nFor payment initiation with multilevel SCA, this specification requires an explicit start of the authorisation, \ni.e. links directly associated with SCA processing like 'scaRedirect' or 'scaOAuth' cannot be contained in the \nresponse message of a Payment Initation Request for a payment, where multiple authorisations are needed. \nAlso if any data is needed for the next action, like selecting an SCA method is not supported in the response, \nsince all starts of the multiple authorisations are fully equal. \nIn these cases, first an authorisation sub-resource has to be generated following the 'startAuthorisation' link.\n",
      operationId: 'initiatePayment',
      responses: {
        '201': CREATED201PaymentInitiationResponse,
        '400': BADREQUEST400PISResponse,
        '401': UNAUTHORIZED401PISResponse,
        '403': FORBIDDEN403PISResponse,
        '404': NOTFOUND404PISResponse,
        '405': METHODNOTALLOWED405PISResponse,
        '406': NOTACCEPTABLE406PISResponse,
        '408': REQUESTTIMEOUT408PISResponse,
        '409': CONFLICT409PISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PISResponse,
        '429': TOOMANYREQUESTS429PISResponse,
        '500': INTERNALSERVERERROR500PISResponse,
        '503': SERVICEUNAVAILABLE503PISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Payment initiation request',
      tags: ['Payment Initiation Service (PIS)'],
    }),
    validator(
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
    validator(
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          PaymentInitiationJsonSchema,
          PeriodicPaymentInitiationJsonSchema,
          BulkPaymentInitiationJsonSchema,
        ]),
      ),
    ),
    validator('form', Schema.toStandardSchemaV1(PeriodicPaymentInitiationMultipartBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:payment-service/:payment-product/:paymentId',
    describeRoute({
      description: 'Returns the content of a payment object',
      operationId: 'getPaymentInformation',
      responses: {
        '200': OK200PaymentInitiationInformationResponse,
        '400': BADREQUEST400PISResponse,
        '401': UNAUTHORIZED401PISResponse,
        '403': FORBIDDEN403PISResponse,
        '404': NOTFOUND404PISResponse,
        '405': METHODNOTALLOWED405PISResponse,
        '406': NOTACCEPTABLE406PISResponse,
        '408': REQUESTTIMEOUT408PISResponse,
        '409': CONFLICT409PISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PISResponse,
        '429': TOOMANYREQUESTS429PISResponse,
        '500': INTERNALSERVERERROR500PISResponse,
        '503': SERVICEUNAVAILABLE503PISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Get payment information',
      tags: ['Payment Initiation Service (PIS)'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        "This method initiates the cancellation of a payment. \nDepending on the payment-service, the payment-product and the ASPSP's implementation, \nthis TPP call might be sufficient to cancel a payment. \nIf an authorisation of the payment cancellation is mandated by the ASPSP, \na corresponding hyperlink will be contained in the response message.\n\nCancels the addressed payment with resource identification paymentId if applicable to the payment-service, payment-product and received in product related timelines (e.g. before end of business day for scheduled payments of the last business day before the scheduled execution day). \n\nThe response to this DELETE command will tell the TPP whether the\n  * access method was rejected,\n  * access method was successful, or\n  * access method is generally applicable, but further authorisation processes are needed.\n",
      operationId: 'cancelPayment',
      responses: {
        '202': RECEIVED202PaymentInitiationCancelResponse,
        '204': NOCONTENT204PaymentInitiationCancelResponse,
        '400': BADREQUEST400PISResponse,
        '401': UNAUTHORIZED401PISResponse,
        '403': FORBIDDEN403PISResponse,
        '404': NOTFOUND404PISResponse,
        '405': METHODNOTALLOWED405PISCANCResponse,
        '406': NOTACCEPTABLE406PISResponse,
        '408': REQUESTTIMEOUT408PISResponse,
        '409': CONFLICT409PISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PISResponse,
        '429': TOOMANYREQUESTS429PISResponse,
        '500': INTERNALSERVERERROR500PISResponse,
        '503': SERVICEUNAVAILABLE503PISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Payment cancellation request',
      tags: ['Payment Initiation Service (PIS)'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Read a list of all authorisation subresources IDs which have been created.\n\nThis function returns an array of hyperlinks to all generated authorisation sub-resources.\n',
      operationId: 'getPaymentInitiationAuthorisation',
      responses: {
        '200': OK200AuthorisationsResponse,
        '400': BADREQUEST400PISResponse,
        '401': UNAUTHORIZED401PISResponse,
        '403': FORBIDDEN403PISResponse,
        '404': NOTFOUND404PISResponse,
        '405': METHODNOTALLOWED405PISResponse,
        '406': NOTACCEPTABLE406PISResponse,
        '408': REQUESTTIMEOUT408PISResponse,
        '409': CONFLICT409PISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PISResponse,
        '429': TOOMANYREQUESTS429PISResponse,
        '500': INTERNALSERVERERROR500PISResponse,
        '503': SERVICEUNAVAILABLE503PISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Get payment initiation authorisation sub-resources request',
      tags: ['Payment Initiation Service (PIS)', 'Common Services'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        "Create an authorisation sub-resource and start the authorisation process.\nThe message might in addition transmit authentication and authorisation related data.\n\nThis method is iterated n times for a n times SCA authorisation in a\ncorporate context, each creating an own authorisation sub-endpoint for\nthe corresponding PSU authorising the transaction.\n\nThe ASPSP might make the usage of this access method unnecessary in case\nof only one SCA process needed, since the related authorisation resource\nmight be automatically created by the ASPSP after the submission of the\npayment data with the first POST payments/{payment-product} call.\n\nThe start authorisation process is a process which is needed for creating a new authorisation\nor cancellation sub-resource.\n\nThis applies in the following scenarios:\n\n  * The ASPSP has indicated with a 'startAuthorisation' hyperlink in the preceding Payment \n    initiation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be \n    uploaded by using the extended forms:\n    * 'startAuthorisationWithPsuIdentfication'\n    * 'startAuthorisationWithPsuAuthentication'\n    * 'startAuthorisationWithEncryptedPsuAuthentication'\n    * 'startAuthorisationWithAuthentciationMethodSelection'\n  * The related payment initiation cannot yet be executed since a multilevel SCA is mandated.\n  * The ASPSP has indicated with a 'startAuthorisation' hyperlink in the preceding \n    Payment cancellation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be uploaded \n    by using the extended forms as indicated above.\n  * The related payment cancellation request cannot be applied yet since a multilevel SCA is mandate for\n    executing the cancellation.\n  * The signing basket needs to be authorised yet.\n",
      operationId: 'startPaymentAuthorisation',
      responses: {
        '201': CREATED201StartScaProcessResponse,
        '400': BADREQUEST400PISResponse,
        '401': UNAUTHORIZED401PISResponse,
        '403': FORBIDDEN403PISResponse,
        '404': NOTFOUND404PISResponse,
        '405': METHODNOTALLOWED405PISResponse,
        '406': NOTACCEPTABLE406PISResponse,
        '408': REQUESTTIMEOUT408PISResponse,
        '409': CONFLICT409PISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PISResponse,
        '429': TOOMANYREQUESTS429PISResponse,
        '500': INTERNALSERVERERROR500PISResponse,
        '503': SERVICEUNAVAILABLE503PISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Start the authorisation process for a payment initiation',
      tags: ['Payment Initiation Service (PIS)', 'Common Services'],
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      description:
        "This method returns the SCA status of a payment initiation's authorisation sub-resource.\n",
      operationId: 'getPaymentInitiationScaStatus',
      responses: {
        '200': OK200ScaStatusResponse,
        '400': BADREQUEST400PISResponse,
        '401': UNAUTHORIZED401PISResponse,
        '403': FORBIDDEN403PISResponse,
        '404': NOTFOUND404PISResponse,
        '405': METHODNOTALLOWED405PISResponse,
        '406': NOTACCEPTABLE406PISResponse,
        '408': REQUESTTIMEOUT408PISResponse,
        '409': CONFLICT409PISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PISResponse,
        '429': TOOMANYREQUESTS429PISResponse,
        '500': INTERNALSERVERERROR500PISResponse,
        '503': SERVICEUNAVAILABLE503PISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Read the SCA status of the payment authorisation',
      tags: ['Payment Initiation Service (PIS)', 'Common Services'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'This methods updates PSU data on the authorisation resource if needed.\nIt may authorise a payment within the Embedded SCA Approach where needed.\n\nIndependently from the SCA Approach it supports e.g. the selection of\nthe authentication method and a non-SCA PSU authentication.\n\nThere are several possible update PSU data requests in the context of payment initiation services needed, \nwhich depends on the SCA approach:\n\n* Redirect SCA Approach:\n  A specific update PSU data request is applicable for \n    * the selection of authentication methods, before choosing the actual SCA approach.\n* Decoupled SCA Approach:\n  A specific update PSU data request is only applicable for\n  * adding the PSU identification, if not provided yet in the payment initiation request or the account information consent request, or if no OAuth2 access token is used, or\n  * the selection of authentication methods.\n* Embedded SCA Approach: \n  The Update PSU Data request might be used \n  * to add credentials as a first factor authentication data of the PSU and\n  * to select the authentication method and\n  * transaction authorisation.\n\nThe SCA Approach might depend on the chosen SCA method. \nFor that reason, the following possible Update PSU data request can apply to all SCA approaches:\n\n* Select an SCA method in case of several SCA methods are available for the customer.\n\nThere are the following request types on this access path:\n  * Update PSU identification\n  * Update PSU authentication\n  * Select PSU autorization method \n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n  * Transaction authorisation\n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n',
      operationId: 'updatePaymentPsuData',
      responses: {
        '200': OK200UpdatePsuDataResponse,
        '400': BADREQUEST400PISResponse,
        '401': UNAUTHORIZED401PISResponse,
        '403': FORBIDDEN403PISResponse,
        '404': NOTFOUND404PISResponse,
        '405': METHODNOTALLOWED405PISResponse,
        '406': NOTACCEPTABLE406PISResponse,
        '408': REQUESTTIMEOUT408PISResponse,
        '409': CONFLICT409PISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PISResponse,
        '429': TOOMANYREQUESTS429PISResponse,
        '500': INTERNALSERVERERROR500PISResponse,
        '503': SERVICEUNAVAILABLE503PISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Update PSU data for payment initiation',
      tags: ['Payment Initiation Service (PIS)', 'Common Services'],
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      description: 'Retrieve a list of all created cancellation authorisation sub-resources.\n',
      operationId: 'getPaymentInitiationCancellationAuthorisationInformation',
      responses: {
        '200': OK200AuthorisationsResponse,
        '400': BADREQUEST400PISResponse,
        '401': UNAUTHORIZED401PISResponse,
        '403': FORBIDDEN403PISResponse,
        '404': NOTFOUND404PISResponse,
        '405': METHODNOTALLOWED405PISResponse,
        '406': NOTACCEPTABLE406PISResponse,
        '408': REQUESTTIMEOUT408PISResponse,
        '409': CONFLICT409PISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PISResponse,
        '429': TOOMANYREQUESTS429PISResponse,
        '500': INTERNALSERVERERROR500PISResponse,
        '503': SERVICEUNAVAILABLE503PISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary:
        'Will deliver an array of resource identifications to all generated cancellation authorisation sub-resources',
      tags: ['Payment Initiation Service (PIS)'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        "Creates an authorisation sub-resource and start the authorisation process of the cancellation of the addressed payment.\nThe message might in addition transmit authentication and authorisation related data.\n\nThis method is iterated n times for a n times SCA authorisation in a\ncorporate context, each creating an own authorisation sub-endpoint for\nthe corresponding PSU authorising the cancellation-authorisation.\n\nThe ASPSP might make the usage of this access method unnecessary in case\nof only one SCA process needed, since the related authorisation resource\nmight be automatically created by the ASPSP after the submission of the\npayment data with the first POST payments/{payment-product} call.\n\nThe start authorisation process is a process which is needed for creating a new authorisation\nor cancellation sub-resource.\n\nThis applies in the following scenarios:\n\n  * The ASPSP has indicated with a 'startAuthorisation' hyperlink in the preceding payment \n    initiation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be \n    uploaded by using the extended forms:\n    * 'startAuthorisationWithPsuIdentfication'\n    * 'startAuthorisationWithPsuAuthentication'\n    * 'startAuthorisationWithAuthentciationMethodSelection' \n  * The related payment initiation cannot yet be executed since a multilevel SCA is mandated.\n  * The ASPSP has indicated with a 'startAuthorisation' hyperlink in the preceding \n    payment cancellation response that an explicit start of the authorisation process is needed by the TPP. \n    The 'startAuthorisation' hyperlink can transport more information about data which needs to be uploaded \n    by using the extended forms as indicated above.\n  * The related payment cancellation request cannot be applied yet since a multilevel SCA is mandate for\n    executing the cancellation.\n  * The signing basket needs to be authorised yet.\n",
      operationId: 'startPaymentInitiationCancellationAuthorisation',
      responses: {
        '201': CREATED201StartScaProcessResponse,
        '400': BADREQUEST400PISResponse,
        '401': UNAUTHORIZED401PISResponse,
        '403': FORBIDDEN403PISResponse,
        '404': NOTFOUND404PISResponse,
        '405': METHODNOTALLOWED405PISResponse,
        '406': NOTACCEPTABLE406PISResponse,
        '408': REQUESTTIMEOUT408PISResponse,
        '409': CONFLICT409PISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PISResponse,
        '429': TOOMANYREQUESTS429PISResponse,
        '500': INTERNALSERVERERROR500PISResponse,
        '503': SERVICEUNAVAILABLE503PISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Start the authorisation process for the cancellation of the addressed payment',
      tags: ['Payment Initiation Service (PIS)', 'Common Services'],
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      description:
        "This method returns the SCA status of a payment initiation's authorisation sub-resource.\n",
      operationId: 'getPaymentCancellationScaStatus',
      responses: {
        '200': OK200ScaStatusResponse,
        '400': BADREQUEST400PISResponse,
        '401': UNAUTHORIZED401PISResponse,
        '403': FORBIDDEN403PISResponse,
        '404': NOTFOUND404PISResponse,
        '405': METHODNOTALLOWED405PISResponse,
        '406': NOTACCEPTABLE406PISResponse,
        '408': REQUESTTIMEOUT408PISResponse,
        '409': CONFLICT409PISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PISResponse,
        '429': TOOMANYREQUESTS429PISResponse,
        '500': INTERNALSERVERERROR500PISResponse,
        '503': SERVICEUNAVAILABLE503PISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: "Read the SCA status of the payment cancellation's authorisation",
      tags: ['Payment Initiation Service (PIS)', 'Common Services'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'This method updates PSU data on the cancellation authorisation resource if needed. \nIt may authorise a cancellation of the payment within the Embedded SCA Approach where needed.\n\nIndependently from the SCA Approach it supports e.g. the selection of\nthe authentication method and a non-SCA PSU authentication.\n\nThere are several possible update PSU data requests in the context of a cancellation authorisation within the payment initiation services needed, \nwhich depends on the SCA approach:\n\n* Redirect SCA Approach:\n  A specific Update PSU data request is applicable for \n    * the selection of authentication methods, before choosing the actual SCA approach.\n* Decoupled SCA Approach:\n  A specific Update PSU data request is only applicable for\n  * adding the PSU Identification, if not provided yet in the payment initiation request or the Account Information Consent Request, or if no OAuth2 access token is used, or\n  * the selection of authentication methods.\n* Embedded SCA Approach: \n  The Update PSU data request might be used \n  * to add credentials as a first factor authentication data of the PSU and\n  * to select the authentication method and\n  * transaction authorisation.\n\nThe SCA approach might depend on the chosen SCA method. \nFor that reason, the following possible update PSU data request can apply to all SCA approaches:\n\n* Select an SCA method in case of several SCA methods are available for the customer.\n\nThere are the following request types on this access path:\n  * Update PSU identification\n  * Update PSU authentication\n  * Select PSU autorization method \n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n  * Transaction Authorisation\n    WARNING: This method needs a reduced header, \n    therefore many optional elements are not present. \n    Maybe in a later version the access path will change.\n',
      operationId: 'updatePaymentCancellationPsuData',
      responses: {
        '200': OK200UpdatePsuDataResponse,
        '400': BADREQUEST400PISResponse,
        '401': UNAUTHORIZED401PISResponse,
        '403': FORBIDDEN403PISResponse,
        '404': NOTFOUND404PISResponse,
        '405': METHODNOTALLOWED405PISResponse,
        '406': NOTACCEPTABLE406PISResponse,
        '408': REQUESTTIMEOUT408PISResponse,
        '409': CONFLICT409PISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PISResponse,
        '429': TOOMANYREQUESTS429PISResponse,
        '500': INTERNALSERVERERROR500PISResponse,
        '503': SERVICEUNAVAILABLE503PISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Update PSU data for payment initiation cancellation',
      tags: ['Payment Initiation Service (PIS)', 'Common Services'],
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      description: 'Check the transaction status of a payment initiation.',
      operationId: 'getPaymentInitiationStatus',
      responses: {
        '200': OK200PaymentInitiationStatusResponse,
        '400': BADREQUEST400PISResponse,
        '401': UNAUTHORIZED401PISResponse,
        '403': FORBIDDEN403PISResponse,
        '404': NOTFOUND404PISResponse,
        '405': METHODNOTALLOWED405PISResponse,
        '406': NOTACCEPTABLE406PISResponse,
        '408': REQUESTTIMEOUT408PISResponse,
        '409': CONFLICT409PISResponse,
        '415': UNSUPPORTEDMEDIATYPE415PISResponse,
        '429': TOOMANYREQUESTS429PISResponse,
        '500': INTERNALSERVERERROR500PISResponse,
        '503': SERVICEUNAVAILABLE503PISResponse,
      },
      security: [{}, { BearerAuthOAuth: [] }],
      summary: 'Payment initiation status request',
      tags: ['Payment Initiation Service (PIS)'],
    }),
    validator(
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
    validator(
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
