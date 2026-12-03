import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const v1Handler = new Hono()
  .get('/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/accounts',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acceptFeesAndCharges: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'a field to indicate you accept the fee for a new account',
            }),
          ),
          accountName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'Name to give the new account',
              jsonSchemaExamples: ['Operating Account'],
            }),
          ),
          currency: Schema.optionalKey(
            Schema.Literals(['EUR', 'GBP']).annotate({
              description: 'The currency of the new account',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ican: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The ican of the account to retrieve' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ican: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The ican of the account to retrieve' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'The number of records to return. Defaults to 10 - max is 200.',
          }),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican/transactions/filter',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ican: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The ican of the account to retrieve' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dateRangeFrom: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'A millisecond epoch time specifying the date range start date.',
          }),
          dateRangeTo: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'A millisecond epoch time specifying the date range end date.',
          }),
          searchKeyword: Schema.String.annotate({
            description: 'Search term to filter by from the reference field (`myRef`).',
          }),
          transactionTypes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
            description:
              'One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.',
          }),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A name for the API Application to help you identify it',
              jsonSchemaExamples: ['Batch Processing API'],
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not this API Application can be used',
              jsonSchemaExamples: [true],
            }),
          ),
          expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date that this API Application can no longer be used.',
              jsonSchemaExamples: ['2019-08-22T07:48:56.460Z'],
            }),
          ),
          ican: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The ICAN of one of your Fire accounts. Restrict this API Application to a certan account.',
              }),
          ),
          numberOfPayeeApprovalsRequired: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of approvals required to create a payee in a batch',
              jsonSchemaExamples: [1],
            }),
          ),
          numberOfPaymentApprovalsRequired: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of approvals required to process a payment in a batch',
              jsonSchemaExamples: [1],
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of permissions required',
              jsonSchemaExamples: [
                ['PERM_BUSINESS_POST_PAYMENT_REQUEST', 'PERM_BUSINESS_GET_ASPSPS'],
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps/accesstokens',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Client ID for this API Application',
              jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
            }),
          ),
          clientSecret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
              jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
            }),
          ),
          grantType: Schema.optionalKey(
            Schema.Literal('AccessToken').annotate({
              description:
                'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
            }),
          ),
          nonce: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
                jsonSchemaExamples: [728345638475],
              }),
          ),
          refreshToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Refresh Token for this API Application',
              jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/aspsps',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ currency: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchStatus: Schema.optionalKey(
            Schema.Literals(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED']).annotate({
              description: 'The status of the batch if internal transfer.',
              jsonSchemaExamples: ['SUBMITTED'],
            }),
          ),
          batchTypes: Schema.optionalKey(
            Schema.Literals(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'NEW_PAYEE']).annotate({
              description: 'The type of the batch. Can be one of the 3 listed enums.',
              jsonSchemaExamples: ['INTERNAL_TRANSFER'],
            }),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literal('DATE').annotate({
              description: 'You can order the batches by date. No other options at this time',
              jsonSchemaExamples: ['DATE'],
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['DESC', 'ASC']).annotate({
              description: 'You can order the batches by ascending or descending order.',
              jsonSchemaExamples: ['DESC'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional name you give to the batch at creation time.',
              jsonSchemaExamples: ['January 2018 Payroll'],
            }),
          ),
          callbackUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional POST URL that all events for this batch will be sent to.',
              jsonSchemaExamples: ['https://my.webserver.com/cb/payroll'],
            }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({ description: 'GBP or EUR', jsonSchemaExamples: ['EUR'] }),
          ),
          jobNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional job number you can give to the batch to help link it to your own system.',
              jsonSchemaExamples: ['2022-01-PR'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['BANK_TRANSFER', 'INTERNAL_TRANSFER']).annotate({
              description: 'The type of the batch - can be one of the listed 3',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batchUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/approvals',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/banktransfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
              jsonSchemaExamples: ['0'],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of records to return. Defaults to 10 - max is 200.',
              jsonSchemaExamples: ['10'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batchUuid/banktransfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            amount: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'The value of the transaction',
                  jsonSchemaExamples: [500],
                }),
            ),
            destAccountHolderName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The destination account holder name',
                jsonSchemaExamples: ['John Smith'],
              }),
            ),
            destAccountNumber: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The destination Account Number if a GBP bank transfer',
                jsonSchemaExamples: ['12345678'],
              }),
            ),
            destIban: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The destination IBAN if a Euro Bank transfer',
                jsonSchemaExamples: ['IE00AIBK93123412341234'],
              }),
            ),
            destNsc: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The destination Nsc if a GBP bank transfer',
                jsonSchemaExamples: ['123456'],
              }),
            ),
            icanFrom: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'The Fire account ID for the fire.com account the funds are taken from.',
                  jsonSchemaExamples: [2001],
                }),
            ),
            myRef: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The reference on the transaction for your records - not shown to the beneficiary.',
                jsonSchemaExamples: ['Payment to John Smith for Consultancy in device.'],
              }),
            ),
            payeeType: Schema.optionalKey(
              Schema.Literal('ACCOUNT_DETAILS').annotate({
                description:
                  'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
                jsonSchemaExamples: ['ACCOUNT_DETAILS'],
              }),
            ),
            yourRef: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The reference on the transaction - displayed on the beneficiary bank statement.',
                jsonSchemaExamples: ['ACME LTD - INV 23434'],
              }),
            ),
          }),
          Schema.Struct({
            amount: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'The value of the transaction',
                  jsonSchemaExamples: [500],
                }),
            ),
            icanFrom: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'The Fire account ID for the fire.com account the funds are taken from.',
                  jsonSchemaExamples: [2001],
                }),
            ),
            myRef: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The reference on the transaction for your records - not shown to the beneficiary.',
                jsonSchemaExamples: ['Payment to John Smith for Consultancy in device.'],
              }),
            ),
            payeeId: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'The ID of the existing or automatically created payee',
                  jsonSchemaExamples: [15002],
                }),
            ),
            payeeType: Schema.optionalKey(
              Schema.Literal('PAYEE_ID').annotate({
                description: 'Use PAYEE_ID if you are paying existing approved payees (Mode 1).',
                jsonSchemaExamples: ['PAYEE_ID'],
              }),
            ),
            yourRef: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The reference on the transaction - displayed on the beneficiary bank statement.',
                jsonSchemaExamples: ['ACME LTD - INV 23434'],
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/banktransfers/:itemUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          itemUuid: Schema.String.annotate({ description: 'The uuid of the item to remove.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/internaltransfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
              jsonSchemaExamples: ['0'],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of records to return. Defaults to 10 - max is 200.',
              jsonSchemaExamples: ['10'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batchUuid/internaltransfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'amount of funds to be transfered',
                jsonSchemaExamples: [10000],
              }),
          ),
          icanFrom: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The account ID for the fire.com account the funds are taken from',
                jsonSchemaExamples: [2001],
              }),
          ),
          icanTo: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The account ID for the fire.com account the funds are directed to',
                jsonSchemaExamples: [3221],
              }),
          ),
          ref: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reference on the transaction',
              jsonSchemaExamples: ['Moving funds to Operating Account'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/internaltransfers/:itemUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          itemUuid: Schema.String.annotate({
            description: 'The uuid of the item to remove.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/cards', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/cards',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acceptFeesAndCharges: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          addressType: Schema.optionalKey(
            Schema.Literals(['HOME', 'BUSINESS']).annotate({ jsonSchemaExamples: ['BUSINESS'] }),
          ),
          cardPin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [5345] })),
          eurIcan: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [2150] }),
          ),
          gbpIcan: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [2152] }),
          ),
          userId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [3245] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cards/:cardId/block',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The cardid of the card to block' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cards/:cardId/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'The cardid of the card to retrieve the associated transactions',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The number of records to return' }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The page of records to return' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cards/:cardId/unblock',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The cardid of the card to unblock' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/directdebits',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ mandateUuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/directdebits/:directDebitUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directDebitUuid: Schema.String.annotate({
            description: 'The uuid of the direct debit to retrieve.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/directdebits/:directDebitUuid/reject',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directDebitUuid: Schema.String.annotate({
            description: 'The uuid of the direct debit to retrieve.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/mandates', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/mandates/:mandateUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to retrieve.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to update.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/activate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to activate.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to cancel.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/payees', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/paymentrequests',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          additionalFields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'These fields will be dispalyed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
              jsonSchemaExamples: ['ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2'],
            }),
          ),
          amount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
                jsonSchemaExamples: [1000],
              }),
          ),
          collectFields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
              jsonSchemaExamples: ['ADDRESS|REFERENCE|COMMENT1'],
            }),
          ),
          currency: Schema.Literals(['EUR', 'GBP']).annotate({
            description:
              'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
          }),
          description: Schema.String.annotate({
            description:
              'A public facing description of the request. This will be shown to the user when they tap or scan the request.',
            jsonSchemaExamples: ['Gym Fees Oct 2020'],
          }),
          expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'This is the expiry of the payment request. After this time, the payment cannot be paid.',
              jsonSchemaExamples: ['2020-10-22T07:48:56.460Z'],
            }),
          ),
          icanTo: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
              jsonSchemaExamples: [42],
            }),
          mandatoryFields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For the hosted option, these fields will be madatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
              jsonSchemaExamples: ['ADDRESS|REFERENCE|COMMENT1'],
            }),
          ),
          maxNumberPayments: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
              jsonSchemaExamples: [1],
            }),
          ),
          myRef: Schema.String.annotate({
            description: 'An internal description of the request.',
            jsonSchemaExamples: ['Fees'],
          }),
          orderDetails: Schema.optionalKey(
            Schema.Struct({
              comment1: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'This is your own comment for the transaction.',
                  jsonSchemaExamples: ['Additional comments about the transaction'],
                }),
              ),
              comment2: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'This is your own comment for the transaction.',
                  jsonSchemaExamples: ['Additional comments about the transaction'],
                }),
              ),
              customerNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Use this field to store a customer number for the transaction (for example).',
                  jsonSchemaExamples: ['123645'],
                }),
              ),
              deliveryAddressLine1: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The first line of the delivery address.',
                  jsonSchemaExamples: ['12 The Street'],
                }),
              ),
              deliveryAddressLine2: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The second line of the delivery address.',
                  jsonSchemaExamples: ['The Way'],
                }),
              ),
              deliveryCity: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Delivery address city',
                  jsonSchemaExamples: ['London'],
                }),
              ),
              deliveryCountry: Schema.optionalKey(
                Schema.String.annotate({
                  description: '2-digit code for the country',
                  jsonSchemaExamples: ['GB'],
                }),
              ),
              deliveryPostCode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Delivery address post code',
                  jsonSchemaExamples: ['EC15155'],
                }),
              ),
              merchantCustomerIdentification: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'This is a reference you use to uniquely identify each of your customers.',
                  jsonSchemaExamples: [8303863544],
                }),
              ),
              merchantNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Your Merchant Number (if applicable).',
                  jsonSchemaExamples: ['1234567'],
                }),
              ),
              orderId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
                  jsonSchemaExamples: ['6c28a47d-4502-4111'],
                }),
              ),
              productId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Use this field to store a product id for the transaction (for example).',
                  jsonSchemaExamples: ['ZFDAA-1221'],
                }),
              ),
              variableReference: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Use this field to store any other reference for the transaction (for example, a phone number).',
                  jsonSchemaExamples: ['John Doe'],
                }),
              ),
            }),
          ),
          returnUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
              jsonSchemaExamples: ['https://example.com/callback'],
            }),
          ),
          type: Schema.Literal('OTHER').annotate({
            description: 'The type of Fire Open Payment that was created',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentUuid: Schema.String.annotate({
            description: 'The unique id for the transaction.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Lists a specific User', jsonSchemaExamples: [14059] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users', (c) => { throw new Error('Not implemented') })
