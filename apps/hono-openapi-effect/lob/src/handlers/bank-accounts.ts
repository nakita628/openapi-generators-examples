import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DateFilterSchema,
  MetadataSchema,
  BankIdSchema,
  BankAccountVerifySchema,
  BankAccountBaseSchema,
  BankAccountErrorResponse,
  PostBankAccountResponse,
  BankAccountDeletedResponse,
  AllBankAccountsResponse,
} from '../components'

export const bankAccountsHandler = new Hono()
  .post(
    '/bank_accounts/:bank_id/verify',
    describeRoute({
      operationId: 'bank_account_verify',
      summary: 'Verify',
      description:
        "Verify a bank account in order to create a check.\n\nCheck the `microdeposit_type` field returned by `GET /v1/bank_accounts/:id` to determine which parameter to submit:\n- `amounts` — provide the two microdeposit amounts (in cents) that appeared\n  in the bank account statement.\n\n- `descriptor_code` — provide the 6-character code (beginning with `SM`)\n  from the bank statement descriptor of the single $0.01 microdeposit.\n\n\nSubmitting the wrong parameter type for the account's `microdeposit_type` will return an error.",
      tags: ['Bank Accounts'],
      responses: { '200': PostBankAccountResponse, default: BankAccountErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bank_id: BankIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(BankAccountVerifySchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              amounts: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(100),
                      ),
                  ).check(Schema.isBetweenLength(2, 2)),
                ),
              ).annotate({
                description:
                  'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['amounts'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              descriptor_code: Schema.String.check(
                Schema.isPattern(/^[Ss][Mm][A-Za-z0-9]{4}$/),
                Schema.makeFilter((input) => [...input].length === 6, {
                  expected: 'a string of 6 characters',
                }),
              ).annotate({
                description:
                  'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['descriptor_code'].includes(key)),
            ),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank_accounts/:bank_id',
    describeRoute({
      operationId: 'bank_account_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing bank account. You need only supply the unique bank account identifier that was returned upon bank account creation.',
      tags: ['Bank Accounts'],
      responses: {
        '200': {
          description: 'Returns a bank account object',
          content: { $ref: '#/components/mediaTypes/bank_account' },
        },
        default: BankAccountErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bank_id: BankIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bank_accounts/:bank_id',
    describeRoute({
      operationId: 'bank_account_delete',
      summary: 'Delete',
      description: 'Permanently deletes a bank account. It cannot be undone.',
      tags: ['Bank Accounts'],
      responses: { '200': BankAccountDeletedResponse, default: BankAccountErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bank_id: BankIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank_accounts',
    describeRoute({
      operationId: 'bank_accounts_list',
      summary: 'List',
      description:
        'Returns a list of your bank accounts. The bank accounts are returned sorted by creation date, with the most recently created bank accounts appearing first.',
      tags: ['Bank Accounts'],
      responses: { '200': AllBankAccountsResponse, default: BankAccountErrorResponse },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          date_created: Schema.optionalKey(DateFilterSchema),
          metadata: Schema.optionalKey(MetadataSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_accounts',
    describeRoute({
      operationId: 'bank_account_create',
      summary: 'Create',
      description:
        'Creates a new bank account with the provided properties. Bank accounts created in live mode will need to be verified via micro deposits before being able to send live checks. The deposits will appear in the bank account in 2-3 business days and have the description "VERIFICATION".',
      tags: ['Bank Accounts'],
      responses: { '200': PostBankAccountResponse, default: BankAccountErrorResponse },
    }),
    validator('json', Schema.toStandardSchemaV1(BankAccountBaseSchema)),
    validator('form', Schema.toStandardSchemaV1(BankAccountBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
