import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountTypeSchema,
  AccountIdSchema,
  AccountSchema,
  ListResponseSchema,
  UrlSchema,
  CapabilityNameSchema,
  ErrorSchema,
  CreateAccountRequestSchema,
  AppliedAccountPolicySchema,
  UpdateAccountPolicyRequestSchema,
  AccountPolicySchema,
  AssetSchema,
  BalanceSchema,
  BalancesSchema,
  CustomerIdSchema,
  CustomerTypeSchema,
  RequirementsMapSchema,
  EmailSchema,
  CustomerSchema,
  CountryCodeSchema,
  PhoneNumberSchema,
  CreateCustomerRequestSchema,
  UpdateCustomerRequestSchema,
  DepositDestinationTypeSchema,
  DepositDestinationStatusSchema,
  DepositDestinationIdSchema,
  BlockchainAddressSchema,
  DepositDestinationSchema,
  CreateDepositDestinationRequestSchema,
  TransferStatusSchema,
  PaymentMethodIdSchema,
  TransferSchema,
  TransferRequestSchema,
  DepositTravelRuleRequestSchema,
  DepositTravelRuleResponseSchema,
  PaymentSessionIdSchema,
  PaymentSourceNetworkSchema,
  AuthorizationIdSchema,
  PaymentActionStatusSchema,
  ExternalReferenceIdSchema,
  CustomerReferenceCodeSchema,
  AuthorizationSchema,
  CaptureIdSchema,
  CaptureSchema,
  VoidIdSchema,
  VoidSchema,
  RefundIdSchema,
  RefundSchema,
  PaymentSessionSchema,
  CreatePaymentSessionRequestSchema,
  CancelPaymentSessionRequestSchema,
  EIP712MessageSchema,
  WalletAuthorizationOptionsResponseSchema,
  WalletAuthorizationRequestSchema,
  CoinbaseAuthorizationRequestSchema,
  MandateIdSchema,
  MandateAuthorizationRequestSchema,
  CreateCaptureRequestSchema,
  CreateVoidRequestSchema,
  CreateRefundRequestSchema,
  MandateStatusSchema,
  MandateSchema,
  CreateMandateRequestSchema,
  CancelMandateRequestSchema,
  RevocationIdSchema,
  RevocationSchema,
  WalletRevocationRequestSchema,
  WalletMandateRevocationOptionsResponseSchema,
  ApprovalIdSchema,
  ApprovalSchema,
  WalletApprovalRequestSchema,
  WalletMandateApprovalOptionsResponseSchema,
  CreateTopUpLinkRequestSchema,
  TopUpLinkSchema,
  DisbursementIdSchema,
  DisbursementSchema,
  CreateDisbursementRequestSchema,
  OAuth2ProviderTypeSchema,
  AuthenticationMethodsSchema,
  EndUserEvmAccountSchema,
  EndUserEvmSmartAccountSchema,
  EndUserSolanaAccountSchema,
  EndUserSchema,
  BorrowProductNetworkSchema,
  BorrowProductProtocolSchema,
  BorrowProductIdSchema,
  BorrowProductSchema,
  PaymasterContextSchema,
  VaultIdSchema,
  LendPositionSchema,
  EoaVaultDepositRequestSchema,
  EoaVaultDepositResponseSchema,
  EoaVaultWithdrawRequestSchema,
  EoaVaultWithdrawResponseSchema,
  RevokeDelegationRequestSchema,
  EvmEip7702DelegationNetworkSchema,
  EvmUserOperationNetworkSchema,
  EvmCallSchema,
  EvmUserOperationSchema,
  BorrowPositionSchema,
  CreateBorrowPositionRequestSchema,
  AdjustBorrowPositionRequestSchema,
  CloseBorrowPositionRequestSchema,
  SmartAccountVaultDepositRequestSchema,
  SmartAccountVaultDepositResponseSchema,
  SmartAccountVaultWithdrawRequestSchema,
  SmartAccountVaultWithdrawResponseSchema,
  X402VersionSchema,
  X402PaymentRequirementsSchema,
  X402PaymentRequiredSchema,
  X402PaymentPayloadSchema,
  EvmAccountSchema,
  EvmEip7702DelegationOperationSchema,
  EvmSmartAccountSchema,
  CreateSpendPermissionRequestSchema,
  SpendPermissionResponseObjectSchema,
  RevokeSpendPermissionRequestSchema,
  VaultSchema,
  EoaVaultRedeemFeesRequestSchema,
  EoaVaultRedeemFeesResponseSchema,
  SmartAccountVaultRedeemFeesRequestSchema,
  SmartAccountVaultRedeemFeesResponseSchema,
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
  GetSwapPriceResponseWrapperSchema,
  CreateSwapQuoteResponseWrapperSchema,
  ListEvmTokenBalancesNetworkSchema,
  TokenBalanceSchema,
  PolicyRulesSchema,
  PolicySchema,
  SimulatePoliciesRequestSchema,
  PolicySimulationResultSchema,
  PausePolicyRequestSchema,
  SolanaAccountSchema,
  ListSolanaTokenBalancesNetworkSchema,
  SolanaTokenBalanceSchema,
  OnchainDataQuerySchema,
  OnchainDataResultSchema,
  OnchainDataSchemaResponseSchema,
  AccountTokenAddressesResponseSchema,
  WebhookSubscriptionResponseSchema,
  WebhookSubscriptionListResponseSchema,
  WebhookSubscriptionRequestSchema,
  WebhookSubscriptionUpdateRequestSchema,
  WebhookEventListResponseSchema,
  WebhookMatchStatusSchema,
  WebhookMatchResponseSchema,
  WebhookMatchListResponseSchema,
  WebhookDeliveryResponseSchema,
  WebhookDeliveryListResponseSchema,
  X402DiscoveryResourcesResponseSchema,
  X402DiscoveryMerchantResponseSchema,
  X402SearchResourcesResponseSchema,
  X402McpRequestSchema,
  X402McpResponseSchema,
  X402BundlesResponseSchema,
  X402BundleResponseSchema,
  X402ValidateRequestSchema,
  X402ValidateResponseSchema,
  InitiateOnrampVerificationRequestSchema,
  OnrampVerificationIdSchema,
  OnrampVerificationInitiationSchema,
  SubmitOnrampVerificationRequestSchema,
  OnrampVerificationConfirmationSchema,
  OnrampOrderPaymentMethodTypeIdSchema,
  OnrampUserAuthTokenSchema,
  OnrampOrderSchema,
  OnrampPaymentLinkSchema,
  OnrampSessionRequestSchema,
  OnrampSessionSchema,
  OnrampQuoteSchema,
  OnrampMobileChallengeSchema,
  CreateOnrampMobileSessionRequestSchema,
  IosAttestationChallengeSchema,
  IosAttestationRegistrationRequestSchema,
  IosAttestationRegistrationResponseSchema,
  OnrampUserIdTypeSchema,
  OnrampUserLimitSchema,
  OnrampLimitUpgradeOptionSchema,
  OnrampLimitUpgradeRequestSchema,
  OnrampLimitUpgradeEmbeddedResponseSchema,
  PaymentMethodsPaymentMethodSchema,
  IdempotencyErrorResponse,
  EndpointUnavailableErrorResponse,
  UnauthorizedErrorResponse,
  ForbiddenErrorResponse,
  RateLimitExceededResponse,
  InternalServerErrorResponse,
  BadGatewayErrorResponse,
  ServiceUnavailableErrorResponse,
  PaymentRequiredResponse,
  AlreadyExistsErrorResponse,
  PaymentMethodRequiredErrorResponse,
  DelegationForbiddenErrorResponse,
  TimedOutErrorResponse,
  InvalidSQLQueryErrorResponse,
  ClientClosedRequestErrorResponse,
  X402VerifyResponseResponse,
  X402VerifyInvalidErrorResponse,
  X402SettleResponseResponse,
  X402SettleErrorResponse,
  X402SupportedPaymentKindsResponseResponse,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/accounts',
    describeRoute({
      summary: 'List accounts',
      description:
        'List all accounts. The API will return all accounts that the API Key has Permissions to access. You can filter the results by using query parameters, which will be treated as a single conjunction (i.e. AND). Results are sorted by creation date in descending order (newest first).',
      operationId: 'listFoundationAccounts',
      tags: ['Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed accounts.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      accounts: Schema.Array(AccountSchema).annotate({
                        description: 'The list of accounts.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              examples: {
                entity_owned: {
                  summary: 'Account owned by your Entity',
                  value: {
                    accounts: [
                      {
                        accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                        type: 'prime',
                        owner: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                        name: 'My Business Account',
                        createdAt: '2023-10-08T14:30:00Z',
                        updatedAt: '2023-10-08T14:30:00Z',
                      },
                    ],
                    nextPageToken:
                      'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                  },
                },
                customer_owned: {
                  summary: 'Account owned by a Customer of yours',
                  value: {
                    accounts: [
                      {
                        accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                        type: 'cdp',
                        owner: 'customer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                        name: 'ABC XYZ Customer Account',
                        createdAt: '2023-10-08T14:30:00Z',
                        updatedAt: '2023-10-08T14:30:00Z',
                      },
                    ],
                    nextPageToken:
                      'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid query parameters.',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create account',
      description:
        "Create an account. Two ownership modes are supported:\n\n- **Entity-owned**: when `owner` is omitted, the account is owned by the\n  Entity making the request. Returns an account with `owner: entity_<uuid>`.\n  Omit `compliance`; it has no effect for Entity-owned accounts.\n\n- **Customer-owned**: pass a Customer ID as `owner`\n  (e.g. `customer_af2937b0-9846-4fe7-bfe9-ccc22d935114`). The Customer\n  must have the `custodyCrypto`, `custodyFiat`, and `custodyStablecoin`\n  capabilities enabled, otherwise the request is rejected with\n  `customer_not_authorized` (HTTP 403). `compliance.requesterIpAddress`\n  is required; use the IP address of the end-customer who initiated the\n  request (not the partner server's IP).",
      operationId: 'createFoundationAccount',
      tags: ['Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully created account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountSchema)),
              examples: {
                entity_owned: {
                  summary: 'Account owned by your Entity',
                  value: {
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    type: 'cdp',
                    owner: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    name: 'My Business Account',
                    createdAt: '2023-10-08T14:30:00Z',
                    updatedAt: '2023-10-08T14:30:00Z',
                  },
                },
                customer_owned: {
                  summary: 'Account owned by a Customer of yours',
                  value: {
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    type: 'cdp',
                    owner: 'customer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    name: 'ABC XYZ Customer Account',
                    createdAt: '2023-10-08T14:30:00Z',
                    updatedAt: '2023-10-08T14:30:00Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid account creation request.',
                  },
                },
              },
            },
          },
        },
        '403': {
          description:
            'Customer is not authorized for one or more capabilities required by this action.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                customer_not_authorized: {
                  summary: 'Customer is not authorized for one or more required capabilities',
                  value: {
                    errorType: 'customer_not_authorized',
                    errorMessage:
                      'Customer is not authorized for one or more capabilities required by this action.',
                    unauthorizedCapabilities: ['custodyCrypto', 'custodyFiat', 'custodyStablecoin'],
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '503': EndpointUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreateAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId',
    describeRoute({
      summary: 'Get account',
      description: 'Get an account by its ID.',
      operationId: 'getFoundationAccountById',
      tags: ['Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully got account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountSchema)),
              examples: {
                entity_owned: {
                  summary: 'Account owned by your Entity',
                  value: {
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    type: 'prime',
                    owner: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    name: 'My Business Account',
                    createdAt: '2023-10-08T14:30:00Z',
                    updatedAt: '2023-10-08T14:30:00Z',
                  },
                },
                customer_owned: {
                  summary: 'Account owned by a Customer of yours',
                  value: {
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    type: 'cdp',
                    owner: 'customer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    name: 'ABC XYZ Customer Account',
                    createdAt: '2023-10-08T14:30:00Z',
                    updatedAt: '2023-10-08T14:30:00Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: { errorType: 'invalid_request', errorMessage: 'Invalid account ID.' },
                },
              },
            },
          },
        },
        '404': {
          description: 'Account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Account not found.' },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:accountId/policy',
    describeRoute({
      summary: 'Get account policy',
      description:
        'Returns the account-scoped policy applied to an account. `accountPolicyId` is omitted when no policy is applied.',
      operationId: 'getAccountPolicy',
      tags: ['Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully got account policy.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AppliedAccountPolicySchema)),
              examples: {
                applied: {
                  summary: 'A policy is applied to the account',
                  value: {
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    accountPolicyId: '123e4567-e89b-12d3-a456-426614174000',
                  },
                },
                none: {
                  summary: 'No policy is applied to the account',
                  value: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          'x-error-types': ['invalid_request'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Invalid account ID. Provide `accountId` as an account ID prefixed with `account_`.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Account not found.',
          'x-error-types': ['not_found'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Account not found.' },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': EndpointUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:accountId/policy',
    describeRoute({
      summary: 'Update account policy',
      description:
        "Applies an account-scoped policy to an account. An account can have at most one policy at a time, so applying a policy replaces any policy already applied to the account. One policy can be applied to many accounts. To remove the account's policy, use `deleteAccountPolicy`.",
      operationId: 'updateAccountPolicy',
      tags: ['Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully updated account policy.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountPolicySchema)),
              examples: {
                applied: {
                  summary: 'A policy is applied to the account',
                  value: {
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    accountPolicyId: '123e4567-e89b-12d3-a456-426614174000',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          'x-error-types': ['invalid_request'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Invalid account policy request. Provide `accountPolicyId` as a policy ID.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Account not found.',
          'x-error-types': ['not_found'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Account not found.' },
                },
              },
            },
          },
        },
        '409': {
          description: 'Account is still being provisioned.',
          'x-error-types': ['account_not_ready'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                account_not_ready: {
                  value: {
                    errorType: 'account_not_ready',
                    errorMessage:
                      'This account is still being provisioned. Please try again shortly.',
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'The policy cannot be applied to the account, or the idempotency key conflicts with a previous request.',
          'x-error-types': ['policy_not_applicable', 'idempotency_error'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                policy_not_found: {
                  value: {
                    errorType: 'policy_not_applicable',
                    errorMessage:
                      'Policy not found. Provide the ID of an existing policy owned by your Entity.',
                  },
                },
                policy_not_account_scoped: {
                  value: {
                    errorType: 'policy_not_applicable',
                    errorMessage:
                      'Policy must have scope `account`. Create an account-scoped policy and retry.',
                  },
                },
                policy_has_no_custodial_rules: {
                  value: {
                    errorType: 'policy_not_applicable',
                    errorMessage:
                      'Policy has no custodial rules. Add at least one `transfer` rule to the policy and retry.',
                  },
                },
                idempotency_error: {
                  value: {
                    errorType: 'idempotency_error',
                    errorMessage:
                      "Idempotency key '8e03978e-40d5-43e8-bc93-6894a57f9324' was already used with a different request payload. Please try again with a new idempotency key.",
                  },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': EndpointUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(UpdateAccountPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/accounts/:accountId/policy',
    describeRoute({
      summary: 'Delete account policy',
      description:
        'Removes the account-scoped policy applied to an account. The account is no longer governed by an account policy. The policy itself is not deleted and remains applied to other accounts. This operation is idempotent: removing the policy from an account that has no policy applied succeeds.',
      operationId: 'deleteAccountPolicy',
      tags: ['Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '204': { description: "Successfully removed the account's policy." },
        '400': {
          description: 'Invalid request.',
          'x-error-types': ['invalid_request'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Invalid account ID. Provide `accountId` as an account ID prefixed with `account_`.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Account not found.',
          'x-error-types': ['not_found'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Account not found.' },
                },
              },
            },
          },
        },
        '409': {
          description: 'Account is still being provisioned.',
          'x-error-types': ['account_not_ready'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                account_not_ready: {
                  value: {
                    errorType: 'account_not_ready',
                    errorMessage:
                      'This account is still being provisioned. Please try again shortly.',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'The idempotency key conflicts with a previous request.',
          'x-error-types': ['idempotency_error'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                idempotency_error: {
                  value: {
                    errorType: 'idempotency_error',
                    errorMessage:
                      "Idempotency key '8e03978e-40d5-43e8-bc93-6894a57f9324' was already used with a different request payload. Please try again with a new idempotency key.",
                  },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': EndpointUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema }))),
    validator(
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
    describeRoute({
      summary: 'List balances for account',
      description:
        'List the balances for an account. Results are sorted by native-fiat equivalent balance in descending order.',
      operationId: 'listBalances',
      tags: ['Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed balances.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = BalancesSchema
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              example: {
                balances: [
                  {
                    asset: { symbol: 'btc', type: 'crypto', name: 'Bitcoin', decimals: 8 },
                    amount: {
                      btc: { available: '2.5', total: '3.0' },
                      usd: { available: '252705.4', total: '303246.48' },
                    },
                  },
                  {
                    asset: {
                      symbol: 'usd',
                      type: 'fiat',
                      name: 'United States Dollar',
                      decimals: 2,
                    },
                    amount: { usd: { available: '90', total: '100' } },
                  },
                ],
                nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid account ID or query parameters.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: { errorType: 'unauthorized', errorMessage: 'Authentication required.' },
                },
              },
            },
          },
        },
        '404': {
          description: 'Account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Account not found.' },
                },
              },
            },
          },
        },
        '409': {
          description: 'Account is still being provisioned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                account_not_ready: {
                  value: {
                    errorType: 'account_not_ready',
                    errorMessage:
                      'This account is still being provisioned. Please try again shortly.',
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal server error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                internal_error: {
                  value: {
                    errorType: 'internal_server_error',
                    errorMessage: 'An internal server error occurred.',
                  },
                },
              },
            },
          },
        },
        '503': EndpointUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema }))),
    validator(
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
    describeRoute({
      summary: 'Get balance for account',
      description: 'Get the balance for an account by asset.',
      operationId: 'getBalanceByAsset',
      tags: ['Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully got balance.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceSchema)),
              example: {
                asset: { symbol: 'btc', type: 'crypto', name: 'Bitcoin', decimals: 8 },
                amount: {
                  btc: { available: '2.5', total: '3.0' },
                  usd: { available: '252705.4', total: '303246.48' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid account ID or asset symbol.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: { errorType: 'unauthorized', errorMessage: 'Authentication required.' },
                },
              },
            },
          },
        },
        '404': {
          description: 'Account or asset not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Account or asset not found.' },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal server error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                internal_error: {
                  value: {
                    errorType: 'internal_server_error',
                    errorMessage: 'An internal server error occurred.',
                  },
                },
              },
            },
          },
        },
        '503': EndpointUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema, asset: AssetSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    describeRoute({
      summary: 'List customers',
      description:
        'List all customers. The API will return all customers that the API Key has\npermissions to access. Results are not returned in any guaranteed order.\n',
      operationId: 'listCustomers',
      tags: ['Customers'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed customers.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      customers: Schema.Array(CustomerSchema).annotate({
                        description: 'The list of customers.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              example: {
                customers: [
                  {
                    customerId: 'customer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    type: 'individual',
                    individual: {
                      firstName: 'Jane',
                      lastName: 'Doe',
                      email: 'jane.doe@example.com',
                    },
                    capabilities: {
                      custodyCrypto: { requested: true, status: 'active' },
                      custodyFiat: { requested: false, status: 'unrequested' },
                      custodyStablecoin: { requested: false, status: 'unrequested' },
                      tradeCrypto: { requested: true, status: 'pending' },
                      tradeStablecoin: { requested: false, status: 'unrequested' },
                      transferCrypto: { requested: true, status: 'active' },
                      transferFiat: { requested: false, status: 'unrequested' },
                      transferStablecoin: { requested: false, status: 'unrequested' },
                    },
                    requirements: {
                      fullSsn: { status: 'rejected', impact: ['tradeCrypto'] },
                      sourceOfFunds: { status: 'due' },
                      citizenship: { status: 'due' },
                      tos: {
                        status: 'due',
                        impact: ['tradeCrypto', 'transferFiat'],
                        tosVersions: [
                          {
                            versionId: 'us_individual_2026-05-29',
                            languages: ['en'],
                            url: 'https://www.coinbase.com/legal/user-agreements-third-party-provider',
                          },
                        ],
                      },
                    },
                    createdAt: '2026-01-10T14:25:00Z',
                    updatedAt: '2026-01-10T14:30:00Z',
                  },
                ],
                nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create a customer',
      description:
        'Create a new customer record. You can optionally request capabilities\nand submit verification requirements in the same request.\n\nThis endpoint supports creating a customer with:\n- Minimal data (customer type only)\n- Capability requests\n- KYC data submission\n- Combined request for capability and required info for verification\n',
      operationId: 'createCustomer',
      tags: ['Customers'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Customer created successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerSchema)),
              example: {
                customerId: 'customer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                type: 'individual',
                individual: {},
                capabilities: {
                  custodyCrypto: { requested: true, status: 'pending' },
                  custodyFiat: { requested: false, status: 'unrequested' },
                  custodyStablecoin: { requested: false, status: 'unrequested' },
                  tradeCrypto: { requested: false, status: 'unrequested' },
                  tradeStablecoin: { requested: false, status: 'unrequested' },
                  transferCrypto: { requested: true, status: 'pending' },
                  transferFiat: { requested: false, status: 'unrequested' },
                  transferStablecoin: { requested: false, status: 'unrequested' },
                },
                requirements: {
                  firstName: { status: 'due', impact: ['custodyCrypto', 'transferCrypto'] },
                  lastName: { status: 'due', impact: ['custodyCrypto', 'transferCrypto'] },
                  ssnLast4: { status: 'due' },
                },
                createdAt: '2026-01-10T14:25:00Z',
                updatedAt: '2026-01-10T14:25:00Z',
              },
            },
          },
        },
        '400': {
          description:
            'Invalid request. `unsupported_tos_language` is returned when a\n`tosAcceptances[].language` is not published for the matching\n`versionId` (i.e. not listed under `Customer.requirements.tos.tosVersions[].languages`).\nOther validation failures return `invalid_request`. See\n`x-error-instructions` on `ErrorType` for remediation steps;\n`errorMessage` carries human-readable detail. Missing Terms of\nService acceptances are surfaced on `Customer.requirements.tos.tosVersions[]`\n(returned on success) rather than as an error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Generic invalid request',
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid customer creation request.',
                  },
                },
                unsupported_tos_language: {
                  summary:
                    "A `tosAcceptances[].language` is not in the matching version's `languages`",
                  value: {
                    errorType: 'unsupported_tos_language',
                    errorMessage:
                      "Terms of Service version 'us_individual_2026-05-29' is not published in language 'fr'. Supported languages: ['en'].",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreateCustomerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/requirements',
    describeRoute({
      summary: 'Get customer requirements',
      description:
        'Preview the requirements a hypothetical customer of the given\n`customerType` and jurisdiction would need to satisfy to enable the\nrequested `capabilities`, without creating a customer record.\nPartner onboarding UIs can use this to render the collection flow\nbefore any customer state exists.\n\nThe response is a `RequirementsMap`. Each field the requested\ncapabilities still need is `due`. Terms of Service versions that\nstill need acceptance appear on the `tos` key.\n\nOnly `customerType: individual` customers resident in or citizens\nof the US are currently supported; every other combination returns\n`400 invalid_request`.\n',
      operationId: 'getCustomerRequirements',
      tags: ['Customers'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully previewed requirements.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequirementsMapSchema)),
              example: {
                tos: {
                  status: 'due',
                  impact: ['custodyCrypto', 'transferCrypto'],
                  tosVersions: [
                    {
                      versionId: 'us_individual_2026-05-29',
                      languages: ['en'],
                      url: 'https://www.coinbase.com/legal/user-agreements-third-party-provider',
                    },
                  ],
                },
              },
            },
          },
        },
        '400': {
          description:
            'Invalid request. Distinct causes include a missing required\nparameter, both `countryCode` and `citizenship` omitted, an\nunrecognized `capabilities` value, and a\n`(customerType, jurisdiction)` combination that is not yet\nsupported (currently only `individual` customers resident in or\ncitizens of the US).',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Generic invalid request',
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request parameters.',
                  },
                },
                missing_required_parameter: {
                  summary: 'Missing required `customerType`',
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Query parameter 'customerType' is required.",
                  },
                },
                unrecognized_capability: {
                  summary: 'Unrecognized `capabilities` value',
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Unknown capability 'notACapability'.",
                  },
                },
                missing_jurisdiction: {
                  summary: 'Neither `countryCode` nor `citizenship` provided',
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "At least one of 'countryCode' or 'citizenship' is required.",
                  },
                },
                unsupported_combination: {
                  summary: '`(customerType, jurisdiction)` combination is not yet supported',
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Requirements are not yet supported for customerType 'business' outside the US.",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get a customer',
      description: 'Get a customer by their ID. Returns the full customer object.\n',
      operationId: 'getCustomerById',
      tags: ['Customers'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved customer.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerSchema)),
              example: {
                customerId: 'customer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                type: 'individual',
                individual: { firstName: 'Jane', lastName: 'Doe', email: 'jane.doe@example.com' },
                capabilities: {
                  custodyCrypto: { requested: true, status: 'active' },
                  custodyFiat: { requested: false, status: 'unrequested' },
                  custodyStablecoin: { requested: false, status: 'unrequested' },
                  tradeCrypto: { requested: true, status: 'pending' },
                  tradeStablecoin: { requested: false, status: 'unrequested' },
                  transferCrypto: { requested: true, status: 'active' },
                  transferFiat: { requested: false, status: 'unrequested' },
                  transferStablecoin: { requested: false, status: 'unrequested' },
                },
                requirements: {
                  fullSsn: { status: 'rejected', impact: ['tradeCrypto'] },
                  sourceOfFunds: { status: 'due' },
                  citizenship: { status: 'due' },
                  tos: {
                    status: 'due',
                    impact: ['tradeCrypto', 'transferFiat'],
                    tosVersions: [
                      {
                        versionId: 'us_individual_2026-05-29',
                        languages: ['en'],
                        url: 'https://www.coinbase.com/legal/user-agreements-third-party-provider',
                      },
                    ],
                  },
                },
                createdAt: '2026-01-10T14:25:00Z',
                updatedAt: '2026-01-10T14:30:00Z',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Customer not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Customer not found.' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customerId',
    describeRoute({
      summary: 'Update a customer',
      description:
        'Update customer information and/or request capability changes.\nThis endpoint supports partial updates. Provide only the fields you wish to change.\n',
      operationId: 'updateCustomerById',
      tags: ['Customers'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully updated customer.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerSchema)),
              example: {
                customerId: 'customer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                type: 'individual',
                individual: {},
                capabilities: {
                  custodyCrypto: { requested: true, status: 'active' },
                  custodyFiat: { requested: true, status: 'pending' },
                  custodyStablecoin: { requested: false, status: 'unrequested' },
                  tradeCrypto: { requested: false, status: 'unrequested' },
                  tradeStablecoin: { requested: false, status: 'unrequested' },
                  transferCrypto: { requested: true, status: 'active' },
                  transferFiat: { requested: false, status: 'unrequested' },
                  transferStablecoin: { requested: false, status: 'unrequested' },
                },
                requirements: {
                  dateOfBirth: { status: 'pending', impact: ['custodyFiat'] },
                  sourceOfFunds: { status: 'due' },
                },
                createdAt: '2026-01-10T14:25:00Z',
                updatedAt: '2026-01-10T14:25:00Z',
              },
            },
          },
        },
        '400': {
          description:
            'Invalid request. `unsupported_tos_language` is returned when a\n`tosAcceptances[].language` is not published for the matching\n`versionId` (i.e. not listed under `Customer.requirements.tos.tosVersions[].languages`).\nOther validation failures return `invalid_request`. See\n`x-error-instructions` on `ErrorType` for remediation steps;\n`errorMessage` carries human-readable detail. Missing Terms of\nService acceptances are surfaced on `Customer.requirements.tos.tosVersions[]`\n(returned on success) rather than as an error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Generic invalid request',
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
                unsupported_tos_language: {
                  summary:
                    "A `tosAcceptances[].language` is not in the matching version's `languages`",
                  value: {
                    errorType: 'unsupported_tos_language',
                    errorMessage:
                      "Terms of Service version 'us_individual_2026-05-29' is not published in language 'fr'. Supported languages: ['en'].",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '403': {
          description:
            'The customer cannot be modified at this time. This may occur when one or more capabilities are permanently inactive.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                customer_not_modifiable: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'This customer cannot be modified at this time.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Customer not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Customer not found.' },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerIdSchema }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(UpdateCustomerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId',
    describeRoute({
      summary: 'Delete a customer',
      description:
        "Initiates deletion of the customer and all associated data. This operation\nis idempotent — repeated calls for an already-deleted customer return 204.\nA 404 is returned only when no customer with the given ID exists for the\ncaller's entity.\n",
      operationId: 'deleteCustomerById',
      tags: ['Customers'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '204': { description: 'Customer deletion initiated successfully.' },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: "No customer with the given ID exists for the caller's entity.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Customer not found.' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerIdSchema }))),
    validator(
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
    describeRoute({
      summary: 'List deposit destinations',
      description:
        'List deposit destinations. You can optionally filter the results by type, account ID, network, cryptocurrency address, or status. Results are sorted by creation date in descending order (newest first).',
      operationId: 'listDepositDestinations',
      tags: ['Deposit Destinations'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed deposit destinations.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      depositDestinations: Schema.Array(DepositDestinationSchema).annotate({
                        description: 'The list of deposit destinations.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              examples: {
                crypto: {
                  summary: 'Crypto deposit destination',
                  value: {
                    depositDestinations: [
                      {
                        depositDestinationId:
                          'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                        accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                        type: 'crypto',
                        crypto: {
                          network: 'base',
                          address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                        },
                        target: {
                          accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                          asset: 'usd',
                        },
                        status: 'active',
                        metadata: {
                          customer_id: '123e4567-e89b-12d3-a456-426614174000',
                          reference: 'order-12345',
                        },
                        createdAt: '2023-10-08T14:30:00Z',
                        updatedAt: '2023-10-08T14:30:00Z',
                      },
                    ],
                  },
                },
                fiat: {
                  summary: 'Fiat deposit destination',
                  'x-audience': 'public',
                  value: {
                    depositDestinations: [
                      {
                        depositDestinationId:
                          'depositDestination_cf4958d2-b068-6bf9-da01-eee44f157336',
                        accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                        type: 'fiat',
                        status: 'active',
                        fiat: {
                          accountType: 'us_bank',
                          currency: 'usd',
                          bankName: 'Citibank N.A.',
                          beneficiaryName: 'John Smith',
                          routingNumber: '987654321',
                          accountNumber: '123456789',
                          bankAddress: '399 Park Avenue, New York, NY 10022',
                          supportedRails: ['ach', 'fedwire'],
                        },
                        target: {
                          accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                          asset: 'usdc',
                        },
                        metadata: { customer_id: '123e4567-e89b-12d3-a456-426614174000' },
                        createdAt: '2025-06-01T00:00:00Z',
                        updatedAt: '2025-06-01T00:00:00Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid query parameters.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: { errorType: 'unauthorized', errorMessage: 'Authentication required.' },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal server error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                internal_error: {
                  value: {
                    errorType: 'internal_server_error',
                    errorMessage: 'An internal server error occurred.',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create deposit destination',
      description:
        "Create a new deposit destination for an account. Two types are supported:\n\n- `crypto` (public): provisions a cryptocurrency address on the requested\n  network. The returned `crypto.address` is the deposit address; funds\n  sent to it are credited to the `target` account in the specified asset.\n  For Customer-owned accounts, the Customer must have the `custodyCrypto`\n  and `custodyStablecoin` capabilities enabled.\n\n\n- `fiat` (private-beta): provisions a bank\n  account at a CDP banking partner. The server picks the account type\n  (e.g. `us_bank`) and supported payment rails based on the account's\n  eligibility; pass `fiat.paymentRail` to influence partner selection.\n  The returned `fiat` object contains the bank account details the\n  depositor needs to send funds. For Customer-owned accounts, the Customer\n  must have the `custodyFiat` capability enabled, plus target-specific\n  capabilities: `custodyStablecoin` and `tradeStablecoin` for a stablecoin\n  account target (plus `transferStablecoin` for a stablecoin onchain\n  address target), or the `custodyCrypto`/`tradeCrypto`/`transferCrypto`\n  equivalents for a crypto target. A fiat asset cannot be an onchain\n  target. Requires account enablement — contact your Coinbase\n  representative for access. Fields and behavior may change before general\n  availability.\n\n\nFor Customer-owned accounts not authorized for the required capabilities,\nthe request is rejected with `customer_not_authorized` (HTTP 403).\n\n\nThe created destination's `status` starts as `pending` for fiat (it\nbecomes `active` once the partner provisioning callback completes) and\n`active` for crypto.",
      operationId: 'createDepositDestination',
      tags: ['Deposit Destinations'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully created deposit destination.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DepositDestinationSchema)),
              examples: {
                crypto: {
                  summary: 'Crypto deposit destination',
                  value: {
                    depositDestinationId: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    type: 'crypto',
                    crypto: {
                      network: 'base',
                      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                    },
                    target: {
                      accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                      asset: 'usd',
                    },
                    status: 'active',
                    metadata: {
                      customer_id: '123e4567-e89b-12d3-a456-426614174000',
                      reference: 'order-12345',
                    },
                    createdAt: '2023-10-08T14:30:00Z',
                    updatedAt: '2023-10-08T14:30:00Z',
                  },
                },
                fiat: {
                  summary: 'Fiat deposit destination',
                  'x-audience': 'public',
                  value: {
                    depositDestinationId: 'depositDestination_cf4958d2-b068-6bf9-da01-eee44f157336',
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    type: 'fiat',
                    status: 'pending',
                    fiat: {
                      accountType: 'us_bank',
                      currency: 'usd',
                      bankName: 'Citibank N.A.',
                      beneficiaryName: 'John Smith',
                      routingNumber: '987654321',
                      accountNumber: '123456789',
                      bankAddress: '399 Park Avenue, New York, NY 10022',
                      supportedRails: ['ach', 'fedwire'],
                    },
                    target: {
                      accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                      asset: 'usdc',
                    },
                    metadata: { customer_id: '123e4567-e89b-12d3-a456-426614174000' },
                    createdAt: '2025-06-01T00:00:00Z',
                    updatedAt: '2025-06-01T00:00:00Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid network specified or missing required fields.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: { errorType: 'unauthorized', errorMessage: 'Authentication required.' },
                },
              },
            },
          },
        },
        '403': {
          description:
            'Customer is not authorized for one or more capabilities required by this action.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                customer_not_authorized: {
                  summary: 'Customer is not authorized for one or more required capabilities',
                  value: {
                    errorType: 'customer_not_authorized',
                    errorMessage:
                      'Customer is not authorized for one or more capabilities required by this action.',
                    unauthorizedCapabilities: ['custodyCrypto', 'custodyStablecoin'],
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Account not found.' },
                },
              },
            },
          },
        },
        '409': {
          description: 'Account is still being provisioned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                account_not_ready: {
                  value: {
                    errorType: 'account_not_ready',
                    errorMessage:
                      'This account is still being provisioned. Please try again shortly.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': {
          description: 'Internal server error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                internal_error: {
                  value: {
                    errorType: 'internal_server_error',
                    errorMessage: 'An internal server error occurred.',
                  },
                },
              },
            },
          },
        },
        '503': EndpointUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreateDepositDestinationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deposit-destinations/:depositDestinationId',
    describeRoute({
      summary: 'Get deposit destination',
      description: 'Get a specific deposit destination by its ID.',
      operationId: 'getDepositDestinationById',
      tags: ['Deposit Destinations'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved deposit destination.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DepositDestinationSchema)),
              examples: {
                crypto: {
                  summary: 'Crypto deposit destination',
                  value: {
                    depositDestinationId: 'depositDestination_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    type: 'crypto',
                    crypto: {
                      network: 'base',
                      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                    },
                    target: {
                      accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                      asset: 'usd',
                    },
                    status: 'active',
                    metadata: {
                      customer_id: '123e4567-e89b-12d3-a456-426614174000',
                      reference: 'order-12345',
                    },
                    createdAt: '2023-10-08T14:30:00Z',
                    updatedAt: '2023-10-08T14:30:00Z',
                  },
                },
                fiat: {
                  summary: 'Fiat deposit destination',
                  'x-audience': 'public',
                  value: {
                    depositDestinationId: 'depositDestination_cf4958d2-b068-6bf9-da01-eee44f157336',
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    type: 'fiat',
                    status: 'active',
                    fiat: {
                      accountType: 'us_bank',
                      currency: 'usd',
                      bankName: 'Citibank N.A.',
                      beneficiaryName: 'John Smith',
                      routingNumber: '987654321',
                      accountNumber: '123456789',
                      bankAddress: '399 Park Avenue, New York, NY 10022',
                      supportedRails: ['ach', 'fedwire'],
                    },
                    target: {
                      accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                      asset: 'usdc',
                    },
                    metadata: { customer_id: '123e4567-e89b-12d3-a456-426614174000' },
                    createdAt: '2025-06-01T00:00:00Z',
                    updatedAt: '2025-06-01T00:00:00Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid deposit address ID.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: { errorType: 'unauthorized', errorMessage: 'Authentication required.' },
                },
              },
            },
          },
        },
        '404': {
          description: 'Deposit address not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Deposit address not found.' },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal server error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                internal_error: {
                  value: {
                    errorType: 'internal_server_error',
                    errorMessage: 'An internal server error occurred.',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ depositDestinationId: DepositDestinationIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/transfers',
    describeRoute({
      summary: 'List transfers',
      description:
        'List transfers for your organization. Use this to view and monitor your transfer activity.\n\n**Sorting**: Results are sorted by creation time in descending order (newest first). Transfers with the same creation time are returned in a consistent order across pages.\n\n**Status Filtering**: Filter by specific status to efficiently manage transfers:\n* `?status=processing` - Monitor active transfers.\n* `?status=quoted` - Find transfers awaiting execution.\n* `?status=failed` - Review failed transfers for troubleshooting.\n* `?status=completed` - Find completed transfers.\n\n**Account Filtering**: Filter by account ID to find transfers involving a specific account:\n* `?accountId=<ID>` - All transfers where the account is either source or target (OR semantics).\n* `?sourceAccountId=<ID>` - Only transfers where the account is the source (outbound).\n* `?targetAccountId=<ID>` - Only transfers where the account is the target (inbound).\nProviding `accountId` together with `sourceAccountId`, `targetAccountId`, `sourceAddress`, `targetAddress`, or `targetEmail` is a validation error and returns HTTP 400.\n\n**Date Range Filtering**: Filter by creation or last-updated time for reconciliation:\n* `?createdAfter=2026-01-01T00:00:00Z&createdBefore=2026-01-31T23:59:59Z` - Transfers created within a date range.\n* `?updatedAfter=2026-01-01T00:00:00Z` - Transfers updated since a given time. Useful for incremental sync.\n\n**Asset Filtering**: Filter by source or target asset symbol:\n* `?sourceAsset=usd` - Transfers funded from a USD account.\n* `?targetAsset=usdc` - Transfers delivering USDC to the target.\nSupported asset symbols include `usdc`, `eurc`, `usd`, and `eur`.\n\n**Other Filters**:\n* `?sourceAddress=0x...` - Transfers from a specific on-chain source address.\n* `?targetAddress=0x...` - Transfers to a specific on-chain destination address.\n* `?targetEmail=user@example.com` - Transfers to a specific email recipient.\n* `?transferId=transfer_...` - Look up a single transfer by ID; bypasses pagination.\n\n**Filter Combinations**: The following combinations are validation errors and return HTTP 400:\n* `accountId` with any of `sourceAccountId`, `targetAccountId`, `sourceAddress`, `targetAddress`, or `targetEmail`.\n* `sourceAccountId` with `sourceAddress`.\n* More than one of `targetAccountId`, `targetAddress`, and `targetEmail`.\n* `transferId` with any other filter. Pagination parameters are permitted.',
      operationId: 'listTransfers',
      tags: ['Transfers'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed transfers.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      transfers: Schema.Array(TransferSchema).annotate({
                        description: 'The list of transfers.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              examples: { page: { $ref: '#/components/examples/ListTransfersResponse' } },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid query parameters.',
                  },
                },
                incompatible_filters: {
                  summary: 'Incompatible filters',
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'transferId' cannot be combined with other filters.",
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create transfer',
      description:
        'Create a new transfer to move funds from a source to a target.\nAll transfers first transition to `quoted`. If `execute: false`, the transfer stays quoted until you call `/v2/transfers/{transferId}/execute`.\nIf `execute: true`, quoted status emits momentarily before the transfer moves to `processing`, where execution proceeds. Subscribe to the transfers webhook to follow progress in real time instead of polling.',
      operationId: 'createTransfer',
      tags: ['Transfers'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully created transfer.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferSchema)),
              examples: {
                regular: { $ref: '#/components/examples/RegularTransferQuoted' },
                fx_quoted: { $ref: '#/components/examples/FxTransferQuoted' },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid query parameters.',
                  },
                },
              },
            },
          },
        },
        '403': {
          description:
            'Customer is not authorized for one or more capabilities required by this action.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                customer_not_authorized: {
                  summary: 'Customer is not authorized for one or more required capabilities',
                  value: {
                    errorType: 'customer_not_authorized',
                    errorMessage:
                      'Customer is not authorized for one or more capabilities required by this action.',
                    unauthorizedCapabilities: [
                      'transferStablecoin',
                      'tradeStablecoin',
                      'tradeCrypto',
                      'custodyStablecoin',
                    ],
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(TransferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/transfers/:transferId',
    describeRoute({
      summary: 'Get transfer',
      description: 'Get a transfer by its ID.',
      operationId: 'getTransferById',
      tags: ['Transfers'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully got transfer.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferSchema)),
              examples: {
                regular: { $ref: '#/components/examples/RegularTransferQuoted' },
                fx_quoted: { $ref: '#/components/examples/FxTransferQuoted' },
                fx_completed: { $ref: '#/components/examples/FxTransferCompleted' },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_transfer_id: {
                  summary: 'Invalid transfer ID format',
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid transfer ID format.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Transfer not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  summary: 'Transfer not found',
                  value: { errorType: 'not_found', errorMessage: 'Transfer not found.' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Execute transfer',
      description: 'Executes a transfer which was created using the Create a transfer endpoint.',
      operationId: 'executeFundTransfer',
      tags: ['Transfers'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully committed a transfer.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferSchema)),
              example: {
                transferId: 'transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                status: 'processing',
                source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
                target: {
                  address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                  network: 'base',
                  asset: 'usdc',
                },
                amount: '100.00',
                asset: 'usd',
                sourceAmount: '103.50',
                sourceAsset: 'usd',
                targetAmount: '100.00',
                targetAsset: 'usdc',
                exchangeRate: { sourceAsset: 'usd', targetAsset: 'usdc', rate: '1' },
                fees: [
                  { type: 'bank', amount: '2.50', asset: 'usd' },
                  { type: 'conversion', amount: '1.00', asset: 'usd' },
                ],
                executedAt: '2023-10-08T14:31:00Z',
                createdAt: '2023-10-08T14:30:00Z',
                updatedAt: '2023-10-08T14:31:00Z',
                metadata: { invoiceId: '12345', reference: 'Payment for invoice #12345' },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: { errorType: 'invalid_request', errorMessage: 'Invalid transfer ID.' },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: { errorType: 'unauthorized', errorMessage: 'Authentication error.' },
                },
              },
            },
          },
        },
        '403': {
          description:
            'Customer is not authorized for one or more capabilities required by this action.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                customer_not_authorized: {
                  summary: 'Customer is not authorized for one or more required capabilities',
                  value: {
                    errorType: 'customer_not_authorized',
                    errorMessage:
                      'Customer is not authorized for one or more capabilities required by this action.',
                    unauthorizedCapabilities: ['transferStablecoin'],
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Transfer not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Transfer with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '429': {
          description: 'Rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: { errorType: 'rate_limit_exceeded', errorMessage: 'Rate limit exceeded.' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transferId: Schema.String.check(Schema.isPattern(/^transfer_[a-f0-9\-]{36}$/)),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Submit deposit travel rule information',
      description:
        'Submit travel rule information for a deposit transfer held pending compliance review.\n\nRequired fields vary by jurisdiction and may include originator name, address, date of birth, personal ID, `accountNumber`, and `financialServiceProvider`.\n\nIf the submitted information satisfies all jurisdictional requirements, `status` will be `completed` and the transfer will proceed. Otherwise, `status` will be `incomplete` and `missingFields` will indicate which fields still need to be provided.',
      operationId: 'submitDepositTravelRule',
      tags: ['Transfers'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully submitted travel rule information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DepositTravelRuleResponseSchema)),
              examples: {
                incomplete: {
                  value: { status: 'incomplete', missingFields: ['originator.dateOfBirth'] },
                },
                incomplete_financial_service_provider: {
                  value: {
                    status: 'incomplete',
                    missingFields: [
                      'originator.financialServiceProvider.identifier.value',
                      'originator.accountNumber',
                    ],
                  },
                },
                completed: { value: { status: 'completed', missingFields: [] } },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: { errorType: 'invalid_request', errorMessage: 'Invalid request body.' },
                },
              },
            },
          },
        },
        '404': {
          description: 'Transfer not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  summary: 'Transfer not found',
                  value: { errorType: 'not_found', errorMessage: 'Transfer not found.' },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transferId: Schema.String.check(Schema.isPattern(/^transfer_[a-f0-9\-]{36}$/)).annotate({
            jsonSchemaExamples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
          }),
        }),
      ),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(DepositTravelRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions',
    describeRoute({
      summary: 'List payment sessions',
      description:
        'Returns a paginated list of payment sessions that the API key has permission to access.',
      operationId: 'listPaymentSessions',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed payment sessions.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      paymentSessions: Schema.Array(PaymentSessionSchema).annotate({
                        description: 'The list of payment sessions.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  })().annotate({
                    jsonSchemaExamples: [
                      {
                        paymentSessions: [
                          {
                            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                            status: 'capture_succeeded',
                            amount: '1.00',
                            asset: 'usdc',
                            target: {
                              address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                              network: 'base',
                            },
                            source: {
                              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                              network: 'base',
                              asset: 'usdc',
                            },
                            autoCapture: false,
                            expiries: {
                              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
                              captureExpiresAt: '2026-01-15T23:59:59.000Z',
                              refundExpiresAt: '2026-02-15T23:59:59.000Z',
                            },
                            balances: {
                              capturable: '0',
                              captured: '1.00',
                              refundable: '1.00',
                              refunded: '0',
                            },
                            authorizations: [
                              {
                                authorizationId:
                                  'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                                paymentSessionId:
                                  'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                                status: 'succeeded',
                                amount: '1.00',
                                source: {
                                  address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                                  network: 'base',
                                  asset: 'usdc',
                                },
                                onchainTransactions: [
                                  {
                                    transactionHash:
                                      '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                                    network: 'base',
                                  },
                                ],
                                createdAt: '2025-06-15T12:01:00.000Z',
                                updatedAt: '2025-06-15T12:02:00.000Z',
                              },
                            ],
                            captures: [
                              {
                                captureId: 'capture_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
                                paymentSessionId:
                                  'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                                status: 'succeeded',
                                amount: '1.00',
                                finalCapture: true,
                                onchainTransactions: [
                                  {
                                    transactionHash:
                                      '0xdef456789012345678901234567890abcdef1234567890abcdef1234567890ab',
                                    network: 'base',
                                  },
                                ],
                                createdAt: '2025-06-15T12:03:00.000Z',
                                updatedAt: '2025-06-15T12:04:00.000Z',
                              },
                            ],
                            url: 'https://payments.coinbase.com/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            x402Url:
                              'https://api.cdp.coinbase.com/platform/v2/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/authorizations/x402',
                            redirect: {
                              failureUrl: 'https://merchant.example.com/payment/failed',
                              successUrl: 'https://merchant.example.com/payment/success',
                            },
                            externalReferenceId: 'merchant-order-abc123',
                            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                            createdAt: '2025-06-15T12:00:00.000Z',
                            updatedAt: '2025-06-15T12:04:00.000Z',
                          },
                          {
                            paymentSessionId: 'paymentSession_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                            entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                            status: 'capture_succeeded',
                            amount: '1.00',
                            asset: 'usdc',
                            target: {
                              accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                              asset: 'usd',
                            },
                            source: { coinbaseUserId: 'coinbase_user_abc123' },
                            autoCapture: true,
                            expiries: {
                              authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
                              captureExpiresAt: '2026-01-15T23:59:59.000Z',
                              refundExpiresAt: '2026-02-15T23:59:59.000Z',
                            },
                            balances: {
                              capturable: '0',
                              captured: '1.00',
                              refundable: '1.00',
                              refunded: '0',
                            },
                            authorizations: [
                              {
                                authorizationId:
                                  'authorization_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                                paymentSessionId:
                                  'paymentSession_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                                status: 'succeeded',
                                amount: '1.00',
                                source: { coinbaseUserId: 'coinbase_user_abc123' },
                                createdAt: '2025-06-15T13:01:00.000Z',
                                updatedAt: '2025-06-15T13:02:00.000Z',
                              },
                            ],
                            captures: [
                              {
                                captureId: 'capture_b5fbb2f4-d7a5-88af-e2f6-5ef673ef43ef',
                                paymentSessionId:
                                  'paymentSession_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                                status: 'succeeded',
                                amount: '1.00',
                                finalCapture: true,
                                createdAt: '2025-06-15T13:03:00.000Z',
                                updatedAt: '2025-06-15T13:04:00.000Z',
                              },
                            ],
                            url: 'https://payments.coinbase.com/payment-sessions/paymentSession_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                            redirect: {
                              failureUrl: 'https://merchant.example.com/payment/failed',
                              successUrl: 'https://merchant.example.com/payment/success',
                            },
                            externalReferenceId: 'merchant-order-def456',
                            metadata: { customer_id: 'cust_67890', order_reference: 'order-13579' },
                            createdAt: '2025-06-15T13:00:00.000Z',
                            updatedAt: '2025-06-15T13:04:00.000Z',
                          },
                        ],
                        nextPageToken:
                          'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid query parameters.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create a payment session',
      description:
        'Creates a payment session that defines what is being paid — amount, asset, and target. Optionally configure execution behavior, expiry deadlines, redirect URLs, and metadata.\n\nIf expiry deadlines are omitted, sensible defaults are applied (1 day for authorization, 7 days for capture, 30 days for refund). Expiries must be in ascending order — see the `expiries` object for details and constraints.\n\nReturns the session in `created` status. Next step: call one of the authorization endpoints (wallet or Coinbase) to authorize the payment.',
      operationId: 'createPaymentSession',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully created payment session.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentSessionSchema)),
              examples: {
                wallet_target: {
                  summary: 'Payment session created with a wallet target',
                  value: {
                    paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                    entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    status: 'created',
                    amount: '1.00',
                    asset: 'usdc',
                    target: {
                      address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                      network: 'base',
                    },
                    autoCapture: false,
                    expiries: {
                      authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
                      captureExpiresAt: '2026-01-15T23:59:59.000Z',
                      refundExpiresAt: '2026-02-15T23:59:59.000Z',
                    },
                    balances: { capturable: '0', captured: '0', refundable: '0', refunded: '0' },
                    url: 'https://payments.coinbase.com/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                    x402Url:
                      'https://api.cdp.coinbase.com/platform/v2/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/authorizations/x402',
                    externalReferenceId: 'merchant-order-abc123',
                    metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                    createdAt: '2025-06-15T12:00:00.000Z',
                    updatedAt: '2025-06-15T12:00:00.000Z',
                  },
                },
                wallet_target_with_display: {
                  summary: 'Payment session created with merchant-provided display data',
                  value: {
                    paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                    entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    status: 'created',
                    amount: '1.00',
                    asset: 'usdc',
                    target: {
                      address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                      network: 'base',
                    },
                    autoCapture: false,
                    expiries: {
                      authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
                      captureExpiresAt: '2026-01-15T23:59:59.000Z',
                      refundExpiresAt: '2026-02-15T23:59:59.000Z',
                    },
                    balances: { capturable: '0', captured: '0', refundable: '0', refunded: '0' },
                    url: 'https://payments.coinbase.com/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                    x402Url:
                      'https://api.cdp.coinbase.com/platform/v2/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/authorizations/x402',
                    externalReferenceId: 'merchant-order-abc123',
                    customerDisplay: {
                      merchantName: 'Acme Store',
                      displayAmount: { amount: '1.37', currency: 'cad' },
                    },
                    createdAt: '2025-06-15T12:00:00.000Z',
                    updatedAt: '2025-06-15T12:00:00.000Z',
                  },
                },
                account_target: {
                  summary: 'Payment session created with an account target',
                  value: {
                    paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                    entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    status: 'created',
                    amount: '1.00',
                    asset: 'usdc',
                    target: {
                      accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                      asset: 'usd',
                    },
                    autoCapture: false,
                    expiries: {
                      authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
                      captureExpiresAt: '2026-01-15T23:59:59.000Z',
                      refundExpiresAt: '2026-02-15T23:59:59.000Z',
                    },
                    balances: { capturable: '0', captured: '0', refundable: '0', refunded: '0' },
                    url: 'https://payments.coinbase.com/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                    externalReferenceId: 'merchant-order-abc123',
                    metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                    createdAt: '2025-06-15T12:00:00.000Z',
                    updatedAt: '2025-06-15T12:00:00.000Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid payment session parameters.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreatePaymentSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId',
    describeRoute({
      summary: 'Get a payment session',
      description:
        'Retrieves a single payment session by its ID, including its current status, balances, and associated metadata. The API key must have permission to access the requested session.',
      operationId: 'getPaymentSession',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved payment session.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentSessionSchema)),
              examples: {
                wallet_target: {
                  summary: 'Payment session with a wallet target, authorized via wallet',
                  value: {
                    paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                    entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    status: 'authorization_succeeded',
                    amount: '1.00',
                    asset: 'usdc',
                    target: {
                      address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                      network: 'base',
                    },
                    source: {
                      address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                      network: 'base',
                      asset: 'usdc',
                    },
                    autoCapture: false,
                    expiries: {
                      authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
                      captureExpiresAt: '2026-01-15T23:59:59.000Z',
                      refundExpiresAt: '2026-02-15T23:59:59.000Z',
                    },
                    balances: { capturable: '1.00', captured: '0', refundable: '0', refunded: '0' },
                    authorizations: [
                      {
                        authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                        paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                        status: 'succeeded',
                        amount: '1.00',
                        source: {
                          address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                          network: 'base',
                          asset: 'usdc',
                        },
                        onchainTransactions: [
                          {
                            transactionHash:
                              '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                            network: 'base',
                          },
                        ],
                        createdAt: '2025-06-15T12:01:00.000Z',
                        updatedAt: '2025-06-15T12:02:00.000Z',
                      },
                    ],
                    url: 'https://payments.coinbase.com/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                    x402Url:
                      'https://api.cdp.coinbase.com/platform/v2/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/authorizations/x402',
                    redirect: {
                      failureUrl: 'https://merchant.example.com/payment/failed',
                      successUrl: 'https://merchant.example.com/payment/success',
                    },
                    externalReferenceId: 'merchant-order-abc123',
                    metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                    createdAt: '2025-06-15T12:00:00.000Z',
                    updatedAt: '2025-06-15T12:05:00.000Z',
                  },
                },
                account_target: {
                  summary: 'Payment session with an account target, authorized via Coinbase',
                  value: {
                    paymentSessionId: 'paymentSession_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
                    entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    status: 'authorization_succeeded',
                    amount: '1.00',
                    asset: 'usdc',
                    target: {
                      accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                      asset: 'usd',
                    },
                    source: { coinbaseUserId: 'coinbase_user_abc123' },
                    autoCapture: false,
                    expiries: {
                      authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
                      captureExpiresAt: '2026-01-15T23:59:59.000Z',
                      refundExpiresAt: '2026-02-15T23:59:59.000Z',
                    },
                    balances: { capturable: '1.00', captured: '0', refundable: '0', refunded: '0' },
                    authorizations: [
                      {
                        authorizationId: 'authorization_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
                        paymentSessionId: 'paymentSession_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
                        status: 'succeeded',
                        amount: '1.00',
                        source: { coinbaseUserId: 'coinbase_user_abc123' },
                        createdAt: '2025-06-15T12:01:00.000Z',
                        updatedAt: '2025-06-15T12:02:00.000Z',
                      },
                    ],
                    url: 'https://payments.coinbase.com/payment-sessions/paymentSession_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
                    redirect: {
                      failureUrl: 'https://merchant.example.com/payment/failed',
                      successUrl: 'https://merchant.example.com/payment/success',
                    },
                    externalReferenceId: 'merchant-order-def456',
                    metadata: { customer_id: 'cust_67890', order_reference: 'order-13579' },
                    createdAt: '2025-06-15T12:00:00.000Z',
                    updatedAt: '2025-06-15T12:05:00.000Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Missing required field: paymentSessionId.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/cancel',
    describeRoute({
      summary: 'Cancel a payment session',
      description:
        'Cancels a payment session before any funds have been authorized or captured. The session must be in `created` status. Cancel is blocked while any authorization action is pending.\n\nOnce canceled, no further actions can be performed on the session. This is the only way to terminate a pre-authorization session — expiry deadlines block actions but do not automatically transition the session to a terminal state.',
      operationId: 'cancelPaymentSession',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully canceled payment session.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentSessionSchema)),
              examples: {
                wallet_target: {
                  summary: 'Canceled payment session with a wallet target',
                  value: {
                    paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                    entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    status: 'canceled',
                    amount: '1.00',
                    asset: 'usdc',
                    target: {
                      address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                      network: 'base',
                    },
                    autoCapture: false,
                    expiries: {
                      authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
                      captureExpiresAt: '2026-01-15T23:59:59.000Z',
                      refundExpiresAt: '2026-02-15T23:59:59.000Z',
                    },
                    balances: { capturable: '0', captured: '0', refundable: '0', refunded: '0' },
                    url: 'https://payments.coinbase.com/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                    x402Url:
                      'https://api.cdp.coinbase.com/platform/v2/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/authorizations/x402',
                    redirect: {
                      failureUrl: 'https://merchant.example.com/payment/failed',
                      successUrl: 'https://merchant.example.com/payment/success',
                    },
                    externalReferenceId: 'merchant-order-abc123',
                    metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                    cancellationReason: 'Customer requested cancellation.',
                    createdAt: '2025-06-15T12:00:00.000Z',
                    updatedAt: '2025-06-15T12:10:00.000Z',
                  },
                },
                account_target: {
                  summary: 'Canceled payment session with an account target',
                  value: {
                    paymentSessionId: 'paymentSession_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
                    entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    status: 'canceled',
                    amount: '1.00',
                    asset: 'usdc',
                    target: {
                      accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                      asset: 'usd',
                    },
                    autoCapture: false,
                    expiries: {
                      authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
                      captureExpiresAt: '2026-01-15T23:59:59.000Z',
                      refundExpiresAt: '2026-02-15T23:59:59.000Z',
                    },
                    balances: { capturable: '0', captured: '0', refundable: '0', refunded: '0' },
                    url: 'https://payments.coinbase.com/payment-sessions/paymentSession_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
                    redirect: {
                      failureUrl: 'https://merchant.example.com/payment/failed',
                      successUrl: 'https://merchant.example.com/payment/success',
                    },
                    externalReferenceId: 'merchant-order-def456',
                    metadata: { customer_id: 'cust_67890', order_reference: 'order-13579' },
                    cancellationReason: 'Customer requested cancellation.',
                    createdAt: '2025-06-15T12:00:00.000Z',
                    updatedAt: '2025-06-15T12:10:00.000Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Payment session cannot be canceled in its current state.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CancelPaymentSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet/options',
    describeRoute({
      summary: 'Get wallet authorization options',
      description:
        'Returns the available wallet authorization options for a payment session. The session must be in `created` status.\n\nProvide one or more payer wallet addresses as query parameters. Each option specifies the currency, amount, network, and payloads the payer must sign to authorize the payment. Present the options to the payer and let them choose one, then call **Authorize Wallet** with the selected option.\n\nThis is a stateless read operation — the session is not modified.\n\nIf a requested address has no eligible authorization options (e.g. insufficient funds), it appears in `ineligibleAddresses` with a `code` and `message` instead of being absent from `options`. When an address is ineligible because of `insufficient_funds`, its `fundsRequired` array lists, per enabled (network, asset) combination, the current balance and required balance the payer needs to become eligible.\n\nOnly the preferred funding route for each asset is quoted. When an address holds enough funds but that route cannot be quoted, for example because the quote rejected the amount, the address appears with `code: option_unavailable` and no `fundsRequired`. A same-network route on the settlement network does not need a cross-chain quote, so it stays available when the quote provider is unavailable.',
      operationId: 'getWalletAuthorizationOptions',
      tags: ['Payment Sessions'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved wallet authorization options.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WalletAuthorizationOptionsResponseSchema)),
              examples: {
                success: {
                  summary: 'An eligible option is available; a second wallet is superseded',
                  description:
                    'The request supplied two payer addresses that both hold the session asset (USDC). The engine returns at most one option per asset, selecting the higher-priority source, so a single option appears in `options`. The other address appears in `ineligibleAddresses` with `code: superseded_by_preferred_option`.',
                  value: {
                    options: [
                      {
                        optionId: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                        source: {
                          address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                          network: 'base',
                          asset: 'usdc',
                        },
                        amount: '1.00',
                        asset: 'usdc',
                        network: 'base',
                        payloads: [
                          {
                            payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                            type: 'eip3009',
                            data: {
                              types: {
                                EIP712Domain: [
                                  { name: 'name', type: 'string' },
                                  { name: 'version', type: 'string' },
                                  { name: 'chainId', type: 'uint256' },
                                  { name: 'verifyingContract', type: 'address' },
                                ],
                                TransferWithAuthorization: [
                                  { name: 'from', type: 'address' },
                                  { name: 'to', type: 'address' },
                                  { name: 'value', type: 'uint256' },
                                  { name: 'validAfter', type: 'uint256' },
                                  { name: 'validBefore', type: 'uint256' },
                                  { name: 'nonce', type: 'bytes32' },
                                ],
                              },
                              primaryType: 'TransferWithAuthorization',
                              domain: {
                                name: 'USD Coin',
                                version: '2',
                                chainId: 8453,
                                verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                              },
                              message: {
                                from: '0x1111111111111111111111111111111111111111',
                                to: '0x2222222222222222222222222222222222222222',
                                value: '1000000',
                                validAfter: '0',
                                validBefore: '1767225600',
                                nonce:
                                  '0x8f5c2d6f4b9a1e3c7d2f8a6b5c4e3d2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d',
                              },
                            },
                          },
                        ],
                      },
                    ],
                    ineligibleAddresses: [
                      {
                        address: '0xDeF9876543210FeDcBa9876543210FedcBa987654',
                        code: 'superseded_by_preferred_option',
                        message: 'A preferred payment option was available from another wallet.',
                      },
                    ],
                  },
                },
                partial: {
                  summary: 'Some requested addresses have no eligible options',
                  description:
                    'The request supplied two payer addresses (`0xAbC1234567890aBcDeF1234567890AbCdEf123456` and `0xDeF9876543210FeDcBa9876543210FedcBa987654`). Only the second holds enough of the session asset on a supported network, so it appears in `options`; the first appears in `ineligibleAddresses` with `code: insufficient_funds`.',
                  value: {
                    options: [
                      {
                        optionId: 'opt_b2c3d4e5-f6a7-8901-bcde-f12345678901',
                        source: {
                          address: '0xDeF9876543210FeDcBa9876543210FedcBa987654',
                          network: 'base',
                          asset: 'usdc',
                        },
                        amount: '1.00',
                        asset: 'usdc',
                        network: 'base',
                        payloads: [
                          {
                            payloadId: 'payload_be5160f4-c290-4b11-fac3-aaa66b379558',
                            type: 'eip3009',
                            data: {
                              types: {
                                EIP712Domain: [
                                  { name: 'name', type: 'string' },
                                  { name: 'version', type: 'string' },
                                  { name: 'chainId', type: 'uint256' },
                                  { name: 'verifyingContract', type: 'address' },
                                ],
                                TransferWithAuthorization: [
                                  { name: 'from', type: 'address' },
                                  { name: 'to', type: 'address' },
                                  { name: 'value', type: 'uint256' },
                                  { name: 'validAfter', type: 'uint256' },
                                  { name: 'validBefore', type: 'uint256' },
                                  { name: 'nonce', type: 'bytes32' },
                                ],
                              },
                              primaryType: 'TransferWithAuthorization',
                              domain: {
                                name: 'USD Coin',
                                version: '2',
                                chainId: 8453,
                                verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                              },
                              message: {
                                from: '0x3333333333333333333333333333333333333333',
                                to: '0x2222222222222222222222222222222222222222',
                                value: '1000000',
                                validAfter: '0',
                                validBefore: '1767225600',
                                nonce:
                                  '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
                              },
                            },
                          },
                        ],
                      },
                    ],
                    ineligibleAddresses: [
                      {
                        address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                        code: 'insufficient_funds',
                        message: 'The payer does not have sufficient funds.',
                        fundsRequired: [
                          {
                            asset: 'usdc',
                            network: 'base',
                            currentBalance: '0.40',
                            requiredBalance: '1.00',
                          },
                          {
                            asset: 'usdc',
                            network: 'ethereum',
                            currentBalance: '0.00',
                            requiredBalance: '1.00',
                          },
                        ],
                      },
                    ],
                  },
                },
                none_eligible: {
                  summary: 'No requested address has an eligible option',
                  description:
                    'No requested payer address holds enough of the session asset on a supported source network to cover the session amount. `options` is empty and every requested address appears in `ineligibleAddresses` with a `code` explaining why. The response is still `200` — the request itself was valid, the result is just an empty set of usable options.',
                  value: {
                    options: [],
                    ineligibleAddresses: [
                      {
                        address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                        code: 'insufficient_funds',
                        message: 'The payer does not have sufficient funds.',
                        fundsRequired: [
                          {
                            asset: 'usdc',
                            network: 'base',
                            currentBalance: '0.40',
                            requiredBalance: '1.00',
                          },
                          {
                            asset: 'usdc',
                            network: 'ethereum',
                            currentBalance: '0.00',
                            requiredBalance: '1.00',
                          },
                        ],
                      },
                      {
                        address: '0xDeF9876543210FeDcBa9876543210FedcBa987654',
                        code: 'insufficient_funds',
                        message: 'The payer does not have sufficient funds.',
                        fundsRequired: [
                          {
                            asset: 'usdc',
                            network: 'base',
                            currentBalance: '0.00',
                            requiredBalance: '1.00',
                          },
                          {
                            asset: 'usdc',
                            network: 'ethereum',
                            currentBalance: '0.00',
                            requiredBalance: '1.00',
                          },
                        ],
                      },
                    ],
                  },
                },
                option_unavailable: {
                  summary: 'A funded address cannot be quoted',
                  description:
                    'The requested payer address holds enough USDC on a supported source network, but the preferred funding route rejected the amount. `options` is empty and the address appears in `ineligibleAddresses` with `code: option_unavailable` and no `fundsRequired`, because the address is not short of funds. Only that preferred route is quoted, so the address is not retried on another funded network.',
                  value: {
                    options: [],
                    ineligibleAddresses: [
                      {
                        address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                        code: 'option_unavailable',
                        message:
                          'Unable to quote this payment for the requested wallet. Try a larger amount or a different network.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                missing_addresses: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'At least one wallet address is required.',
                  },
                },
                too_many_addresses: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'A maximum of 5 wallet addresses are allowed.',
                  },
                },
                duplicate_addresses: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Duplicate wallet addresses are not allowed.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    describeRoute({
      summary: 'Authorize a payment session with a wallet',
      description:
        "**Customer-initiated.** Authorizes a payment session using the payer's wallet. The payer signs the payloads themselves, so this call is unauthenticated. The session must be in `created` status.\n\nThe `optionId` must match one of the options returned by the **Get Wallet Authorization Options** endpoint. Include the signed payloads for the selected option.\n\nOn authorization, a hold is placed on the payer's funds. The authorization is returned in `pending` status and transitions asynchronously to `succeeded` or `failed`.\n\nIf `autoCapture` is enabled on the session, a capture is automatically created after a successful authorization.",
      operationId: 'authorizeWalletPaymentSession',
      tags: ['Payment Sessions'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'Successfully created wallet authorization.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationSchema)),
              example: {
                authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                status: 'pending',
                amount: '1.00',
                source: {
                  address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                  network: 'base',
                  asset: 'usdc',
                },
                metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                createdAt: '2025-06-15T12:01:00.000Z',
                updatedAt: '2025-06-15T12:01:00.000Z',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Payment session cannot be authorized in its current state.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WalletAuthorizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/x402',
    describeRoute({
      summary: 'Authorize a payment session with x402',
      description:
        "**Customer-initiated.** Authorizes a payment session using x402. The payer supplies the payment payload, so this call is unauthenticated. The session must be in `created` status.\n\nThe client sends no request body. You may supply the base64-encoded x402-compliant payment payload in the optional **`PAYMENT-SIGNATURE`** header.\n\nOn authorization, a hold is placed on the payer's funds. The authorization is returned in `pending` status and transitions asynchronously to `succeeded` or `failed`.\n\n**402 Payment Required** may be returned when payment must be supplied before authorization can proceed. The **402** response uses the standard CDP **`Error`** JSON body and may include a **`PAYMENT-REQUIRED`** header (see the **402** response) describing accepted networks, assets, and amounts.\n\nIf `autoCapture` is enabled on the session, a capture is automatically created after a successful authorization.",
      operationId: 'authorizeX402PaymentSession',
      tags: ['Payment Sessions'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description:
            'Successfully created x402 authorization. The **PAYMENT-RESPONSE** header is always included on **200** responses.',
          headers: {
            'PAYMENT-RESPONSE': {
              description:
                'Always returned on **200**. Base64-encoded (RFC 4648) payload containing the response from the successful payment.',
              schema: { type: 'string' },
              example:
                'eyJzdWNjZXNzIjp0cnVlLCJ0cmFuc2FjdGlvbiI6IjB4MTIzNDU2Nzg5MGFiY2RlZjEyMzQ1Njc4OTBhYmNkZWYxMjM0NTY3ODkwYWJjZGVmMTIzNDU2Nzg5MGFiY2RlZiIsIm5ldHdvcmsiOiJlaXAxNTU6ODQ1MzIiLCJwYXllciI6IjB4ODU3YjA2NTE5RTkxZTNBNTQ1Mzg3OTFiRGJiMEUyMjM3M2UzNmI2NiJ9',
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationSchema)),
              example: {
                authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                status: 'pending',
                amount: '1.00',
                message: 'Your payment was successfully submitted',
                source: {
                  address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                  network: 'base',
                  asset: 'usdc',
                },
                createdAt: '2025-06-15T12:01:00.000Z',
                updatedAt: '2025-06-15T12:01:00.000Z',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Payment session cannot be authorized in its current state.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentRequiredResponse,
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    describeRoute({
      summary: 'Authorize a payment session with a Coinbase account',
      description:
        "**Merchant-initiated.** The merchant charges the payer's Coinbase account using an OAuth grant the payer authorized earlier, so the payer does not need to be present at payment time. The session must be in `created` status.\n\n**Authentication:** Requires a Coinbase OAuth Bearer token with the `coinbase:stablecoins:payment-create` scope.\n\nOn authorization, a hold is placed on the payer's funds. The authorization is returned in `pending` status and transitions asynchronously to `succeeded` or `failed`.\n\nIf `autoCapture` is enabled on the session, a capture is automatically created after a successful authorization.",
      operationId: 'authorizeCoinbasePaymentSession',
      tags: ['Payment Sessions'],
      security: [],
      responses: {
        '200': {
          description: 'Successfully created Coinbase authorization.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationSchema)),
              example: {
                authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                status: 'pending',
                amount: '1.00',
                source: { coinbaseUserId: 'coinbase_user_abc123' },
                metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                createdAt: '2025-06-15T12:01:00.000Z',
                updatedAt: '2025-06-15T12:01:00.000Z',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Payment session cannot be authorized in its current state.',
                  },
                },
              },
            },
          },
        },
        '403': {
          description:
            'The bearer token is valid but lacks the required `coinbase:stablecoins:payment-create` OAuth scope, or was minted from a CDP API key rather than an OAuth session.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                missing_scope: {
                  summary: 'Bearer token is missing the required OAuth scope',
                  value: {
                    errorType: 'forbidden',
                    errorMessage:
                      'The bearer token does not have the required OAuth scope: coinbase:stablecoins:payment-create.',
                  },
                },
                wrong_auth_type: {
                  summary: 'Bearer token was minted from a CDP API key',
                  value: {
                    errorType: 'forbidden',
                    errorMessage:
                      'This endpoint requires a Coinbase OAuth bearer token; CDP API key tokens are not accepted.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CoinbaseAuthorizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/mandate',
    describeRoute({
      summary: 'Authorize a payment session with a mandate',
      description:
        "**Merchant-initiated.** The merchant draws against a mandate in `approval_succeeded` status using the mandate's existing approval, so no fresh signature is required and the customer does not need to be present. The session must be in `created` status and the mandate must be in `approval_succeeded` status. When more than one mandate condition applies, the first match wins: an in-flight approval or revocation returns `409` (`mandate_action_pending`); `revokedAt` set returns `422` (`mandate_revoked`); `canceledAt` set returns `422` (`mandate_canceled`); a past `expiresAt` returns `400` (`mandate_expired`); any other status returns `422` (`mandate_invalid_status`).\n\nIt requires API key authentication: unlike the payer-present wallet flow there is no per-call signature to prove consent, so the merchant authenticates as the party entitled to draw against the mandate.\n\nThe charge must fall within the mandate's `policy`. Exceeding `maxPerAuthorization` or `maxPerPeriod` returns `422` (`mandate_policy_violation`).\n\nOn authorization, a hold is placed on the payer's funds. The authorization is returned in `pending` status and transitions asynchronously to `succeeded` or `failed`. If `autoCapture` is enabled on the session, a capture is automatically created after a successful authorization.",
      operationId: 'authorizeMandatePaymentSession',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully created mandate authorization.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationSchema)),
              example: {
                authorizationId: 'authorization_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
                paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                status: 'pending',
                amount: '1.00',
                source: {
                  address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                  network: 'base',
                  asset: 'usdc',
                },
                mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                createdAt: '2025-06-20T09:30:00.000Z',
                updatedAt: '2025-06-20T09:30:00.000Z',
              },
            },
          },
        },
        '400': {
          description: 'The mandate is past its expiresAt.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                mandate_expired: {
                  summary: 'The mandate is past its expiresAt',
                  value: {
                    errorType: 'mandate_expired',
                    errorMessage: 'Mandate has expired and cannot be authorized against.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session or mandate not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'An approval or revocation is already in progress for this mandate.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                mandate_action_pending: {
                  summary: 'A revocation is in flight for the mandate',
                  value: {
                    errorType: 'mandate_action_pending',
                    errorMessage:
                      'A revocation is in progress for this mandate; authorization is not allowed.',
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            "The request is well-formed but cannot be applied: the session or mandate is in the wrong state, the charge exceeds the mandate's policy, or the idempotency key conflicts.\n\n**Note on mandate rejections.** The first match wins: an in-flight approval or revocation returns `409` (`mandate_action_pending`); `revokedAt` set returns `422` (`mandate_revoked`); `canceledAt` set returns `422` (`mandate_canceled`); a past `expiresAt` returns `400` (`mandate_expired`); any other status returns `422` (`mandate_invalid_status`). A charge over the mandate policy returns `422` (`mandate_policy_violation`). The example keys below are labels, not machine values — use `errorType` and `errorMessage` to distinguish between them.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                payment_session_already_authorized: {
                  summary: 'The payment session cannot be authorized in its current state',
                  value: {
                    errorType: 'payment_session_already_authorized',
                    errorMessage: 'Payment session cannot be authorized in its current state.',
                  },
                },
                mandate_invalid_status: {
                  summary: 'The mandate is not in approval_succeeded status',
                  value: {
                    errorType: 'mandate_invalid_status',
                    errorMessage:
                      'Mandate must be in approval_succeeded status to authorize against.',
                  },
                },
                mandate_canceled: {
                  summary: 'The mandate has been canceled',
                  value: {
                    errorType: 'mandate_canceled',
                    errorMessage: 'Mandate has been canceled and cannot be authorized against.',
                  },
                },
                mandate_revoked: {
                  summary: 'The mandate has been revoked',
                  value: {
                    errorType: 'mandate_revoked',
                    errorMessage: 'Mandate has been revoked and cannot be authorized against.',
                  },
                },
                exceeds_policy: {
                  summary: "The charge exceeds the mandate's policy",
                  value: {
                    errorType: 'mandate_policy_violation',
                    errorMessage: "Amount exceeds the mandate's maxPerAuthorization limit.",
                  },
                },
                idempotency_error: {
                  value: {
                    errorType: 'idempotency_error',
                    errorMessage:
                      "Idempotency key '8e03978e-40d5-43e8-bc93-6894a57f9324' was already used with a different request payload. Please try again with a new idempotency key.",
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(MandateAuthorizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations',
    describeRoute({
      summary: 'List payment session authorizations',
      description:
        'Returns a paginated list of authorizations for a payment session. Each authorization represents a hold on funds and includes its current status and amount.',
      operationId: 'listPaymentSessionAuthorizations',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed authorizations.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      authorizations: Schema.Array(AuthorizationSchema).annotate({
                        description: 'The list of authorizations.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  })().annotate({
                    jsonSchemaExamples: [
                      {
                        authorizations: [
                          {
                            authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            status: 'succeeded',
                            amount: '1.00',
                            source: {
                              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                              network: 'base',
                              asset: 'usdc',
                            },
                            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                            onchainTransactions: [
                              {
                                transactionHash:
                                  '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                                network: 'base',
                              },
                            ],
                            createdAt: '2025-06-15T12:00:00.000Z',
                            updatedAt: '2025-06-15T12:01:00.000Z',
                          },
                        ],
                        nextPageToken:
                          'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid query parameters.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    describeRoute({
      summary: 'Get a payment session authorization',
      description:
        'Retrieves a single authorization by its ID, including its current status, amount, and any associated onchain transactions.',
      operationId: 'getPaymentSessionAuthorization',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved authorization.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationSchema)),
              example: {
                authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                status: 'succeeded',
                amount: '1.00',
                source: {
                  address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                  network: 'base',
                  asset: 'usdc',
                },
                metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                onchainTransactions: [
                  {
                    transactionHash:
                      '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                    network: 'base',
                  },
                ],
                createdAt: '2025-06-15T12:00:00.000Z',
                updatedAt: '2025-06-15T12:01:00.000Z',
              },
            },
          },
        },
        '404': {
          description: 'Authorization not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Authorization with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List payment session captures',
      description:
        'Returns a paginated list of captures for a payment session. Each capture includes its status, amount, associated onchain transactions, and timestamps. Only captures accessible by the current API key are returned.',
      operationId: 'listPaymentSessionCaptures',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed captures.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      captures: Schema.Array(CaptureSchema).annotate({
                        description: 'The list of captures.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  })().annotate({
                    jsonSchemaExamples: [
                      {
                        captures: [
                          {
                            captureId: 'capture_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            status: 'succeeded',
                            amount: '1.00',
                            finalCapture: true,
                            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                            onchainTransactions: [
                              {
                                transactionHash:
                                  '0xdef456abc789012345678901234567890abcdef1234567890abcdef12345678',
                                network: 'base',
                              },
                            ],
                            createdAt: '2025-06-15T12:20:00.000Z',
                            updatedAt: '2025-06-15T12:21:00.000Z',
                          },
                        ],
                        nextPageToken:
                          'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid query parameters.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    describeRoute({
      summary: 'Capture a payment session',
      description:
        'Captures authorized funds. The session must have a positive `capturable` balance and the `captureExpiresAt` deadline must not have passed.\n\nThis is an asynchronous operation. The capture is returned in `pending` status and transitions to `succeeded` or `failed`.\n\nMultiple partial captures are allowed. If `amount` is omitted, the full remaining capturable amount is captured.',
      operationId: 'capturePaymentSession',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully created capture.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CaptureSchema)),
              example: {
                captureId: 'capture_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                status: 'pending',
                amount: '1.00',
                finalCapture: true,
                metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                createdAt: '2025-06-15T12:20:00.000Z',
                updatedAt: '2025-06-15T12:20:00.000Z',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid capture parameters.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreateCaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures/:captureId',
    describeRoute({
      summary: 'Get a payment session capture',
      description:
        'Retrieves a single capture by its ID, including status, captured amount, associated onchain transactions, and timestamps. Only returns the capture if the API key has permission to access it.',
      operationId: 'getPaymentSessionCapture',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved capture.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CaptureSchema)),
              example: {
                captureId: 'capture_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                status: 'succeeded',
                amount: '1.00',
                finalCapture: true,
                metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                onchainTransactions: [
                  {
                    transactionHash:
                      '0xdef456abc789012345678901234567890abcdef1234567890abcdef12345678',
                    network: 'base',
                  },
                ],
                createdAt: '2025-06-15T12:20:00.000Z',
                updatedAt: '2025-06-15T12:21:00.000Z',
              },
            },
          },
        },
        '404': {
          description: 'Capture not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Capture with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentSessionId: PaymentSessionIdSchema, captureId: CaptureIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids',
    describeRoute({
      summary: 'List payment session voids',
      description:
        'Returns a paginated list of voids for a payment session. Each void includes its status, amount, associated onchain transactions, and timestamps. Only voids accessible by the current API key are returned.',
      operationId: 'listPaymentSessionVoids',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed voids.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      voids: Schema.Array(VoidSchema).annotate({
                        description: 'The list of voids.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  })().annotate({
                    jsonSchemaExamples: [
                      {
                        voids: [
                          {
                            voidId: 'void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            status: 'succeeded',
                            amount: '1.00',
                            metadata: { customer_id: 'cust_12345', reason: 'customer_request' },
                            onchainTransactions: [
                              {
                                transactionHash:
                                  '0x789012345678901234567890abcdef1234567890abcdef1234567890abcdef12',
                                network: 'base',
                              },
                            ],
                            createdAt: '2025-06-15T12:30:00.000Z',
                            updatedAt: '2025-06-15T12:31:00.000Z',
                          },
                        ],
                        nextPageToken:
                          'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid query parameters.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    describeRoute({
      summary: 'Void a payment session',
      description:
        'Releases all remaining capturable funds back to the payer. The session must have a positive `capturable` balance.\n\nThis is an asynchronous operation. The void is returned in `pending` status and transitions to `succeeded` or `failed`.\n\nAfter voiding, no further captures can be made. Unlike **Cancel**, which works before authorization, void works after authorization.',
      operationId: 'voidPaymentSession',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully created void.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoidSchema)),
              example: {
                voidId: 'void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                status: 'pending',
                amount: '1.00',
                metadata: { customer_id: 'cust_12345', reason: 'customer_request' },
                createdAt: '2025-06-15T12:30:00.000Z',
                updatedAt: '2025-06-15T12:30:00.000Z',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: { errorType: 'invalid_request', errorMessage: 'Invalid void parameters.' },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreateVoidRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids/:voidId',
    describeRoute({
      summary: 'Get a payment session void',
      description:
        'Retrieves a single void by its ID, including status, voided amount, associated onchain transactions, and timestamps. Only returns the void if the API key has permission to access it.',
      operationId: 'getPaymentSessionVoid',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved void.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoidSchema)),
              example: {
                voidId: 'void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                status: 'succeeded',
                amount: '1.00',
                metadata: { customer_id: 'cust_12345', reason: 'customer_request' },
                onchainTransactions: [
                  {
                    transactionHash:
                      '0x789012345678901234567890abcdef1234567890abcdef1234567890abcdef12',
                    network: 'base',
                  },
                ],
                createdAt: '2025-06-15T12:30:00.000Z',
                updatedAt: '2025-06-15T12:31:00.000Z',
              },
            },
          },
        },
        '404': {
          description: 'Void not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Void with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentSessionId: PaymentSessionIdSchema, voidId: VoidIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    describeRoute({
      summary: 'List payment session refunds',
      description:
        'Returns a paginated list of refunds for a payment session. Each refund includes its status, amount, reason, associated onchain transactions, and timestamps. Only refunds accessible by the current API key are returned.',
      operationId: 'listPaymentSessionRefunds',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed refunds.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      refunds: Schema.Array(RefundSchema).annotate({
                        description: 'The list of refunds.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  })().annotate({
                    jsonSchemaExamples: [
                      {
                        refunds: [
                          {
                            refundId: 'refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            source: {
                              accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                              asset: 'usdc',
                            },
                            status: 'succeeded',
                            amount: '0.50',
                            metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                            reason: 'Customer returned the item.',
                            onchainTransactions: [
                              {
                                transactionHash:
                                  '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
                                network: 'base',
                              },
                            ],
                            createdAt: '2025-06-15T12:40:00.000Z',
                            updatedAt: '2025-06-15T12:41:00.000Z',
                          },
                        ],
                        nextPageToken:
                          'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid query parameters.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    describeRoute({
      summary: 'Refund a payment session',
      description:
        'Returns captured funds to the payer. The session must have a positive `refundable` balance and the `refundExpiresAt` deadline must not have passed.\n\nThis is an asynchronous operation. The refund is returned in `pending` status and transitions to `succeeded` or `failed`.\n\nIf `amount` is omitted, the full remaining refundable amount is refunded. Multiple partial refunds are supported.',
      operationId: 'refundPaymentSession',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully created refund.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RefundSchema)),
              example: {
                refundId: 'refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                source: {
                  accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                  asset: 'usdc',
                },
                status: 'pending',
                amount: '0.50',
                reason: 'Customer returned the item.',
                metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                createdAt: '2025-06-15T12:40:00.000Z',
                updatedAt: '2025-06-15T12:40:00.000Z',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid refund parameters.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Payment session not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Payment session with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreateRefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds/:refundId',
    describeRoute({
      summary: 'Get a payment session refund',
      description:
        'Retrieves a single refund by its ID, including status, refunded amount, reason, associated onchain transactions, and timestamps. Only returns the refund if the API key has permission to access it.',
      operationId: 'getPaymentSessionRefund',
      tags: ['Payment Sessions'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved refund.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RefundSchema)),
              example: {
                refundId: 'refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                source: {
                  accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                  asset: 'usdc',
                },
                status: 'succeeded',
                amount: '0.50',
                metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                reason: 'Customer returned the item.',
                onchainTransactions: [
                  {
                    transactionHash:
                      '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
                    network: 'base',
                  },
                ],
                createdAt: '2025-06-15T12:40:00.000Z',
                updatedAt: '2025-06-15T12:41:00.000Z',
              },
            },
          },
        },
        '404': {
          description: 'Refund not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Refund with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentSessionId: PaymentSessionIdSchema, refundId: RefundIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates',
    describeRoute({
      summary: 'List mandates',
      description:
        'Returns a paginated list of mandates that the API key has permission to access. Filter by `address` (the funding `source`), `network`, and `status`.',
      operationId: 'listMandates',
      tags: ['Mandates'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed mandates.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      mandates: Schema.Array(MandateSchema).annotate({
                        description: 'The list of mandates.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  })().annotate({
                    jsonSchemaExamples: [
                      {
                        mandates: [
                          {
                            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            asset: 'usdc',
                            source: {
                              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                              network: 'base',
                              asset: 'usdc',
                            },
                            policy: {
                              maxPerAuthorization: '50.00',
                              maxPerPeriod: { amount: '500.00', period: 'month' },
                            },
                            status: 'approval_succeeded',
                            expiresAt: '2027-06-15T12:00:00.000Z',
                            revocationUrl:
                              'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/revoke',
                            approvalRedirect: {
                              failureUrl: 'https://merchant.example.com/mandate/approval/failed',
                              successUrl: 'https://merchant.example.com/mandate/approval/success',
                            },
                            revocationRedirect: {
                              failureUrl: 'https://merchant.example.com/mandate/revocation/failed',
                              successUrl: 'https://merchant.example.com/mandate/revocation/success',
                            },
                            approvedAt: '2025-06-15T12:05:00.000Z',
                            createdAt: '2025-06-15T12:00:00.000Z',
                            updatedAt: '2025-06-15T12:05:00.000Z',
                          },
                        ],
                        nextPageToken:
                          'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid query parameters.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create a mandate',
      description:
        "Creates a mandate denominated in `asset`. Optionally set `policy` to cap debits; if omitted, a Coinbase-configured monthly max applies. The response always includes the resolved `policy`.\n\nReturns the mandate in `created` status with no `source`; it is not yet usable. Next step: have the customer approve it with **Get wallet approval options** then **Approve a mandate with a wallet**, which attaches the `source` and moves the mandate to `approval_succeeded`.\n\nA mandate's terms can't be modified once created. To change them, cancel the mandate and create a new one.",
      operationId: 'createMandate',
      tags: ['Mandates'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully created mandate.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MandateSchema)),
              example: {
                mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                asset: 'usdc',
                policy: {
                  maxPerAuthorization: '50.00',
                  maxPerPeriod: { amount: '500.00', period: 'month' },
                },
                status: 'created',
                expiresAt: '2027-06-15T12:00:00.000Z',
                url: 'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                approvalRedirect: {
                  failureUrl: 'https://merchant.example.com/mandate/approval/failed',
                  successUrl: 'https://merchant.example.com/mandate/approval/success',
                },
                revocationRedirect: {
                  failureUrl: 'https://merchant.example.com/mandate/revocation/failed',
                  successUrl: 'https://merchant.example.com/mandate/revocation/success',
                },
                customerDisplay: { merchantName: 'Acme Store' },
                createdAt: '2025-06-15T12:00:00.000Z',
                updatedAt: '2025-06-15T12:00:00.000Z',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: { errorType: 'invalid_request', errorMessage: 'Invalid mandate policy.' },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreateMandateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId',
    describeRoute({
      summary: 'Get a mandate',
      description:
        'Retrieves a single mandate by its ID, including its current `status`, `policy`, and `source`.',
      operationId: 'getMandate',
      tags: ['Mandates'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved mandate.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MandateSchema)),
              example: {
                mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                asset: 'usdc',
                source: {
                  address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                  network: 'base',
                  asset: 'usdc',
                },
                policy: {
                  maxPerAuthorization: '50.00',
                  maxPerPeriod: { amount: '500.00', period: 'month' },
                },
                status: 'approval_succeeded',
                expiresAt: '2027-06-15T12:00:00.000Z',
                revocationUrl:
                  'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/revoke',
                approvalRedirect: {
                  failureUrl: 'https://merchant.example.com/mandate/approval/failed',
                  successUrl: 'https://merchant.example.com/mandate/approval/success',
                },
                revocationRedirect: {
                  failureUrl: 'https://merchant.example.com/mandate/revocation/failed',
                  successUrl: 'https://merchant.example.com/mandate/revocation/success',
                },
                approvedAt: '2025-06-15T12:05:00.000Z',
                createdAt: '2025-06-15T12:00:00.000Z',
                updatedAt: '2025-06-15T12:05:00.000Z',
              },
            },
          },
        },
        '404': {
          description: 'Mandate not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Mandate with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/cancel',
    describeRoute({
      summary: 'Cancel a mandate',
      description:
        'Ends the mandate off-chain. `status` becomes `canceled`, `canceledAt` is set, and new authorizations are blocked immediately; authorizations already in progress are not affected. Cancel can be called from any status except a fully revoked one (`revokedAt` set); canceling an already canceled mandate is a no-op that returns the mandate unchanged.\n\nCanceling does not touch the on-chain spending allowance, which may still be live afterward. The customer removes it separately with **Revoke a mandate with a wallet**; that later revocation sets `revokedAt` while `canceledAt` remains set.',
      operationId: 'cancelMandate',
      tags: ['Mandates'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully canceled mandate.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MandateSchema)),
              example: {
                mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                asset: 'usdc',
                source: {
                  address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                  network: 'base',
                  asset: 'usdc',
                },
                policy: {
                  maxPerAuthorization: '50.00',
                  maxPerPeriod: { amount: '500.00', period: 'month' },
                },
                status: 'canceled',
                expiresAt: '2027-06-15T12:00:00.000Z',
                revocationUrl:
                  'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/revoke',
                approvedAt: '2025-06-15T12:05:00.000Z',
                canceledAt: '2026-08-21T14:02:00.000Z',
                metadata: { customer_id: 'cust_12345' },
                createdAt: '2025-06-15T12:00:00.000Z',
                updatedAt: '2026-08-21T14:02:00.000Z',
              },
            },
          },
        },
        '404': {
          description: 'Mandate not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Mandate with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'The mandate is fully revoked, or the idempotency key conflicts with a previous request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                mandate_revoked: {
                  value: {
                    errorType: 'mandate_revoked',
                    errorMessage: 'Mandate has been revoked and cannot be canceled.',
                  },
                },
                idempotency_error: {
                  value: {
                    errorType: 'idempotency_error',
                    errorMessage:
                      "Idempotency key '8e03978e-40d5-43e8-bc93-6894a57f9324' was already used with a different request payload. Please try again with a new idempotency key.",
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CancelMandateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations',
    describeRoute({
      summary: 'List mandate revocations',
      description:
        'Returns all wallet revocations for the mandate, newest first. Each records an attempt to remove the spending allowance on-chain. A `succeeded` entry means the allowance has been removed.',
      operationId: 'listMandateRevocations',
      tags: ['Mandates'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed mandate revocations.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      revocations: Schema.Array(RevocationSchema).annotate({
                        description: 'The list of revocations for the mandate, most recent first.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  })().annotate({
                    jsonSchemaExamples: [
                      {
                        revocations: [
                          {
                            revocationId: 'revocation_1a7f2b93-4c5d-4e6f-8a9b-0c1d2e3f4a5b',
                            mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            status: 'succeeded',
                            onchainTransactions: [
                              {
                                transactionHash:
                                  '0xdef456789012345678901234567890abcdef1234567890abcdef1234567890ab',
                                network: 'base',
                              },
                            ],
                            createdAt: '2026-08-21T14:10:00.000Z',
                            updatedAt: '2026-08-21T14:12:00.000Z',
                          },
                        ],
                        nextPageToken:
                          'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Mandate not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Mandate with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    validator(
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
    describeRoute({
      summary: 'Get a mandate revocation',
      description: 'Retrieves a single revocation by ID.',
      operationId: 'getMandateRevocation',
      tags: ['Mandates'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved mandate revocation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RevocationSchema)),
              example: {
                revocationId: 'revocation_1a7f2b93-4c5d-4e6f-8a9b-0c1d2e3f4a5b',
                mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                status: 'succeeded',
                onchainTransactions: [
                  {
                    transactionHash:
                      '0xdef456789012345678901234567890abcdef1234567890abcdef1234567890ab',
                    network: 'base',
                  },
                ],
                createdAt: '2026-08-21T14:10:00.000Z',
                updatedAt: '2026-08-21T14:12:00.000Z',
              },
            },
          },
        },
        '404': {
          description: 'Mandate or revocation not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Revocation with the given ID does not exist for this mandate.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mandateId: MandateIdSchema, revocationId: RevocationIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/revocations/wallet',
    describeRoute({
      summary: 'Revoke a mandate with a wallet',
      description:
        "**Customer-initiated.** Removes the mandate's spending allowance on-chain using the customer's signed payloads from **Get wallet revocation options**. The customer signs the payloads themselves, so this call is unauthenticated. The mandate must have an active allowance and no approval or revocation in flight.\n\nReturns a `pending` revocation and moves the mandate to `revocation_pending`. When the network transaction confirms, `revokedAt` is set and `status` becomes `revocation_succeeded`; if it does not complete, `status` becomes `revocation_failed` and a new revocation can be submitted. Follow progress with **Get a mandate revocation** or the `acceptance.mandate.revocation_*` webhooks.\n\nA canceled mandate can still be revoked: the revocation sets `revokedAt` while `canceledAt` remains set.",
      operationId: 'revokeWalletMandate',
      tags: ['Mandates'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'Successfully created mandate wallet revocation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RevocationSchema)),
              example: {
                revocationId: 'revocation_1a7f2b93-4c5d-4e6f-8a9b-0c1d2e3f4a5b',
                mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                status: 'pending',
                createdAt: '2026-08-21T14:10:00.000Z',
                updatedAt: '2026-08-21T14:10:00.000Z',
              },
            },
          },
        },
        '404': {
          description: 'Mandate not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Mandate with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'An approval or revocation is already in progress for this mandate.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                mandate_action_pending: {
                  value: {
                    errorType: 'mandate_action_pending',
                    errorMessage: 'Another action is already in progress for this mandate.',
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'The mandate has no active spending allowance to remove, or the idempotency key conflicts.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                mandate_invalid_status: {
                  value: {
                    errorType: 'mandate_invalid_status',
                    errorMessage:
                      'Mandate has no spending allowance to remove. An allowance exists only after approval succeeds.',
                  },
                },
                mandate_revoked: {
                  value: {
                    errorType: 'mandate_revoked',
                    errorMessage:
                      'Mandate has been revoked and has no spending allowance to remove.',
                  },
                },
                idempotency_error: {
                  value: {
                    errorType: 'idempotency_error',
                    errorMessage:
                      "Idempotency key '8e03978e-40d5-43e8-bc93-6894a57f9324' was already used with a different request payload. Please try again with a new idempotency key.",
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WalletRevocationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/revocations/wallet/options',
    describeRoute({
      summary: 'Get wallet revocation options',
      description:
        "Returns the payloads the customer must sign to remove the mandate's spending allowance on-chain. The mandate must have an active allowance (approval succeeded, not yet revoked) and no approval or revocation in flight. A canceled mandate can still be revoked while its allowance is live.\n\nPresent the payloads to the customer to sign, then call **Revoke a mandate with a wallet** with the signed payloads.\n\nThis is a stateless read operation and does not modify the mandate. The payloads embed fresh signing data on each call, so sign and submit the payloads from a single response rather than caching them.",
      operationId: 'getWalletRevocationOptions',
      tags: ['Mandates'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved wallet revocation options.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WalletMandateRevocationOptionsResponseSchema),
              ),
              examples: {
                live_allowance: {
                  summary: 'Spending allowance is active',
                  value: {
                    options: [
                      {
                        optionId: 'opt_b2c3d4e5-f6a7-8901-bcde-f23456789012',
                        source: {
                          address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                          network: 'base',
                          asset: 'usdc',
                        },
                        payloads: [
                          {
                            payloadId: 'payload_bf3048c1-0957-5gf8-cgf0-ddd33e046225',
                            type: 'eip2612',
                            data: {
                              types: {
                                EIP712Domain: [
                                  { name: 'name', type: 'string' },
                                  { name: 'version', type: 'string' },
                                  { name: 'chainId', type: 'uint256' },
                                  { name: 'verifyingContract', type: 'address' },
                                ],
                                Permit: [
                                  { name: 'owner', type: 'address' },
                                  { name: 'spender', type: 'address' },
                                  { name: 'value', type: 'uint256' },
                                  { name: 'nonce', type: 'uint256' },
                                  { name: 'deadline', type: 'uint256' },
                                ],
                              },
                              primaryType: 'Permit',
                              domain: {
                                name: 'USD Coin',
                                version: '2',
                                chainId: 8453,
                                verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                              },
                              message: {
                                owner: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                                spender: '0x9Fb909eA400c2b8D99Be292DADf07e63B814527c',
                                value: '0',
                                nonce: '1',
                                deadline: '1798761600',
                              },
                            },
                          },
                        ],
                      },
                    ],
                  },
                },
                solana: {
                  summary: 'Solana spending allowance is active',
                  description:
                    'The mandate has an active Solana subscription. Decode `data.transaction` and pass it to the Solana Wallet Standard `signTransaction` method. The transaction is `revokeDelegation`.',
                  value: {
                    options: [
                      {
                        optionId: 'opt_d4e5f6a7-b8c9-0123-def0-234567890abc',
                        source: {
                          address: '9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin',
                          network: 'solana',
                          asset: 'usdc',
                        },
                        payloads: [
                          {
                            payloadId: 'payload_8d29f5b3-0e64-5c72-9a31-2b8f0d5e8c98',
                            type: 'solana_subscription',
                            data: {
                              transaction:
                                'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
                            },
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Mandate not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Mandate with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'An approval or revocation is already in progress for this mandate.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                mandate_action_pending: {
                  value: {
                    errorType: 'mandate_action_pending',
                    errorMessage: 'Another action is already in progress for this mandate.',
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'The mandate never had a spending allowance, or the allowance was already revoked.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                mandate_invalid_status: {
                  value: {
                    errorType: 'mandate_invalid_status',
                    errorMessage:
                      'Mandate has no spending allowance to remove. An allowance exists only after approval succeeds.',
                  },
                },
                mandate_revoked: {
                  value: {
                    errorType: 'mandate_revoked',
                    errorMessage:
                      'Mandate has been revoked and has no spending allowance to remove.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals',
    describeRoute({
      summary: 'List mandate approvals',
      description:
        'Returns the approvals for a mandate, most recent first. Each approval is an attempt to attach a funding `source`; inspect them to see why a mandate is not yet `approval_succeeded`: a `pending` attempt is still in progress, a `failed` one carries an `error`.',
      operationId: 'listMandateApprovals',
      tags: ['Mandates'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed mandate approvals.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      approvals: Schema.Array(ApprovalSchema).annotate({
                        description: 'The list of approvals for the mandate, most recent first.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  })().annotate({
                    jsonSchemaExamples: [
                      {
                        approvals: [
                          {
                            approvalId: 'approval_5f0e9d8c-7b6a-4321-fedc-ba0987654321',
                            status: 'succeeded',
                            source: {
                              address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                              network: 'base',
                              asset: 'usdc',
                            },
                            onchainTransactions: [
                              {
                                transactionHash:
                                  '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                                network: 'base',
                              },
                            ],
                            createdAt: '2025-06-15T12:04:00.000Z',
                            updatedAt: '2025-06-15T12:05:00.000Z',
                          },
                        ],
                        nextPageToken:
                          'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Mandate not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Mandate with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    validator(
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
    describeRoute({
      summary: 'Get a mandate approval',
      description:
        'Retrieves a single approval by its ID, including its current `status`, its `onchainTransactions` once submitted, and, when it failed, its `error`. Poll this after **Approve a mandate with a wallet** to follow a `pending` approval to `succeeded` or `failed`, or consume the mandate webhooks instead.',
      operationId: 'getMandateApproval',
      tags: ['Mandates'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved mandate approval.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApprovalSchema)),
              example: {
                approvalId: 'approval_5f0e9d8c-7b6a-4321-fedc-ba0987654321',
                status: 'succeeded',
                source: {
                  address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                  network: 'base',
                  asset: 'usdc',
                },
                onchainTransactions: [
                  {
                    transactionHash:
                      '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                    network: 'base',
                  },
                ],
                createdAt: '2025-06-15T12:04:00.000Z',
                updatedAt: '2025-06-15T12:05:00.000Z',
              },
            },
          },
        },
        '404': {
          description: 'Mandate or approval not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Approval with the given ID does not exist for this mandate.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mandateId: MandateIdSchema, approvalId: ApprovalIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/mandates/:mandateId/approvals/wallet',
    describeRoute({
      summary: 'Approve a mandate with a wallet',
      description:
        "**Customer-initiated.** Approves a mandate on a wallet source using the customer's signed payloads from **Get wallet approval options**. The customer signs the payloads themselves, so this call is unauthenticated. The mandate must be in `created` or `approval_failed` status, not expired, and have no approval or revocation in flight.\n\nReturns a `pending` approval and moves the mandate to `approval_pending`. On success the mandate's `source` is set and `status` becomes `approval_succeeded`; it can then be used by **Authorize a payment session with a mandate**. On failure `status` becomes `approval_failed` and a new approval can be submitted. Follow progress with **Get a mandate approval** or the `acceptance.mandate.approval_*` webhooks.",
      operationId: 'approveWalletMandate',
      tags: ['Mandates'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'Successfully created mandate wallet approval.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApprovalSchema)),
              example: {
                approvalId: 'approval_5f0e9d8c-7b6a-4321-fedc-ba0987654321',
                status: 'pending',
                source: {
                  address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                  network: 'base',
                  asset: 'usdc',
                },
                createdAt: '2025-06-15T12:04:00.000Z',
                updatedAt: '2025-06-15T12:04:00.000Z',
              },
            },
          },
        },
        '400': {
          description: 'The mandate is past its expiresAt.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                mandate_expired: {
                  value: {
                    errorType: 'mandate_expired',
                    errorMessage: 'Mandate has expired and cannot be approved.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Mandate not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Mandate with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'An approval or revocation is already in progress for this mandate.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                mandate_action_pending: {
                  value: {
                    errorType: 'mandate_action_pending',
                    errorMessage: 'Another action is already in progress for this mandate.',
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'The mandate is revoked, canceled, or not in a status that accepts approval, or the idempotency key conflicts.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                mandate_revoked: {
                  value: {
                    errorType: 'mandate_revoked',
                    errorMessage: 'Mandate has been revoked and cannot be approved.',
                  },
                },
                mandate_canceled: {
                  value: {
                    errorType: 'mandate_canceled',
                    errorMessage: 'Mandate has been canceled and cannot be approved.',
                  },
                },
                mandate_invalid_status: {
                  value: {
                    errorType: 'mandate_invalid_status',
                    errorMessage:
                      'Mandate can only be approved from `created` or `approval_failed`.',
                  },
                },
                idempotency_error: {
                  value: {
                    errorType: 'idempotency_error',
                    errorMessage:
                      "Idempotency key '8e03978e-40d5-43e8-bc93-6894a57f9324' was already used with a different request payload. Please try again with a new idempotency key.",
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WalletApprovalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/mandates/:mandateId/approvals/wallet/options',
    describeRoute({
      summary: 'Get wallet approval options',
      description:
        'Returns the available wallet approval options for a mandate. The mandate must be in `created` or `approval_failed` status, not expired, and have no approval or revocation in flight.\n\nProvide one or more customer wallet addresses as query parameters. Each option specifies the network, asset, and payloads the customer must sign to approve the mandate. Present the options to the customer and let them choose one, then call **Approve a mandate with a wallet** with the selected option and its signed payloads.\n\nThis is a stateless read operation and does not modify the mandate. The payloads embed fresh on-chain signing data such as a `nonce` and `deadline`, so sign and submit the payloads from a single response rather than caching them.\n\nIf a requested address has no eligible approval options, it appears in `ineligibleAddresses` with a `code` and `message` instead of being absent from `options`.',
      operationId: 'getWalletApprovalOptions',
      tags: ['Mandates'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved mandate wallet approval options.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WalletMandateApprovalOptionsResponseSchema),
              ),
              examples: {
                success: {
                  summary: 'An eligible wallet approval option is available',
                  description:
                    'The requested address can back the mandate on at least one (network, asset) combination, so an option appears in `options`. `ineligibleAddresses` is empty.',
                  value: {
                    options: [
                      {
                        optionId: 'opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                        source: {
                          address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                          network: 'base',
                          asset: 'usdc',
                        },
                        payloads: [
                          {
                            payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                            type: 'eip2612',
                            data: {
                              types: {
                                EIP712Domain: [
                                  { name: 'name', type: 'string' },
                                  { name: 'version', type: 'string' },
                                  { name: 'chainId', type: 'uint256' },
                                  { name: 'verifyingContract', type: 'address' },
                                ],
                                Permit: [
                                  { name: 'owner', type: 'address' },
                                  { name: 'spender', type: 'address' },
                                  { name: 'value', type: 'uint256' },
                                  { name: 'nonce', type: 'uint256' },
                                  { name: 'deadline', type: 'uint256' },
                                ],
                              },
                              primaryType: 'Permit',
                              domain: {
                                name: 'USD Coin',
                                version: '2',
                                chainId: 8453,
                                verifyingContract: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                              },
                              message: {
                                owner: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                                spender: '0x9Fb909eA400c2b8D99Be292DADf07e63B814527c',
                                value:
                                  '115792089237316195423570985008687907853269984665640564039457584007913129639935',
                                nonce: '0',
                                deadline: '1798761600',
                              },
                            },
                          },
                        ],
                      },
                    ],
                    ineligibleAddresses: [],
                  },
                },
                solana: {
                  summary: 'An eligible Solana wallet approval option is available',
                  description:
                    'The requested Solana address can back the mandate, so an option appears in `options` with a `solana_subscription` payload. Decode `data.transaction` and pass it to the Solana Wallet Standard `signTransaction` method.',
                  value: {
                    options: [
                      {
                        optionId: 'opt_c3d4e5f6-a7b8-9012-cdef-1234567890ab',
                        source: {
                          address: '9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin',
                          network: 'solana',
                          asset: 'usdc',
                        },
                        payloads: [
                          {
                            payloadId: 'payload_7c18e4a2-9d53-4b61-8f20-1a6e9c0d4b87',
                            type: 'solana_subscription',
                            data: {
                              transaction:
                                'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
                            },
                          },
                        ],
                      },
                    ],
                    ineligibleAddresses: [],
                  },
                },
                none_eligible: {
                  summary: 'No eligible wallet approval option',
                  description:
                    'The requested address does not hold enough of a supported asset on a supported network to back the mandate. `options` is empty and the address appears in `ineligibleAddresses` with a `code` explaining why. The response is still `200`; the request itself was valid, the result is just an empty set of usable options.',
                  value: {
                    options: [],
                    ineligibleAddresses: [
                      {
                        address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                        code: 'insufficient_funds',
                        message: 'The customer does not have sufficient funds.',
                        fundsRequired: [
                          {
                            asset: 'usdc',
                            network: 'base',
                            currentBalance: '0.40',
                            requiredBalance: '1.00',
                          },
                          {
                            asset: 'usdc',
                            network: 'ethereum',
                            currentBalance: '0.00',
                            requiredBalance: '1.00',
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request, or the mandate is past its expiresAt.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                missing_addresses: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'At least one wallet address is required.',
                  },
                },
                too_many_addresses: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'A maximum of 5 wallet addresses are allowed.',
                  },
                },
                duplicate_addresses: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Duplicate wallet addresses are not allowed.',
                  },
                },
                mandate_expired: {
                  value: {
                    errorType: 'mandate_expired',
                    errorMessage: 'Mandate has expired and cannot be approved.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Mandate not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Mandate with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'An approval or revocation is already in progress for this mandate.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                mandate_action_pending: {
                  value: {
                    errorType: 'mandate_action_pending',
                    errorMessage: 'Another action is already in progress for this mandate.',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'The mandate is revoked, canceled, or not in a status that can be approved.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                mandate_revoked: {
                  value: {
                    errorType: 'mandate_revoked',
                    errorMessage: 'Mandate has been revoked and cannot be approved.',
                  },
                },
                mandate_canceled: {
                  value: {
                    errorType: 'mandate_canceled',
                    errorMessage: 'Mandate has been canceled and cannot be approved.',
                  },
                },
                mandate_invalid_status: {
                  value: {
                    errorType: 'mandate_invalid_status',
                    errorMessage:
                      'Mandate can only be approved from `created` or `approval_failed`.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema }))),
    validator(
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
    describeRoute({
      summary: 'Create a Top-Up Link',
      description:
        "Creates a Top-Up Link: a shareable hosted URL that lets a payer add funds to their balance. The resource is immutable once created. The link expires 24 hours after creation and funds a single purchase: once a purchase succeeds, the link is spent and cannot be used again. A purchase that fails does not consume the link, so the payer can retry until it expires. A link is not bound to a specific payer.\n\nProvide `topUpAmount` and `asset`; `orderTotalAmount`, `redirectUrl`, and `customerDisplay` are optional. When `redirectUrl` is supplied, its origin must exactly match one of the entity's configured allowed origins, and the URL must not contain a percent-decoded query key exactly equal to `toppedUpAmount`. The response includes the hosted `topUpUrl` to share with the payer. Creating a link is signaled to webhook subscribers by the `acceptance.top_up_link.created` event, and the purchase that spends the link emits an `acceptance.top_up_link.funds_added` event.\n\nSupply `customerDisplay.merchantName` to override the merchant name on this link's hosted page. The supplied value must not exceed 128 Unicode code points, including surrounding whitespace. Surrounding whitespace is removed before storage. An omitted or empty name after trimming uses the entity's profile name. The create response and creation webhook always return the resolved name stored on the link.",
      operationId: 'createTopUpLink',
      tags: ['Top-Up Links'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully created Top-Up Link.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TopUpLinkSchema)),
              example: {
                topUpLinkId: 'topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
                topUpAmount: '100.00',
                asset: 'usdc',
                orderTotalAmount: '130.45',
                redirectUrl:
                  'https://www.example-merchant.com/checkout/return?orderId=701-3358192-4471016&sig=8a3f',
                customerDisplay: { merchantName: 'Example Merchant' },
                topUpUrl:
                  'https://pay.coinbase.com/top-up/topUpLink_6f2e9b41-c0f4-4bf8-a4b2-c105f9453a24',
                expiresAt: '2026-09-12T20:00:00Z',
                createdAt: '2026-09-11T20:00:00Z',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'The topUpAmount must be a positive amount with at most two fractional digits.',
                  },
                },
                invalid_asset: {
                  value: { errorType: 'invalid_request', errorMessage: 'The asset must be usdc.' },
                },
                invalid_merchant_name: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'customerDisplay.merchantName cannot exceed 128 characters',
                  },
                },
                invalid_redirect_url: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The redirectUrl must be an absolute HTTPS URL.',
                  },
                },
                disallowed_redirect_origin: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "The redirectUrl origin does not exactly match any of the entity's allowed origins.",
                  },
                },
                reserved_redirect_parameter: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'The redirectUrl must not contain a query parameter whose percent-decoded key exactly matches toppedUpAmount (case-sensitive; duplicate occurrences are also rejected).',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '403': {
          description: 'Forbidden, or the entity is not configured for Top-Up.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'User forbidden from performing the action.',
                  },
                },
                entity_not_configured_for_top_up: {
                  value: {
                    errorType: 'entity_not_configured_for_top_up',
                    errorMessage:
                      'Top-Up is disabled for this entity, or required Top-Up settings are missing or invalid. Contact support or your Coinbase representative.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
        '503': EndpointUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreateTopUpLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disbursements',
    describeRoute({
      summary: 'List disbursements',
      description:
        'Returns a paginated list of disbursements accessible to your API key. Filter by `status`, `sourceAccountId`, or `externalReferenceId`.',
      operationId: 'listDisbursements',
      tags: ['Disbursements'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed disbursements.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      disbursements: Schema.Array(DisbursementSchema).annotate({
                        description: 'The list of disbursements.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  })().annotate({
                    jsonSchemaExamples: [
                      {
                        disbursements: [
                          {
                            disbursementId: 'disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                            source: {
                              accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                              asset: 'usdc',
                            },
                            target: { coinbaseUserId: 'coinbase_user_abc123' },
                            amount: '25.00',
                            asset: 'usdc',
                            status: 'succeeded',
                            reason: 'Goodwill disbursement for delayed shipment.',
                            externalReferenceId: 'disbursement-2026-04-1234',
                            customerDisplay: {
                              merchantName: 'Acme Store',
                              referenceCode: 'REF-ABC123',
                            },
                            metadata: { customer_id: 'cust_12345', order_id: 'order_67890' },
                            onchainTransactions: [
                              {
                                transactionHash:
                                  '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                                network: 'base',
                              },
                            ],
                            createdAt: '2026-04-17T17:00:00.000Z',
                            updatedAt: '2026-04-17T17:05:00.000Z',
                          },
                        ],
                        nextPageToken:
                          'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid query parameters.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create a disbursement',
      description:
        'Creates a disbursement from a CDP account you own to a Coinbase user account or an onchain address. Returns the disbursement with `pending` status while processing continues asynchronously.',
      operationId: 'createDisbursement',
      tags: ['Disbursements'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully created disbursement.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisbursementSchema)),
              example: {
                disbursementId: 'disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                source: {
                  accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                  asset: 'usdc',
                },
                target: { coinbaseUserId: 'coinbase_user_abc123' },
                amount: '25.00',
                asset: 'usdc',
                status: 'pending',
                reason: 'Goodwill disbursement for delayed shipment.',
                externalReferenceId: 'disbursement-2026-04-1234',
                customerDisplay: { merchantName: 'Acme Store', referenceCode: 'REF-ABC123' },
                metadata: { customer_id: 'cust_12345', order_id: 'order_67890' },
                createdAt: '2026-04-17T17:00:00.000Z',
                updatedAt: '2026-04-17T17:00:00.000Z',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid disbursement parameters.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreateDisbursementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disbursements/:disbursementId',
    describeRoute({
      summary: 'Get a disbursement',
      description:
        'Returns the disbursement identified by `disbursementId`. Your API key must have permission to access the disbursement.',
      operationId: 'getDisbursement',
      tags: ['Disbursements'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved disbursement.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisbursementSchema)),
              example: {
                disbursementId: 'disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                source: {
                  accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                  asset: 'usdc',
                },
                target: { coinbaseUserId: 'coinbase_user_abc123' },
                amount: '25.00',
                asset: 'usdc',
                status: 'succeeded',
                reason: 'Goodwill disbursement for delayed shipment.',
                externalReferenceId: 'disbursement-2026-04-1234',
                customerDisplay: { merchantName: 'Acme Store', referenceCode: 'REF-ABC123' },
                metadata: { customer_id: 'cust_12345', order_id: 'order_67890' },
                onchainTransactions: [
                  {
                    transactionHash:
                      '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                    network: 'base',
                  },
                ],
                createdAt: '2026-04-17T17:00:00.000Z',
                updatedAt: '2026-04-17T17:05:00.000Z',
              },
            },
          },
        },
        '404': {
          description: 'Disbursement not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Disbursement with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ disbursementId: DisbursementIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users',
    describeRoute({
      summary: 'List end users',
      description:
        "Lists the end users belonging to the developer's CDP Project.\nBy default, the response is sorted by creation date in ascending order and paginated to 20 users per page.",
      operationId: 'listEndUsers',
      tags: ['End User Account Management'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved end users.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      endUsers: Schema.Array(EndUserSchema).annotate({
                        description: 'The list of end users.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: { errorType: 'invalid_request', errorMessage: 'Invalid project ID.' },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create end user',
      description:
        "Creates an end user. An end user is an entity that can own CDP EVM accounts, EVM smart accounts, and/or Solana accounts. 1 or more authentication methods must be associated with an end user. By default, no accounts are created unless the optional `evmAccount` and/or `solanaAccount` fields are provided.\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      operationId: 'createEndUser',
      tags: ['End User Account Management'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully created end user.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndUserSchema)),
              examples: {
                default_no_accounts: {
                  summary: 'Default behavior - No accounts created',
                  value: {
                    userId: 'user-001',
                    authenticationMethods: [{ type: 'email', email: 'user@example.com' }],
                    evmAccounts: [],
                    evmAccountObjects: [],
                    evmSmartAccounts: [],
                    evmSmartAccountObjects: [],
                    solanaAccounts: [],
                    solanaAccountObjects: [],
                    createdAt: '2025-11-17T10:00:00Z',
                  },
                },
                evm_smart_account_only: {
                  summary: 'EVM smart account only',
                  value: {
                    userId: 'user-003',
                    authenticationMethods: [{ type: 'email', email: 'user@example.com' }],
                    evmAccounts: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
                    evmAccountObjects: [
                      {
                        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                        createdAt: '2025-11-17T10:00:00Z',
                      },
                    ],
                    evmSmartAccounts: ['0x842d35Cc6634C0532925a3b844Bc454e4438f55f'],
                    evmSmartAccountObjects: [
                      {
                        address: '0x842d35Cc6634C0532925a3b844Bc454e4438f55f',
                        ownerAddresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
                        createdAt: '2025-11-17T10:00:00Z',
                      },
                    ],
                    solanaAccounts: [],
                    solanaAccountObjects: [],
                    createdAt: '2025-11-17T10:00:00Z',
                  },
                },
                solana_only: {
                  summary: 'Solana account only',
                  value: {
                    userId: 'user-004',
                    authenticationMethods: [{ type: 'sms', phoneNumber: '+15555551234' }],
                    evmAccounts: [],
                    evmAccountObjects: [],
                    evmSmartAccounts: [],
                    evmSmartAccountObjects: [],
                    solanaAccounts: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
                    solanaAccountObjects: [
                      {
                        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
                        createdAt: '2025-11-17T10:00:00Z',
                      },
                    ],
                    createdAt: '2025-11-17T10:00:00Z',
                  },
                },
                evm_no_smart_account: {
                  summary: 'EVM without smart account',
                  value: {
                    userId: 'user-004',
                    authenticationMethods: [{ type: 'email', email: 'user@example.com' }],
                    evmAccounts: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
                    evmAccountObjects: [
                      {
                        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                        createdAt: '2025-11-17T10:00:00Z',
                      },
                    ],
                    evmSmartAccounts: [],
                    evmSmartAccountObjects: [],
                    solanaAccounts: [],
                    solanaAccountObjects: [],
                    createdAt: '2025-11-17T10:00:00Z',
                  },
                },
                multiple_accounts: {
                  summary: 'End user with multiple accounts created',
                  value: {
                    userId: 'user-005',
                    authenticationMethods: [{ type: 'email', email: 'user@example.com' }],
                    evmAccounts: [
                      '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                      '0x8F2A9B5C3D4E6F7A8B9C0D1E2F3A4B5C6D7E8F9A',
                      '0xA1B2C3D4E5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0',
                    ],
                    evmAccountObjects: [
                      {
                        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                        createdAt: '2025-11-17T10:00:00Z',
                      },
                      {
                        address: '0x8F2A9B5C3D4E6F7A8B9C0D1E2F3A4B5C6D7E8F9A',
                        createdAt: '2025-11-17T10:05:00Z',
                      },
                      {
                        address: '0xA1B2C3D4E5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0',
                        createdAt: '2025-11-17T10:10:00Z',
                      },
                    ],
                    evmSmartAccounts: [
                      '0x842d35Cc6634C0532925a3b844Bc454e4438f55f',
                      '0x9D3E4F5A6B7C8D9E0F1A2B3C4D5E6F7A8B9C0D1E',
                    ],
                    evmSmartAccountObjects: [
                      {
                        address: '0x842d35Cc6634C0532925a3b844Bc454e4438f55f',
                        ownerAddresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
                        createdAt: '2025-11-17T10:02:00Z',
                      },
                      {
                        address: '0x9D3E4F5A6B7C8D9E0F1A2B3C4D5E6F7A8B9C0D1E',
                        ownerAddresses: ['0x8F2A9B5C3D4E6F7A8B9C0D1E2F3A4B5C6D7E8F9A'],
                        createdAt: '2025-11-17T10:07:00Z',
                      },
                    ],
                    solanaAccounts: [
                      'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
                      '9ZN8wT6gKxLmJvP4rQnYt7VxKwL3mN9rT8Qx2WzJpK5s',
                    ],
                    solanaAccountObjects: [
                      {
                        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
                        createdAt: '2025-11-17T10:15:00Z',
                      },
                      {
                        address: '9ZN8wT6gKxLmJvP4rQnYt7VxKwL3mN9rT8Qx2WzJpK5s',
                        createdAt: '2025-11-17T10:20:00Z',
                      },
                    ],
                    createdAt: '2025-11-17T10:00:00Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'At least one authentication method must be provided.',
                  },
                },
                solana_smart_account_not_supported: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The request contains one or more unsupported options.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Validate end user access token',
      description:
        "Validates the end user's access token and returns the end user's information. Returns an error if the access token is invalid or expired.\n\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      operationId: 'validateEndUserAccessToken',
      tags: ['End User Account Management'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description:
            "Confirms that the access token is valid and returns the end user's information.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EndUserSchema)) },
          },
        },
        '400': {
          description: 'Request body is invalid.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: { errorType: 'invalid_request', errorMessage: 'Missing access token.' },
                },
              },
            },
          },
        },
        '401': {
          description:
            'Request is not properly authenticated, or the access token is invalid or expired.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Invalid JWT issuer: not-cdp-api, expected: cdp-api.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'End user not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'End user not found.' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get end user',
      description:
        "Gets an end user by ID.\n\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      operationId: 'getEndUser',
      tags: ['End User Account Management'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully got end user.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EndUserSchema)) },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'End user with the given ID not found.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/end-users/lookup',
    describeRoute({
      summary: 'Look up end users by identity',
      description:
        "Looks up end users. Exactly one lookup type must be provided per request:\n\n- **email**: searches across all email-based authentication methods\n  (email, Google, Apple, GitHub). May return multiple end users if the\n  same email address appears across different auth methods.\n\n- **oauthProvider + oauthSubject**: looks up a user by their OAuth\n  provider and subject (the `sub` claim from the provider's ID token).\n  Both params must be provided together.\n\n- **phoneNumber**: looks up a user by their SMS-verified phone number.\n- **siweAddress**: looks up a user by the Ethereum address they authenticated\n  with via Sign In With Ethereum (EIP-4361).\n\n\nReturns all matching end users. If no end users match, an empty array is returned.\n\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      operationId: 'lookupEndUser',
      tags: ['End User Account Management'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully looked up end users.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    endUsers: Schema.Array(EndUserSchema).annotate({
                      description: 'The list of end users matching the lookup.',
                    }),
                  }),
                ),
              ),
              examples: {
                email_match: {
                  summary: 'End user found by email',
                  value: {
                    endUsers: [
                      {
                        userId: 'user-001',
                        authenticationMethods: [{ type: 'email', email: 'user@example.com' }],
                        evmAccounts: [],
                        evmAccountObjects: [],
                        evmSmartAccounts: [],
                        evmSmartAccountObjects: [],
                        solanaAccounts: [],
                        solanaAccountObjects: [],
                        createdAt: '2025-11-17T10:00:00Z',
                      },
                    ],
                  },
                },
                multiple_email_matches: {
                  summary: 'Multiple end users with same email across auth methods',
                  value: {
                    endUsers: [
                      {
                        userId: 'user-001',
                        authenticationMethods: [{ type: 'email', email: 'user@example.com' }],
                        evmAccounts: [],
                        evmAccountObjects: [],
                        evmSmartAccounts: [],
                        evmSmartAccountObjects: [],
                        solanaAccounts: [],
                        solanaAccountObjects: [],
                        createdAt: '2025-11-17T10:00:00Z',
                      },
                      {
                        userId: 'user-002',
                        authenticationMethods: [
                          { type: 'google', sub: 'google-sub-123', email: 'user@example.com' },
                        ],
                        evmAccounts: [],
                        evmAccountObjects: [],
                        evmSmartAccounts: [],
                        evmSmartAccountObjects: [],
                        solanaAccounts: [],
                        solanaAccountObjects: [],
                        createdAt: '2025-11-17T11:00:00Z',
                      },
                    ],
                  },
                },
                oauth_match: {
                  summary: 'End user found by OAuth subject',
                  value: {
                    endUsers: [
                      {
                        userId: 'user-003',
                        authenticationMethods: [
                          { type: 'google', sub: '1234567890', email: 'user@example.com' },
                        ],
                        evmAccounts: [],
                        evmAccountObjects: [],
                        evmSmartAccounts: [],
                        evmSmartAccountObjects: [],
                        solanaAccounts: [],
                        solanaAccountObjects: [],
                        createdAt: '2025-11-17T12:00:00Z',
                      },
                    ],
                  },
                },
                phone_match: {
                  summary: 'End user found by phone number',
                  value: {
                    endUsers: [
                      {
                        userId: 'user-004',
                        authenticationMethods: [{ type: 'sms', phoneNumber: '+14155552671' }],
                        evmAccounts: [],
                        evmAccountObjects: [],
                        evmSmartAccounts: [],
                        evmSmartAccountObjects: [],
                        solanaAccounts: [],
                        solanaAccountObjects: [],
                        createdAt: '2025-11-17T13:00:00Z',
                      },
                    ],
                  },
                },
                siwe_match: {
                  summary: 'End user found by SIWE address',
                  value: {
                    endUsers: [
                      {
                        userId: 'user-005',
                        authenticationMethods: [
                          { type: 'siwe', address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e' },
                        ],
                        evmAccounts: [],
                        evmAccountObjects: [],
                        evmSmartAccounts: [],
                        evmSmartAccountObjects: [],
                        solanaAccounts: [],
                        solanaAccountObjects: [],
                        createdAt: '2025-11-17T14:00:00Z',
                      },
                    ],
                  },
                },
                no_matches: { summary: 'No end users found', value: { endUsers: [] } },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                no_lookup_param: {
                  summary: 'No lookup parameter provided',
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Exactly one lookup type must be provided: email, phoneNumber, siweAddress, or oauthProvider+oauthSubject.',
                  },
                },
                multiple_lookup_params: {
                  summary: 'Multiple lookup parameters provided',
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Exactly one lookup type must be provided: email, phoneNumber, siweAddress, or oauthProvider+oauthSubject.',
                  },
                },
                oauth_missing_subject: {
                  summary: 'oauthProvider provided without oauthSubject',
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'oauthProvider and oauthSubject must be provided together.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Add EVM account to end user',
      description:
        "Adds a new EVM EOA account to an existing end user. End users can have up to 10 EVM accounts.\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      operationId: 'addEndUserEvmAccount',
      tags: ['End User Account Management'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully added EVM account to end user.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ evmAccount: EndUserEvmAccountSchema })),
              ),
              examples: {
                default: {
                  summary: 'EVM EOA account created',
                  value: {
                    evmAccount: {
                      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                      createdAt: '2025-11-17T10:00:00Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                max_accounts_reached: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Maximum number of EVM accounts (10) reached for this end user.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'End user not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'End user with the given ID not found.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)) }),
      ),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/:userId/evm-smart-account',
    describeRoute({
      summary: 'Add EVM smart account to end user',
      description:
        "Creates an EVM smart account for an existing end user. The backend will create a new EVM EOA account to serve as the owner of the smart account.\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      operationId: 'addEndUserEvmSmartAccount',
      tags: ['End User Account Management'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully added EVM smart account to end user.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ evmSmartAccount: EndUserEvmSmartAccountSchema }),
                ),
              ),
              examples: {
                default: {
                  summary: 'EVM smart account created',
                  value: {
                    evmSmartAccount: {
                      address: '0x842d35Cc6634C0532925a3b844Bc454e4438f55f',
                      ownerAddresses: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
                      createdAt: '2025-11-17T10:00:00Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                max_accounts_reached: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Maximum number of EVM smart accounts (10) reached for this end user.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'End user not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'End user with the given ID not found.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)) }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Add Solana account to end user',
      description:
        "Adds a new Solana account to an existing end user. End users can have up to 10 Solana accounts.\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      operationId: 'addEndUserSolanaAccount',
      tags: ['End User Account Management'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully added Solana account to end user.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ solanaAccount: EndUserSolanaAccountSchema }),
                ),
              ),
              examples: {
                default: {
                  summary: 'Solana account created',
                  value: {
                    solanaAccount: {
                      address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
                      createdAt: '2025-11-17T10:00:00Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                max_accounts_reached: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Maximum number of Solana accounts (10) reached for this end user.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'End user not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'End user with the given ID not found.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)) }),
      ),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/end-users/import',
    describeRoute({
      summary: 'Import end user private key',
      description:
        "Imports an existing private key for an end user into the developer's CDP Project. The private key must be encrypted using the CDP SDK's encryption scheme before being sent to this endpoint. This API should be called from the [CDP SDK](https://github.com/coinbase/cdp-sdk) to ensure that the associated private key is properly encrypted.\n\nThis endpoint allows developers to import existing keys for their end users, supporting both EVM and Solana key types. The end user must have at least one authentication method configured.",
      operationId: 'importEndUser',
      tags: ['End User Account Management'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description:
            'Successfully imported key and created end user with the associated account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndUserSchema)),
              examples: {
                evm_key_imported: {
                  summary: 'End user with imported EVM account',
                  value: {
                    userId: 'user-001',
                    authenticationMethods: [{ type: 'email', email: 'user@example.com' }],
                    evmAccounts: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
                    evmAccountObjects: [
                      {
                        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                        createdAt: '2025-11-17T10:00:00Z',
                      },
                    ],
                    evmSmartAccounts: [],
                    evmSmartAccountObjects: [],
                    solanaAccounts: [],
                    solanaAccountObjects: [],
                    createdAt: '2025-11-17T10:00:00Z',
                  },
                },
                solana_key_imported: {
                  summary: 'End user with imported Solana account',
                  value: {
                    userId: 'user-002',
                    authenticationMethods: [{ type: 'sms', phoneNumber: '+15555551234' }],
                    evmAccounts: [],
                    evmAccountObjects: [],
                    evmSmartAccounts: [],
                    evmSmartAccountObjects: [],
                    solanaAccounts: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
                    solanaAccountObjects: [
                      {
                        address: 'HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT',
                        createdAt: '2025-11-17T10:00:00Z',
                      },
                    ],
                    createdAt: '2025-11-17T10:00:00Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_key: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The encrypted private key is invalid.',
                  },
                },
                invalid_key_type: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Invalid key type. Must be 'evm' or 'solana'.",
                  },
                },
                missing_auth_methods: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'At least one authentication method must be provided.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '409': {
          description: 'Resource already exists.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                already_exists: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage: 'An account with the given address already exists.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'List borrow products',
      description:
        'Lists the borrow products available across all supported networks and protocols. If a network and/or protocol query parameter is supplied, then borrow products are filtered and returned accordingly.\nA borrow product is a protocol-native representation of a borrowable market, describing the venue that hosts it, the assets that can be borrowed or posted as collateral, and their collateral and debt capabilities. For example, a Morpho Blue market that lends USDC against cbBTC.',
      operationId: 'listEvmBorrowProducts',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed borrow products.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      borrowProducts: Schema.Array(BorrowProductSchema).annotate({
                        description:
                          'The list of borrow products, optionally filtered by the supplied network and/or protocol.',
                      }),
                    }).annotate({ description: 'Response containing a list of borrow products.' })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              examples: {
                success: {
                  value: {
                    borrowProducts: [
                      {
                        borrowProductId: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
                        network: 'base',
                        name: 'mGLO / USDC',
                        venue: {
                          venueId: 'bp_venue_2978db31-f1ff-570f-8329-6e37d6cae04e',
                          entrypointAddress: '0xbbbbbbbbbb9cc5e90e3b3af64bdaf62c37eeffcb',
                          name: 'Morpho Blue base-mainnet',
                        },
                        assets: [
                          {
                            assetId: 'bp_asset_7426b5c4-a556-5005-8fee-eb156d491aef',
                            token: {
                              address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
                              symbol: 'USDC',
                              decimals: 6,
                            },
                            capabilities: [{ type: 'debt', enabled: true }],
                          },
                          {
                            assetId: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
                            token: {
                              address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
                              symbol: 'mGLO',
                              decimals: 18,
                            },
                            capabilities: [{ type: 'collateral', enabled: true }],
                          },
                        ],
                        snapshot: {
                          blockNumber: 49573788,
                          blockHash:
                            '0xd8419d2f10b821985b2a2d8b2f15ab3ffc14dc55bcfb75b0537dabaad4ded07c',
                          blockTimestamp: 1785936923,
                          observedAt: '2026-08-10T20:37:34Z',
                        },
                        protocolDetails: {
                          type: 'morpho_blue',
                          marketParams: {
                            onchainMarketId:
                              '0x29ae7ac08be3a58e11151fed74701fb8e6ffd8e76b1870cf17ad70f332752d0b',
                            loanToken: {
                              address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
                              symbol: 'USDC',
                              decimals: 6,
                            },
                            collateralToken: {
                              address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
                              symbol: 'mGLO',
                              decimals: 18,
                            },
                            oracleAddress: '0x182e072f2c9c58c6f19f144c97986f7496c6a109',
                            interestRateModelAddress: '0x46415998764c29ab2a25cbea6254146d50d22687',
                            lltvBps: 9150,
                          },
                        },
                      },
                      {
                        borrowProductId: 'bp_576a97bb-4ea4-5872-afcd-a6f62452fcbe',
                        network: 'base',
                        name: 'cbBTC / USDC',
                        venue: {
                          venueId: 'bp_venue_2978db31-f1ff-570f-8329-6e37d6cae04e',
                          entrypointAddress: '0xbbbbbbbbbb9cc5e90e3b3af64bdaf62c37eeffcb',
                          name: 'Morpho Blue base-mainnet',
                        },
                        assets: [
                          {
                            assetId: 'bp_asset_dc53459b-8146-50ec-83cf-361ca8d4f929',
                            token: {
                              address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
                              symbol: 'USDC',
                              decimals: 6,
                            },
                            capabilities: [{ type: 'debt', enabled: true }],
                          },
                          {
                            assetId: 'bp_asset_15ecfce2-be4c-5665-8362-902c9d08e27d',
                            token: {
                              address: '0xcbb7c0000ab88b473b1f5afd9ef808440eed33bf',
                              symbol: 'cbBTC',
                              decimals: 8,
                            },
                            capabilities: [{ type: 'collateral', enabled: true }],
                          },
                        ],
                        snapshot: {
                          blockNumber: 49573788,
                          blockHash:
                            '0xd8419d2f10b821985b2a2d8b2f15ab3ffc14dc55bcfb75b0537dabaad4ded07c',
                          blockTimestamp: 1785936923,
                          observedAt: '2026-08-10T20:37:34Z',
                        },
                        protocolDetails: {
                          type: 'morpho_blue',
                          marketParams: {
                            onchainMarketId:
                              '0x9103c3b4e834476c9a62ea009ba2c884ee42e94e6e314a26f04d312434191836',
                            loanToken: {
                              address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
                              symbol: 'USDC',
                              decimals: 6,
                            },
                            collateralToken: {
                              address: '0xcbb7c0000ab88b473b1f5afd9ef808440eed33bf',
                              symbol: 'cbBTC',
                              decimals: 8,
                            },
                            oracleAddress: '0x663becd10dae6c4a3dcd89f1d76c1174199639b9',
                            interestRateModelAddress: '0x46415998764c29ab2a25cbea6254146d50d22687',
                            lltvBps: 8600,
                          },
                        },
                      },
                    ],
                    nextPageToken:
                      'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid EVM network specified.',
                  },
                },
                invalid_page_size: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Page size must be between 1 and 100.',
                  },
                },
                invalid_page_token: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid page token format.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get a borrow product',
      description:
        "Gets a single borrow product by its ID.\nThe ID is a stable identifier that uniquely identifies a single borrow product based on the product's onchain parameters. A borrow product is a protocol-native representation of a borrowable market, describing the venue that hosts it and the assets that participate in it together with their collateral and debt capabilities.",
      operationId: 'getEvmBorrowProduct',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved the borrow product.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BorrowProductSchema)),
              examples: {
                success: {
                  value: {
                    borrowProductId: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
                    network: 'base',
                    name: 'mGLO / USDC',
                    venue: {
                      venueId: 'bp_venue_2978db31-f1ff-570f-8329-6e37d6cae04e',
                      entrypointAddress: '0xbbbbbbbbbb9cc5e90e3b3af64bdaf62c37eeffcb',
                      name: 'Morpho Blue base-mainnet',
                    },
                    assets: [
                      {
                        assetId: 'bp_asset_7426b5c4-a556-5005-8fee-eb156d491aef',
                        token: {
                          address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
                          symbol: 'USDC',
                          decimals: 6,
                        },
                        capabilities: [{ type: 'debt', enabled: true }],
                      },
                      {
                        assetId: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
                        token: {
                          address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
                          symbol: 'mGLO',
                          decimals: 18,
                        },
                        capabilities: [{ type: 'collateral', enabled: true }],
                      },
                    ],
                    snapshot: {
                      blockNumber: 49573788,
                      blockHash:
                        '0xd8419d2f10b821985b2a2d8b2f15ab3ffc14dc55bcfb75b0537dabaad4ded07c',
                      blockTimestamp: 1785936923,
                      observedAt: '2026-08-10T20:37:34Z',
                    },
                    protocolDetails: {
                      type: 'morpho_blue',
                      marketParams: {
                        onchainMarketId:
                          '0x29ae7ac08be3a58e11151fed74701fb8e6ffd8e76b1870cf17ad70f332752d0b',
                        loanToken: {
                          address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
                          symbol: 'USDC',
                          decimals: 6,
                        },
                        collateralToken: {
                          address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
                          symbol: 'mGLO',
                          decimals: 18,
                        },
                        oracleAddress: '0x182e072f2c9c58c6f19f144c97986f7496c6a109',
                        interestRateModelAddress: '0x46415998764c29ab2a25cbea6254146d50d22687',
                        lltvBps: 9150,
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid borrow product ID.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Borrow product not found.' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ borrowProductId: BorrowProductIdSchema })),
    ),
    validator(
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
    describeRoute({
      summary: 'Sign transaction via end user EVM account',
      description:
        'Signs a transaction with the given end user EVM account.\nThe transaction should be serialized as a hex string using [RLP](https://ethereum.org/en/developers/docs/data-structures-and-encoding/rlp/).\n\nThe transaction must be an [EIP-1559 dynamic fee transaction](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-1559.md). The developer is responsible for ensuring that the unsigned transaction is valid, as the API will not validate the transaction.',
      operationId: 'signEvmTransactionWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed transaction.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    signedTransaction: Schema.String.annotate({
                      description:
                        'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
                      jsonSchemaExamples: [
                        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                malformed_transaction: {
                  value: {
                    errorType: 'malformed_transaction',
                    errorMessage: 'Malformed unsigned transaction.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': DelegationForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Send transaction via end user EVM account',
      description:
        'Signs a transaction with the given end user EVM account and sends it to the indicated supported network. This API handles nonce management and gas estimation, leaving the developer to provide only the minimal set of fields necessary to send the transaction. The transaction should be serialized as a hex string using [RLP](https://ethereum.org/en/developers/docs/data-structures-and-encoding/rlp/).\n\nThe transaction must be an [EIP-1559 dynamic fee transaction](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-1559.md).\n\n\n**Transaction fields and API behavior**\n\n- `to` *(Required)*: The address of the contract or account to send the transaction to.\n- `chainId` *(Ignored)*: The value of the `chainId` field in the transaction is ignored.\n  The transaction will be sent to the network indicated by the `network` field in the request body.\n\n- `nonce` *(Optional)*: The nonce to use for the transaction. If not provided, the API will assign\n   a nonce to the transaction based on the current state of the account.\n\n- `maxPriorityFeePerGas` *(Optional)*: The maximum priority fee per gas to use for the transaction.\n   If not provided, the API will estimate a value based on current network conditions.\n\n- `maxFeePerGas` *(Optional)*: The maximum fee per gas to use for the transaction.\n   If not provided, the API will estimate a value based on current network conditions.\n\n- `gasLimit` *(Optional)*: The gas limit to use for the transaction. If not provided, the API will estimate a value\n  based on the `to` and `data` fields of the transaction.\n\n- `value` *(Optional)*: The amount of ETH, in wei, to send with the transaction.\n- `data` *(Optional)*: The data to send with the transaction; only used for contract calls.\n- `accessList` *(Optional)*: The access list to use for the transaction.',
      operationId: 'sendEvmTransactionWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed and sent transaction.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    transactionHash: Schema.String.annotate({
                      description: 'The hash of the transaction, as a 0x-prefixed hex string.',
                      jsonSchemaExamples: [
                        '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                malformed_transaction: {
                  value: {
                    errorType: 'malformed_transaction',
                    errorMessage: 'Malformed unsigned transaction.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': DelegationForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Send USDC on EVM',
      description:
        'Sends USDC from an end user\'s EVM account (EOA or Smart Account) to a recipient address on a supported EVM network. This endpoint simplifies USDC transfers by automatically handling contract resolution, decimal conversion, gas estimation, and transaction encoding.\nThe `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50").',
      operationId: 'sendEvmAssetWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully sent transaction.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    transactionHash: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'The hash of the transaction, as a 0x-prefixed hex string. Populated for EOA accounts. Null for Smart Accounts (use userOpHash instead).',
                        jsonSchemaExamples: [
                          '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
                        ],
                      }),
                    ),
                    userOpHash: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'The hash of the user operation, as a 0x-prefixed hex string. Populated for Smart Accounts. Null for EOA accounts (use transactionHash instead).',
                        jsonSchemaExamples: [
                          '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                eoa_transfer: {
                  summary: 'EOA transfer response',
                  value: {
                    transactionHash:
                      '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
                    userOpHash: null,
                  },
                },
                smart_account_transfer: {
                  summary: 'Smart Account transfer response',
                  value: {
                    transactionHash: null,
                    userOpHash:
                      '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid amount format. Amount must be a valid decimal string.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
                invalid_network: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Unsupported network for USDC transfers.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
                invalid_asset: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Unsupported asset. Currently only 'usdc' is supported.",
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
                insufficient_balance: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Account has insufficient USDC balance to complete the transfer.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
                conflicting_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Cannot specify both 'useCdpPaymaster' and 'paymasterUrl'. Please use only one.",
                    errorLink:
                      'https://docs.cdp.coinbase.com/embedded-wallets/evm-features/smart-accounts#gas-sponsorship-with-paymaster',
                  },
                },
                paymaster_context_without_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'paymasterContext requires a paymaster: set paymasterUrl or useCdpPaymaster.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/embedded-wallets/evm-features/smart-accounts#gas-sponsorship-with-paymaster',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': DelegationForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                    errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#not-found',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
          asset: AssetSchema,
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'List lend positions',
      description:
        "Lists non-zero lend positions held by an end user's EVM address, which can be an externally owned account or a smart account belonging to the end user. Only positions in vaults belonging to the authenticated project are returned.\nWhen `vaultIds` is omitted, discovery uses vaults previously tracked for the address through a successful deposit-calldata request. Deposits or share transfers performed outside that flow do not automatically register new vaults for discovery. Supply `vaultIds` to read specific project-owned vaults.\nPositions are ordered by vault ID. `pageSize` defaults to 20 and must be between 1 and 100. Keep the address and vault filter unchanged when following `nextPageToken`. Each page fetches fresh balances. Positions and balances may change between page requests as deposits, withdrawals, or yield accrual occur.",
      operationId: 'listLendPositionsWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed lend positions.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      lendPositions: Schema.Array(LendPositionSchema).annotate({
                        description:
                          'The lend positions on this page. Empty when no matching positions remain.',
                      }),
                    }).annotate({
                      description: "The account's non-zero lend positions in project-owned vaults.",
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              examples: {
                success: {
                  value: {
                    lendPositions: [
                      {
                        vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
                        network: 'base',
                        underlyingAsset: 'usdc',
                        vaultShares: '1',
                        assetBalance: '1.025',
                      },
                    ],
                    nextPageToken:
                      'MTpkY2Y0M2U4MzI5OTM2NTNiOTE1ZWUxZDUzYjY3YjI1MTVjODFiNWE3Yzg1OGI5ZWQyZTZjZmIxNDM3NjEzZjBjOjAxOWY1ZjEwLTA5NmEtN2EyMy04NmRmLWY0Nzk2NTBkODEzZg==',
                  },
                },
                empty: { value: { lendPositions: [] } },
              },
            },
          },
        },
        '400': {
          description: 'Invalid address, vault filter, page size, or page token.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_page_size: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Page size must be between 1 and 100.',
                  },
                },
                invalid_page_token: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid page token for this request.',
                  },
                },
                invalid_vault_filter: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'vaultIds must not contain duplicate IDs.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description:
            'The end user, account, or an explicitly requested vault was not found in the authenticated project.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
                end_user_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'End user not found.' },
                },
                account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account not found for this end user.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
        '504': TimedOutErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Deposit into a vault',
      description:
        'Deposits the vault\'s underlying asset (e.g. USDC) from an end user\'s EVM account into a vault. The end user signs an EIP-2612 permit authorizing the deposit, and the token approval and deposit are executed in a single transaction.\nThe transaction hash is returned in the response.\nFor deposits from EVM Smart Accounts, use `depositToVaultWithEndUserEvmSmartAccount` instead.\nThe `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50") in the standard unit denomination of the vault\'s underlying asset.',
      operationId: 'depositToVaultWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully broadcast the deposit.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EoaVaultDepositResponseSchema)),
              examples: {
                deposit: {
                  summary: 'Deposit response',
                  value: {
                    transactionHash:
                      '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid amount format. Amount must be a valid decimal string.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
                account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
                end_user_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'End user not found.' },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A deposit or another lend operation for this account and vault is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                operation_in_progress: {
                  value: {
                    errorType: 'operation_in_progress',
                    errorMessage:
                      'A lend operation for this account and vault is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
        }),
      ),
    ),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(EoaVaultDepositRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/withdraw',
    describeRoute({
      summary: 'Withdraw from a vault',
      description:
        'Withdraws the vault\'s underlying asset (e.g. USDC) from an end user\'s EVM account\'s position in a vault. The end user signs an EIP-2612 permit over their vault shares authorizing the withdrawal, and the share approval and withdrawal are executed in a single transaction.\nThe transaction hash is returned in the response.\nFor withdrawals from EVM Smart Accounts, use `withdrawFromVaultWithEndUserEvmSmartAccount` instead.\nProvide either `amount` or `withdrawAll: true`. The `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50") in the standard unit denomination of the vault\'s underlying asset. Set `withdrawAll` to `true` to withdraw the entire position: every vault share held by the account is redeemed, so no residual shares remain from interest that accrues before execution.',
      operationId: 'withdrawFromVaultWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully broadcast the withdrawal.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EoaVaultWithdrawResponseSchema)),
              examples: {
                withdraw: {
                  summary: 'Withdrawal response',
                  value: {
                    transactionHash:
                      '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid amount format. Amount must be a valid decimal string.',
                  },
                },
                amount_and_withdraw_all: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Cannot specify both 'amount' and 'withdrawAll'. Please use only one.",
                  },
                },
                missing_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Either 'amount' or 'withdrawAll' must be provided.",
                  },
                },
                insufficient_position: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Withdrawal amount exceeds the account's position in the vault.",
                  },
                },
                no_position: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The account has no position in the vault to withdraw.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
                account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
                end_user_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'End user not found.' },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A withdrawal or another lend operation for this account and vault is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                operation_in_progress: {
                  value: {
                    errorType: 'operation_in_progress',
                    errorMessage:
                      'A lend operation for this account and vault is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
        }),
      ),
    ),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(EoaVaultWithdrawRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/message',
    describeRoute({
      summary: 'Sign EIP-191 message via end user EVM account',
      description:
        'Signs an [EIP-191](https://eips.ethereum.org/EIPS/eip-191) message with the given end user EVM account.\n\nPer the specification, the message in the request body is prepended with `0x19 <0x45 (E)> <thereum Signed Message:\\n" + len(message)>` before being signed.',
      operationId: 'signEvmMessageWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed message.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    signature: Schema.String.annotate({
                      description: 'The signature of the message, as a 0x-prefixed hex string.',
                      jsonSchemaExamples: [
                        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': DelegationForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Sign EIP-712 typed data via end user EVM account',
      description:
        'Signs [EIP-712](https://eips.ethereum.org/EIPS/eip-712) typed data with the given end user EVM account.',
      operationId: 'signEvmTypedDataWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed typed data.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    signature: Schema.String.annotate({
                      description: 'The signature of the typed data, as a 0x-prefixed hex string.',
                      jsonSchemaExamples: [
                        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': DelegationForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get delegation for end user',
      description:
        'Returns the active delegation for the specified end user, if one exists. This operation can be performed by the end user themselves or by a developer using their API key.',
      operationId: 'getDelegationForEndUser',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Active delegation found.',
          content: {
            'application/json': {
              schema: resolver(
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
                  }),
                ),
              ),
              example: { expiresAt: '2026-02-03T10:35:00Z' },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'No active delegation found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'No active delegation found for the specified end user.',
                    errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#not-found',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      deprecated: true,
      summary: 'Revoke delegation for end user (deprecated)',
      description:
        '> **Deprecation Notice:** Prefer\n> [Revoke delegation for end user](#operation/revokeDelegationForEndUser)\n> (`POST /v2/embedded-wallet-api/end-users/{userId}/delegation/revoke`), which takes the\n> same request body. This `DELETE` path will be removed on **2026-10-22**.\n\nRevokes all active delegations for the specified end user. This operation\ncan be performed by the end user themselves or by a developer using their\nAPI key.',
      operationId: 'revokeDelegationForEndUserDeprecated',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '204': { description: 'Delegation revoked successfully.' },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Delegation not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'No active delegation found for the specified end user.',
                    errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#not-found',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator('json', Schema.toStandardSchemaV1(RevokeDelegationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/delegation/revoke',
    describeRoute({
      summary: 'Revoke delegation for end user',
      description:
        'Revokes all active delegations for the specified end user. This operation can be performed by the end user themselves or by a developer using their API key.',
      operationId: 'revokeDelegationForEndUser',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '204': { description: 'Delegation revoked successfully.' },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Delegation not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'No active delegation found for the specified end user.',
                    errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#not-found',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator('json', Schema.toStandardSchemaV1(RevokeDelegationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    describeRoute({
      summary: 'Get account-scoped delegation for end user',
      description:
        "Returns the active account-scoped delegation for the specified end user account, if one exists. Useful for showing delegation status in a UI.\nWhen the address corresponds to an EVM Smart Account, this returns the delegation for the Smart Account's owner EOA.",
      operationId: 'getDelegationForEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Active delegation found.',
          content: {
            'application/json': {
              schema: resolver(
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
                  }),
                ),
              ),
              example: { expiresAt: '2026-02-03T10:35:00Z' },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'No active delegation found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      'No active account-scoped delegation found for the specified address.',
                    errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#not-found',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Create account-scoped delegation for end user',
      description:
        "Creates an account-scoped delegation that allows a developer to sign on behalf of an end user for a single blockchain account (identified by its address) for the specified duration. The end user must be authenticated to authorize this delegation.\nMultiple account-scoped delegations may exist concurrently for a single end user (one per canonical account address). Account-scoped and user-scoped delegations cannot coexist for the same user.\nWhen the address corresponds to an EVM Smart Account, the delegation is scoped to the Smart Account's owner EOA rather than the Smart Account address itself. This means `/address/{smartAccountAddress}/delegation` and `/address/{ownerEoaAddress}/delegation` resolve to the same delegation, and the 409 `account_scoped_delegation_active` error may be returned when creating via either address if one already exists for the canonical owner.",
      operationId: 'createDelegationForEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '201': {
          description: 'Delegation created successfully.',
          content: {
            'application/json': {
              schema: resolver(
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
                  }),
                ),
              ),
              example: { expiresAt: '2026-02-03T10:35:00Z' },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                missing_expiresAt: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Field 'expiresAt' is required.",
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
                invalid_expiresAt: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Field 'expiresAt' must be a valid ISO 8601 string.",
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unknown_address: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'No account with the given address exists for this end user.',
                    errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#not-found',
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'Conflict with an existing delegation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                user_scoped_delegation_active: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage:
                      'A user-scoped delegation is already active for this user. Revoke it before creating an account-scoped delegation.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#already-exists',
                  },
                },
                account_scoped_delegation_active: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage:
                      'An account-scoped delegation is already active for this address.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#already-exists',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '429': {
          description: 'Rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Too many requests. Please try again later.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#rate-limit-exceeded',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      deprecated: true,
      summary: 'Revoke account-scoped delegation for end user (deprecated)',
      description:
        "> **Deprecation Notice:** Prefer\n> [Revoke account-scoped delegation for end user](#operation/revokeDelegationForEndUserAccount)\n> (`POST /v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation/revoke`),\n> which takes the same request body. This `DELETE` path will be removed on **2026-10-22**.\n\nRevokes the active account-scoped delegation for the specified end user account.\nOther account-scoped delegations for the same user are unaffected. This operation\ncan be performed by the end user themselves or by a developer using their API key.\n\nWhen the address corresponds to an EVM Smart Account, this revokes the delegation for the\nSmart Account's owner EOA.",
      operationId: 'revokeDelegationForEndUserAccountDeprecated',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '204': { description: 'Delegation revoked successfully.' },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Delegation not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      'No active account-scoped delegation found for the specified address.',
                    errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#not-found',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    validator('json', Schema.toStandardSchemaV1(RevokeDelegationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation/revoke',
    describeRoute({
      summary: 'Revoke account-scoped delegation for end user',
      description:
        "Revokes the active account-scoped delegation for the specified end user account. Other account-scoped delegations for the same user are unaffected. This operation can be performed by the end user themselves or by a developer using their API key.\nWhen the address corresponds to an EVM Smart Account, this revokes the delegation for the Smart Account's owner EOA.",
      operationId: 'revokeDelegationForEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '204': { description: 'Delegation revoked successfully.' },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Delegation not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      'No active account-scoped delegation found for the specified address.',
                    errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#not-found',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    validator('json', Schema.toStandardSchemaV1(RevokeDelegationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/eip7702/delegation',
    describeRoute({
      summary: 'Create EIP-7702 delegation for end user EVM account',
      description:
        "Creates an EIP-7702 delegation for an end user's EVM EOA account, upgrading it with smart account capabilities.\n\nThis endpoint:\n- Retrieves delegation artifacts from onchain\n- Signs the EIP-7702 authorization for delegation\n- Assembles and submits a Type 4 transaction\n- Creates an associated smart account object\n\nThe delegation allows the EVM EOA to be used as a smart account, which enables batched transactions and gas sponsorship via paymaster.",
      operationId: 'createEvmEip7702DelegationWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Delegation operation created successfully.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    delegationOperationId: Schema.String.check(Schema.isUUID()).annotate({
                      description:
                        'The unique identifier for the delegation operation. Use this to poll the operation status.',
                      jsonSchemaExamples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                missing_network: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Field 'network' is required.",
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
                unsupported_network: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Network 'gnosis' is not supported for EIP-7702.",
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': DelegationForbiddenErrorResponse,
        '404': {
          description: 'EVM account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                    errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#not-found',
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'Account already delegated on the given network.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                already_delegated: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage:
                      'Account already has an active EIP-7702 delegation on the given network.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#already-exists',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '429': {
          description: 'Rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Too many requests. Please try again later.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#rate-limit-exceeded',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get a user operation for end user EVM Smart Account',
      description: "Gets a user operation by its hash for an end user's EVM Smart Account.",
      operationId: 'getUserOperationWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved the user operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmUserOperationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'User operation not found.' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Send user operation for end user Smart Account',
      description: "Prepares, signs, and sends a user operation for an end user's Smart Account.",
      operationId: 'sendUserOperationWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'The user operation was successfully prepared, signed, and sent.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmUserOperationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Field "network" is required.',
                  },
                },
                paymaster_context_without_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'paymasterContext requires a paymaster: set paymasterUrl or useCdpPaymaster.',
                  },
                },
                invalid_signature: {
                  value: {
                    errorType: 'invalid_signature',
                    errorMessage: 'Failed to sign user operation.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': DelegationForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'End user Smart Account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Max concurrent user operations reached.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'List borrow positions for an end user smart account',
      description:
        'Lists the borrow positions held by an end user smart account, with the live onchain state of each position read at a point-in-time snapshot.\nA borrow position represents collateral posted and a loan borrowed against it in a borrow product, such as a Morpho Blue market that lends USDC against cbBTC. Each position reports its current collateral and debt balances, its health factor, and its health status. Returns an empty list if the smart account has no borrow positions.',
      operationId: 'listBorrowPositionsWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed borrow positions.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      borrowPositions: Schema.Array(BorrowPositionSchema).annotate({
                        description: 'The borrow positions held by the smart account.',
                      }),
                    }).annotate({ description: 'Response containing a list of borrow positions.' })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              examples: {
                success: {
                  value: {
                    borrowPositions: [
                      {
                        borrowProductId: 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df',
                        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                        network: 'base',
                        snapshot: {
                          blockNumber: 49573788,
                          blockHash:
                            '0xd8419d2f10b821985b2a2d8b2f15ab3ffc14dc55bcfb75b0537dabaad4ded07c',
                          blockTimestamp: 1785936923,
                          observedAt: '2026-08-10T20:37:34Z',
                        },
                        onchainState: {
                          type: 'morpho_blue',
                          collateral: [
                            {
                              assetId: 'bp_asset_11c0f1d0-3ff3-535e-9c57-3fbbc44f1b79',
                              token: {
                                address: '0xfcc9cc1209651ed8867332d6f664cf82743a2584',
                                symbol: 'mGLO',
                                decimals: 18,
                              },
                              amount: '5000',
                            },
                          ],
                          debt: [
                            {
                              assetId: 'bp_asset_7426b5c4-a556-5005-8fee-eb156d491aef',
                              token: {
                                address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
                                symbol: 'USDC',
                                decimals: 6,
                              },
                              amount: '1003.5',
                              borrowApyBps: 525,
                            },
                          ],
                          healthFactor: '1.79',
                          currentLtvBps: 5000,
                          liquidationThresholdBps: 8250,
                          healthStatus: 'healthy',
                        },
                      },
                    ],
                    nextPageToken:
                      'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid smart account address.',
                  },
                },
                invalid_page_size: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Page size must be between 1 and 100.',
                  },
                },
                invalid_page_token: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid page token format.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                smart_account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Smart account not found for this end user.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Create a borrow position for an end user smart account',
      description:
        "Creates a borrow position for a specific borrow product, by posting collateral from an end user smart account and borrowing a loan against it. One position can be opened per borrow product for a given smart account.\nA borrow product is a protocol-native representation of a borrowable market, such as a Morpho Blue market that lends USDC against cbBTC. The `borrowProductId` identifies the product to borrow against, and the `collateralAmount` and `loanAmount` specify the collateral to post and the loan to take, both expressed as decimal strings in standard unit denomination of their respective tokens.\nA user operation is broadcast to open the position onchain. Poll `getUserOperationWithEndUserAccount` with the returned `userOpHash` until it reaches a terminal state. Once the user operation succeeds onchain, use the borrow positions list endpoint to view the user's active positions.",
      operationId: 'createBorrowPositionWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully created the borrow position and broadcast the user operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmUserOperationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'collateralAmount is required and must be a valid decimal string.',
                  },
                },
                conflicting_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Cannot specify both useCdpPaymaster and custom paymasterUrl',
                    errorLink:
                      'https://docs.cdp.coinbase.com/embedded-wallets/evm-features/smart-accounts#gas-sponsorship-with-paymaster',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                borrow_product_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Borrow product not found.' },
                },
                end_user_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'End user not found.' },
                },
                smart_account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Smart account not found for this end user.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A borrow position already exists, or another borrow position operation is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                position_already_exists: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage:
                      "A borrow position already exists for this account on borrow product 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df'.",
                  },
                },
                operation_in_progress: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage:
                      'A borrow position operation for this account and product is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateBorrowPositionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/adjust',
    describeRoute({
      summary: 'Adjust a borrow position for an end user smart account',
      description:
        "Adjusts an existing borrow position for a specific borrow product by supplying collateral, withdrawing collateral, repaying debt, and/or borrowing more of the loan asset from an end user smart account.\nThe `borrowProductId` identifies the product whose position to adjust, and the `addCollateralAmount`, `removeCollateralAmount`, `repayLoanAmount`, and `borrowLoanAmount` fields specify the changes to apply, each expressed as a decimal string in standard unit denomination of the respective token.\nA single request must not combine `addCollateralAmount` with `removeCollateralAmount` or `repayLoanAmount`, and must not combine `borrowLoanAmount` with `repayLoanAmount` or `removeCollateralAmount`. Otherwise any subset of the four amount fields may be supplied; at least one is required.\nA user operation is broadcast to adjust the position onchain. Poll `getUserOperationWithEndUserAccount` with the returned `userOpHash` until it reaches a terminal state. Once the user operation succeeds onchain, use the borrow positions list endpoint to view the user's adjusted positions.",
      operationId: 'adjustBorrowPositionWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully broadcast the user operation to adjust the borrow position.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmUserOperationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                missing_operation: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'At least one of addCollateralAmount, removeCollateralAmount, repayLoanAmount, or borrowLoanAmount must be supplied.',
                  },
                },
                conflicting_collateral_operations: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Cannot specify both addCollateralAmount and removeCollateralAmount.',
                  },
                },
                conflicting_debt_operations: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Cannot specify both repayLoanAmount and borrowLoanAmount.',
                  },
                },
                invalid_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'addCollateralAmount must be a valid decimal string.',
                  },
                },
                conflicting_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Cannot specify both useCdpPaymaster and custom paymasterUrl',
                    errorLink:
                      'https://docs.cdp.coinbase.com/embedded-wallets/evm-features/smart-accounts#gas-sponsorship-with-paymaster',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                borrow_product_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Borrow product not found.' },
                },
                borrow_position_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      "No borrow position exists for this account on borrow product 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df'.",
                  },
                },
                end_user_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'End user not found.' },
                },
                smart_account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Smart account not found for this end user.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A borrow position operation for this account and product is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                operation_in_progress: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage:
                      'A borrow position operation for this account and product is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(AdjustBorrowPositionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/close',
    describeRoute({
      summary: 'Close a borrow position for an end user smart account',
      description:
        "Closes an end user smart account's borrow position by fully repaying its outstanding loan and withdrawing all remaining collateral back to the smart account, in a single user operation.\nA borrow position is identified by the smart account `address` and the `borrowProductId` in the request body, since a smart account holds at most one position per borrow product. Closing repays the entire accrued debt and withdraws the full collateral balance; there is no partial close. To adjust a position without closing it, use `adjustBorrowPositionWithEndUserAccount` instead.\nA user operation is broadcast to close the position onchain. Poll `getUserOperationWithEndUserAccount` with the returned `userOpHash` until it reaches a terminal state. Once the user operation succeeds onchain, the position is closed and no longer appears in the borrow positions list.",
      operationId: 'closeBorrowPositionWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully broadcast the user operation to close the borrow position.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmUserOperationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid smart account address.',
                  },
                },
                conflicting_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Cannot specify both useCdpPaymaster and custom paymasterUrl',
                    errorLink:
                      'https://docs.cdp.coinbase.com/embedded-wallets/evm-features/smart-accounts#gas-sponsorship-with-paymaster',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                borrow_position_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      "Borrow position not found for this account on borrow product 'bp_07fb56c0-9afe-5440-8ff2-5b0e115458df'.",
                  },
                },
                end_user_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'End user not found.' },
                },
                smart_account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Smart account not found for this end user.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A borrow position operation for this account and product is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                operation_in_progress: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage:
                      'A borrow position operation for this account and product is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CloseBorrowPositionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/deposit',
    describeRoute({
      summary: 'Deposit into a vault from a Smart Account',
      description:
        'Deposits the vault\'s underlying asset (e.g. USDC) from an end user\'s EVM Smart Account into a vault. The token approval and deposit are batched into a single user operation, whose hash is returned in `userOpHash`.\nBecause the approval and deposit execute atomically in a single user operation, no share-price guard is required.\nPoll `getUserOperationWithEndUserAccount` until the user operation reaches a terminal status.\nFor deposits from EOA accounts, use `depositToVaultWithEndUserAccount` instead.\nThe `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50") in the standard unit denomination of the vault\'s underlying asset.',
      operationId: 'depositToVaultWithEndUserEvmSmartAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '200': {
          description:
            'Successfully broadcast the deposit user operation. Poll `getUserOperationWithEndUserAccount` for its status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SmartAccountVaultDepositResponseSchema)),
              examples: {
                deposit: {
                  summary: 'Deposit response',
                  value: {
                    userOpHash:
                      '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid amount format. Amount must be a valid decimal string.',
                  },
                },
                conflicting_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Cannot specify both 'useCdpPaymaster' and 'paymasterUrl'. Please use only one.",
                  },
                },
                paymaster_context_without_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'paymasterContext requires a paymaster: set paymasterUrl or useCdpPaymaster.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
                account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM Smart Account with the given address not found.',
                  },
                },
                end_user_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'End user not found.' },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A deposit or another lend operation for this account and vault is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                operation_in_progress: {
                  value: {
                    errorType: 'operation_in_progress',
                    errorMessage:
                      'A lend operation for this account and vault is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
        }),
      ),
    ),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SmartAccountVaultDepositRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/withdraw',
    describeRoute({
      summary: 'Withdraw from a vault from a Smart Account',
      description:
        "Withdraws the vault's underlying asset (e.g. USDC) from an end user's EVM Smart Account's position in a vault. The share approval and withdrawal are batched into a single user operation, whose hash is returned in `userOpHash`.\nThe withdrawal reverts if the vault's share price moves beyond `maxSlippageBps` before the user operation is included onchain.\nPoll `getUserOperationWithEndUserAccount` until the user operation reaches a terminal status.\nFor withdrawals from EOA accounts, use `withdrawFromVaultWithEndUserAccount` instead.\nProvide either `amount` or `withdrawAll: true`. The `amount` field accepts human-readable amounts as decimal strings (e.g., \"1.5\", \"25.50\") in the standard unit denomination of the vault's underlying asset. Set `withdrawAll` to `true` to withdraw the entire position: every vault share held by the account is redeemed, so no residual shares remain from interest that accrues before execution.",
      operationId: 'withdrawFromVaultWithEndUserEvmSmartAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }],
      responses: {
        '200': {
          description:
            'Successfully broadcast the withdrawal user operation. Poll `getUserOperationWithEndUserAccount` for its status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SmartAccountVaultWithdrawResponseSchema)),
              examples: {
                withdraw: {
                  summary: 'Withdrawal response',
                  value: {
                    userOpHash:
                      '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid amount format. Amount must be a valid decimal string.',
                  },
                },
                amount_and_withdraw_all: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Cannot specify both 'amount' and 'withdrawAll'. Please use only one.",
                  },
                },
                missing_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Either 'amount' or 'withdrawAll' must be provided.",
                  },
                },
                insufficient_position: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Withdrawal amount exceeds the account's position in the vault.",
                  },
                },
                no_position: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The account has no position in the vault to withdraw.',
                  },
                },
                conflicting_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Cannot specify both 'useCdpPaymaster' and 'paymasterUrl'. Please use only one.",
                  },
                },
                paymaster_context_without_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'paymasterContext requires a paymaster: set paymasterUrl or useCdpPaymaster.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
                account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM Smart Account with the given address not found.',
                  },
                },
                end_user_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'End user not found.' },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A withdrawal or another lend operation for this account and vault is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                operation_in_progress: {
                  value: {
                    errorType: 'operation_in_progress',
                    errorMessage:
                      'A lend operation for this account and vault is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
        }),
      ),
    ),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-wallet-auth': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SmartAccountVaultWithdrawRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/message',
    describeRoute({
      summary: 'Sign Base64-encoded message',
      description:
        "Signs an arbitrary Base64 encoded message with the given Solana account.\n**WARNING:**  Never sign a message that you didn't generate as it may put your funds at risk.",
      operationId: 'signSolanaMessageWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed message.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    signature: Schema.String.annotate({
                      description: 'The signature of the message, as a base58 encoded string.',
                      jsonSchemaExamples: [
                        '4YecmNqVT9QFqzuSvE9Zih3toZzNAijjXpj8xupgcC6E4VzwzFjuZBk5P99yz9JQaLRLm1K4L4FpMjxByFxQBe2h',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                malformed_transaction: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Malformed message to sign.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': DelegationForbiddenErrorResponse,
        '404': {
          description: 'Solana account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Solana account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Sign transaction via end user Solana account',
      description:
        'Signs a transaction with the given end user Solana account.\nThe unsigned transaction should be serialized into a byte array and then encoded as base64.\n**Transaction types**\nThe following transaction types are supported:\n* [Legacy transactions](https://solana-labs.github.io/solana-web3.js/classes/Transaction.html)\n* [Versioned transactions](https://solana-labs.github.io/solana-web3.js/classes/VersionedTransaction.html)\nThe developer is responsible for ensuring that the unsigned transaction is valid, as the API will not validate the transaction.',
      operationId: 'signSolanaTransactionWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed transaction.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    signedTransaction: Schema.String.annotate({
                      description: 'The base64 encoded signed transaction.',
                      jsonSchemaExamples: [
                        'AQACAdSOvpk0UJXs/rQRXYKSI9hcR0bkGp24qGv6t0/M1XjcQpHf6AHwLcPjEtKQI7p/U0Zo98lnJ5/PZMfVq/0BAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                malformed_transaction: {
                  value: {
                    errorType: 'malformed_transaction',
                    errorMessage: 'Malformed unsigned transaction.',
                  },
                },
                network_required_for_address_lookup_tables: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'network is required to sign transactions that reference address lookup tables.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': DelegationForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'End user with the given ID not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Sign x402 payment via end user Solana account',
      description:
        "Signs an x402 payment payload using the end user's given Solana account.\nAccepts the full x402 payment required response body from a resource server plus an index into the accepts array selecting which payment option to sign. The paymentRequired envelope's x402Version, resource, and extensions are carried through into the signed payment payload; only the selected accept entry becomes paymentPayload.accepted.\nReturns a signed payment payload that can be base64-encoded and sent in the PAYMENT-SIGNATURE header of the resource request.\nIf acceptsIndex is out of range for paymentRequired.accepts, or the selected accept is not a Solana network payment option, the request fails with 422.",
      operationId: 'signSolanaX402PaymentWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed x402 payment payload.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    paymentPayload: X402PaymentPayloadSchema.annotate({
                      description:
                        'The signed x402 payment payload. Base64-encode this and send it in the PAYMENT-SIGNATURE header of the resource request.',
                    }),
                  }),
                ),
              ),
              examples: {
                signed_solana_payload: {
                  summary: 'Signed Solana x402 payment payload',
                  value: {
                    paymentPayload: {
                      x402Version: 2,
                      accepted: {
                        scheme: 'exact',
                        network: 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
                        amount: '1000000',
                        asset: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
                        payTo: '2wKupLR9q6wXYppw8Gr2NvWxKBUqm4PPJKkQfoxHDBg4',
                        maxTimeoutSeconds: 60,
                      },
                      payload: {
                        transaction:
                          'AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAED',
                      },
                    },
                  },
                },
                signed_solana_from_multi_network_payload: {
                  summary:
                    'Signed Solana payload when resource server also accepts Base (index 1 selected)',
                  value: {
                    paymentPayload: {
                      x402Version: 2,
                      accepted: {
                        scheme: 'exact',
                        network: 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
                        amount: '1000000',
                        asset: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
                        payTo: '2wKupLR9q6wXYppw8Gr2NvWxKBUqm4PPJKkQfoxHDBg4',
                        maxTimeoutSeconds: 60,
                      },
                      payload: {
                        transaction:
                          'AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAED',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Request body must be specified.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': DelegationForbiddenErrorResponse,
        '404': {
          description: 'Solana account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Solana account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': {
          description:
            'Semantically invalid request. The idempotency key was reused with a different payload, acceptsIndex is out of range for paymentRequired.accepts, or the selected accept is not a Solana network payment option.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                idempotency_error: {
                  value: {
                    errorType: 'idempotency_error',
                    errorMessage:
                      "Idempotency key '8e03978e-40d5-43e8-bc93-6894a57f9324' was already used with a different request payload. Please try again with a new idempotency key.",
                  },
                },
                accepts_index_out_of_bounds: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'acceptsIndex is out of range for paymentRequired.accepts.',
                  },
                },
                non_solana_accept: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'The payment option at acceptsIndex must be a Solana network accept.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Send transaction via end user Solana account',
      description:
        'Signs a transaction with the given end user Solana account and sends it to the indicated supported network.\nThe API handles recent blockhash management and fee estimation, leaving the developer to provide only the minimal set of fields necessary to send the transaction.\nThe unsigned transaction should be serialized into a byte array and then encoded as base64.\n**Transaction types**\nThe following transaction types are supported:\n* [Legacy transactions](https://solana.com/developers/guides/advanced/versions#current-transaction-versions)\n* [Versioned transactions](https://solana.com/developers/guides/advanced/versions)\n**Instruction Batching**\nTo batch multiple operations, include multiple instructions within a single transaction. All instructions within a transaction are executed atomically - if any instruction fails, the entire transaction fails and is rolled back.\n**Network Support**\nThe following Solana networks are supported:\n* `solana` - Solana Mainnet\n* `solana-devnet` - Solana Devnet\nThe developer is responsible for ensuring that the unsigned transaction is valid, as the API will not validate the transaction.',
      operationId: 'sendSolanaTransactionWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed and sent transaction.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    transactionSignature: Schema.String.annotate({
                      description: 'The base58 encoded transaction signature.',
                      jsonSchemaExamples: [
                        '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                malformed_transaction: {
                  value: {
                    errorType: 'malformed_transaction',
                    errorMessage: 'Malformed unsigned transaction.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': DelegationForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Solana account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Send USDC on Solana',
      description:
        'Sends USDC from an end user\'s Solana account to a recipient address on the Solana network. This endpoint simplifies USDC transfers by automatically handling mint resolution, Associated Token Account (ATA) creation, decimal conversion, and transaction encoding.\nThe `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50").\nUse the optional `createRecipientAta` parameter to control whether the sender pays for creating the recipient\'s Associated Token Account if it doesn\'t exist.',
      operationId: 'sendSolanaAssetWithEndUserAccount',
      tags: ['End User Accounts'],
      security: [{ endUserAuth: [] }, { apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully sent transaction.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    transactionSignature: Schema.String.annotate({
                      description: 'The base58 encoded transaction signature.',
                      jsonSchemaExamples: [
                        '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
                      ],
                    }),
                  }),
                ),
              ),
              examples: {
                successful_transfer: {
                  value: {
                    transactionSignature:
                      '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid amount format. Amount must be a valid decimal string.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
                invalid_network: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Unsupported network for USDC transfers.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
                invalid_asset: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Unsupported asset. Currently only 'usdc' is supported.",
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
                insufficient_balance: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Account has insufficient USDC balance to complete the transfer.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
                insufficient_sol: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Account has insufficient SOL to pay for transaction fees and rent.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
                recipient_ata_missing: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Recipient does not have a USDC Associated Token Account. Set 'createRecipientAta: true' to create one automatically.",
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': DelegationForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Solana account with the given address not found.',
                    errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#not-found',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
          asset: AssetSchema,
        }),
      ),
    ),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'List EVM accounts',
      description:
        "Lists the EVM accounts belonging to the developer's CDP Project.\nThe response is paginated, and by default, returns 20 accounts per page.",
      operationId: 'listEvmAccounts',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed EVM accounts.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      accounts: Schema.Array(EvmAccountSchema).annotate({
                        description: 'The list of EVM accounts.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create EVM account',
      description: 'Creates a new EVM account.',
      operationId: 'createEvmAccount',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully created EVM account.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EvmAccountSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Project has no secret. Please register a secret with the project.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '409': {
          description: 'Resource already exists.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                already_exists: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage: 'EVM account with the given name already exists.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get EVM account by address',
      description: 'Gets an EVM account by its address.',
      operationId: 'getEvmAccount',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully got EVM account.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EvmAccountSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'request body has an error: doesn\'t match schema: Error at "name": string doesn\'t match the regular expression "^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$".',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/evm/accounts/:address',
    describeRoute({
      summary: 'Update EVM account',
      description:
        "Updates an existing EVM account. Use this to update the account's name or account-level policy.",
      operationId: 'updateEvmAccount',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully updated EVM account.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EvmAccountSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'request body has an error: doesn\'t match schema: Error at "/name": string doesn\'t match the regular expression  "^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$".',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'EVM account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get EVM account by name',
      description: 'Gets an EVM account by its name.',
      operationId: 'getEvmAccountByName',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully got EVM account.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EvmAccountSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'error: parameter "name" must be a string.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given name not found.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/send/transaction',
    describeRoute({
      summary: 'Send transaction',
      description:
        'Signs a transaction with the given EVM account and sends it to the indicated supported network. This API handles nonce management and gas estimation, leaving the developer to provide only the minimal set of fields necessary to send the transaction. The transaction should be serialized as a hex string using [RLP](https://ethereum.org/en/developers/docs/data-structures-and-encoding/rlp/).\n\nThe transaction must be an [EIP-1559 dynamic fee transaction](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-1559.md).\n\n\n**Transaction fields and API behavior**\n\n- `to` *(Required)*: The address of the contract or account to send the transaction to.\n- `chainId` *(Ignored)*: The value of the `chainId` field in the transaction is ignored.\n  The transaction will be sent to the network indicated by the `network` field in the request body.\n\n- `nonce` *(Optional)*: The nonce to use for the transaction. If not provided, the API will assign\n   a nonce to the transaction based on the current state of the account.\n\n- `maxPriorityFeePerGas` *(Optional)*: The maximum priority fee per gas to use for the transaction.\n   If not provided, the API will estimate a value based on current network conditions.\n\n- `maxFeePerGas` *(Optional)*: The maximum fee per gas to use for the transaction.\n   If not provided, the API will estimate a value based on current network conditions.\n\n- `gasLimit` *(Optional)*: The gas limit to use for the transaction. If not provided, the API will estimate a value\n  based on the `to` and `data` fields of the transaction.\n\n- `value` *(Optional)*: The amount of ETH, in wei, to send with the transaction.\n- `data` *(Optional)*: The data to send with the transaction; only used for contract calls.\n- `accessList` *(Optional)*: The access list to use for the transaction.',
      operationId: 'sendEvmTransaction',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed and sent transaction.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    transactionHash: Schema.String.annotate({
                      description: 'The hash of the transaction, as a 0x-prefixed hex string.',
                      jsonSchemaExamples: [
                        '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                malformed_transaction: {
                  value: {
                    errorType: 'malformed_transaction',
                    errorMessage: 'Malformed unsigned transaction.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '403': {
          description: 'Access to resource forbidden.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'Unable to sign transaction for this address.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Sign transaction',
      description:
        'Signs a transaction with the given EVM account.\nThe transaction should be serialized as a hex string using [RLP](https://ethereum.org/en/developers/docs/data-structures-and-encoding/rlp/).\n\nThe transaction must be an [EIP-1559 dynamic fee transaction](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-1559.md). The developer is responsible for ensuring that the unsigned transaction is valid, as the API will not validate the transaction.',
      operationId: 'signEvmTransaction',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed transaction.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    signedTransaction: Schema.String.annotate({
                      description:
                        'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
                      jsonSchemaExamples: [
                        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                malformed_transaction: {
                  value: {
                    errorType: 'malformed_transaction',
                    errorMessage: 'Malformed unsigned transaction.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '403': {
          description: 'Access to resource forbidden.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'Unable to sign transaction for this address.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Sign hash',
      description: 'Signs an arbitrary 32 byte hash with the given EVM account.',
      operationId: 'signEvmHash',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed hash.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    signature: Schema.String.annotate({
                      description: 'The signature of the hash, as a 0x-prefixed hex string.',
                      jsonSchemaExamples: [
                        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Request body must be specified.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Sign EIP-191 message',
      description:
        'Signs an [EIP-191](https://eips.ethereum.org/EIPS/eip-191) message with the given EVM account.\n\nPer the specification, the message in the request body is prepended with `0x19 <0x45 (E)> <thereum Signed Message:\\n" + len(message)>` before being signed.',
      operationId: 'signEvmMessage',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed message.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    signature: Schema.String.annotate({
                      description: 'The signature of the message, as a 0x-prefixed hex string.',
                      jsonSchemaExamples: [
                        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Sign EIP-712 typed data',
      description:
        'Signs [EIP-712](https://eips.ethereum.org/EIPS/eip-712) typed data with the given EVM account.',
      operationId: 'signEvmTypedData',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed typed data.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    signature: Schema.String.annotate({
                      description: 'The signature of the typed data, as a 0x-prefixed hex string.',
                      jsonSchemaExamples: [
                        '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(EIP712MessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/eip7702/delegation',
    describeRoute({
      summary: 'Create EIP-7702 delegation',
      description:
        'Creates an EIP-7702 delegation for an EVM EOA account, upgrading it with smart account capabilities.\n\nThis endpoint:\n- Retrieves delegation artifacts from onchain\n- Signs the EIP-7702 authorization for delegation\n- Assembles and submits a Type 4 transaction\n- Creates an associated smart account object\n\nThe delegation allows the EVM EOA to be used as a smart account, which enables batched transactions and gas sponsorship via paymaster.',
      operationId: 'createEvmEip7702Delegation',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Delegation operation created successfully.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    delegationOperationId: Schema.String.check(Schema.isUUID()).annotate({
                      description:
                        'The unique identifier for the delegation operation. Use this to poll the operation status.',
                      jsonSchemaExamples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                missing_network: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Field 'network' is required.",
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
                unsupported_network: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Network 'gnosis' is not supported for EIP-7702.",
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'EVM account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                    errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#not-found',
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'Account already delegated on the given network.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                already_delegated: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage:
                      'Account already has an active EIP-7702 delegation on the given network.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#already-exists',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get EIP-7702 delegation operation by ID',
      description:
        'Returns the EIP-7702 delegation operation. Use the delegationOperationId returned by the Create EIP-7702 delegation endpoint to poll for operation completion.',
      operationId: 'getEvmEip7702DelegationOperationById',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Delegation operation retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmEip7702DelegationOperationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_id: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid delegation operation ID format.',
                    errorLink:
                      'https://docs.cdp.coinbase.com/api-reference/v2/errors#invalid-request',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Delegation operation not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Delegation operation not found.',
                    errorLink: 'https://docs.cdp.coinbase.com/api-reference/v2/errors#not-found',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List Smart Accounts',
      description:
        "Lists the Smart Accounts belonging to the developer's CDP Project.\nThe response is paginated, and by default, returns 20 accounts per page.",
      operationId: 'listEvmSmartAccounts',
      tags: ['EVM Smart Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed Smart Accounts.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      accounts: Schema.Array(EvmSmartAccountSchema).annotate({
                        description: 'The list of Smart Accounts.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create Smart Account',
      description: 'Creates a new Smart Account.',
      operationId: 'createEvmSmartAccount',
      tags: ['EVM Smart Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully created Smart Account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmSmartAccountSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid owner address or account name provided.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get Smart Account by name',
      description: 'Gets a Smart Account by its name.',
      operationId: 'getEvmSmartAccountByName',
      security: [{ apiKeyAuth: [] }],
      tags: ['EVM Smart Accounts'],
      responses: {
        '200': {
          description: 'Successfully got Smart Account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmSmartAccountSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'error: parameter "name" must be a string.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Smart Account with the given name not found.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/import',
    describeRoute({
      summary: 'Import EVM account',
      description:
        "Import an existing EVM account into the developer's CDP Project. This API should be called from the [CDP SDK](https://github.com/coinbase/cdp-sdk) to ensure that the associated private key is properly encrypted.",
      operationId: 'importEvmAccount',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully imported EVM account.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EvmAccountSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The encrypted private key is invalid.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '409': {
          description: 'Resource already exists.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                already_exists: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage: 'EVM account with the given address already exists.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Export EVM account',
      description:
        "Export an existing EVM account's private key. It is important to store the private key in a secure place after it's exported.",
      operationId: 'exportEvmAccount',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully exported EVM account.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    encryptedPrivateKey: Schema.String.annotate({
                      description:
                        'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
                      jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Export EVM account by name',
      description:
        "Export an existing EVM account's private key by its name. It is important to store the private key in a secure place after it's exported.",
      operationId: 'exportEvmAccountByName',
      tags: ['EVM Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully exported EVM account.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    encryptedPrivateKey: Schema.String.annotate({
                      description:
                        'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
                      jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'error: parameter "name" must be a string.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given name not found.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get Smart Account by address',
      description: 'Gets a Smart Account by its address.',
      operationId: 'getEvmSmartAccount',
      tags: ['EVM Smart Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully got Smart Account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmSmartAccountSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid address provided.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Smart Account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/evm/smart-accounts/:address',
    describeRoute({
      summary: 'Update EVM Smart Account',
      description:
        "Updates an existing EVM smart account. Use this to update the smart account's name.",
      operationId: 'updateEvmSmartAccount',
      tags: ['EVM Smart Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully updated EVM smart account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmSmartAccountSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'request body has an error: doesn\'t match schema: Error at "/name": string doesn\'t match the regular expression  "^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$".',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'EVM account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM smart account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Prepare user operation',
      description: 'Prepares a new user operation on a Smart Account for a specific network.',
      operationId: 'prepareUserOperation',
      tags: ['EVM Smart Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'The prepared user operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmUserOperationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Field "network" is required.',
                  },
                },
                paymaster_context_without_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'paymasterContext requires a paymaster: set paymasterUrl.',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Access to resource forbidden.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'Unable to sign transaction for this address.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM smart account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Prepare and send user operation',
      description:
        'Prepares, signs, and sends a user operation for an EVM Smart Account. This API can be used only if the owner on Smart Account is a CDP EVM Account.',
      operationId: 'prepareAndSendUserOperation',
      tags: ['EVM Smart Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'The user operation was successfully prepared, signed, and sent.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmUserOperationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Field "network" is required.',
                  },
                },
                paymaster_context_without_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'paymasterContext requires a paymaster: set paymasterUrl.',
                  },
                },
                invalid_signature: {
                  value: {
                    errorType: 'invalid_signature',
                    errorMessage: 'Failed to sign user operation.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': {
          description: 'Access to resource forbidden.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'Unable to sign transaction for this address.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'End user Smart Account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Max concurrent user operations reached.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get user operation',
      description: 'Gets a user operation by its hash.',
      operationId: 'getUserOperation',
      tags: ['EVM Smart Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved the user operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmUserOperationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'User operation not found.' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Send user operation',
      description:
        'Sends a user operation with a signature.\nThe payload to sign must be the `userOpHash` field of the user operation. This hash should be signed directly (not using `personal_sign` or EIP-191 message hashing).\nThe signature must be 65 bytes in length, consisting of: - 32 bytes for the `r` value - 32 bytes for the `s` value - 1 byte for the `v` value (must be 27 or 28)\nIf using the CDP Paymaster, the user operation must be signed and sent within 2 minutes of being prepared.',
      operationId: 'sendUserOperation',
      tags: ['EVM Smart Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'The sent user operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmUserOperationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_signature: {
                  value: { errorType: 'invalid_signature', errorMessage: 'Invalid signature.' },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '403': {
          description: 'Access to resource forbidden.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'Unable to sign transaction for this address.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'User operation not found.' },
                },
              },
            },
          },
        },
        '429': {
          description: 'Rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Max concurrent user operations reached.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          userOpHash: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{64}$/)),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Create spend permission',
      description: 'Creates a spend permission for the given smart account address.',
      operationId: 'createSpendPermission',
      tags: ['EVM Smart Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully created spend permission.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmUserOperationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Smart account not found.' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreateSpendPermissionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/smart-accounts/:address/spend-permissions/list',
    describeRoute({
      summary: 'List spend permissions',
      description: 'Lists spend permission for the given smart account address.',
      operationId: 'listSpendPermissions',
      tags: ['EVM Smart Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed spend permissions.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      spendPermissions: Schema.Array(SpendPermissionResponseObjectSchema).annotate({
                        description: 'The spend permissions for the smart account.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Smart account not found.' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Revoke spend permission',
      description: 'Revokes an existing spend permission.',
      operationId: 'revokeSpendPermission',
      tags: ['EVM Smart Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully revoked spend permission.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvmUserOperationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Smart account not found.' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(RevokeSpendPermissionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/vaults',
    describeRoute({
      summary: 'List vaults',
      description:
        'Lists the vaults created by the project. Use `pageSize` and `pageToken` to page through the results. Each vault includes its current metrics, when a metrics snapshot has been observed for it.',
      operationId: 'listVaults',
      tags: ['Lend'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved vaults.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      vaults: Schema.Array(VaultSchema).annotate({
                        description: 'The list of vaults created by the project.',
                      }),
                    }).annotate({ description: 'Response containing a list of vaults.' })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              examples: {
                success: {
                  value: {
                    vaults: [
                      {
                        vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
                        address: '0x15966F1582CAEFB56CDB4Fba1dC622E41F2Ad33D',
                        catalogVaultId: 'cv_019ee022-3586-7473-8354-b2c32c18221a',
                        underlyingAsset: 'usdc',
                        performanceFeeBps: 2000,
                        feeRecipientAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                        network: 'base',
                        status: 'active',
                        createdAt: '2026-09-15T15:39:37Z',
                        metrics: {
                          apyBps: 590,
                          apyUpdatedAt: '2026-09-22T00:00:00Z',
                          tvl: '1000',
                          tvlUpdatedAt: '2026-09-22T00:00:00Z',
                        },
                      },
                    ],
                    nextPageToken:
                      'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'pageSize must be between 1 and 1000.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get a vault',
      description:
        'Retrieves a vault created by the project, including its current metrics such as APY and TVL.',
      operationId: 'getVault',
      tags: ['Lend'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved the vault.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VaultSchema)),
              examples: {
                success: {
                  value: {
                    vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
                    address: '0x15966F1582CAEFB56CDB4Fba1dC622E41F2Ad33D',
                    catalogVaultId: 'cv_019ee022-3586-7473-8354-b2c32c18221a',
                    underlyingAsset: 'usdc',
                    performanceFeeBps: 2000,
                    feeRecipientAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                    network: 'base',
                    status: 'active',
                    createdAt: '2026-09-15T15:39:37Z',
                    metrics: {
                      apyBps: 590,
                      apyUpdatedAt: '2026-09-22T00:00:00Z',
                      tvl: '1000',
                      tvlUpdatedAt: '2026-09-22T00:00:00Z',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Not found. The vault does not exist or belongs to a different project.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  summary: 'Vault not found',
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ vaultId: VaultIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/lend/positions',
    describeRoute({
      summary: 'List lend positions',
      description:
        "Lists non-zero lend positions for an EVM account or EVM Smart Account in the project. Each position reports the account's vault share balance and its current value in the vault's underlying asset.\nWhen `vaultIds` is omitted, only vaults where the address received shares through a Lend deposit are listed. Shares received any other way are not discovered, including transfers, deposits made outside the Lend deposit APIs, and fee shares CDP distributes to a vault's fee recipient, so an empty list does not mean the address holds no shares. Supply `vaultIds` to read specific project-owned vaults.\nPositions are ordered by vault ID. `pageSize` defaults to 20 and must be between 1 and 100. Keep the address and vault filter unchanged when following `nextPageToken`. Each page fetches fresh balances, so positions and balances may change between page requests as deposits, withdrawals, or yield accrual occur.",
      operationId: 'listLendPositions',
      tags: ['Lend'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed lend positions.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      lendPositions: Schema.Array(LendPositionSchema).annotate({
                        description:
                          'The lend positions on this page. Empty when no matching positions remain.',
                      }),
                    }).annotate({
                      description:
                        'Non-zero positions in the vaults discovered for the address, or in the vaults named by `vaultIds`.',
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              examples: {
                success: {
                  value: {
                    lendPositions: [
                      {
                        vaultId: 'vault_019f5f10-096a-7a23-86df-f479650d813f',
                        network: 'base',
                        underlyingAsset: 'usdc',
                        vaultShares: '1',
                        assetBalance: '1.025',
                      },
                    ],
                    nextPageToken:
                      'MTpkY2Y0M2U4MzI5OTM2NTNiOTE1ZWUxZDUzYjY3YjI1MTVjODFiNWE3Yzg1OGI5ZWQyZTZjZmIxNDM3NjEzZjBjOjAxOWY1ZjEwLTA5NmEtN2EyMy04NmRmLWY0Nzk2NTBkODEzZg==',
                  },
                },
                empty: { value: { lendPositions: [] } },
              },
            },
          },
        },
        '400': {
          description: 'Invalid address, vault filter, page size, or page token.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_page_size: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Page size must be between 1 and 100.',
                  },
                },
                invalid_page_token: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid page token for this request.',
                  },
                },
                invalid_vault_filter: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'vaultIds must not contain duplicate IDs.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description:
            'The address or an explicitly requested vault was not found in the authenticated project.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
                account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      'No EVM account or EVM Smart Account with the given address was found.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
        '504': TimedOutErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Redeem vault fees with an EVM account',
      description:
        "Redeems every vault share held by the vault's fee recipient EVM account for the vault's underlying asset (e.g. USDC). The account must be the vault's fee recipient.\nCDP periodically distributes each vault's accrued fees to its fee recipient as vault shares. This API redeems the account's full share balance, including any shares from the account's own deposits into the vault, so use a dedicated fee recipient account.\nThe account signs an EIP-2612 permit over its vault shares, and the share approval and redemption are executed in a single transaction.\nFor fee recipients that are EVM Smart Accounts, use `redeemVaultFeesWithEvmSmartAccount` instead.",
      operationId: 'redeemVaultFeesWithEvmAccount',
      tags: ['Lend'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully broadcast the fee redemption.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EoaVaultRedeemFeesResponseSchema)),
              examples: {
                redeem_fees: {
                  summary: 'Fee redemption response',
                  value: {
                    transactionHash:
                      '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                no_fee_shares: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'No fee shares to redeem. Fees are distributed to the fee recipient periodically.',
                  },
                },
                not_fee_recipient: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The account is not the fee recipient of the vault.',
                  },
                },
                vault_not_active: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Vault 'vault_019f5f10-096a-7a23-86df-f479650d813f' is not active.",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
                account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A fee redemption or another lend operation for this account is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                operation_in_progress: {
                  value: {
                    errorType: 'operation_in_progress',
                    errorMessage:
                      'A lend operation for this account and vault is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(EoaVaultRedeemFeesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/redeem-fees',
    describeRoute({
      summary: 'Redeem vault fees with an EVM Smart Account',
      description:
        "Redeems every vault share held by the vault's fee recipient EVM Smart Account for the vault's underlying asset (e.g. USDC). The Smart Account must be the vault's fee recipient, and its owner must be a CDP EVM account.\nCDP periodically distributes each vault's accrued fees to its fee recipient as vault shares. This API redeems the Smart Account's full share balance, including any shares from the Smart Account's own deposits into the vault, so use a dedicated fee recipient Smart Account.\nThe share approval and redemption are batched into a single user operation.\nFor fee recipients that are EVM accounts, use `redeemVaultFeesWithEvmAccount` instead.",
      operationId: 'redeemVaultFeesWithEvmSmartAccount',
      tags: ['Lend'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully broadcast the fee redemption user operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SmartAccountVaultRedeemFeesResponseSchema),
              ),
              examples: {
                redeem_fees: {
                  summary: 'Fee redemption response',
                  value: {
                    userOpHash:
                      '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                no_fee_shares: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'No fee shares to redeem. Fees are distributed to the fee recipient periodically.',
                  },
                },
                not_fee_recipient: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The account is not the fee recipient of the vault.',
                  },
                },
                vault_not_active: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Vault 'vault_019f5f10-096a-7a23-86df-f479650d813f' is not active.",
                  },
                },
                conflicting_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Cannot specify both 'useCdpPaymaster' and 'paymasterUrl'. Please use only one.",
                  },
                },
                paymaster_context_without_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'paymasterContext requires a paymaster: set paymasterUrl or useCdpPaymaster.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
                account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM Smart Account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A fee redemption or another lend operation for this account is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                operation_in_progress: {
                  value: {
                    errorType: 'operation_in_progress',
                    errorMessage:
                      'A lend operation for this account and vault is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(SmartAccountVaultRedeemFeesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/deposit',
    describeRoute({
      summary: 'Deposit into a vault with an EVM account',
      description:
        'Deposits the vault\'s underlying asset (e.g. USDC) from an EVM account into a vault. The account signs an EIP-2612 permit authorizing the deposit, and the token approval and deposit are executed in a single transaction. The transaction hash is returned in the response.\nFor deposits from EVM Smart Accounts, use `depositToVaultWithEvmSmartAccount` instead.\nThe `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50") in the standard unit denomination of the vault\'s underlying asset.',
      operationId: 'depositToVaultWithEvmAccount',
      tags: ['Lend'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully broadcast the deposit.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EoaVaultDepositResponseSchema)),
              examples: {
                deposit: {
                  summary: 'Deposit response',
                  value: {
                    transactionHash:
                      '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid amount format. Amount must be a valid decimal string.',
                  },
                },
                vault_not_active: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Vault 'vault_019f5f10-096a-7a23-86df-f479650d813f' is not active.",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
                account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A deposit or another lend operation for this account and vault is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                operation_in_progress: {
                  value: {
                    errorType: 'operation_in_progress',
                    errorMessage:
                      'A lend operation for this account and vault is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(DepositToVaultWithEvmAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/deposit',
    describeRoute({
      summary: 'Deposit into a vault with an EVM Smart Account',
      description:
        'Deposits the vault\'s underlying asset (e.g. USDC) from an EVM Smart Account into a vault. The Smart Account\'s owner must be a CDP EVM account. The token approval and deposit are batched into a single user operation, whose hash is returned in `userOpHash`.\nBecause the approval and deposit execute atomically in a single user operation, no share-price guard is required.\nPoll `getUserOperation` until the user operation reaches a terminal status.\nFor deposits from EVM accounts, use `depositToVaultWithEvmAccount` instead.\nThe `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50") in the standard unit denomination of the vault\'s underlying asset.',
      operationId: 'depositToVaultWithEvmSmartAccount',
      tags: ['Lend'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description:
            'Successfully broadcast the deposit user operation. Poll `getUserOperation` for its status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SmartAccountVaultDepositResponseSchema)),
              examples: {
                deposit: {
                  summary: 'Deposit response',
                  value: {
                    userOpHash:
                      '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid amount format. Amount must be a valid decimal string.',
                  },
                },
                vault_not_active: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Vault 'vault_019f5f10-096a-7a23-86df-f479650d813f' is not active.",
                  },
                },
                conflicting_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Cannot specify both 'useCdpPaymaster' and 'paymasterUrl'. Please use only one.",
                  },
                },
                paymaster_context_without_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'paymasterContext requires a paymaster: set paymasterUrl or useCdpPaymaster.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
                account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM Smart Account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A deposit or another lend operation for this account and vault is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                operation_in_progress: {
                  value: {
                    errorType: 'operation_in_progress',
                    errorMessage:
                      'A lend operation for this account and vault is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(DepositToVaultWithEvmSmartAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/accounts/:address/lend/withdraw',
    describeRoute({
      summary: 'Withdraw from a vault with an EVM account',
      description:
        'Withdraws the vault\'s underlying asset (e.g. USDC) from an EVM account\'s position in a vault. The account signs an EIP-2612 permit over its vault shares authorizing the withdrawal, and the share approval and withdrawal are executed in a single transaction. The transaction hash is returned in the response.\nFor withdrawals from EVM Smart Accounts, use `withdrawFromVaultWithEvmSmartAccount` instead.\nProvide either `amount` or `withdrawAll: true`. The `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50") in the standard unit denomination of the vault\'s underlying asset. Set `withdrawAll` to `true` to withdraw the entire position: every vault share held by the account is redeemed, so no residual shares remain from interest that accrues before execution.',
      operationId: 'withdrawFromVaultWithEvmAccount',
      tags: ['Lend'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully broadcast the withdrawal.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EoaVaultWithdrawResponseSchema)),
              examples: {
                withdraw: {
                  summary: 'Withdrawal response',
                  value: {
                    transactionHash:
                      '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid amount format. Amount must be a valid decimal string.',
                  },
                },
                amount_and_withdraw_all: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Cannot specify both 'amount' and 'withdrawAll'. Please use only one.",
                  },
                },
                missing_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Either 'amount' or 'withdrawAll' must be provided.",
                  },
                },
                insufficient_position: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Withdrawal amount exceeds the account's position in the vault.",
                  },
                },
                no_position: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The account has no position in the vault to withdraw.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
                account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A withdrawal or another lend operation for this account and vault is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                operation_in_progress: {
                  value: {
                    errorType: 'operation_in_progress',
                    errorMessage:
                      'A lend operation for this account and vault is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WithdrawFromVaultWithEvmAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/withdraw',
    describeRoute({
      summary: 'Withdraw from a vault with an EVM Smart Account',
      description:
        "Withdraws the vault's underlying asset (e.g. USDC) from an EVM Smart Account's position in a vault. The Smart Account's owner must be a CDP EVM account. The share approval and withdrawal are batched into a single user operation, whose hash is returned in `userOpHash`.\nThe withdrawal reverts if the vault's share price moves beyond `maxSlippageBps` before the user operation is included onchain.\nPoll `getUserOperation` until the user operation reaches a terminal status.\nFor withdrawals from EVM accounts, use `withdrawFromVaultWithEvmAccount` instead.\nProvide either `amount` or `withdrawAll: true`. The `amount` field accepts human-readable amounts as decimal strings (e.g., \"1.5\", \"25.50\") in the standard unit denomination of the vault's underlying asset. Set `withdrawAll` to `true` to withdraw the entire position: every vault share held by the account is redeemed, so no residual shares remain from interest that accrues before execution.",
      operationId: 'withdrawFromVaultWithEvmSmartAccount',
      tags: ['Lend'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description:
            'Successfully broadcast the withdrawal user operation. Poll `getUserOperation` for its status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SmartAccountVaultWithdrawResponseSchema)),
              examples: {
                withdraw: {
                  summary: 'Withdrawal response',
                  value: {
                    userOpHash:
                      '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid amount format. Amount must be a valid decimal string.',
                  },
                },
                amount_and_withdraw_all: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Cannot specify both 'amount' and 'withdrawAll'. Please use only one.",
                  },
                },
                missing_amount: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Either 'amount' or 'withdrawAll' must be provided.",
                  },
                },
                insufficient_position: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "Withdrawal amount exceeds the account's position in the vault.",
                  },
                },
                no_position: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The account has no position in the vault to withdraw.',
                  },
                },
                conflicting_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Cannot specify both 'useCdpPaymaster' and 'paymasterUrl'. Please use only one.",
                  },
                },
                paymaster_context_without_paymaster: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'paymasterContext requires a paymaster: set paymasterUrl or useCdpPaymaster.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                vault_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Vault not found.' },
                },
                account_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'EVM Smart Account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description:
            'Conflict. A withdrawal or another lend operation for this account and vault is already in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                operation_in_progress: {
                  value: {
                    errorType: 'operation_in_progress',
                    errorMessage:
                      'A lend operation for this account and vault is already in progress. In-progress operations typically complete in under 30 seconds. Please wait for it to complete before retrying.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WithdrawFromVaultWithEvmSmartAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/evm/swaps/quote',
    describeRoute({
      summary: 'Get swap price estimate',
      description: 'Get a price estimate for a swap between two tokens on an EVM network.',
      operationId: 'getEvmSwapPrice',
      tags: ['EVM Swaps'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'A price estimate for the swap.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSwapPriceResponseWrapperSchema)),
              examples: {
                success: {
                  summary: 'Successful swap price retrieval',
                  value: {
                    blockNumber: '17038723',
                    toAmount: '1000000000000000000',
                    toToken: '0x7F5c764cBc14f9669B88837ca1490cCa17c31607',
                    fees: {
                      gasFee: {
                        amount: '1000000000000000000',
                        token: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
                      },
                      protocolFee: {
                        amount: '1000000000000000000',
                        token: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
                      },
                    },
                    issues: {
                      allowance: {
                        currentAllowance: '1000000000',
                        spender: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
                      },
                      balance: {
                        token: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
                        currentBalance: '1000000000000000000',
                        requiredBalance: '1000000000000000000',
                      },
                      simulationIncomplete: false,
                    },
                    liquidityAvailable: true,
                    minToAmount: '900000000000000000',
                    fromAmount: '1000000000000000000',
                    fromToken: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
                    gas: '100000',
                    gasPrice: '1000000000',
                  },
                },
                unavailable: {
                  summary: 'Swap with unavailable liquidity',
                  value: { liquidityAvailable: false },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Taker not permitted to perform swap.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'Taker not permitted to perform swap.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create swap quote',
      description:
        'Create a swap quote, which includes the payload to sign as well as the transaction data needed to execute the swap. The developer is responsible for signing the payload and submitting the transaction to the network in order to execute the swap.',
      operationId: 'createEvmSwapQuote',
      tags: ['EVM Swaps'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully created swap quote.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateSwapQuoteResponseWrapperSchema)),
              examples: {
                success: {
                  summary: 'Successful swap quote creation',
                  value: {
                    blockNumber: '17038723',
                    toAmount: '1000000000000000000',
                    toToken: '0x7F5c764cBc14f9669B88837ca1490cCa17c31607',
                    fees: {
                      gasFee: {
                        amount: '1000000000000000000',
                        token: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
                      },
                      protocolFee: {
                        amount: '1000000000000000000',
                        token: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
                      },
                    },
                    issues: {
                      allowance: {
                        currentAllowance: '1000000000',
                        spender: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
                      },
                      balance: {
                        token: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
                        currentBalance: '1000000000000000000',
                        requiredBalance: '1000000000000000000',
                      },
                      simulationIncomplete: false,
                    },
                    liquidityAvailable: true,
                    minToAmount: '900000000000000000',
                    fromAmount: '1000000000000000000',
                    fromToken: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
                    permit2: {
                      hash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
                      eip712: {
                        domain: {
                          name: 'Permit2',
                          chainId: 1,
                          verifyingContract: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
                        },
                        types: {
                          EIP712Domain: [
                            { name: 'name', type: 'string' },
                            { name: 'chainId', type: 'uint256' },
                            { name: 'verifyingContract', type: 'address' },
                          ],
                          PermitTransferFrom: [
                            { name: 'permitted', type: 'TokenPermissions' },
                            { name: 'spender', type: 'address' },
                            { name: 'nonce', type: 'uint256' },
                            { name: 'deadline', type: 'uint256' },
                          ],
                          TokenPermissions: [
                            { name: 'token', type: 'address' },
                            { name: 'amount', type: 'uint256' },
                          ],
                        },
                        primaryType: 'PermitTransferFrom',
                        message: {
                          permitted: {
                            token: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
                            amount: '1000000',
                          },
                          spender: '0xFfFfFfFFfFFfFFfFFfFFFFFffFFFffffFfFFFfFf',
                          nonce: '123456',
                          deadline: '1717123200',
                        },
                      },
                    },
                    transaction: {
                      to: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
                      data: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
                      gas: '100000',
                      gasPrice: '1000000000',
                      value: '1000000000000000000',
                    },
                  },
                },
                unavailable: {
                  summary: 'Swap with unavailable liquidity',
                  value: { liquidityAvailable: false },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request body and parameters.',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Taker not permitted to perform swap.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'Taker not permitted to perform swap.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'List EVM token balances',
      description:
        'Lists the token balances of an EVM address on a given network. The balances include ERC-20 tokens and the native gas token (usually ETH). The response is paginated, and by default, returns 20 balances per page.\n\nCalls to the `base` and `base-sepolia` networks offer:\n  * 99.5% < 2 second freshness from chain tip for new tokens on an address.\n  * 99.5% < 2 second freshness from chain tip for balance data.\n\nCalls to the `ethereum` network offer:\n  * 99% < 30 second freshness from chain tip for new tokens on an address.\n  * 99% < 2 second freshness from chain tip for balance data.',
      operationId: 'listEvmTokenBalances',
      tags: ['EVM Token Balances'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed token balances.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      balances: Schema.Array(TokenBalanceSchema).annotate({
                        description: 'The list of EVM token balances.',
                        jsonSchemaExamples: [
                          [
                            {
                              amount: { amount: '1250000000000000000', decimals: 18 },
                              token: {
                                network: 'base',
                                symbol: 'ETH',
                                name: 'ether',
                                contractAddress: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
                              },
                            },
                            {
                              amount: { amount: '123456', decimals: 6 },
                              token: {
                                network: 'base',
                                symbol: 'USDC',
                                name: 'USD Coin',
                                contractAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                              },
                            },
                          ],
                        ],
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'string doesn\'t match the regular expression "^0x[0-9a-fA-F]{40}$".',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      'Address not found, or no balances found for the given address on this chain.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          network: ListEvmTokenBalancesNetworkSchema,
        }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Request funds on EVM test networks',
      description:
        'Request funds from the CDP Faucet on supported EVM test networks.\n\nFaucets are available for ETH, USDC, EURC, and cbBTC on Base Sepolia and Ethereum Sepolia, and for ETH only on Ethereum Hoodi.\n\nTo prevent abuse, we enforce rate limits within a rolling 24-hour window to control the amount of funds that can be requested.\nThese limits are applied at both the CDP User level and the blockchain address level.\nA single blockchain address cannot exceed the specified limits, even if multiple users submit requests to the same address.\n\n| Token | Amount per Faucet Request |Rolling 24-hour window Rate Limits|\n|:-----:|:-------------------------:|:--------------------------------:|\n| ETH   | 0.0001 ETH                | 0.1 ETH                          |\n| USDC  | 1 USDC                    | 10 USDC                          |\n| EURC  | 1 EURC                    | 10 EURC                          |\n| cbBTC | 0.0001 cbBTC              | 0.001 cbBTC                      |\n',
      operationId: 'requestEvmFaucet',
      tags: ['Faucets'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully requested funds.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    transactionHash: Schema.String.annotate({
                      description:
                        'The hash of the transaction that requested the funds.\n**Note:** In rare cases, when gas conditions are unusually high, the transaction may not confirm, and the system may issue a replacement transaction to complete the faucet request. In these rare cases, the `transactionHash` will be out of sync with the actual faucet transaction that was confirmed onchain.',
                      jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'request body has an error: doesn\'t match schema: Error at "address": string doesn\'t match the regular expression "^0x[0-9a-fA-F]{40}$".',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Access to resource forbidden.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'Unable to request faucet funds for this address.',
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                faucet_limit_exceeded: {
                  value: {
                    errorType: 'faucet_limit_exceeded',
                    errorMessage: 'Faucet limit reached for this address. Please try again later.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List policies',
      description:
        "Lists the project's policies by default, or the entity's policies when `groupType=entity`. Use the `scope` parameter to filter the policies by scope.\nThe response is paginated, and by default, returns 20 policies per page.",
      operationId: 'listPolicies',
      tags: ['Policy Engine'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed policies.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      policies: Schema.Array(PolicySchema).annotate({
                        description: 'The list of policies.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create policy',
      description: 'Create a policy that can be used to govern the behavior of accounts.',
      operationId: 'createPolicy',
      tags: ['Policy Engine'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully created policy.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PolicySchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Policy name must be between 1 and 50 characters.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Simulate policies',
      operationId: 'simulatePolicies',
      tags: ['Policy Engine'],
      description:
        "Simulates policy evaluation for one operation against the project's current policies and returns the `action` the real operation would take, the rule that decided it, and the first unmet criterion of every rule that did not match.  Nothing is signed, broadcast, or persisted, and gas and nonce are not populated: the transaction is evaluated as submitted.\nEach unmet criterion (`observed`) and each matched-rule criterion (`observations`) can include the value observed in the request, with messages and decoded arguments returned up to their documented size limits.\nRate-limiting criteria are read but not consumed. `netUSDChange` criteria run transaction simulation, and pass successfully on testnets, as in the real operation. The result is a snapshot: policies, rate-limit counters, or chain state may change before a real call.\nA policy rejection returns `200` with `action: reject`; this endpoint never returns `policy_violation`. A criterion that cannot be evaluated for this  input returns `422`.",
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Policy simulation result.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicySimulationResultSchema)),
              examples: {
                rule_rejected: {
                  value: {
                    action: 'reject',
                    reason: 'rule_rejected',
                    matchedRule: {
                      policy: {
                        id: '123e4567-e89b-12d3-a456-426614174000',
                        scope: 'project',
                        updatedAt: '2026-09-01T12:00:00Z',
                      },
                      ruleIndex: 1,
                      rule: {
                        action: 'reject',
                        operation: 'signEvmTransaction',
                        criteria: [
                          { type: 'ethValue', ethValue: '1000000000000000000', operator: '>' },
                        ],
                      },
                      observations: [{ type: 'ethValue', ethValue: '2500000000000000000' }],
                    },
                    unmatchedRules: [
                      {
                        policy: {
                          id: '123e4567-e89b-12d3-a456-426614174000',
                          scope: 'project',
                          updatedAt: '2026-09-01T12:00:00Z',
                        },
                        ruleIndex: 0,
                        criterionIndex: 1,
                        criterion: {
                          type: 'evmAddress',
                          addresses: ['0x000000000000000000000000000000000000dEaD'],
                          operator: 'in',
                        },
                        observed: {
                          type: 'evmAddress',
                          address: '0x1234567890123456789012345678901234567890',
                        },
                      },
                    ],
                    evaluatedPolicies: [
                      {
                        id: '123e4567-e89b-12d3-a456-426614174000',
                        scope: 'project',
                        updatedAt: '2026-09-01T12:00:00Z',
                      },
                    ],
                  },
                },
                no_rule_matched: {
                  value: {
                    action: 'reject',
                    reason: 'no_rule_matched',
                    unmatchedRules: [
                      {
                        policy: {
                          id: '123e4567-e89b-12d3-a456-426614174000',
                          scope: 'project',
                          updatedAt: '2026-09-01T12:00:00Z',
                        },
                        ruleIndex: 0,
                        criterionIndex: 0,
                        criterion: { type: 'ethValue', ethValue: '1000', operator: '<=' },
                        observed: { type: 'ethValue', ethValue: '1000000000000000' },
                      },
                      {
                        policy: {
                          id: '223e4567-e89b-12d3-a456-426614174000',
                          scope: 'account',
                          updatedAt: '2026-09-02T12:00:00Z',
                        },
                        ruleIndex: 2,
                        criterionIndex: 1,
                        criterion: { type: 'evmNetwork', networks: ['base'], operator: 'in' },
                        observed: { type: 'evmNetwork', network: 'base-sepolia', chainId: 84532 },
                      },
                    ],
                    evaluatedPolicies: [
                      {
                        id: '123e4567-e89b-12d3-a456-426614174000',
                        scope: 'project',
                        updatedAt: '2026-09-01T12:00:00Z',
                      },
                      {
                        id: '223e4567-e89b-12d3-a456-426614174000',
                        scope: 'account',
                        updatedAt: '2026-09-02T12:00:00Z',
                      },
                    ],
                  },
                },
                rule_accepted: {
                  value: {
                    action: 'accept',
                    reason: 'rule_accepted',
                    matchedRule: {
                      policy: {
                        id: '123e4567-e89b-12d3-a456-426614174000',
                        scope: 'project',
                        updatedAt: '2026-09-01T12:00:00Z',
                      },
                      ruleIndex: 0,
                      rule: { action: 'accept', operation: 'signEvmHash', criteria: [] },
                      observations: [],
                    },
                    unmatchedRules: [],
                    evaluatedPolicies: [
                      {
                        id: '123e4567-e89b-12d3-a456-426614174000',
                        scope: 'project',
                        updatedAt: '2026-09-01T12:00:00Z',
                      },
                    ],
                  },
                },
                rate_limit_exceeded: {
                  summary:
                    'An ACCEPT rule is unmatched because its rateLimiting criterion exceeds maxCount.',
                  value: {
                    action: 'reject',
                    reason: 'no_rule_matched',
                    unmatchedRules: [
                      {
                        policy: {
                          id: '123e4567-e89b-12d3-a456-426614174000',
                          scope: 'project',
                          updatedAt: '2026-09-01T12:00:00Z',
                        },
                        ruleIndex: 0,
                        criterionIndex: 0,
                        criterion: { type: 'rateLimiting', window: '24h', maxCount: 10 },
                        observed: {
                          type: 'rateLimiting',
                          scope: 'project',
                          usage: { type: 'count', windowCount: 10, pendingCount: 0 },
                        },
                      },
                    ],
                    evaluatedPolicies: [
                      {
                        id: '123e4567-e89b-12d3-a456-426614174000',
                        scope: 'project',
                        updatedAt: '2026-09-01T12:00:00Z',
                      },
                    ],
                  },
                },
                no_rule_for_operation: {
                  value: {
                    action: 'accept',
                    reason: 'no_rule_for_operation',
                    unmatchedRules: [],
                    evaluatedPolicies: [
                      {
                        id: '123e4567-e89b-12d3-a456-426614174000',
                        scope: 'project',
                        updatedAt: '2026-09-01T12:00:00Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid simulation request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'An operation and its required inputs must be provided.',
                  },
                },
                malformed_transaction: {
                  value: {
                    errorType: 'malformed_transaction',
                    errorMessage: 'Malformed unsigned transaction.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Account, end user, or prepared user operation not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Account with the given address not found.',
                  },
                },
                end_user_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'End user not found.' },
                },
                user_operation_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'User operation not found.' },
                },
              },
            },
          },
        },
        '422': {
          description:
            'A criterion could not be evaluated for this input, so the real operation would fail closed.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                transaction_simulation_failed: {
                  value: {
                    errorType: 'transaction_simulation_failed',
                    errorMessage:
                      'Transaction simulation failed while evaluating the netUSDChange criterion at /rules/0/criteria/0 of policy 123e4567-e89b-12d3-a456-426614174000.',
                  },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(SimulatePoliciesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/policy-engine/policies/:policyId',
    describeRoute({
      summary: 'Get policy by ID',
      description: 'Get a policy by its ID.',
      operationId: 'getPolicyById',
      tags: ['Policy Engine'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved policy.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PolicySchema)) },
          },
        },
        '404': {
          description: 'Policy not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: { value: { errorType: 'not_found', errorMessage: 'Policy not found.' } },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Update policy',
      description:
        'Updates a policy by its ID. This will have the effect of applying the updated policy to all accounts that are currently using it.',
      operationId: 'updatePolicy',
      tags: ['Policy Engine'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully updated policy.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PolicySchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Policy name must be between 1 and 50 characters.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Policy not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: { value: { errorType: 'not_found', errorMessage: 'Policy not found.' } },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Delete policy',
      description:
        'Delete a policy by its ID. This will have the effect of removing the policy from all accounts that are currently using it.',
      operationId: 'deletePolicy',
      tags: ['Policy Engine'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '204': { description: 'Successfully deleted policy.' },
        '400': {
          description: 'Unable to delete policy.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'policy_in_use', errorMessage: 'Policy in use.' },
                },
              },
            },
          },
        },
        '404': {
          description: 'Policy not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: { value: { errorType: 'not_found', errorMessage: 'Policy not found.' } },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Pause policy',
      description:
        'Pause a policy so it is skipped during evaluation as if it were not attached. The policy keeps its ID, scope, and rules. If already paused, this returns the policy with the original pausedAt and replaces resumeAt with the requested time, or clears resumeAt if no time is supplied.',
      operationId: 'pausePolicy',
      tags: ['Policy Engine'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully paused policy.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicySchema)),
              examples: {
                paused: {
                  value: {
                    id: '123e4567-e89b-12d3-a456-426614174000',
                    description: 'Default policy.',
                    scope: 'project',
                    status: 'paused',
                    pausedAt: '2026-09-29T12:00:00Z',
                    resumeAt: '2026-09-30T12:00:00Z',
                    rules: [
                      {
                        action: 'accept',
                        operation: 'signEvmTransaction',
                        criteria: [
                          { type: 'ethValue', ethValue: '1000000000000000000', operator: '<=' },
                        ],
                      },
                    ],
                    createdAt: '2026-09-25T12:00:00Z',
                    updatedAt: '2026-09-29T12:00:00Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid pause request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_resume_at: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'resumeAt must be in the future and at most 30 days out.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Policy not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: { value: { errorType: 'not_found', errorMessage: 'Policy not found.' } },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    validator('json', Schema.toStandardSchemaV1(PausePolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/policy-engine/policies/:policyId/resume',
    describeRoute({
      summary: 'Resume policy',
      description:
        'Resume a paused policy so its existing ID, scope, and rules are immediately enforced again. Resuming an active policy returns it unchanged.',
      operationId: 'resumePolicy',
      tags: ['Policy Engine'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully resumed policy.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicySchema)),
              examples: {
                active: {
                  value: {
                    id: '123e4567-e89b-12d3-a456-426614174000',
                    description: 'Default policy.',
                    scope: 'project',
                    status: 'active',
                    rules: [
                      {
                        action: 'accept',
                        operation: 'signEvmTransaction',
                        criteria: [
                          { type: 'ethValue', ethValue: '1000000000000000000', operator: '<=' },
                        ],
                      },
                    ],
                    createdAt: '2026-09-25T12:00:00Z',
                    updatedAt: '2026-09-29T12:00:00Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid resume request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_policy_id: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'policyId must be a valid UUID.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Policy not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: { value: { errorType: 'not_found', errorMessage: 'Policy not found.' } },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      summary: 'List Solana accounts',
      description:
        'Lists the Solana accounts belonging to the developer.\nThe response is paginated, and by default, returns 20 accounts per page.\n\nIf a name is provided, the response will contain only the account with that name.',
      operationId: 'listSolanaAccounts',
      tags: ['Solana Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed Solana accounts.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      accounts: Schema.Array(SolanaAccountSchema).annotate({
                        description: 'The list of Solana accounts.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create Solana account',
      description: 'Creates a new Solana account.',
      operationId: 'createSolanaAccount',
      tags: ['Solana Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully created Solana account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SolanaAccountSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Project has no secret. Please register a secret with the project.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '409': {
          description: 'Resource already exists.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                already_exists: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage: 'Solana account with the given name already exists.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get Solana account by address',
      description: 'Gets a Solana account by its address.',
      operationId: 'getSolanaAccount',
      tags: ['Solana Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully got Solana account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SolanaAccountSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'request body has an error: doesn\'t match schema: Error at "address": string doesn\'t match the regular expression "^[1-9A-HJ-NP-Za-km-z]{32,44}$".',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Solana account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Update Solana account',
      description:
        "Updates an existing Solana account. Use this to update the account's name or account-level policy.",
      operationId: 'updateSolanaAccount',
      tags: ['Solana Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully updated Solana account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SolanaAccountSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'request body has an error: doesn\'t match schema: Error at "name": string doesn\'t match the regular expression  "^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$".',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Solana account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Solana account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get Solana account by name',
      description: 'Gets a Solana account by its name.',
      operationId: 'getSolanaAccountByName',
      tags: ['Solana Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully got Solana account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SolanaAccountSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'error: parameter "name" must be a string.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Solana account with the given name not found.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/solana/accounts/import',
    describeRoute({
      summary: 'Import Solana account',
      description:
        "Import an existing Solana account into the developer's CDP Project. This API should be called from the [CDP SDK](https://github.com/coinbase/cdp-sdk) to ensure that the associated private key is properly encrypted.",
      operationId: 'importSolanaAccount',
      tags: ['Solana Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully imported Solana account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SolanaAccountSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The encrypted private key is invalid.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '409': {
          description: 'Resource already exists.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                already_exists: {
                  value: {
                    errorType: 'already_exists',
                    errorMessage: 'Solana account with the given address already exists.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Export Solana account',
      description:
        "Export an existing Solana account's private key. It is important to store the private key in a secure place after it's exported.",
      operationId: 'exportSolanaAccount',
      tags: ['Solana Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully exported Solana account.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    encryptedPrivateKey: Schema.String.annotate({
                      description:
                        'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
                      jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Solana account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Solana account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Export Solana account by name',
      description:
        "Export an existing Solana account's private key by its name. It is important to store the private key in a secure place after it's exported.",
      operationId: 'exportSolanaAccountByName',
      tags: ['Solana Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully exported Solana account.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    encryptedPrivateKey: Schema.String.annotate({
                      description:
                        'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
                      jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'error: parameter "name" must be a string.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Solana account with the given name not found.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Sign transaction',
      description:
        'Signs a transaction with the given Solana account.\nThe unsigned transaction should be serialized into a byte array and then encoded as base64.\n\n**Transaction types**\n\nThe following transaction types are supported:\n* [Legacy transactions](https://solana-labs.github.io/solana-web3.js/classes/Transaction.html)\n* [Versioned transactions](https://solana-labs.github.io/solana-web3.js/classes/VersionedTransaction.html)\n\nThe developer is responsible for ensuring that the unsigned transaction is valid, as the API will not validate the transaction.',
      operationId: 'signSolanaTransaction',
      tags: ['Solana Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed transaction.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    signedTransaction: Schema.String.annotate({
                      description: 'The base64 encoded signed transaction.',
                      jsonSchemaExamples: [
                        'AQACAdSOvpk0UJXs/rQRXYKSI9hcR0bkGp24qGv6t0/M1XjcQpHf6AHwLcPjEtKQI7p/U0Zo98lnJ5/PZMfVq/0BAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                malformed_transaction: {
                  value: {
                    errorType: 'malformed_transaction',
                    errorMessage: 'Malformed unsigned transaction.',
                  },
                },
                network_required_for_address_lookup_tables: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'network is required to sign transactions that reference address lookup tables.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '403': {
          description: 'Access to resource forbidden.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'Unable to sign transaction for this address.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Solana account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Solana account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Sign message',
      description:
        "Signs an arbitrary message with the given Solana account.\n\n**WARNING:** Never sign a message that you didn't generate, as it can be an arbitrary transaction. For example, it might send all of your funds to an attacker.",
      operationId: 'signSolanaMessage',
      tags: ['Solana Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed message.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    signature: Schema.String.annotate({
                      description: 'The signature of the message, as a base58 encoded string.',
                      jsonSchemaExamples: [
                        '4YecmNqVT9QFqzuSvE9Zih3toZzNAijjXpj8xupgcC6E4VzwzFjuZBk5P99yz9JQaLRLm1K4L4FpMjxByFxQBe2h',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_base64: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Unable to decode message as base64: illegal base64 data at input byte 3',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '404': {
          description: 'Solana account not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Solana account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '409': AlreadyExistsErrorResponse,
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        }),
      ),
    ),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Send Solana transaction',
      description:
        'Signs and sends a single Solana transaction using multiple Solana accounts. The transaction may contain contain several instructions, each of which may require signatures from different account keys.\n\nThe transaction should be serialized into a byte array and base64 encoded. The API handles recent blockhash management and fee estimation, leaving the developer to provide only the minimal set of fields necessary to send the transaction.\n\n**Transaction types**\n\nThe following transaction types are supported:\n* [Legacy transactions](https://solana.com/developers/guides/advanced/versions#current-transaction-versions)\n* [Versioned transactions](https://solana.com/developers/guides/advanced/versions)\n\n**Instruction Batching**\n\nTo batch multiple operations, include multiple instructions within a single transaction. All instructions within a transaction are executed atomically - if any instruction fails, the entire transaction fails and is rolled back.\n\n**Network Support**\n\nThe following Solana networks are supported:\n* `solana` - Solana Mainnet\n* `solana-devnet` - Solana Devnet\n\nThe developer is responsible for ensuring that the unsigned transaction is valid, as the API will not validate the transaction.',
      operationId: 'sendSolanaTransaction',
      tags: ['Solana Accounts'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully signed and sent transaction.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    transactionSignature: Schema.String.annotate({
                      description: 'The base58 encoded transaction signature.',
                      jsonSchemaExamples: [
                        '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                malformed_transaction: {
                  value: {
                    errorType: 'malformed_transaction',
                    errorMessage: 'Malformed unsigned transaction.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  value: {
                    errorType: 'unauthorized',
                    errorMessage: 'Wallet authentication error.',
                  },
                },
              },
            },
          },
        },
        '402': PaymentMethodRequiredErrorResponse,
        '403': {
          description: 'Access to resource forbidden.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'Unable to sign transaction for this address.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Solana account with the given address not found.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Request funds on Solana devnet',
      description:
        'Request funds from the CDP Faucet on Solana devnet.\n\nFaucets are available for SOL, USDC, and CBTUSD.\n\nTo prevent abuse, we enforce rate limits within a rolling 24-hour window to control the amount of funds that can be requested.\nThese limits are applied at both the CDP Project level and the blockchain address level.\nA single blockchain address cannot exceed the specified limits, even if multiple users submit requests to the same address.\n\n| Token  | Amount per Faucet Request |Rolling 24-hour window Rate Limits|\n|:-----: |:-------------------------:|:--------------------------------:|\n| SOL    | 0.00125 SOL               | 0.0125 SOL                       |\n| USDC   | 1 USDC                    | 10 USDC                          |\n| CBTUSD | 1 CBTUSD                  | 10 CBTUSD                        |\n',
      operationId: 'requestSolanaFaucet',
      tags: ['Faucets'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully requested funds.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    transactionSignature: Schema.String.annotate({
                      description:
                        'The signature identifying the transaction that requested the funds.',
                      jsonSchemaExamples: [
                        '4dje1d24iG2FfxwxTJJt8VSTtYXNc6AAuJwngtL97TJSqqPD3pgRZ7uh4szoU6WDrKyFTBgaswkDrCr7BqWjQqqK',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_address_format: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'request body has an error: doesn\'t match schema: Error at "address": string doesn\'t match the regular expression "^[1-9A-HJ-NP-Za-km-z]{32,44}$".',
                  },
                },
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Unable to request faucet funds for this address.',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Access to resource forbidden.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'Unable to request faucet funds for this address.',
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                faucet_limit_exceeded: {
                  value: {
                    errorType: 'faucet_limit_exceeded',
                    errorMessage: 'Faucet limit reached for this address. Please try again later.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List Solana token balances',
      description:
        'Lists the token balances of a Solana address on a given network. The balances include SPL tokens and the native SOL token. The response is paginated, and by default, returns 20 balances per page.\n\n**Note:** This endpoint is still under development and does not yet provide strong availability or freshness guarantees. Freshness and availability of new token balances will improve over the coming weeks.',
      operationId: 'listSolanaTokenBalances',
      tags: ['Solana Token Balances'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed token balances.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      balances: Schema.Array(SolanaTokenBalanceSchema).annotate({
                        description: 'The list of Solana token balances.',
                        jsonSchemaExamples: [
                          [
                            {
                              amount: { amount: '1250000000', decimals: 9 },
                              token: {
                                symbol: 'SOL',
                                name: 'Solana',
                                mintAddress: 'So11111111111111111111111111111111111111111',
                              },
                            },
                            {
                              amount: { amount: '123456000', decimals: 6 },
                              token: {
                                symbol: 'USDC',
                                name: 'USD Coin',
                                mintAddress: '4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU',
                              },
                            },
                          ],
                        ],
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'string doesn\'t match the regular expression "^[1-9A-HJ-NP-Za-km-z]{32,44}$".',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      'Address not found, or no balances found for the given address on this chain.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          network: ListSolanaTokenBalancesNetworkSchema,
        }),
      ),
    ),
    validator(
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
    describeRoute({
      operationId: 'runSQLQuery',
      summary: 'Run SQL Query',
      description:
        'Run a read-only SQL query against indexed blockchain data including transactions, events, and decoded logs.\n\nThis endpoint provides direct SQL access to comprehensive blockchain data across supported networks.\n\nQueries are executed against optimized data structures for high-performance analytics.\n\n### Allowed Queries\n\n  - Standard SQL syntax (CoinbaSeQL dialect, based on ClickHouse dialect)\n  - Read-only queries (SELECT statements)\n  - No DDL or DML operations\n  - Query that follow limits (defined below)\n\n### Supported Networks\n\n  - Base Mainnet: `base`\n  - Base Sepolia: `base_sepolia`\n  - Solana Mainnet: `solana`\n  - Hyperevm Mainnet: `hyperevm`\n\n### Supported Tables\n\nThe below tables are supported for `base` and `base_sepolia` networks.\n\n  | Table | Description |\n  | --- | --- |\n  | `<network>.events` | Decoded event logs with parameters, event signature, topics, and more. |\n  | `<network>.transactions` | Transaction data including hash, block number, and gas usage. |\n  | `<network>.blocks` | Block information. |\n  | `<network>.encoded_logs` | Encoded log data for event logs that cannot be decoded by our event decoder (ex: log0 opcode). |\n  | `<network>.decoded_user_operations` | Decoded user operations data including hash, block number, gas usage, builder codes, entrypoint version, and more. |\n  | `<network>.transaction_attributions` | Information about the attributions of a transaction to a builder and associated builder codes. |\n\n  Following the above, the valid tables on Base Mainnet are `base.events`, `base.transactions`, `base.blocks`, `base.encoded_logs`, `base.decoded_user_operations`, and `base.transaction_attributions`.\n\nSeparately, there is a limited set of tables supported for `solana` and `hyperevm` networks:\n\n  | Table | Description |\n  | --- | --- |\n  | `solana.instructions` | Solana instruction call data including program ID, instruction data, and more. Currently supports just Token2022 and SPL Token programs. |\n  | `hyperevm.events` | Hyperevm decoded event logs with parameters, event signature, topics, and more. Currently supports just B20 events. |\n\n### Query Limits\n\n  - Maximum result set: 50,000 rows\n  - Maximum query length: 10,000 characters\n  - Maximum on-disk data to read: 100GB\n  - Maximum memory usage: 15GB\n  - Query timeout: 30 seconds\n  - Maximum JOINs: 12\n\n### Query Caching\n\nBy default, each query result is returned from cache so long as the result is from an identical query and less than 750ms old. This freshness tolerance can be modified upwards, to a maximum of 900000ms (i.e. 900s, 15m).\nThis can be helpful for users who wish to reduce expensive calls to the SQL API by reusing cached results.\n',
      tags: ['SQL API'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Query run successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OnchainDataResultSchema)),
            },
          },
        },
        '400': InvalidSQLQueryErrorResponse,
        '401': UnauthorizedErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '408': {
          description: 'Query timeout.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                query_timeout: {
                  value: {
                    errorType: 'timed_out',
                    errorMessage:
                      'Query execution was cut off by the server. Please try again with a more efficient query.',
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Too many requests. Please try again later.',
                  },
                },
              },
            },
          },
        },
        '499': ClientClosedRequestErrorResponse,
        '500': InternalServerErrorResponse,
        '504': TimedOutErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OnchainDataQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/query/grammar',
    describeRoute({
      operationId: 'getSQLGrammar',
      summary: 'Get SQL grammar',
      description:
        'Retrieve the SQL grammar for the SQL API.\n\nThe SQL queries that are supported by the SQL API are defined in ANTLR4 grammar which is evaluated by server before executing the query. This ensures the safety and soundness of the SQL query before execution.\n\nThis endpoint returns the ANTLR4 grammar that is used to evaluate the SQL queries so that developers can understand the SQL API and build SQL queries with high confidence and correctness.\n\nLLMs interact well with ANTLR4 grammar. You can feed the grammar directly into the LLMs to help generate SQL queries.\n',
      tags: ['SQL API'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'SQL grammar retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    description: 'The ANTLR4 grammar for the SQL API.',
                    jsonSchemaExamples: [
                      'grammar SqlQuery; query: cteClause? unionStatement SEMICOLON? EOF;',
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '429': {
          description: 'Rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Too many requests. Please try again later.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '504': TimedOutErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/query/schema',
    describeRoute({
      operationId: 'getSQLSchema',
      summary: 'Get schema details',
      description:
        "Retrieve the schema information for the available tables in the SQL API's indexed data.\n\nThis includes table names, column definitions, data types, and indexed fields.\n",
      tags: ['SQL API'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Schema information retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OnchainDataSchemaResponseSchema)),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'listTokensForAccount',
      summary: 'List token addresses for account',
      description:
        'Retrieve all ERC-20 token contract addresses that an account has ever received tokens from.\nAnalyzes transaction history to discover token interactions.\n',
      tags: ['Onchain Data'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Token addresses retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTokenAddressesResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid account address format.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_address: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      "Invalid account address format. Address must be 40 hex characters prefixed with '0x'.",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '429': {
          description: 'Rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Too many requests. Please try again later.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List EVM token balances',
      description:
        'Lists the token balances of an EVM address on a given network. The balances include ERC-20 tokens and the native gas token (usually ETH). The response is paginated, and by default, returns 20 balances per page.\n\nCalls to the `base` and `base-sepolia` networks offer:\n  * 99.5% < 2 second freshness from chain tip for new tokens on an address.\n  * 99.5% < 2 second freshness from chain tip for balance data.\n\nCalls to the `ethereum` network offer:\n  * 99% < 30 second freshness from chain tip for new tokens on an address.\n  * 99% < 2 second freshness from chain tip for balance data.',
      operationId: 'listDataTokenBalances',
      tags: ['Onchain Data'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed token balances.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      balances: Schema.Array(TokenBalanceSchema).annotate({
                        description: 'The list of EVM token balances.',
                        jsonSchemaExamples: [
                          [
                            {
                              amount: { amount: '1250000000000000000', decimals: 18 },
                              token: {
                                network: 'base',
                                symbol: 'ETH',
                                name: 'ether',
                                contractAddress: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
                              },
                            },
                            {
                              amount: { amount: '123456', decimals: 6 },
                              token: {
                                network: 'base',
                                symbol: 'USDC',
                                name: 'USD Coin',
                                contractAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                              },
                            },
                          ],
                        ],
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'string doesn\'t match the regular expression "^0x[0-9a-fA-F]{40}$".',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      'Address not found, or no balances found for the given address on this chain.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          network: ListEvmTokenBalancesNetworkSchema,
        }),
      ),
    ),
    validator(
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
    describeRoute({
      operationId: 'listWebhookSubscriptions',
      summary: 'List webhook subscriptions',
      description:
        'Retrieve a paginated list of webhook subscriptions for the authenticated project.\nReturns subscriptions for all CDP product events (onchain, onramp/offramp, wallet, etc.)\nin descending order by creation time.\n\n### Use Cases\n- Monitor all active webhook subscriptions across CDP products\n- Audit webhook configurations\n- Manage subscription lifecycle\n',
      tags: ['Webhooks'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Webhook subscriptions retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionListResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters.',
          'x-error-types': ['invalid_request'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: { errorType: 'invalid_request', errorMessage: 'Invalid request.' },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '429': {
          description: 'Rate limit exceeded.',
          'x-error-types': ['rate_limit_exceeded'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Rate limit exceeded. Please try again in a few seconds.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'createWebhookSubscription',
      summary: 'Create webhook subscription',
      description:
        'Subscribe to real-time events across CDP products. A webhook subscription provides a `targetURL` and other relevant endpoint configuration to enable receiving webhooks when events occur.\n\nAn entity can have up to 100 webhook subscriptions. Once this limit is reached, new webhook subscription creation requests return a `400` error with `errorType: subscription_limit_exceeded`.\n\n### Webhook Signature Verification\n\nAll webhooks include an HMAC-SHA256 signed header for security. The signature is signed with the secret that is returned in the `secret` field when creating a subscription.\n\nDo not lose the secret, as you will not be able to recreate it. If you lose the secret, you will need to create a new subscription.\n\nSee the [verification guide](https://docs.cdp.coinbase.com/onramp-&-offramp/webhooks#webhook-signature-verification) for implementation details.\n',
      tags: ['Webhooks'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Webhook subscription created successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid subscription configuration.',
          'x-error-types': [
            'invalid_webhook_url',
            'invalid_webhook_headers',
            'incompatible_event_types',
            'subscription_limit_exceeded',
            'invalid_request',
          ],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_webhook_url: {
                  value: {
                    errorType: 'invalid_webhook_url',
                    errorMessage: 'Webhook URL validation failed.',
                  },
                },
                invalid_webhook_headers: {
                  value: {
                    errorType: 'invalid_webhook_headers',
                    errorMessage: 'header "Cookie" is not allowed',
                  },
                },
                incompatible_event_types: {
                  value: {
                    errorType: 'incompatible_event_types',
                    errorMessage:
                      'Cannot mix event types. Please create separate subscriptions for these event types.',
                  },
                },
                subscription_limit_exceeded: {
                  value: {
                    errorType: 'subscription_limit_exceeded',
                    errorMessage:
                      'Maximum subscription limit reached (100 subscriptions per project). Please delete unused subscriptions before creating new ones.',
                  },
                },
                empty_event_types: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'At least one event type is required. See available types: https://docs.cdp.coinbase.com/api-reference/v2/rest-api/webhooks/create-webhook-subscription',
                  },
                },
                labels_required: {
                  value: { errorType: 'invalid_request', errorMessage: "'labels' is required." },
                },
                required_label: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels.contract_address' is required.",
                  },
                },
                unsupported_label_value: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels.network' contains an unsupported value.",
                  },
                },
                unsupported_label: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels.unknown' is not supported.",
                  },
                },
                too_many_labels: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels' accepts at most 20 properties.",
                  },
                },
                labels_schema_mismatch: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels' must match one of the allowed schemas.",
                  },
                },
                invalid_label_format: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels.wallet_addresses' has an invalid format.",
                  },
                },
                label_too_long: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels.wallet_addresses' must contain at most 4299 characters.",
                  },
                },
                labels_not_allowed: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'request body does not satisfy the allowed schema.',
                  },
                },
                unsupported_event_type: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'eventTypes.0' contains an unsupported value.",
                  },
                },
                invalid_metadata_key: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'metadata' contains an invalid property name.",
                  },
                },
                metadata_value_too_short: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'metadata.key' must contain at least 1 character.",
                  },
                },
                metadata_value_too_long: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'metadata.key' must contain at most 50 characters.",
                  },
                },
                too_many_metadata_entries: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'metadata' accepts at most 10 properties.",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '429': {
          description: 'Rate limit exceeded.',
          'x-error-types': ['rate_limit_exceeded'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Rate limit exceeded. Please try again in a few seconds.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebhookSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'getWebhookSubscription',
      summary: 'Get webhook subscription',
      description:
        'Retrieve detailed information about a specific webhook subscription including\nconfiguration, status, creation timestamp, and webhook signature secret.\n\n### Response Includes\n- Subscription configuration and filters\n- Target URL and custom headers\n- Webhook signature secret for verification\n- Creation timestamp and status\n',
      tags: ['Webhooks'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Webhook subscription details retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionResponseSchema)),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Webhook subscription not found.',
          'x-error-types': ['not_found'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                subscription_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      'Webhook subscription not found: 123e4567-e89b-12d3-a456-426614174000',
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Rate limit exceeded.',
          'x-error-types': ['rate_limit_exceeded'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Rate limit exceeded. Please try again in a few seconds.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'updateWebhookSubscription',
      summary: 'Update webhook subscription',
      description:
        "Update an existing webhook subscription's configuration including\nevent types, target URL, filtering criteria, and enabled status.\nAll required fields must be provided, even if they are not being changed.\n\n### Common Updates\n- Change target URL or headers\n- Add/remove event type filters\n- Update multi-label filtering criteria\n- Enable/disable subscription\n",
      tags: ['Webhooks'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Webhook subscription updated successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid subscription update configuration.',
          'x-error-types': [
            'invalid_webhook_url',
            'invalid_webhook_headers',
            'incompatible_event_types',
            'invalid_request',
          ],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_webhook_url: {
                  value: {
                    errorType: 'invalid_webhook_url',
                    errorMessage: 'Webhook URL validation failed.',
                  },
                },
                invalid_webhook_headers: {
                  value: {
                    errorType: 'invalid_webhook_headers',
                    errorMessage: 'header "Cookie" is not allowed',
                  },
                },
                incompatible_event_types: {
                  value: {
                    errorType: 'incompatible_event_types',
                    errorMessage:
                      'Cannot mix event types. Please create separate subscriptions for these event types.',
                  },
                },
                empty_event_types: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'At least one event type is required. See available types: https://docs.cdp.coinbase.com/api-reference/v2/rest-api/webhooks/create-webhook-subscription',
                  },
                },
                labels_required: {
                  value: { errorType: 'invalid_request', errorMessage: "'labels' is required." },
                },
                required_label: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels.contract_address' is required.",
                  },
                },
                unsupported_label_value: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels.network' contains an unsupported value.",
                  },
                },
                unsupported_label: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels.unknown' is not supported.",
                  },
                },
                too_many_labels: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels' accepts at most 20 properties.",
                  },
                },
                labels_schema_mismatch: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels' must match one of the allowed schemas.",
                  },
                },
                invalid_label_format: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels.wallet_addresses' has an invalid format.",
                  },
                },
                label_too_long: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'labels.wallet_addresses' must contain at most 4299 characters.",
                  },
                },
                labels_not_allowed: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'request body does not satisfy the allowed schema.',
                  },
                },
                unsupported_event_type: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'eventTypes.0' contains an unsupported value.",
                  },
                },
                invalid_metadata_key: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'metadata' contains an invalid property name.",
                  },
                },
                metadata_value_too_short: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'metadata.key' must contain at least 1 character.",
                  },
                },
                metadata_value_too_long: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'metadata.key' must contain at most 50 characters.",
                  },
                },
                too_many_metadata_entries: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: "'metadata' accepts at most 10 properties.",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Webhook subscription not found.',
          'x-error-types': ['not_found'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                subscription_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      'Webhook subscription not found: 123e4567-e89b-12d3-a456-426614174000',
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Rate limit exceeded.',
          'x-error-types': ['rate_limit_exceeded'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Rate limit exceeded. Please try again in a few seconds.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(WebhookSubscriptionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'deleteWebhookSubscription',
      summary: 'Delete webhook subscription',
      description:
        'Permanently delete a webhook subscription and stop all event deliveries.\nThis action cannot be undone.\n\n### Important Notes\n- All webhook deliveries will cease immediately\n- Subscription cannot be recovered after deletion\n- Consider disabling instead of deleting for temporary pauses\n',
      tags: ['Webhooks'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '204': { description: 'Webhook subscription deleted successfully.' },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Webhook subscription not found.',
          'x-error-types': ['not_found'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                subscription_not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Resource not found.' },
                },
              },
            },
          },
        },
        '429': {
          description: 'Rate limit exceeded.',
          'x-error-types': ['rate_limit_exceeded'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Rate limit exceeded. Please try again in a few seconds.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'listWebhookSubscriptionEvents',
      summary: 'List webhook subscription events',
      deprecated: true,
      description:
        '**Deprecation Notice:** This endpoint is deprecated in favor of `GET /v2/data/webhooks/subscriptions/{subscriptionId}/matches`.\nUse `GET /v2/data/webhooks/subscriptions/{subscriptionId}/matches` for a richer history of events delivered to a webhook subscription.\n\nRetrieve webhook event delivery attempts for a specific subscription.\nReturns event deliveries in descending order by creation time (newest first),\nincluding delivery status, retry count, and response details.\n\n### Use Cases\n- Debug webhook delivery failures and inspect response codes\n- Monitor delivery status and retry counts\n- Audit event delivery history for a subscription\n- Verify that expected events were sent to webhook URLs\n\n### Filtering\nUse optional query parameters to narrow results:\n- `eventId` — find a specific event by ID\n- `minCreatedAt` / `maxCreatedAt` — filter by time range\n- `eventTypeNames` — filter by event type (comma-separated)\n\n**Note:** Results are limited to the 50 most recent events (newest first). No pagination is supported.\n',
      tags: ['Webhooks'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Webhook events retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookEventListResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters.',
          'x-error-types': ['invalid_request'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: { errorType: 'invalid_request', errorMessage: 'Invalid request.' },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Webhook subscription not found.',
          'x-error-types': ['not_found'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                subscription_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      'Webhook subscription not found: 123e4567-e89b-12d3-a456-426614174000',
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Rate limit exceeded.',
          'x-error-types': ['rate_limit_exceeded'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: {
                    errorType: 'rate_limit_exceeded',
                    errorMessage: 'Rate limit exceeded. Please try again in a few seconds.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'listWebhookSubscriptionMatches',
      summary: 'List webhook subscription matched events',
      description:
        "Retrieve webhook events that match the `subscriptionId` specified.\n\nReturns matches in descending order by creation time (newest first), including delivery status, retry count, next attempt time, and response details.\n\nOnly matched events are returned. Matched events are events that **both**:\n  * Have the same `eventType` as defined in the subscription's list of `eventTypes`.\n  * Match all `labels` defined in the subscription's `labels`.\n\nIf an event didn't match the subscription's `labels` or `eventTypes`, it will not be returned by this endpoint.\n\n### Use Cases\n\n- View all events for a subscription to inspect subscription health\n- Confirm that a `target` URL received all matched events successfully\n\nUse `eventId` to find all matches for a specific event, including replays.\n\nUse `status` to return only matches in a given delivery state, such as `retrying` matches that need attention.\n\nUse `pageSize` to control the number of matched events returned and `pageToken` to retrieve subsequent pages.\n",
      tags: ['Webhooks'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Webhook events retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookMatchListResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters.',
          'x-error-types': ['invalid_request'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_event_id: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: '`eventId` must be a valid UUID.',
                  },
                },
                invalid_min_created_at: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'minCreatedAt must be a valid RFC 3339 timestamp.',
                  },
                },
                invalid_max_created_at: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'maxCreatedAt must be a valid RFC 3339 timestamp.',
                  },
                },
                unknown_event_type_names: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Unknown event type names: invalid.event.type.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Webhook subscription not found.',
          'x-error-types': ['not_found'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                subscription_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Webhook subscription not found.',
                  },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'getWebhookSubscriptionMatch',
      summary: 'Get webhook subscription matched event',
      description:
        'Retrieve a specific webhook matched event for a subscription, including its payload,\ndelivery state, attempt count, and latest delivery attempt details.\n',
      tags: ['Webhooks'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Webhook matched event retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookMatchResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters.',
          'x-error-types': ['invalid_request'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_subscription_id: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: '`subscriptionId` must be a valid UUID.',
                  },
                },
                invalid_match_id: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: '`matchId` must be a valid UUID.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Webhook subscription or matched event not found.',
          'x-error-types': ['not_found'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                subscription_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Webhook subscription not found.',
                  },
                },
                match_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Webhook matched event not found for this subscription.',
                  },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'listWebhookSubscriptionDeliveries',
      summary: 'List webhook subscription deliveries',
      description:
        'Retrieve a paginated list of delivery attempts for a webhook subscription, ordered by `attemptedAt` in descending order (most recent first).\n\nEach delivery represents one attempt to the `target` URL, including its attempt number and outcome.\n\nUse `matchId` to filter attempts for a specific matched event.\n',
      tags: ['Webhooks'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Webhook deliveries retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookDeliveryListResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters.',
          'x-error-types': ['invalid_request'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_subscription_id: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: '`subscriptionId` must be a valid UUID.',
                  },
                },
                invalid_match_id: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: '`matchId` must be a valid UUID.',
                  },
                },
                invalid_page_token: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid page token format.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Webhook subscription not found.',
          'x-error-types': ['not_found'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                subscription_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Webhook subscription not found.',
                  },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'getWebhookSubscriptionDelivery',
      summary: 'Get webhook subscription delivery',
      description:
        'Retrieve a single webhook delivery attempt for a subscription, including its\nevent ID, attempt number, and attempt details.\n',
      tags: ['Webhooks'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Webhook delivery retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookDeliveryResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters.',
          'x-error-types': ['invalid_request'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_subscription_id: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: '`subscriptionId` must be a valid UUID.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Webhook subscription or delivery not found.',
          'x-error-types': ['not_found'],
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                subscription_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Webhook subscription not found.',
                  },
                },
                delivery_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Webhook delivery not found for this subscription.',
                  },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Verify payment',
      description: 'Verify an x402 protocol payment with a specific scheme and network.',
      operationId: 'verifyX402Payment',
      tags: ['x402 Facilitator'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': X402VerifyResponseResponse,
        '400': X402VerifyInvalidErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Settle payment',
      description: 'Settle an x402 protocol payment with a specific scheme and network.',
      operationId: 'settleX402Payment',
      tags: ['x402 Facilitator'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': X402SettleResponseResponse,
        '400': X402SettleErrorResponse,
        '402': PaymentMethodRequiredErrorResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
  .get(
    '/v2/x402/supported',
    describeRoute({
      summary: 'Get supported payment schemes and networks',
      description:
        'Get the supported x402 protocol payment schemes and networks that the facilitator is able to verify and settle payments for.',
      operationId: 'supportedX402PaymentKinds',
      tags: ['x402 Facilitator'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': X402SupportedPaymentKindsResponseResponse,
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/resources',
    describeRoute({
      summary: 'List x402 resources',
      description:
        'Lists all active discovered x402 resources.\nThis endpoint returns resources that have been discovered and cached by the x402 facilitator, including their payment requirements and metadata.\nThe response is paginated, and by default, returns 100 items per page.',
      operationId: 'listX402DiscoveryResources',
      tags: ['x402 Facilitator'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved discovery list.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(X402DiscoveryResourcesResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request parameters.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List merchant discovery info',
      description:
        'Gets x402 merchant discovery information for a given merchant payment address.\nThis endpoint returns all active x402 resources associated with the specified `payTo` address, allowing clients to discover what payment-gated resources a merchant exposes and their corresponding payment requirements.\nIf no active resources are found for the `payTo` address, the endpoint returns an empty `resources` list.\nThe response is paginated, and by default, returns 20 items per page.',
      operationId: 'listX402DiscoveryMerchant',
      tags: ['x402 Facilitator'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved merchant discovery info.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(X402DiscoveryMerchantResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid request. Please check the request parameters.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Search x402 resources',
      description:
        'Searches for active x402 resources using a text query and optional filters.\nSupports both text-based and vector-based search depending on availability. Results are sorted by relevance and quality score.\nLegacy network names (e.g., `base`, `base-sepolia`, `solana`) are automatically normalized to their CAIP-2 equivalents.\nThe response is limited to 20 items per request. If more results exist, `partialResults` will be `true`.',
      operationId: 'searchX402Resources',
      tags: ['x402 Facilitator'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved matching x402 resources.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(X402SearchResourcesResponseSchema)),
              examples: {
                search_results: {
                  value: {
                    x402Version: 2,
                    resources: [
                      {
                        resource: 'https://api.example.com/weather/forecast',
                        description: 'Real-time weather forecast data.',
                        type: 'http',
                        x402Version: 2,
                        lastUpdated: '2024-01-15T10:30:00Z',
                        extensions: {
                          bazaar: { info: { input: { type: 'http', method: 'GET' } }, schema: {} },
                        },
                        accepts: [
                          {
                            scheme: 'exact',
                            network: 'eip155:8453',
                            amount: '1000000',
                            payTo: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
                            asset: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
                            maxTimeoutSeconds: 60,
                          },
                        ],
                        quality: {
                          l30DaysTotalCalls: 42,
                          l30DaysUniquePayers: 15,
                          lastCalledAt: '2024-01-15T10:30:00Z',
                        },
                        curated: true,
                        skillUrl: 'https://skills.cdp.coinbase.com/weather-api/SKILL.md',
                      },
                    ],
                    partialResults: false,
                    searchMethod: 'text',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request parameters.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'limit must be a positive integer.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Handle MCP JSON-RPC request',
      description:
        'Handles JSON-RPC requests for the Model Context Protocol (MCP). Supports MCP methods for discovering x402 payment resources and tools.',
      operationId: 'postX402DiscoveryMcp',
      tags: ['x402 Facilitator'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'MCP response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(X402McpResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid JSON-RPC request. Please check the request format.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(X402McpRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/bundles',
    describeRoute({
      summary: 'List x402 bundles',
      description:
        'Lists the available curated x402 workflow bundles. A bundle is an ordered, named grouping of curated x402 resources that together cover a common agent workflow.\nThe result set is small and server-controlled, so this endpoint is not paginated.',
      operationId: 'listX402Bundles',
      tags: ['x402 Facilitator'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved the available curated bundles.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(X402BundlesResponseSchema)),
              examples: {
                bundles: {
                  value: {
                    bundles: [
                      {
                        slug: 'defi-trading',
                        name: 'DeFi Trading',
                        description:
                          'Endpoints for discovering prices, routing swaps, and settling trades onchain.',
                      },
                      {
                        slug: 'market-data',
                        name: 'Market Data',
                        description: 'Endpoints for real-time and historical market data.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/x402/discovery/bundles/:bundleSlug',
    describeRoute({
      summary: 'Get an x402 bundle',
      description:
        'Gets a single curated x402 workflow bundle by its bundle slug, including the bundle metadata and its ordered member resources joined to their full discovery metadata.',
      operationId: 'getX402Bundle',
      tags: ['x402 Facilitator'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved the bundle and its member resources.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(X402BundleResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Bundle slug must match the required format.',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'No bundle found with the given slug.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'No bundle found with the given slug.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Validate x402 endpoint',
      description:
        "Validates an x402 endpoint's bazaar-discovery configuration by probing the seller's URL live.\nReturns a uniform array of preflight check results (reachable, returns402, hasBazaarExtension, parse) and a simulated facilitator accept/reject decision so sellers and agents can confirm their endpoint is ready to be discovered before going live.\nThis operation is read-only: it performs no payment and does not index the resource.",
      operationId: 'validateX402Resource',
      tags: ['x402 Facilitator'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description: 'Successfully validated the x402 endpoint.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(X402ValidateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'Invalid request. resource is required and must be a valid HTTPS URL.',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        '502': BadGatewayErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(X402ValidateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/verifications',
    describeRoute({
      summary: 'Initiate onramp verification',
      description:
        'Initiates OTP verification by sending a 6-digit code to the user via the specified channel (SMS or email). Returns a `verificationId` that must be passed to the Submit Onramp Verification endpoint along with the OTP code within 10 minutes.\n\n**Access to this API requires allowlisting.** During Onramp Headless API onboarding, contact the Onramp team to enable Onramp-managed verification for your application.',
      operationId: 'initiateOnrampVerification',
      tags: ['Onramp'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully initiated onramp verification.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OnrampVerificationInitiationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid channel or destination.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '422': IdempotencyErrorResponse,
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(InitiateOnrampVerificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/verifications/:verificationId/submit',
    describeRoute({
      summary: 'Submit onramp verification',
      description:
        "Submits the OTP code to complete verification. On success, marks the verification as verified and returns the same `verificationId`. The destination does not need to be re-sent. Onramp uses the value captured at initiation time.\n\nThe returned `verificationId` should be stored on the user's device and passed to the Create Onramp Order endpoint. It is valid for 60 days.\n\n**Access to this API requires allowlisting.** During Onramp Headless API onboarding, contact the Onramp team to enable Onramp-managed verification for your application.",
      operationId: 'submitOnrampVerification',
      tags: ['Onramp'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully completed onramp verification.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OnrampVerificationConfirmationSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: { errorType: 'invalid_request', errorMessage: 'OTP code is required.' },
                },
                verification_code_invalid: {
                  value: {
                    errorType: 'otp_verification_code_invalid',
                    errorMessage: 'The OTP code is incorrect or has expired.',
                  },
                },
                verification_invalid: {
                  value: {
                    errorType: 'otp_verification_invalid',
                    errorMessage:
                      'The verification record is not in a usable state for this operation.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': {
          description: 'Verification not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                verification_not_found: {
                  value: {
                    errorType: 'otp_verification_not_found',
                    errorMessage:
                      'The provided verification ID does not correspond to any verification record.',
                  },
                },
              },
            },
          },
        },
        '422': IdempotencyErrorResponse,
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ verificationId: OnrampVerificationIdSchema })),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(SubmitOnrampVerificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/orders',
    describeRoute({
      summary: 'Create an onramp order',
      description:
        "Create a new Onramp order or get a quote for an Onramp order. Either `paymentAmount` or `purchaseAmount` must be provided.\n\nThis API supports two modes:\n\n**Headless mode (standard)**: returns a seamless Apple Pay or Google Pay button that you integrate directly into your app. Your app collects and verifies the user's contact details before calling this endpoint — `phoneNumber`, `email`, `phoneNumberVerifiedAt`, and `agreementAcceptedAt` are required and enforced server-side.\n\n**Embedded mode**: returns a webview that collects and verifies the user's contact and identity information, then shows the payment screen. Omit both `phoneNumber` and `email` from the request to select this mode. Embedded mode requires account enablement; contact the Onramp team for access.\n\nRead more about the difference between the two modes in the [Headless Onramp overview](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview).\n\nThis API supports the `GUEST_CHECKOUT_APPLE_PAY` and `GUEST_CHECKOUT_GOOGLE_PAY` payment methods.\n\nFor detailed integration instructions and to get access to this API, refer to the  [Guest Checkout Onramp API docs](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview).",
      operationId: 'createOnrampOrder',
      tags: ['Onramp'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Successfully created an onramp order.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    order: OnrampOrderSchema,
                    paymentLink: Schema.optionalKey(OnrampPaymentLinkSchema),
                    userAuthToken: Schema.optionalKey(
                      OnrampUserAuthTokenSchema.annotate({
                        description:
                          'Present for embedded orders once the user has verified. Store this and pass it on future orders for the same user to skip OTP verification. Valid for 60 days.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: { errorType: 'invalid_request', errorMessage: 'Missing required params.' },
                },
                partner_id_not_permitted: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'The X-Onramp-Partner-Id header is only valid for apps registered as an Onramp aggregator.',
                  },
                },
                network_not_tradable: {
                  value: {
                    errorType: 'network_not_tradable',
                    errorMessage:
                      "The selected asset cannot be purchased on the selected network in the user's location.",
                  },
                },
                guest_permission_denied: {
                  value: {
                    errorType: 'guest_permission_denied',
                    errorMessage:
                      'The user is not allowed to complete onramp transactions as a guest.',
                  },
                },
                guest_region_forbidden: {
                  value: {
                    errorType: 'guest_region_forbidden',
                    errorMessage: "Guest onramp transactions are not allowed in the user's region.",
                  },
                },
                phone_number_verification_expired: {
                  value: {
                    errorType: 'phone_number_verification_expired',
                    errorMessage:
                      "The user's phone number verification has expired. Please re-verify the user's phone number.",
                  },
                },
                verification_expired: {
                  value: {
                    errorType: 'otp_verification_expired',
                    errorMessage:
                      'The verification record has expired. Initiate a new verification flow.',
                  },
                },
                verification_invalid: {
                  value: {
                    errorType: 'otp_verification_invalid',
                    errorMessage:
                      'The verification record is not in a valid state for order placement.',
                  },
                },
                verification_required: {
                  value: {
                    errorType: 'otp_verification_required',
                    errorMessage:
                      "Verification is required for this application. Use the Onramp Verification API to verify the user's phone number and email.",
                  },
                },
                verification_destination_mismatch: {
                  value: {
                    errorType: 'otp_verification_destination_mismatch',
                    errorMessage:
                      'The destination on the order does not match the destination that was verified.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Verification or partner not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                verification_not_found: {
                  value: {
                    errorType: 'otp_verification_not_found',
                    errorMessage:
                      'The provided verification ID does not correspond to any verification record.',
                  },
                },
                partner_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      'The partner identified by the X-Onramp-Partner-Id header is blocked or does not belong to this app.',
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Rate limit or guest transaction quota exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  value: { errorType: 'rate_limit_exceeded', errorMessage: 'Rate limit exceeded.' },
                },
                guest_transaction_limit: {
                  value: {
                    errorType: 'guest_transaction_limit',
                    errorMessage:
                      "This transaction would exceed the user's weekly guest onramp transaction limit.",
                  },
                },
                guest_transaction_count: {
                  value: {
                    errorType: 'guest_transaction_count',
                    errorMessage:
                      'The user has reached the lifetime guest onramp transaction count limit (15).',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get an onramp order by ID',
      description: 'Get an onramp order by ID.',
      operationId: 'getOnrampOrderById',
      tags: ['Onramp'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved an onramp order.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ order: OnrampOrderSchema })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Order not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage: 'Order with the given ID does not exist.',
                  },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orderId: Schema.String.check(Schema.isPattern(/^[a-f0-9\-]{36}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/sessions',
    describeRoute({
      summary: 'Create an onramp session',
      description:
        'Returns a single-use URL for an Onramp session. This API provides flexible  functionality based on the parameters provided, supporting three cases:\n\n**Important**: The returned URL is single-use only. Once a user visits the URL,  no one else can access it.\n## Use Cases\n### 1. Basic Session (Minimum Parameters)\n**Required**: `destinationAddress`, `purchaseCurrency`, `destinationNetwork`\n\n**Returns**: Basic single-use onramp URL. The `quote` object will not be included in the response.\n### 2. One-Click Onramp URL\n**Required**: Basic parameters + (`paymentAmount` OR `purchaseAmount`), `paymentCurrency`\n\n**Returns**: One-click onramp URL for streamlined checkout. The `quote` object will not be included in the response.\n### 3. One-Click Onramp URL with Quote\n**Required**: One-Click Onramp parameters + `paymentMethod`, `country`, `subdivision`\n\n**Returns**: Complete pricing quote and one-click onramp URL. Both `session` and `quote` objects will be included in the response.\n\n**Note**: Only one of `paymentAmount` or `purchaseAmount` should be provided, not both. Providing both will result in an error. When `paymentAmount` is provided, the quote shows how much crypto the user will receive for the specified fiat amount (fee-inclusive). When `purchaseAmount` is provided, the quote shows how much fiat the user needs to pay for the specified crypto amount (fee-exclusive).',
      operationId: 'createOnrampSession',
      tags: ['Onramp'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Onramp session created successfully.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    session: OnrampSessionSchema,
                    quote: Schema.optionalKey(OnrampQuoteSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Missing required parameters.',
                  },
                },
                invalid_destination_address: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The destination address is not valid for the specified network.',
                  },
                },
                partner_id_not_permitted: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage:
                      'The X-Onramp-Partner-Id header is only valid for apps registered as an Onramp aggregator.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Partner not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                partner_not_found: {
                  value: {
                    errorType: 'not_found',
                    errorMessage:
                      'The partner identified by the X-Onramp-Partner-Id header is blocked or does not belong to this app.',
                  },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(OnrampSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/mobile/sessions/challenges',
    describeRoute({
      summary: 'Create an onramp mobile challenge',
      description:
        'Issues a challenge for initiating an onramp flow from a partner mobile app. Authenticate this request from the partner backend with a CDP API key; do not embed the API key in the mobile client. The project is identified by the API key JWT.\n\nPass the challenge to the mobile app. The app signs it using platform attestation (iOS App Attest or Android Play Integrity) and submits it to the [Create Onramp Mobile Session](#operation/createOnrampMobileSession) endpoint without CDP API key authentication to obtain a ready-to-use onramp URL. The `redirectUrl` is required so the Coinbase app knows where to return the user after completing or dismissing the transaction.',
      operationId: 'createOnrampMobileChallenge',
      tags: ['Onramp (App2App)'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Onramp mobile challenge created successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OnrampMobileChallengeSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Missing required parameters.',
                  },
                },
                invalid_destination_address: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The destination address is not valid for the specified network.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '403': {
          description: 'App not permitted to initiate a mobile handoff.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                app_not_allowed: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'App is not enabled for mobile deep-linking.',
                  },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create an onramp mobile session',
      description:
        'Verifies the platform attestation for a challenge issued by [Create Onramp Mobile Challenge](#operation/createOnrampMobileChallenge) and returns a ready-to-use onramp URL. The URL embeds the session token as a query parameter so the Coinbase app can populate the handoff screen immediately on launch.\n\nThis endpoint is idempotent on the challenge token: if the same challenge is submitted again (e.g. due to a lost response), the server returns the original session URL rather than an error.\n\nProvide exactly one platform payload: `ios` (App Attest assertion) or `android` (Play Integrity token).',
      operationId: 'createOnrampMobileSession',
      tags: ['Onramp (App2App)'],
      security: [{ unauthenticated: [] }],
      responses: {
        '201': {
          description: 'Onramp mobile session created successfully.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ session: OnrampSessionSchema })),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_challenge: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The provided challenge is invalid or has expired.',
                  },
                },
                invalid_signature: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The attestation signature could not be verified.',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'App not permitted to initiate a mobile handoff.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                app_not_allowed: {
                  value: {
                    errorType: 'forbidden',
                    errorMessage: 'App is not enabled for mobile deep-linking.',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Attestation is stale or too old.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                stale_attestation: {
                  value: {
                    errorType: 'stale_attestation',
                    errorMessage:
                      'Attestation is too old. Please generate a fresh challenge and re-attest.',
                  },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateOnrampMobileSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/mobile/attestation/challenges',
    describeRoute({
      summary: 'Create an onramp iOS attestation challenge',
      description:
        'Issues a one-time challenge for the iOS App Attest device-key **registration** step. Authenticate with a CDP API key. Call this from the partner backend and pass the challenge to the mobile app; do not embed the API key in the client. The project is identified by the API key JWT. The partner app then passes the challenge to `DCAppAttestService.attestKey(keyId, clientDataHash: SHA256(challenge))` and submits the resulting attestation to [Register Onramp iOS Attestation](#operation/registerOnrampIosAttestation).\n\nThis is distinct from [Create Onramp Mobile Challenge](#operation/createOnrampMobileChallenge), which issues the per-transaction session challenge. Registration is a one-time, per-device-install operation; iOS-only (Android validates Play Integrity inline per request and has no registration step).',
      operationId: 'createOnrampIosAttestationChallenge',
      tags: ['Onramp (App2App)'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '201': {
          description: 'Attestation challenge created successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IosAttestationChallengeSchema)),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/mobile/attestation/registrations',
    describeRoute({
      summary: 'Register a device key for iOS App Attest',
      description:
        "Verifies an iOS App Attest attestation payload and registers the device's public key for future assertion validation. The server checks that the attestation is genuine and signed by Apple, that the bundle ID is in the partner's allowed mobile clients list, and that the challenge issued by [Create Onramp iOS Attestation Challenge](#operation/createOnrampIosAttestationChallenge) is fresh and unused.\n\nThis is a one-time, per-device-install operation; iOS-only (Android validates Play Integrity inline per request and has no registration step). For security, all client-side verification failures are returned as an opaque `400 invalid_request` — the response never reveals which specific check failed.\n\nThe Apple App Attest `keyId` is supplied only in the request body (`ios.keyId`). Do not put `keyId` in the URL — App Attest key IDs are standard base64 and frequently contain `/`, which breaks path routing at the edge.\n\nIdempotency is provided by `ios.keyId` itself: the server upserts the device public key on `(app, keyId)`, so repeating registration for the same key replaces the stored public key rather than creating a duplicate. This endpoint does not accept `X-Idempotency-Key` — `ios.keyId` is the natural idempotency key for the registration resource. The challenge remains single-use and is claimed on first receipt. The challenge identifies the project; the device does not supply a CDP project ID.",
      operationId: 'registerOnrampIosAttestation',
      tags: ['Onramp (App2App)'],
      security: [{ unauthenticated: [] }],
      responses: {
        '200': {
          description:
            'Attestation verified successfully. Device public key registered for assertion validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IosAttestationRegistrationResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request, or the attestation could not be verified. All client-side rejections (unknown bundle ID, bad certificate chain, consumed or expired challenge, unregistered client) collapse into this single opaque error so no detail about the failed check is leaked.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'ios attestation payload is required.',
                  },
                },
                verification_failed: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'The attestation could not be verified.',
                  },
                },
              },
            },
          },
        },
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IosAttestationRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onramp/limits',
    describeRoute({
      summary: 'Get onramp user limits',
      description:
        'Returns the transaction limits for an onramp user based on their payment method and user identifier. Use this API to show users their remaining purchase capacity before initiating an onramp transaction.\nCurrently supports `GUEST_CHECKOUT_APPLE_PAY` payment method with phone number identification. The phone number must have been previously verified via OTP.',
      operationId: 'getOnrampUserLimits',
      tags: ['Onramp'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully retrieved user limits.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    limits: Schema.Array(OnrampUserLimitSchema).annotate({
                      description: 'The list of limits applicable to the user.',
                    }),
                    limitUpgradeOptions: Schema.optionalKey(
                      Schema.Array(OnrampLimitUpgradeOptionSchema).annotate({
                        description:
                          "The user's limit upgrade status and associated upgrade details. Omitted when limit upgrades are not available for the calling app or user. Use the [Request Limit Upgrade](https://docs.cdp.coinbase.com/api-reference/v2/rest-api/onramp/request-limits-upgrade) endpoint to request a limit upgrade.",
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                default: {
                  value: {
                    limits: [
                      {
                        limitType: 'weekly_spending',
                        currency: 'USD',
                        limit: '500',
                        remaining: '400',
                      },
                      { limitType: 'lifetime_transactions', limit: '15', remaining: '12' },
                    ],
                    limitUpgradeOptions: [
                      {
                        status: 'unrequested',
                        fields: ['ssnLast4', 'dateOfBirth'],
                        limitUpgrades: [
                          { limitType: 'weekly_spending', maxUpgrade: '2500' },
                          { limitType: 'lifetime_transactions', maxUpgrade: '2147483647' },
                        ],
                      },
                    ],
                  },
                },
                active: {
                  value: {
                    limits: [
                      {
                        limitType: 'weekly_spending',
                        currency: 'USD',
                        limit: '2500',
                        remaining: '2000',
                      },
                      {
                        limitType: 'lifetime_transactions',
                        limit: '2147483647',
                        remaining: '2147483647',
                      },
                    ],
                    limitUpgradeOptions: [{ status: 'active', fields: [], limitUpgrades: [] }],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Must provide a valid payment method type and user identifier.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Request limit upgrade',
      description:
        'Requests a limit upgrade for an onramp user. Only phone number is currently supported as a userId.\n\nThe default API mode submits identity information directly and returns HTTP 202 when the request is accepted. Embedded mode (`interactionMode: embedded`) returns a Coinbase-hosted `upgradeUrl` where the user enters identity information.\n\nThe verification process is asynchronous. After calling this endpoint, use the [Get Onramp User Limits](https://docs.cdp.coinbase.com/api-reference/v2/rest-api/onramp/get-onramp-user-limits) endpoint to check the status in the `limitUpgradeOptions` array.\n\n**Prerequisites:**\n- The phone number must have been previously verified by your app via OTP. - Upgrades may not be available until a certain number of successful transactions by the user.\n\n**Supported fields:**\n- `ssnLast4`: Last 4 digits of the Social Security Number (no dashes or spaces).\n- `dateOfBirth`: Date of birth (day, month, year as zero-padded strings).',
      operationId: 'requestLimitsUpgrade',
      tags: ['Onramp'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Embedded limit upgrade URL created.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OnrampLimitUpgradeEmbeddedResponseSchema)),
            },
          },
        },
        '202': { description: 'Limit upgrade request accepted.' },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid user identifier or fields.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '429': RateLimitExceededResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OnrampLimitUpgradeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-methods',
    describeRoute({
      summary: 'List payment methods',
      description:
        'List payment methods linked to your entity. Payment methods represent external financial instruments that can be used as a target for transfers. The list will not include disabled or deleted payment methods.\n\n**Currently Supported Types:**\n- `fedwire`: Domestic USD wire transfers\n- `swift`: International wire transfers\n- `sepa`: SEPA EUR transfers\n\n**Note:** Payment methods are created and verified through your linked CDP entity. Currently, fetching payment methods is only supported for Prime investment vehicles linked to CDP.',
      operationId: 'listPaymentMethods',
      tags: ['Payment Methods'],
      security: [{ apiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully listed payment methods.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      paymentMethods: Schema.Array(PaymentMethodsPaymentMethodSchema).annotate({
                        description: 'The list of payment methods.',
                      }),
                    })
                    const M1 = ListResponseSchema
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              example: {
                paymentMethods: [
                  {
                    paymentMethodId: 'paymentMethod_8e03978e-40d5-43e8-bc93-6894a57f9324',
                    paymentRail: 'fedwire',
                    active: true,
                    createdAt: '2024-01-15T10:30:00Z',
                    updatedAt: '2024-01-15T10:30:00Z',
                    fedwire: {
                      asset: 'usd',
                      bankName: 'ALLY BANK',
                      accountLast4: '1234',
                      routingNumber: '124003116',
                    },
                  },
                  {
                    paymentMethodId: 'paymentMethod_def45678-1234-5678-9abc-def012345678',
                    paymentRail: 'swift',
                    active: true,
                    createdAt: '2024-01-15T10:30:00Z',
                    updatedAt: '2024-01-15T10:30:00Z',
                    swift: {
                      asset: 'eur',
                      bankName: 'Deutsche Bank',
                      accountLast4: '5678',
                      ibanLast4: '5678',
                      bic: 'DEUTDEFF',
                    },
                  },
                  {
                    paymentMethodId: 'paymentMethod_abc12345-6789-0abc-def0-123456789abc',
                    paymentRail: 'sepa',
                    active: true,
                    createdAt: '2024-01-15T10:30:00Z',
                    updatedAt: '2024-01-15T10:30:00Z',
                    sepa: {
                      asset: 'eur',
                      bankName: 'ING Bank',
                      ibanLast4: '4300',
                      bic: 'INGBNL2A',
                    },
                  },
                ],
                nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyJ9',
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid page token format.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get payment method',
      description:
        'Get details of a specific payment method by its ID. Returns 404 if the payment method is not found or not owned by the requesting entity.',
      operationId: 'getPaymentMethod',
      security: [{ apiKeyAuth: [] }],
      tags: ['Payment Methods'],
      responses: {
        '200': {
          description: 'Successfully retrieved payment method.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentMethodsPaymentMethodSchema)),
              examples: {
                fedwire: {
                  summary: 'Fedwire payment method',
                  value: {
                    paymentMethodId: 'paymentMethod_8e03978e-40d5-43e8-bc93-6894a57f9324',
                    paymentRail: 'fedwire',
                    active: true,
                    createdAt: '2024-01-15T10:30:00Z',
                    updatedAt: '2024-01-15T10:30:00Z',
                    fedwire: {
                      asset: 'usd',
                      bankName: 'ALLY BANK',
                      accountLast4: '1234',
                      routingNumber: '124003116',
                    },
                  },
                },
                swift: {
                  summary: 'SWIFT payment method',
                  value: {
                    paymentMethodId: 'paymentMethod_def45678-1234-5678-9abc-def012345678',
                    paymentRail: 'swift',
                    active: true,
                    createdAt: '2024-01-15T10:30:00Z',
                    updatedAt: '2024-01-15T10:30:00Z',
                    swift: {
                      asset: 'eur',
                      bankName: 'Deutsche Bank',
                      accountLast4: '5678',
                      ibanLast4: '5678',
                      bic: 'DEUTDEFF',
                    },
                  },
                },
                sepa: {
                  summary: 'SEPA payment method',
                  value: {
                    paymentMethodId: 'paymentMethod_abc12345-6789-0abc-def0-123456789abc',
                    paymentRail: 'sepa',
                    active: true,
                    createdAt: '2024-01-15T10:30:00Z',
                    updatedAt: '2024-01-15T10:30:00Z',
                    sepa: {
                      asset: 'eur',
                      bankName: 'ING Bank',
                      ibanLast4: '4300',
                      bic: 'INGBNL2A',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  value: {
                    errorType: 'invalid_request',
                    errorMessage: 'Invalid payment method ID format.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': {
          description: 'Payment method not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                not_found: {
                  value: { errorType: 'not_found', errorMessage: 'Payment method not found.' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: PaymentMethodIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
