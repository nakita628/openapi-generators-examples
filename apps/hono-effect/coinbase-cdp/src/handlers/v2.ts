import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountTypeSchema,
  AccountIdSchema,
  UrlSchema,
  CapabilityNameSchema,
  CreateAccountRequestSchema,
  UpdateAccountPolicyRequestSchema,
  AssetSchema,
  CustomerIdSchema,
  CustomerTypeSchema,
  EmailSchema,
  CountryCodeSchema,
  PhoneNumberSchema,
  CreateCustomerRequestSchema,
  UpdateCustomerRequestSchema,
  DepositDestinationTypeSchema,
  DepositDestinationStatusSchema,
  DepositDestinationIdSchema,
  BlockchainAddressSchema,
  CreateDepositDestinationRequestSchema,
  TransferStatusSchema,
  PaymentMethodIdSchema,
  TransferRequestSchema,
  DepositTravelRuleRequestSchema,
  PaymentSessionIdSchema,
  PaymentSourceNetworkSchema,
  AuthorizationIdSchema,
  PaymentActionStatusSchema,
  ExternalReferenceIdSchema,
  CustomerReferenceCodeSchema,
  CaptureIdSchema,
  VoidIdSchema,
  RefundIdSchema,
  CreatePaymentSessionRequestSchema,
  CancelPaymentSessionRequestSchema,
  EIP712MessageSchema,
  WalletAuthorizationRequestSchema,
  CoinbaseAuthorizationRequestSchema,
  MandateIdSchema,
  MandateAuthorizationRequestSchema,
  CreateCaptureRequestSchema,
  CreateVoidRequestSchema,
  CreateRefundRequestSchema,
  MandateStatusSchema,
  CreateMandateRequestSchema,
  CancelMandateRequestSchema,
  RevocationIdSchema,
  WalletRevocationRequestSchema,
  ApprovalIdSchema,
  WalletApprovalRequestSchema,
  CreateTopUpLinkRequestSchema,
  DisbursementIdSchema,
  CreateDisbursementRequestSchema,
  OAuth2ProviderTypeSchema,
  AuthenticationMethodsSchema,
  BorrowProductNetworkSchema,
  BorrowProductProtocolSchema,
  BorrowProductIdSchema,
  PaymasterContextSchema,
  VaultIdSchema,
  EoaVaultDepositRequestSchema,
  EoaVaultWithdrawRequestSchema,
  RevokeDelegationRequestSchema,
  EvmEip7702DelegationNetworkSchema,
  EvmUserOperationNetworkSchema,
  EvmCallSchema,
  CreateBorrowPositionRequestSchema,
  AdjustBorrowPositionRequestSchema,
  CloseBorrowPositionRequestSchema,
  SmartAccountVaultDepositRequestSchema,
  SmartAccountVaultWithdrawRequestSchema,
  X402VersionSchema,
  X402PaymentRequirementsSchema,
  X402PaymentRequiredSchema,
  X402PaymentPayloadSchema,
  CreateSpendPermissionRequestSchema,
  RevokeSpendPermissionRequestSchema,
  EoaVaultRedeemFeesRequestSchema,
  SmartAccountVaultRedeemFeesRequestSchema,
  DepositToVaultWithEvmAccountRequestSchema,
  DepositToVaultWithEvmSmartAccountRequestSchema,
  WithdrawFromVaultWithEvmAccountRequestSchema,
  WithdrawFromVaultWithEvmSmartAccountRequestSchema,
  EvmSwapsNetworkSchema,
  ToTokenSchema,
  FromTokenSchema,
  FromAmountSchema,
  TakerSchema,
  SignerAddressSchema,
  GasPriceSchema,
  ListEvmTokenBalancesNetworkSchema,
  PolicyRulesSchema,
  SimulatePoliciesRequestSchema,
  PausePolicyRequestSchema,
  ListSolanaTokenBalancesNetworkSchema,
  OnchainDataQuerySchema,
  WebhookSubscriptionRequestSchema,
  WebhookSubscriptionUpdateRequestSchema,
  WebhookMatchStatusSchema,
  X402McpRequestSchema,
  X402ValidateRequestSchema,
  InitiateOnrampVerificationRequestSchema,
  OnrampVerificationIdSchema,
  SubmitOnrampVerificationRequestSchema,
  OnrampOrderPaymentMethodTypeIdSchema,
  OnrampUserAuthTokenSchema,
  OnrampSessionRequestSchema,
  CreateOnrampMobileSessionRequestSchema,
  IosAttestationRegistrationRequestSchema,
  OnrampUserIdTypeSchema,
  OnrampLimitUpgradeRequestSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(
            Schema.Unknown.pipe(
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
                  Schema.String.check(
                    Schema.isPattern(
                      /^(entity|customer)(_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?$/,
                    ),
                  ).annotate({
                    description:
                      'An owner filter value. Can be a specific Owner ID (e.g. `entity_<uuid>`, `customer_<uuid>`) or an owner type wildcard (`entity`, `customer`).',
                  }),
                ),
              ),
            ),
          ),
          type: Schema.optionalKey(AccountTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/accounts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/policy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:accountId/policy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateAccountPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/accounts/:accountId/policy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/balances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/balances/:asset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema, asset: AssetSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateCustomerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/requirements',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerType: CustomerTypeSchema,
          capabilities: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(CapabilityNameSchema).check(Schema.isMinLength(1))),
          ),
          countryCode: Schema.optionalKey(CountryCodeSchema),
          citizenship: Schema.optionalKey(CountryCodeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateCustomerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deposit-destinations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(AccountIdSchema),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cryptocurrency address to filter by. Format depends on the network (e.g., 0x-prefixed for EVM networks, base58 for Solana).',
            }),
          ),
          type: Schema.optionalKey(DepositDestinationTypeSchema),
          network: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The blockchain network to filter by (e.g., base, ethereum). Only applies to crypto deposit destinations.',
            }),
          ),
          status: Schema.optionalKey(DepositDestinationStatusSchema),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deposit-destinations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateDepositDestinationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deposit-destinations/:depositDestinationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ depositDestinationId: DepositDestinationIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/transfers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(TransferStatusSchema),
          accountId: Schema.optionalKey(AccountIdSchema),
          sourceAccountId: Schema.optionalKey(AccountIdSchema),
          targetAccountId: Schema.optionalKey(AccountIdSchema),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sourceAsset: Schema.optionalKey(Schema.String),
          targetAsset: Schema.optionalKey(Schema.String),
          sourceAddress: Schema.optionalKey(BlockchainAddressSchema),
          targetAddress: Schema.optionalKey(BlockchainAddressSchema),
          targetEmail: Schema.optionalKey(EmailSchema),
          transferId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^transfer_[a-f0-9\-]{36}$/)),
          ),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/transfers/:transferId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transferId: Schema.String.check(Schema.isPattern(/^transfer_[a-f0-9\-]{36}$/)).annotate({
            jsonSchemaExamples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers/:transferId/execute',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transferId: Schema.String.check(Schema.isPattern(/^transfer_[a-f0-9\-]{36}$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/transfers/:transferId/travel-rule',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transferId: Schema.String.check(Schema.isPattern(/^transfer_[a-f0-9\-]{36}$/)).annotate({
            jsonSchemaExamples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DepositTravelRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreatePaymentSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CancelPaymentSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet/options',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addresses: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(BlockchainAddressSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(5),
                Schema.isUnique(),
              ),
            ),
          ),
          network: Schema.optionalKey(PaymentSourceNetworkSchema),
          asset: Schema.optionalKey(AssetSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WalletAuthorizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/x402',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-signature': Schema.optionalKey(Schema.String),
          'x-external-reference-id': Schema.optionalKey(ExternalReferenceIdSchema),
          'x-customer-display-reference-code': Schema.optionalKey(CustomerReferenceCodeSchema),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/coinbase',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cb-authz-id': Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/,
            ),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CoinbaseAuthorizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/mandate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MandateAuthorizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/:authorizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          authorizationId: AuthorizationIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/captures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateCaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures/:captureId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentSessionId: PaymentSessionIdSchema, captureId: CaptureIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/voids',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateVoidRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids/:voidId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentSessionId: PaymentSessionIdSchema, voidId: VoidIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateRefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds/:refundId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentSessionId: PaymentSessionIdSchema, refundId: RefundIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(BlockchainAddressSchema),
          network: Schema.optionalKey(PaymentSourceNetworkSchema),
          status: Schema.optionalKey(MandateStatusSchema),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateMandateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CancelMandateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations/:revocationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mandateId: MandateIdSchema, revocationId: RevocationIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/revocations/wallet',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WalletRevocationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations/wallet/options',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals/:approvalId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mandateId: MandateIdSchema, approvalId: ApprovalIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/approvals/wallet',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WalletApprovalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals/wallet/options',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addresses: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(BlockchainAddressSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(5),
                Schema.isUnique(),
              ),
            ),
          ),
          network: Schema.optionalKey(PaymentSourceNetworkSchema),
          asset: Schema.optionalKey(AssetSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/acceptance/top-up-links',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateTopUpLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disbursements',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(PaymentActionStatusSchema),
          sourceAccountId: Schema.optionalKey(Schema.String),
          externalReferenceId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disbursements',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateDisbursementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disbursements/:disbursementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ disbursementId: DisbursementIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['createdAt=asc', 'createdAt=desc']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.\n\nIf `userId` is not provided in the request, the server will generate a random UUID.",
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
          authenticationMethods: AuthenticationMethodsSchema,
          evmAccount: Schema.Struct({
            createSmartAccount: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'If true, creates an EVM smart account and a default EVM EOA account as the owner. If false, only a EVM EOA account is created.',
              jsonSchemaExamples: [true],
            }),
            enableSpendPermissions: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'If true, enables spend permissions for the EVM smart account.',
                jsonSchemaExamples: [true],
              }),
            ),
          }).annotate({
            description: 'Configuration for creating an EVM account for the end user.',
          }),
          solanaAccount: Schema.Struct({
            createSmartAccount: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'Only false is a valid option since currently smart accounts on Solana are not supported.',
              jsonSchemaExamples: [false],
            }),
          }).annotate({
            description: 'Configuration for creating a Solana account for the end user.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/auth/validate-token',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessToken: Schema.String.annotate({
            description: 'The access token in JWT format to verify.',
            jsonSchemaExamples: [
              'eyJhbGciOiJFUzI1NiIsImtpZCI6IjA1ZGNmYTU1LWY1NzktNDg5YS1iNThhLTFlMDI5Nzk0N2VlNiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJjZHAtYXBpIiwiYXV0aF90eXBlIjoiZW1haWwiLCJleHAiOjE3NTM5ODAyOTksImlhdCI6MTc1Mzk3ODQ5OSwiaXNzIjoiY2RwLWFwaSIsImp0aSI6IjA3ZWY5M2JlLTYzMDQtNGQ1YS05NmE3LWJlMGI5MWI0ZTE3NCIsInByb2plY3RfaWQiOiJjNzRkOGI4OC0wOTNiLTQyZDItOGE4Yy1kZGM1YzVlMGViNDMiLCJzdWIiOiJjYTM4YTM4ZC0xNmE5LTRkMjYtYTcxZC0zOWY2NmY5YzZiN2UifQ.1SU0pOy-WR002qUw4hd_UmZWRSLz-ZL6v7PvQvZMKVE6a51x_tqeUeRGaTGuYl1whg0eccMObmK7FqXKRH6E4g',
            ],
          }),
        }).annotate({
          description: "The request body for a developer to verify an end user's access token.",
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users/lookup',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          oauthProvider: Schema.optionalKey(OAuth2ProviderTypeSchema),
          oauthSubject: Schema.optionalKey(Schema.String),
          phoneNumber: Schema.optionalKey(PhoneNumberSchema),
          siweAddress: Schema.optionalKey(BlockchainAddressSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/evm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/evm-smart-account',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enableSpendPermissions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If true, enables spend permissions for the EVM smart account.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/solana',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/import',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            description:
              "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          authenticationMethods: AuthenticationMethodsSchema,
          encryptedPrivateKey: Schema.String.annotate({
            description:
              "The base64-encoded, encrypted private key to import. The private key must be encrypted using the CDP SDK's encryption scheme. This is a 32-byte raw private key.",
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
          keyType: Schema.Literals(['evm', 'solana']).annotate({
            description:
              'The type of key being imported. Determines what type of account will be associated for the end user.',
            jsonSchemaExamples: ['evm'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/evm/borrow-products',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          network: Schema.optionalKey(BorrowProductNetworkSchema),
          protocol: Schema.optionalKey(BorrowProductProtocolSchema),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/evm/borrow-products/:borrowProductId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ borrowProductId: BorrowProductIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-developer-auth': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          transaction: Schema.String.annotate({
            description: 'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/send/transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-developer-auth': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          network: Schema.Literals([
            'base',
            'base-sepolia',
            'ethereum',
            'ethereum-sepolia',
            'avalanche',
            'polygon',
            'optimism',
            'arbitrum',
            'arbitrum-sepolia',
            'world',
            'world-sepolia',
          ]).annotate({
            description: 'The network to send the transaction to.',
            jsonSchemaExamples: ['base-sepolia'],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
          transaction: Schema.String.annotate({
            description:
              'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/send/:asset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
          asset: AssetSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-developer-auth': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to: BlockchainAddressSchema.annotate({
            description: 'The 0x-prefixed address of the recipient.',
            jsonSchemaExamples: ['0x1234567890123456789012345678901234567890'],
          }),
          amount: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({
            description: 'The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").',
            jsonSchemaExamples: ['1.50'],
          }),
          network: Schema.Literals([
            'base',
            'base-sepolia',
            'ethereum',
            'ethereum-sepolia',
            'avalanche',
            'polygon',
            'optimism',
            'arbitrum',
            'arbitrum-sepolia',
            'world',
            'world-sepolia',
          ]).annotate({
            description: 'The EVM network to send USDC on.',
            jsonSchemaExamples: ['base-sepolia'],
          }),
          useCdpPaymaster: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to use CDP Paymaster to sponsor gas fees. Only applicable for EVM Smart Accounts. When true, the transaction gas will be paid by the Paymaster, allowing users to send USDC without holding native gas tokens. Ignored for EOA accounts. Cannot be used together with `paymasterUrl`.',
              jsonSchemaExamples: [true],
            }),
          ),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description:
                "Optional custom Paymaster URL to use for gas sponsorship. Only applicable for EVM Smart Accounts. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
              jsonSchemaExamples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
            }),
          ),
          paymasterContext: Schema.optionalKey(PaymasterContextSchema),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/positions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(VaultIdSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(100),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/deposit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EoaVaultDepositRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/withdraw',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EoaVaultWithdrawRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/message',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-developer-auth': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          message: Schema.String.annotate({
            description: 'The message to sign.',
            jsonSchemaExamples: ['Hello, world!'],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/typed-data',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-developer-auth': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          typedData: EIP712MessageSchema,
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/delegation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/embedded-wallet-api/end-users/:userId/delegation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-developer-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RevokeDelegationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/delegation/revoke',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-developer-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RevokeDelegationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: BlockchainAddressSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: BlockchainAddressSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiresAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date until which the delegation is valid.',
            jsonSchemaExamples: ['2026-02-03T10:35:00Z'],
          }),
          walletSecretId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            description:
              'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: BlockchainAddressSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-developer-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RevokeDelegationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation/revoke',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: BlockchainAddressSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-developer-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RevokeDelegationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/eip7702/delegation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-developer-auth': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            description: 'The 0x-prefixed address of the EVM account to delegate.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          network: EvmEip7702DelegationNetworkSchema,
          enableSpendPermissions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
              jsonSchemaExamples: [true],
            }),
          ),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/user-operations/:userOpHash',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          userOpHash: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{64}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/send',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-developer-auth': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: EvmUserOperationNetworkSchema,
          calls: Schema.Array(EvmCallSchema).annotate({
            description: 'The list of calls to make from the Smart Account.',
          }),
          useCdpPaymaster: Schema.Boolean.annotate({
            description: 'Whether to use the CDP Paymaster for the user operation.',
            jsonSchemaExamples: [true],
          }),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description:
                'The URL of the paymaster to use for the user operation. If using the CDP Paymaster, use the `useCdpPaymaster` option.',
              jsonSchemaExamples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'],
            }),
          ),
          paymasterContext: Schema.optionalKey(PaymasterContextSchema),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
          dataSuffix: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]+$/)).annotate({
              description:
                'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
              jsonSchemaExamples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateBorrowPositionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/adjust',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdjustBorrowPositionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/close',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CloseBorrowPositionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/deposit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SmartAccountVaultDepositRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/withdraw',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SmartAccountVaultWithdrawRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/message',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-developer-auth': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)).annotate({
            description:
              'The base58 encoded address of the Solana account belonging to the end user.',
            jsonSchemaExamples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
          message: Schema.String.annotate({
            description: 'The base64 encoded arbitrary message to sign.',
            jsonSchemaExamples: ['SGVsbG8sIHdvcmxk'],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-developer-auth': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)).annotate({
            description:
              'The base58 encoded address of the Solana account belonging to the end user.',
            jsonSchemaExamples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
          network: Schema.optionalKey(
            Schema.Literals(['solana', 'solana-devnet']).annotate({
              description:
                'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
              jsonSchemaExamples: ['solana-devnet'],
            }),
          ),
          transaction: Schema.String.annotate({
            description: 'The base64 encoded transaction to sign.',
            jsonSchemaExamples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/x402-payment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-developer-auth': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentRequired: X402PaymentRequiredSchema.annotate({
            description:
              'The complete x402 payment required response body from the resource server. Top-level fields (x402Version, resource, error, extensions) are preserved in the signed payment payload; acceptsIndex selects which entry from accepts is signed as paymentPayload.accepted.',
          }),
          acceptsIndex: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description:
              'Zero-based index into paymentRequired.accepts selecting which payment option to sign. Must be less than the length of accepts. The entry at this index must be a Solana network payment option for this endpoint.',
            jsonSchemaExamples: [0],
          }),
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)).annotate({
            description:
              "The base58 encoded address of the end user's Solana account to sign with.",
            jsonSchemaExamples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/send/transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-developer-auth': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)).annotate({
            description:
              'The base58 encoded address of the Solana account belonging to the end user.',
            jsonSchemaExamples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
          network: Schema.Literals(['solana', 'solana-devnet']).annotate({
            description: 'The Solana network to send the transaction to.',
            jsonSchemaExamples: ['solana-devnet'],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
          transaction: Schema.String.annotate({
            description:
              'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
            jsonSchemaExamples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
          useCdpSponsor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/:address/send/:asset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
          asset: AssetSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-developer-auth': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to: BlockchainAddressSchema.annotate({
            description: 'The base58 encoded address of the recipient.',
            jsonSchemaExamples: ['ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd'],
          }),
          amount: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({
            description: 'The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").',
            jsonSchemaExamples: ['1.50'],
          }),
          network: Schema.Literals(['solana', 'solana-devnet']).annotate({
            description: 'The Solana network to send USDC on.',
            jsonSchemaExamples: ['solana-devnet'],
          }),
          createRecipientAta: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
              jsonSchemaExamples: [true],
            }),
          ),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
          useCdpSponsor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-wallet'],
            }),
          ),
          accountPolicy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ).annotate({
              description: 'The ID of the account-level policy to apply to the account.',
              jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/evm/accounts/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-wallet'],
            }),
          ),
          accountPolicy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
              ),
            ).annotate({
              description:
                'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
              jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/accounts/by-name/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/send/transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: Schema.Literals([
            'base',
            'base-sepolia',
            'ethereum',
            'ethereum-sepolia',
            'avalanche',
            'polygon',
            'optimism',
            'arbitrum',
            'arbitrum-sepolia',
            'world',
            'world-sepolia',
          ]).annotate({
            description: 'The network to send the transaction to.',
            jsonSchemaExamples: ['base-sepolia'],
          }),
          transaction: Schema.String.annotate({
            description:
              'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction: Schema.String.annotate({
            description: 'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hash: Schema.String.annotate({
            description: 'The arbitrary 32 byte hash to sign.',
            jsonSchemaExamples: [
              '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/message',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({
            description: 'The message to sign.',
            jsonSchemaExamples: ['Hello, world!'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/sign/typed-data',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EIP712MessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/eip7702/delegation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: EvmEip7702DelegationNetworkSchema,
          enableSpendPermissions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/eip7702/delegation-operations/:delegationOperationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delegationOperationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owners: Schema.Array(
            Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          ).annotate({
            description:
              'Today, only a single owner can be set for a Smart Account, but this is an array to allow setting multiple owners in the future.',
            jsonSchemaExamples: [['0xfc807D1bE4997e5C7B33E4d8D57e60c5b0f02B1a']],
          }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-smart-wallet'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/by-name/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/import',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPrivateKey: Schema.String.annotate({
            description:
              "The base64-encoded, encrypted private key of the EVM account. The private key must be encrypted using the CDP SDK's encryption scheme.",
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-wallet'],
            }),
          ),
          accountPolicy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ).annotate({
              description: 'The ID of the account-level policy to apply to the account.',
              jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exportEncryptionKey: Schema.String.annotate({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/export/by-name/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exportEncryptionKey: Schema.String.annotate({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/evm/smart-accounts/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the smart account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM smart accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-smart-account'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: EvmUserOperationNetworkSchema,
          calls: Schema.Array(EvmCallSchema).annotate({
            description: 'The list of calls to make from the Smart Account.',
          }),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description: 'The URL of the paymaster to use for the user operation.',
              jsonSchemaExamples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'],
            }),
          ),
          paymasterContext: Schema.optionalKey(PaymasterContextSchema),
          dataSuffix: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]+$/)).annotate({
              description:
                'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
              jsonSchemaExamples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations/prepare-and-send',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          'x-wallet-auth': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: EvmUserOperationNetworkSchema,
          calls: Schema.Array(EvmCallSchema).annotate({
            description: 'The list of calls to make from the Smart Account.',
          }),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description: 'The URL of the paymaster to use for the user operation.',
              jsonSchemaExamples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'],
            }),
          ),
          paymasterContext: Schema.optionalKey(PaymasterContextSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          userOpHash: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{64}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash/send',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          userOpHash: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{64}$/)),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature: Schema.String.annotate({
            description:
              'The hex-encoded signature of the user operation. This should be a 65-byte signature consisting of the `r`, `s`, and `v` values of the ECDSA signature. Note that the `v` value should conform to the `personal_sign` standard, which means it should be 27 or 28.',
            jsonSchemaExamples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/spend-permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateSpendPermissionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address/spend-permissions/list',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/spend-permissions/revoke',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RevokeSpendPermissionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/vaults',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/vaults/:vaultId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ vaultId: VaultIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/positions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          vaultIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(VaultIdSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(100),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/redeem-fees',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EoaVaultRedeemFeesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/redeem-fees',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SmartAccountVaultRedeemFeesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/deposit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DepositToVaultWithEvmAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/deposit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DepositToVaultWithEvmSmartAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/withdraw',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WithdrawFromVaultWithEvmAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/withdraw',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(WithdrawFromVaultWithEvmSmartAccountRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/swaps/quote',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: EvmSwapsNetworkSchema,
          toToken: ToTokenSchema,
          fromToken: FromTokenSchema,
          fromAmount: FromAmountSchema,
          taker: TakerSchema,
          signerAddress: Schema.optionalKey(SignerAddressSchema),
          gasPrice: Schema.optionalKey(GasPriceSchema),
          slippageBps: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({
              description:
                'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
              jsonSchemaExamples: [100],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/swaps',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: EvmSwapsNetworkSchema,
          toToken: Schema.String.check(Schema.isPattern(/^0x[a-fA-F0-9]{40}$/)).annotate({
            description: 'The 0x-prefixed contract address of the token to receive.',
            jsonSchemaExamples: ['0x7F5c764cBc14f9669B88837ca1490cCa17c31607'],
          }),
          fromToken: Schema.String.check(Schema.isPattern(/^0x[a-fA-F0-9]{40}$/)).annotate({
            description: 'The 0x-prefixed contract address of the token to send.',
            jsonSchemaExamples: ['0x6B175474E89094C44Da98b954EedeAC495271d0F'],
          }),
          fromAmount: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
            description:
              'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
            jsonSchemaExamples: ['1000000000000000000'],
          }),
          taker: Schema.String.check(Schema.isPattern(/^0x[a-fA-F0-9]{40}$/)).annotate({
            description:
              'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
            jsonSchemaExamples: ['0xAc0974bec39a17e36ba4a6b4d238ff944bacb478'],
          }),
          signerAddress: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^0x[a-fA-F0-9]{40}$/)).annotate({
              description:
                'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
              jsonSchemaExamples: ['0x922f49447d8a07e3bd95bd0d56f35241523fbab8'],
            }),
          ),
          gasPrice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
              description:
                'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
              jsonSchemaExamples: ['1000000000'],
            }),
          ),
          slippageBps: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
              jsonSchemaExamples: [100],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/token-balances/:network/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          network: ListEvmTokenBalancesNetworkSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/faucet',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: Schema.Literals(['base-sepolia', 'ethereum-sepolia', 'ethereum-hoodi']).annotate(
            {
              description: 'The network to request funds from.',
              jsonSchemaExamples: ['base-sepolia'],
            },
          ),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            description:
              'The address to request funds to, which is a 0x-prefixed hexadecimal string.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          token: Schema.Literals(['eth', 'usdc', 'eurc', 'cbbtc']).annotate({
            description: 'The token to request funds for.',
            jsonSchemaExamples: ['eth'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/policy-engine/policies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.Literals(['project', 'entity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('project')))
            .annotate({
              description:
                "Whether policy operations use the entity ID or the project ID from the caller's credential.",
            }),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.Literals(['project', 'account'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.Literals(['project', 'entity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('project')))
            .annotate({
              description:
                "Whether policy operations use the entity ID or the project ID from the caller's credential.",
            }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['project', 'account']).annotate({
            description: 'The scope of the policy.',
            jsonSchemaExamples: ['project'],
          }),
          description: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9 ,.]{1,50}$/)).annotate({
              description:
                'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
              jsonSchemaExamples: ['Default policy'],
            }),
          ),
          rules: PolicyRulesSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/simulate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.Literals(['project', 'entity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('project')))
            .annotate({
              description:
                "Whether policy operations use the entity ID or the project ID from the caller's credential.",
            }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SimulatePoliciesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/policy-engine/policies/:policyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policyId: Schema.String.check(
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.Literals(['project', 'entity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('project')))
            .annotate({
              description:
                "Whether policy operations use the entity ID or the project ID from the caller's credential.",
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/policy-engine/policies/:policyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policyId: Schema.String.check(
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.Literals(['project', 'entity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('project')))
            .annotate({
              description:
                "Whether policy operations use the entity ID or the project ID from the caller's credential.",
            }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9 ,.]{1,50}$/)).annotate({
              description:
                'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
              jsonSchemaExamples: ['Default policy'],
            }),
          ),
          rules: PolicyRulesSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/policy-engine/policies/:policyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policyId: Schema.String.check(
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.Literals(['project', 'entity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('project')))
            .annotate({
              description:
                "Whether policy operations use the entity ID or the project ID from the caller's credential.",
            }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies/:policyId/pause',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policyId: Schema.String.check(
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.Literals(['project', 'entity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('project')))
            .annotate({
              description:
                "Whether policy operations use the entity ID or the project ID from the caller's credential.",
            }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PausePolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies/:policyId/resume',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policyId: Schema.String.check(
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.Literals(['project', 'entity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('project')))
            .annotate({
              description:
                "Whether policy operations use the entity ID or the project ID from the caller's credential.",
            }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-wallet'],
            }),
          ),
          accountPolicy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ).annotate({
              description: 'The ID of the account-level policy to apply to the account.',
              jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/solana/accounts/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account. Account names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-wallet'],
            }),
          ),
          accountPolicy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
              ),
            ).annotate({
              description:
                'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
              jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/accounts/by-name/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/import',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPrivateKey: Schema.String.annotate({
            description:
              "The base64-encoded, encrypted 32-byte private key of the Solana account. The private key must be encrypted using the CDP SDK's encryption scheme.",
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-solana-wallet'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exportEncryptionKey: Schema.String.annotate({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/export/by-name/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exportEncryptionKey: Schema.String.annotate({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/sign/transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: Schema.optionalKey(
            Schema.Literals(['solana', 'solana-devnet']).annotate({
              description:
                'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
              jsonSchemaExamples: ['solana-devnet'],
            }),
          ),
          transaction: Schema.String.annotate({
            description: 'The base64 encoded transaction to sign.',
            jsonSchemaExamples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/:address/sign/message',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({
            description: 'The arbitrary message to sign.',
            jsonSchemaExamples: ['Hello, world!'],
          }),
          encoding: Schema.optionalKey(
            Schema.Literals(['utf8', 'base64']).annotate({
              description:
                'The encoding of the message. Use `utf8` to sign the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before signing. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
              jsonSchemaExamples: ['utf8'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/send/transaction',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-wallet-auth': Schema.String,
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: Schema.Literals(['solana', 'solana-devnet']).annotate({
            description: 'The Solana network to send the transaction to.',
            jsonSchemaExamples: ['solana-devnet'],
          }),
          transaction: Schema.String.annotate({
            description:
              'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
            jsonSchemaExamples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
          useCdpSponsor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/faucet',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)).annotate({
            description: 'The address to request funds to, which is a base58-encoded string.',
            jsonSchemaExamples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
          token: Schema.Literals(['sol', 'usdc', 'cbtusd']).annotate({
            description: 'The token to request funds for.',
            jsonSchemaExamples: ['sol'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/solana/token-balances/:network/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          network: ListSolanaTokenBalancesNetworkSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/data/query/run',
    sValidator('json', Schema.toStandardSchemaV1(OnchainDataQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/data/query/grammar', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/data/query/schema',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database: Schema.Literals(['base', 'base_sepolia', 'solana', 'hyperevm']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('base')),
          ),
          table: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/evm/token-ownership/:network/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: Schema.Literals(['base', 'base-sepolia']),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/evm/token-balances/:network/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          network: ListEvmTokenBalancesNetworkSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/data/webhooks/subscriptions',
    sValidator('json', Schema.toStandardSchemaV1(WebhookSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSubscriptionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          minCreatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          maxCreatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          eventTypeNames: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          pageToken: Schema.optionalKey(Schema.String),
          eventId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID(), Schema.isPattern(/^[a-f0-9\-]{36}$/)),
          ),
          minCreatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          maxCreatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          eventTypes: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(WebhookMatchStatusSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches/:matchId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
          matchId: Schema.String.check(Schema.isUUID(), Schema.isPattern(/^[a-f0-9\-]{36}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          pageToken: Schema.optionalKey(Schema.String),
          matchId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID(), Schema.isPattern(/^[a-f0-9\-]{36}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries/:deliveryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
          deliveryId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/x402/verify',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          x402Version: X402VersionSchema,
          paymentPayload: X402PaymentPayloadSchema,
          paymentRequirements: X402PaymentRequirementsSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/x402/settle',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          x402Version: X402VersionSchema,
          paymentPayload: X402PaymentPayloadSchema,
          paymentRequirements: X402PaymentRequirementsSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/x402/supported', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/x402/discovery/resources',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['http'] })),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/merchant',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payTo: BlockchainAddressSchema,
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 400, {
                expected: 'a string of at most 400 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['weather forecast'] }),
          ),
          network: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eip155:8453'] }),
          ),
          asset: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'],
            }),
          ),
          scheme: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['exact'] })),
          payTo: Schema.optionalKey(
            BlockchainAddressSchema.annotate({
              jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
            }),
          ),
          urlSubstring: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['api.example.com'] }),
          ),
          maxUsdPrice: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.00'] })),
          extensions: Schema.optionalKey(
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
            ).annotate({ jsonSchemaExamples: [['bazaar']] }),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(5))),
            ).annotate({ jsonSchemaExamples: [['weather', 'data']] }),
          ),
          bundleSlugs: Schema.optionalKey(
            Schema.Unknown.pipe(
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
                  Schema.String.check(
                    Schema.isPattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
                    Schema.makeFilter((input) => [...input].length <= 64, {
                      expected: 'a string of at most 64 characters',
                    }),
                  ),
                ).check(Schema.isMaxLength(5)),
              ),
            ).annotate({ jsonSchemaExamples: [['defi-trading', 'onchain-data']] }),
          ),
          curatedOnly: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [true] }),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(20))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/x402/discovery/mcp',
    sValidator('json', Schema.toStandardSchemaV1(X402McpRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/x402/discovery/bundles', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/x402/discovery/bundles/:bundleSlug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bundleSlug: Schema.String.check(
            Schema.isPattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['defi-trading'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/x402/validate',
    sValidator('json', Schema.toStandardSchemaV1(X402ValidateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/verifications',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InitiateOnrampVerificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/verifications/:verificationId/submit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ verificationId: OnrampVerificationIdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubmitOnrampVerificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/orders',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-onramp-partner-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agreementAcceptedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The timestamp of when the user acknowledged that by using Coinbase Onramp they are accepting the Coinbase Terms (https://www.coinbase.com/legal/guest-checkout/us), User Agreement (https://www.coinbase.com/legal/user_agreement),  and Privacy Policy (https://www.coinbase.com/legal/privacy).',
              jsonSchemaExamples: ['2025-04-24T00:00:00Z'],
            }),
          ),
          destinationAddress: BlockchainAddressSchema.annotate({
            description: 'The address the purchased crypto will be sent to.',
          }),
          destinationNetwork: Schema.String.annotate({
            description:
              "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
            jsonSchemaExamples: ['base'],
          }),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The verified email address of the user requesting the onramp transaction. This email must be verified by your app (via OTP) before being used with the Onramp API.',
              jsonSchemaExamples: ['test@example.com'],
            }),
          ),
          isQuote: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'If true, this API will return a quote without creating any transaction.',
          }),
          partnerOrderRef: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional partner order reference ID.',
              jsonSchemaExamples: ['order-1234'],
            }),
          ),
          partnerUserRef: Schema.String.annotate({
            description:
              'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
            jsonSchemaExamples: ['user-1234'],
          }),
          paymentAmount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using  this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount  of the payment currency.',
              jsonSchemaExamples: ['100.00'],
            }),
          ),
          paymentCurrency: Schema.String.annotate({
            description: 'The fiat currency to be converted to crypto.',
            jsonSchemaExamples: ['USD'],
          }),
          paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The phone number of the user requesting the onramp transaction in E.164 format. This phone number must  be verified by your app (via OTP) before being used with the Onramp API.\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview) for more details on phone number verification requirements and best practices.',
              jsonSchemaExamples: ['+12055555555'],
            }),
          ),
          phoneNumberVerifiedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Timestamp of when the user's phone number was verified via OTP. User phone number must be verified every 60 days. If this timestamp is older than 60 days, an error will be returned.",
              jsonSchemaExamples: ['2025-04-24T00:00:00Z'],
            }),
          ),
          smsVerificationId: Schema.optionalKey(
            OnrampVerificationIdSchema.annotate({
              description:
                "The SMS verification ID returned by the Submit Onramp Verification endpoint after verifying the user's phone number. When provided, Onramp validates the server-side verification record instead of trusting `phoneNumberVerifiedAt`.",
            }),
          ),
          emailVerificationId: Schema.optionalKey(
            OnrampVerificationIdSchema.annotate({
              description:
                "The email verification ID returned by the Submit Onramp Verification endpoint after verifying the user's email address.",
            }),
          ),
          purchaseAmount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string representing the amount of crypto the user wishes to purchase. When using this parameter the  returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase  currency.',
              jsonSchemaExamples: ['10.000000'],
            }),
          ),
          purchaseCurrency: Schema.String.annotate({
            description:
              "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`)  of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
            jsonSchemaExamples: ['USDC'],
          }),
          clientIp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IP address of the end user requesting the onramp transaction.',
              jsonSchemaExamples: ['127.0.0.1'],
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The domain that the Apple Pay or Google Pay button will be rendered on. Required when using the `GUEST_CHECKOUT_APPLE_PAY` or `GUEST_CHECKOUT_GOOGLE_PAY` payment method and embedding the payment link in an iframe. Omit this field entirely for mobile iOS Apple Pay via WebView integration.',
              jsonSchemaExamples: ['pay.coinbase.com'],
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/)).annotate({
              description:
                "Optional [BCP-47](https://www.rfc-editor.org/info/bcp47) locale tag (e.g. `es-ES`, `pt-BR`, `en`) used to localize the hosted payment page. When provided, it is appended to the returned `paymentLink` URL and mapped to the closest locale supported by the Apple Pay and Google Pay buttons; unsupported locales fall back to the user's browser language. Any well-formed BCP-47 tag is accepted.",
              jsonSchemaExamples: ['es-ES'],
            }),
          ),
          userAuthToken: Schema.optionalKey(
            OnrampUserAuthTokenSchema.annotate({
              description:
                'Optional. A reusable token returned by a previous verified order. When provided, a returning user checking out to the same wallet is taken straight to the pay button, skipping OTP (best-effort — an invalid, expired, or different-wallet token still requires verification).',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/onramp/orders/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orderId: Schema.String.check(Schema.isPattern(/^[a-f0-9\-]{36}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/sessions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-onramp-partner-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OnrampSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/mobile/sessions/challenges',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = OnrampSessionRequestSchema
          const M1 = Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => ['redirectUrl'].every((key) => key in input)))
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/mobile/sessions',
    sValidator('json', Schema.toStandardSchemaV1(CreateOnrampMobileSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/onramp/mobile/attestation/challenges', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/onramp/mobile/attestation/registrations',
    sValidator('json', Schema.toStandardSchemaV1(IosAttestationRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/limits',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentMethodType: OnrampOrderPaymentMethodTypeIdSchema,
          userId: Schema.String.annotate({
            description:
              'The user identifier value. For `phone_number` type, this must be in E.164 format.',
            jsonSchemaExamples: ['+12055555555'],
          }),
          userIdType: OnrampUserIdTypeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/limits/upgrade',
    sValidator('json', Schema.toStandardSchemaV1(OnrampLimitUpgradeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-methods',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-methods/:paymentMethodId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: PaymentMethodIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
