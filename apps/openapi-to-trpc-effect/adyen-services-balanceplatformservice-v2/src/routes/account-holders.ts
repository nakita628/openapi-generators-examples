import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountHolderCapabilitySchema,
  AccountHolderInfoSchema,
  AccountHolderSchema,
  ContactDetailsSchema,
  GetTaxFormResponseSchema,
  PaginatedBalanceAccountsResponseSchema,
  TaxFormSummaryResponseSchema,
  TransactionRulesResponseSchema,
  VerificationDeadlineSchema,
} from '../components'

const t = initTRPC.create()

export const accountHoldersRouter = t.router({
  postAccountHolders: t.procedure
    .input(Schema.toStandardSchemaV1(AccountHolderInfoSchema))
    .output(Schema.toStandardSchemaV1(AccountHolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountHoldersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountHolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountHoldersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          balancePlatform: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
            }),
          ),
          capabilities: Schema.optionalKey(
            Schema.Record(Schema.String, AccountHolderCapabilitySchema).annotate({
              description:
                'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
            }),
          ),
          contactDetails: Schema.optionalKey(
            ContactDetailsSchema.annotate({
              description: 'Contact details of the account holder.',
              jsonSchemaDeprecated: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({ description: 'Your description for the account holder.' }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
            }),
          ),
          migratedAccountHolderCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the migrated account holder in the classic integration.',
              readOnly: true,
            }),
          ),
          primaryBalanceAccount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({ description: 'Your reference for the account holder.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'closed', 'suspended']).annotate({
              description:
                'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
            }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
            }),
          ),
          verificationDeadlines: Schema.optionalKey(
            Schema.Array(VerificationDeadlineSchema).annotate({
              description:
                'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountHolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountHoldersIdBalanceAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedBalanceAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountHoldersIdTaxForms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          formType: Schema.Literals(['US1099k', 'US1099nec']),
          year: Schema.Number.check(Schema.isInt32()),
          legalEntityId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTaxFormResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountHoldersIdTransactionRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransactionRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountHoldersIdTaxFormSummary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, formType: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaxFormSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
