import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get('/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/accounts',
    sValidator(
      'json',
      v.partial(
        v.object({
          acceptFeesAndCharges: v.pipe(
            v.boolean(),
            v.description('a field to indicate you accept the fee for a new account'),
          ),
          accountName: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Name to give the new account'),
            v.metadata({ examples: ['Operating Account'] }),
          ),
          currency: v.pipe(
            v.picklist(['EUR', 'GBP']),
            v.description('The currency of the new account'),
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
      v.object({
        ican: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ican of the account to retrieve'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican/transactions',
    sValidator(
      'param',
      v.object({
        ican: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ican of the account to retrieve'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The number of records to return. Defaults to 10 - max is 200.'),
        ),
        offset: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican/transactions/filter',
    sValidator(
      'param',
      v.object({
        ican: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ican of the account to retrieve'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        dateRangeFrom: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('A millisecond epoch time specifying the date range start date.'),
        ),
        dateRangeTo: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('A millisecond epoch time specifying the date range end date.'),
        ),
        searchKeyword: v.pipe(
          v.string(),
          v.description('Search term to filter by from the reference field (`myRef`).'),
        ),
        transactionTypes: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            'One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.',
          ),
        ),
        offset: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps',
    sValidator(
      'json',
      v.partial(
        v.object({
          applicationName: v.pipe(
            v.string(),
            v.description('A name for the API Application to help you identify it'),
            v.metadata({ examples: ['Batch Processing API'] }),
          ),
          enabled: v.pipe(
            v.boolean(),
            v.description('Whether or not this API Application can be used'),
            v.metadata({ examples: [true] }),
          ),
          expiry: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date that this API Application can no longer be used.'),
            v.metadata({ examples: ['2019-08-22T07:48:56.460Z'] }),
          ),
          ican: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The ICAN of one of your Fire accounts. Restrict this API Application to a certan account.',
            ),
          ),
          numberOfPayeeApprovalsRequired: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of approvals required to create a payee in a batch'),
            v.metadata({ examples: [1] }),
          ),
          numberOfPaymentApprovalsRequired: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of approvals required to process a payment in a batch'),
            v.metadata({ examples: [1] }),
          ),
          permissions: v.pipe(
            v.array(v.string()),
            v.description('The list of permissions required'),
            v.metadata({
              examples: [['PERM_BUSINESS_POST_PAYMENT_REQUEST', 'PERM_BUSINESS_GET_ASPSPS']],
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
      v.partial(
        v.object({
          clientId: v.pipe(
            v.string(),
            v.description('The Client ID for this API Application'),
            v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
          ),
          clientSecret: v.pipe(
            v.string(),
            v.description(
              'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
            ),
            v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
          ),
          grantType: v.pipe(
            v.literal('AccessToken'),
            v.description(
              'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
            ),
          ),
          nonce: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
            ),
            v.metadata({ examples: [728345638475] }),
          ),
          refreshToken: v.pipe(
            v.string(),
            v.description('The Refresh Token for this API Application'),
            v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/aspsps', sValidator('query', v.partial(v.object({ currency: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batches',
    sValidator(
      'query',
      v.partial(
        v.object({
          batchStatus: v.pipe(
            v.picklist(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED']),
            v.description('The status of the batch if internal transfer.'),
            v.metadata({ examples: ['SUBMITTED'] }),
          ),
          batchTypes: v.pipe(
            v.picklist(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'NEW_PAYEE']),
            v.description('The type of the batch. Can be one of the 3 listed enums.'),
            v.metadata({ examples: ['INTERNAL_TRANSFER'] }),
          ),
          orderBy: v.pipe(
            v.literal('DATE'),
            v.description('You can order the batches by date. No other options at this time'),
            v.metadata({ examples: ['DATE'] }),
          ),
          order: v.pipe(
            v.picklist(['DESC', 'ASC']),
            v.description('You can order the batches by ascending or descending order.'),
            v.metadata({ examples: ['DESC'] }),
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
      v.partial(
        v.object({
          batchName: v.pipe(
            v.string(),
            v.description('An optional name you give to the batch at creation time.'),
            v.metadata({ examples: ['January 2018 Payroll'] }),
          ),
          callbackUrl: v.pipe(
            v.string(),
            v.description('An optional POST URL that all events for this batch will be sent to.'),
            v.metadata({ examples: ['https://my.webserver.com/cb/payroll'] }),
          ),
          currency: v.pipe(
            v.string(),
            v.description('GBP or EUR'),
            v.metadata({ examples: ['EUR'] }),
          ),
          jobNumber: v.pipe(
            v.string(),
            v.description(
              'An optional job number you can give to the batch to help link it to your own system.',
            ),
            v.metadata({ examples: ['2022-01-PR'] }),
          ),
          type: v.pipe(
            v.picklist(['BANK_TRANSFER', 'INTERNAL_TRANSFER']),
            v.description('The type of the batch - can be one of the listed 3'),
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
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batchUuid',
    sValidator(
      'param',
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid',
    sValidator(
      'param',
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/approvals',
    sValidator(
      'param',
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/banktransfers',
    sValidator(
      'param',
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
            ),
            v.metadata({ examples: ['0'] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of records to return. Defaults to 10 - max is 200.'),
            v.metadata({ examples: ['10'] }),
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
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.union([
        v.partial(
          v.object({
            amount: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The value of the transaction'),
              v.metadata({ examples: [500] }),
            ),
            destAccountHolderName: v.pipe(
              v.string(),
              v.description('The destination account holder name'),
              v.metadata({ examples: ['John Smith'] }),
            ),
            destAccountNumber: v.pipe(
              v.string(),
              v.description('The destination Account Number if a GBP bank transfer'),
              v.metadata({ examples: ['12345678'] }),
            ),
            destIban: v.pipe(
              v.string(),
              v.description('The destination IBAN if a Euro Bank transfer'),
              v.metadata({ examples: ['IE00AIBK93123412341234'] }),
            ),
            destNsc: v.pipe(
              v.string(),
              v.description('The destination Nsc if a GBP bank transfer'),
              v.metadata({ examples: ['123456'] }),
            ),
            icanFrom: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The Fire account ID for the fire.com account the funds are taken from.',
              ),
              v.metadata({ examples: [2001] }),
            ),
            myRef: v.pipe(
              v.string(),
              v.description(
                'The reference on the transaction for your records - not shown to the beneficiary.',
              ),
              v.metadata({ examples: ['Payment to John Smith for Consultancy in device.'] }),
            ),
            payeeType: v.pipe(
              v.literal('ACCOUNT_DETAILS'),
              v.description(
                'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
              ),
              v.metadata({ examples: ['ACCOUNT_DETAILS'] }),
            ),
            yourRef: v.pipe(
              v.string(),
              v.description(
                'The reference on the transaction - displayed on the beneficiary bank statement.',
              ),
              v.metadata({ examples: ['ACME LTD - INV 23434'] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            amount: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The value of the transaction'),
              v.metadata({ examples: [500] }),
            ),
            icanFrom: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The Fire account ID for the fire.com account the funds are taken from.',
              ),
              v.metadata({ examples: [2001] }),
            ),
            myRef: v.pipe(
              v.string(),
              v.description(
                'The reference on the transaction for your records - not shown to the beneficiary.',
              ),
              v.metadata({ examples: ['Payment to John Smith for Consultancy in device.'] }),
            ),
            payeeId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The ID of the existing or automatically created payee'),
              v.metadata({ examples: [15002] }),
            ),
            payeeType: v.pipe(
              v.literal('PAYEE_ID'),
              v.description('Use PAYEE_ID if you are paying existing approved payees (Mode 1).'),
              v.metadata({ examples: ['PAYEE_ID'] }),
            ),
            yourRef: v.pipe(
              v.string(),
              v.description(
                'The reference on the transaction - displayed on the beneficiary bank statement.',
              ),
              v.metadata({ examples: ['ACME LTD - INV 23434'] }),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/banktransfers/:itemUuid',
    sValidator(
      'param',
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
        itemUuid: v.pipe(v.string(), v.description('The uuid of the item to remove.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/internaltransfers',
    sValidator(
      'param',
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
            ),
            v.metadata({ examples: ['0'] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of records to return. Defaults to 10 - max is 200.'),
            v.metadata({ examples: ['10'] }),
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
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          amount: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('amount of funds to be transfered'),
            v.metadata({ examples: [10000] }),
          ),
          icanFrom: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The account ID for the fire.com account the funds are taken from'),
            v.metadata({ examples: [2001] }),
          ),
          icanTo: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The account ID for the fire.com account the funds are directed to'),
            v.metadata({ examples: [3221] }),
          ),
          ref: v.pipe(
            v.string(),
            v.description('The reference on the transaction'),
            v.metadata({ examples: ['Moving funds to Operating Account'] }),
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
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
        itemUuid: v.pipe(
          v.string(),
          v.description('The uuid of the item to remove.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/cards', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/cards',
    sValidator(
      'json',
      v.partial(
        v.object({
          acceptFeesAndCharges: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          addressType: v.pipe(
            v.picklist(['HOME', 'BUSINESS']),
            v.metadata({ examples: ['BUSINESS'] }),
          ),
          cardPin: v.pipe(v.string(), v.metadata({ examples: [5345] })),
          eurIcan: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [2150] }),
          ),
          gbpIcan: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [2152] }),
          ),
          userId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [3245] }),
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
      v.object({
        cardId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The cardid of the card to block'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cards/:cardId/transactions',
    sValidator(
      'param',
      v.object({
        cardId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The cardid of the card to retrieve the associated transactions'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of records to return'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The page of records to return'),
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
      v.object({
        cardId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The cardid of the card to unblock'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/directdebits', sValidator('query', v.object({ mandateUuid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/directdebits/:directDebitUuid',
    sValidator(
      'param',
      v.object({
        directDebitUuid: v.pipe(
          v.string(),
          v.description('The uuid of the direct debit to retrieve.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/directdebits/:directDebitUuid/reject',
    sValidator(
      'param',
      v.object({
        directDebitUuid: v.pipe(
          v.string(),
          v.description('The uuid of the direct debit to retrieve.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/mandates', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/mandates/:mandateUuid',
    sValidator(
      'param',
      v.object({
        mandateUuid: v.pipe(
          v.string(),
          v.description('The uuid of the mandate to retrieve.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid',
    sValidator(
      'param',
      v.object({
        mandateUuid: v.pipe(
          v.string(),
          v.description('The uuid of the mandate to update.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/activate',
    sValidator(
      'param',
      v.object({
        mandateUuid: v.pipe(
          v.string(),
          v.description('The uuid of the mandate to activate.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/cancel',
    sValidator(
      'param',
      v.object({
        mandateUuid: v.pipe(
          v.string(),
          v.description('The uuid of the mandate to cancel.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/payees', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/paymentrequests',
    sValidator(
      'json',
      v.object({
        additionalFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'These fields will be dispalyed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
            ),
            v.metadata({ examples: ['ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2'] }),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            ),
            v.metadata({ examples: [1000] }),
          ),
        ),
        collectFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
            ),
            v.metadata({ examples: ['ADDRESS|REFERENCE|COMMENT1'] }),
          ),
        ),
        currency: v.pipe(
          v.picklist(['EUR', 'GBP']),
          v.description(
            'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'A public facing description of the request. This will be shown to the user when they tap or scan the request.',
          ),
          v.metadata({ examples: ['Gym Fees Oct 2020'] }),
        ),
        expiry: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'This is the expiry of the payment request. After this time, the payment cannot be paid.',
            ),
            v.metadata({ examples: ['2020-10-22T07:48:56.460Z'] }),
          ),
        ),
        icanTo: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
          ),
          v.metadata({ examples: [42] }),
        ),
        mandatoryFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "For the hosted option, these fields will be madatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
            ),
            v.metadata({ examples: ['ADDRESS|REFERENCE|COMMENT1'] }),
          ),
        ),
        maxNumberPayments: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        myRef: v.pipe(
          v.string(),
          v.description('An internal description of the request.'),
          v.metadata({ examples: ['Fees'] }),
        ),
        orderDetails: v.optional(
          v.partial(
            v.object({
              comment1: v.pipe(
                v.string(),
                v.description('This is your own comment for the transaction.'),
                v.metadata({ examples: ['Additional comments about the transaction'] }),
              ),
              comment2: v.pipe(
                v.string(),
                v.description('This is your own comment for the transaction.'),
                v.metadata({ examples: ['Additional comments about the transaction'] }),
              ),
              customerNumber: v.pipe(
                v.string(),
                v.description(
                  'Use this field to store a customer number for the transaction (for example).',
                ),
                v.metadata({ examples: ['123645'] }),
              ),
              deliveryAddressLine1: v.pipe(
                v.string(),
                v.description('The first line of the delivery address.'),
                v.metadata({ examples: ['12 The Street'] }),
              ),
              deliveryAddressLine2: v.pipe(
                v.string(),
                v.description('The second line of the delivery address.'),
                v.metadata({ examples: ['The Way'] }),
              ),
              deliveryCity: v.pipe(
                v.string(),
                v.description('Delivery address city'),
                v.metadata({ examples: ['London'] }),
              ),
              deliveryCountry: v.pipe(
                v.string(),
                v.description('2-digit code for the country'),
                v.metadata({ examples: ['GB'] }),
              ),
              deliveryPostCode: v.pipe(
                v.string(),
                v.description('Delivery address post code'),
                v.metadata({ examples: ['EC15155'] }),
              ),
              merchantCustomerIdentification: v.pipe(
                v.string(),
                v.description(
                  'This is a reference you use to uniquely identify each of your customers.',
                ),
                v.metadata({ examples: [8303863544] }),
              ),
              merchantNumber: v.pipe(
                v.string(),
                v.description('Your Merchant Number (if applicable).'),
                v.metadata({ examples: ['1234567'] }),
              ),
              orderId: v.pipe(
                v.string(),
                v.description(
                  'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
                ),
                v.metadata({ examples: ['6c28a47d-4502-4111'] }),
              ),
              productId: v.pipe(
                v.string(),
                v.description(
                  'Use this field to store a product id for the transaction (for example).',
                ),
                v.metadata({ examples: ['ZFDAA-1221'] }),
              ),
              variableReference: v.pipe(
                v.string(),
                v.description(
                  'Use this field to store any other reference for the transaction (for example, a phone number).',
                ),
                v.metadata({ examples: ['John Doe'] }),
              ),
            }),
          ),
        ),
        returnUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
            ),
            v.metadata({ examples: ['https://example.com/callback'] }),
          ),
        ),
        type: v.pipe(
          v.literal('OTHER'),
          v.description('The type of Fire Open Payment that was created'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentUuid',
    sValidator(
      'param',
      v.object({
        paymentUuid: v.pipe(
          v.string(),
          v.description('The unique id for the transaction.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user/:userId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Lists a specific User'),
          v.metadata({ examples: [14059] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users', (c) => { throw new Error('Not implemented') })
