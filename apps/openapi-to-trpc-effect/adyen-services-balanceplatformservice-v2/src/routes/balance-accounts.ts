import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AmountSchema,
  BalanceAccountConfigurationSchema,
  BalanceAccountConfigurationsSchema,
  BalanceAccountInfoSchema,
  BalanceAccountSchema,
  BalanceSweepConfigurationsResponseSchema,
  CreateScaInformationSchema,
  LimitStatusSchema,
  PaginatedPaymentInstrumentsResponseSchema,
  PayoutScheduleExecutionsSchema,
  PayoutSweepExecutionsSchema,
  PlatformPaymentConfigurationSchema,
  RecurringTopUpSchema,
  RecurringTopUpsResultSchema,
  ScopeSchema,
  SweepConfigurationV2Schema,
  SweepCounterpartySchema,
  SweepScheduleSchema,
  TopUpAmountSchema,
  TopUpAmountUpdateSchema,
  TopUpCounterpartySchema,
  TransactionRulesResponseSchema,
  TransferLimitListResponseSchema,
  TransferLimitSchema,
  TransferTypeSchema,
  TriggerSchema,
  TriggerUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const balanceAccountsRouter = t.router({
  postBalanceAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(BalanceAccountInfoSchema))
    .output(Schema.toStandardSchemaV1(BalanceAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdSweeps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BalanceSweepConfigurationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalanceAccountsBalanceAccountIdSweeps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.String,
          category: Schema.optionalKey(
            Schema.Literals(['bank', 'internal', 'platformPayment']).annotate({
              description:
                'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
            }),
          ),
          counterparty: SweepCounterpartySchema.annotate({
            description:
              'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
          }),
          currency: Schema.String.annotate({
            description:
              'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
            }),
          ),
          priorities: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
            ).annotate({
              description:
                'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.Literals([
              'accountHierarchyNotActive',
              'amountLimitExceeded',
              'approved',
              'counterpartyAccountBlocked',
              'counterpartyAccountClosed',
              'counterpartyAccountNotFound',
              'counterpartyAddressRequired',
              'counterpartyBankTimedOut',
              'counterpartyBankUnavailable',
              'directDebitNotSupported',
              'error',
              'notEnoughBalance',
              'refusedByCounterpartyBank',
              'routeNotFound',
              'transferInstrumentDoesNotExist',
              'unknown',
            ]).annotate({ description: 'The reason for disabling the sweep.', readOnly: true }),
          ),
          reasonDetail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The human readable reason for disabling the sweep.',
              readOnly: true,
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 80, {
                expected: 'a string of at most 80 characters',
              }),
            ).annotate({ description: 'Your reference for the sweep configuration.' }),
          ),
          referenceForBeneficiary: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 80, {
                expected: 'a string of at most 80 characters',
              }),
            ).annotate({
              description:
                'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
            }),
          ),
          schedule: SweepScheduleSchema.annotate({
            description:
              'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
          }),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
            }),
          ),
          sweepAmount: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
            }),
          ),
          targetAmount: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
            }),
          ),
          triggerAmount: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
            }),
          ),
          type: Schema.Literals(['pull', 'push'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('push')))
            .annotate({
              description:
                'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SweepConfigurationV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdSweepsSweepId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SweepConfigurationV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalanceAccountsBalanceAccountIdSweepsSweepId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBalanceAccountsBalanceAccountIdSweepsSweepId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.String,
          sweepId: Schema.String,
          category: Schema.optionalKey(
            Schema.Literals(['bank', 'internal', 'platformPayment']).annotate({
              description:
                'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
            }),
          ),
          counterparty: Schema.optionalKey(
            SweepCounterpartySchema.annotate({
              description:
                'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
            }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the sweep.',
              readOnly: true,
            }),
          ),
          priorities: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
            ).annotate({
              description:
                'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.Literals([
              'accountHierarchyNotActive',
              'amountLimitExceeded',
              'approved',
              'counterpartyAccountBlocked',
              'counterpartyAccountClosed',
              'counterpartyAccountNotFound',
              'counterpartyAddressRequired',
              'counterpartyBankTimedOut',
              'counterpartyBankUnavailable',
              'directDebitNotSupported',
              'error',
              'notEnoughBalance',
              'refusedByCounterpartyBank',
              'routeNotFound',
              'transferInstrumentDoesNotExist',
              'unknown',
            ]).annotate({ description: 'The reason for disabling the sweep.', readOnly: true }),
          ),
          reasonDetail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The human readable reason for disabling the sweep.',
              readOnly: true,
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 80, {
                expected: 'a string of at most 80 characters',
              }),
            ).annotate({ description: 'Your reference for the sweep configuration.' }),
          ),
          referenceForBeneficiary: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 80, {
                expected: 'a string of at most 80 characters',
              }),
            ).annotate({
              description:
                'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
            }),
          ),
          schedule: Schema.optionalKey(
            SweepScheduleSchema.annotate({
              description:
                'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
            }),
          ),
          sweepAmount: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
            }),
          ),
          targetAmount: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
            }),
          ),
          triggerAmount: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
            }),
          ),
          type: Schema.Literals(['pull', 'push'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('push')))
            .annotate({
              description:
                'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SweepConfigurationV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BalanceAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBalanceAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          accountHolderId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description:
                'A human-readable description of the balance account. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
            }),
          ),
          platformPaymentConfiguration: Schema.optionalKey(
            PlatformPaymentConfigurationSchema.annotate({
              description:
                'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({ description: 'Your reference to the balance account.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'closed', 'inactive', 'suspended']).annotate({
              description:
                'The status of the balance account. Payment instruments linked to the balance account can only be used if the balance account status is **active**.\n\nPossible values: **active**, **closed**, **suspended**.',
            }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BalanceAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsIdPaymentInstruments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPaymentInstrumentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsIdTransactionRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransactionRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdPayoutSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.String,
          currency: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BalanceAccountConfigurationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalanceAccountsBalanceAccountIdPayoutSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.String,
          balancePlatformPayoutScheduleId: Schema.String.annotate({
            description:
              'The unique identifier of the payout schedule that is applied to the balance account.',
          }),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for this schedule.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies whether the payout schedule is enabled immediately after it is created.',
            }),
          ),
          frequency: Schema.optionalKey(
            Schema.Literals(['daily', 'weekly', 'weekdays', 'monthly']).annotate({
              description:
                'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
            }),
          ),
          frequencyValue: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
            }),
          ),
          maxPayoutAmount: Schema.optionalKey(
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
                  'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
              }),
          ),
          minPayoutAmount: Schema.optionalKey(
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
                  'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
              }),
          ),
          reference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The merchant reference that will be shown only in the schedule.',
            }),
          ),
          referenceForBeneficiary: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
            }),
          ),
          retainedAmount: Schema.optionalKey(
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
                  'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
              }),
          ),
          salesDayClosingTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
              jsonSchemaDeprecated: true,
            }),
          ),
          transferInstrumentId: Schema.String.annotate({
            description:
              'The unique identifier of the transfer instrument to which the funds are paid out.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BalanceAccountConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdPayoutSchedulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BalanceAccountConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalanceAccountsBalanceAccountIdPayoutSchedulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBalanceAccountsBalanceAccountIdPayoutSchedulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.String,
          id: Schema.String,
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Specifies whether the payout schedule is enabled immediately after it is created.',
            }),
          ),
          frequency: Schema.optionalKey(
            Schema.Literals(['daily', 'weekly', 'weekdays', 'monthly']).annotate({
              description:
                'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
            }),
          ),
          frequencyValue: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
            }),
          ),
          maxPayoutAmount: Schema.optionalKey(
            Schema.NullOr(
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
                ),
            ).annotate({
              description:
                'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
            }),
          ),
          minPayoutAmount: Schema.optionalKey(
            Schema.NullOr(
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
                ),
            ).annotate({
              description:
                'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
            }),
          ),
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The merchant reference that will be shown only in the schedule.',
            }),
          ),
          referenceForBeneficiary: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
            }),
          ),
          retainedAmount: Schema.optionalKey(
            Schema.NullOr(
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
                ),
            ).annotate({
              description:
                'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
            }),
          ),
          salesDayClosingTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
              jsonSchemaDeprecated: true,
            }),
          ),
          transferInstrumentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the transfer instrument to which the funds are paid out.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BalanceAccountConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.String,
          id: Schema.String,
          results: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(10)),
          ),
          offset: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayoutScheduleExecutionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdRecurringTopUps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecurringTopUpsResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalanceAccountsBalanceAccountIdRecurringTopUps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.String,
          counterparty: TopUpCounterpartySchema.annotate({
            description: 'The details about the counterparty that is funding the top-up. ',
          }),
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ).annotate({
            description:
              'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
          }),
          referenceForBeneficiary: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 80, {
                expected: 'a string of at most 80 characters',
              }),
            ).annotate({
              description:
                ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
            }),
          ),
          topUpAmount: TopUpAmountSchema.annotate({
            description:
              'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
          }),
          trigger: TriggerSchema.annotate({
            description:
              'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecurringTopUpSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, topUpId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.String,
          topUpId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 140, {
                expected: 'a string of at most 140 characters',
              }),
            ).annotate({
              description:
                'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
            }),
          ),
          referenceForBeneficiary: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 80, {
                  expected: 'a string of at most 80 characters',
                }),
              ),
            ).annotate({
              description:
                ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['active', 'inactive'])).annotate({
              description:
                'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
            }),
          ),
          topUpAmount: Schema.optionalKey(
            TopUpAmountUpdateSchema.annotate({
              description:
                'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
            }),
          ),
          trigger: Schema.optionalKey(
            TriggerUpdateSchema.annotate({
              description:
                'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecurringTopUpSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.String,
          sweepId: Schema.String,
          results: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(10)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayoutSweepExecutionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsIdTransferLimits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          scope: Schema.optionalKey(ScopeSchema),
          transferType: Schema.optionalKey(TransferTypeSchema),
          status: Schema.optionalKey(LimitStatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferLimitListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalanceAccountsIdTransferLimits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          amount: AmountSchema.annotate({
            description:
              'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
          }),
          endsAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your reference for the transfer limit.' }),
          ),
          scaInformation: Schema.optionalKey(
            CreateScaInformationSchema.annotate({
              description: 'Information for the Strong Customer Authentication (SCA)',
            }),
          ),
          scope: ScopeSchema.annotate({
            description:
              'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
          }),
          startsAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
            }),
          ),
          transferType: TransferTypeSchema.annotate({
            description:
              'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferLimitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalanceAccountsIdTransferLimitsApprove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          transferLimitIds: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(2147483647))
            .annotate({
              description:
                'A list that includes the `transferLimitId` of all the pending transfer limits you want to approve.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsIdTransferLimitsCurrent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          scope: Schema.optionalKey(ScopeSchema),
          transferType: Schema.optionalKey(TransferTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferLimitListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsIdTransferLimitsTransferLimitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferLimitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalanceAccountsIdTransferLimitsTransferLimitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
