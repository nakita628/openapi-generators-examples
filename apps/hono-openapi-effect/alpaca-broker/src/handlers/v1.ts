import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ACHRelationshipSchema,
  AccountSchema,
  AccountConfigurationsSchema,
  AccountCreationRequestSchema,
  AccountDocumentSchema,
  AccountExtendedSchema,
  AccountLimitSchema,
  AccountStatusEventSchema,
  AccountTradingLimitSchema,
  AccountUpdateRequestSchema,
  ActivitySchema,
  ActivityTypeFilterSchema,
  AggregatePositionResponseSchema,
  AnnouncementSchema,
  AssetSchema,
  AssetEntryRequirementsSchema,
  AuthorizeOAuthTokenResponseSchema,
  BankSchema,
  BatchJournalRequestSchema,
  BatchJournalResponseSchema,
  CIPInfoSchema,
  CorrespondentLimitSchema,
  CountryInfosSchema,
  CreateACHRelationshipRequestSchema,
  CreateAgreementRequestSchema,
  CreateBankRequestSchema,
  CreateCryptoTransferRequestSchema,
  CreateIFTransferRequestSchema,
  CreateJITSettlementRequestSchema,
  CreateJournalRequestSchema,
  CreateOrderRequestSchema,
  CreateSettlementRequestSchema,
  CreateSimulatedIncomingWireRequestSchema,
  CreateTransferRequestSchema,
  CreateWatchlistRequestSchema,
  CryptoTransferSchema,
  CryptoWalletSchema,
  DailyTradingLimitSchema,
  DoNotExerciseRequestSchema,
  DoNotExerciseResponseSchema,
  EoDCashInterestReportResponseSchema,
  ErrorSchema,
  ExerciseRequestSchema,
  ExerciseResponseSchema,
  FPSLAnalyticsLoansResponseSchema,
  FPSLErrorSchema,
  FPSLTierSchema,
  IPOOfferingListResponseSchema,
  IPOOfferingResponseSchema,
  InstantFundingSchema,
  InstantFundingStatusSchema,
  IssueOAuthTokenResponseSchema,
  JITLedgerAccountSchema,
  JITReportDownloadURLSchema,
  JITReportTypeSchema,
  JNLCSchema,
  JournalSchema,
  JournalStatusSchema,
  JournalStatusEventSchema,
  ListAPRTiersResponseSchema,
  ListFPSLLoansResponseSchema,
  ListSortBySchema,
  NextPageTokenSchema,
  NonTradeActivityEventSchema,
  OAuthTokenRequestSchema,
  OathClientResponseSchema,
  OnfidoSDKOutcomeSchema,
  OptionContractSchema,
  OptionsApprovalRequestSchema,
  OptionsApprovalResponseSchema,
  OptionsApprovalStatusSchema,
  OptionsApprovalsListSchema,
  OrderSchema,
  OrderClosedResponseSchema,
  OrderSideSchema,
  OrderTypeSchema,
  OvercontributedIRAAccountSchema,
  OwnerDocumentUploadRequestSchema,
  PartyErrorResponseSchema,
  PortfolioSchema,
  PortfolioHistorySchema,
  PortfolioHistoryErrorSchema,
  PortfolioHistoryTimeframeSchema,
  PortfolioRunSchema,
  PortfolioSubscriptionSchema,
  PortfolioWeightRequestSchema,
  PositionSchema,
  PositionClosedResponseSchema,
  RebalancingConditionsSchema,
  ReportsResponseSchema,
  ReverseBatchJournalRequestSchema,
  SearchVASPsResponseSchema,
  SettlementResponseSchema,
  SettlementsResponseSchema,
  SignedAgreementSchema,
  SimulatedIncomingWireSchema,
  SortOrderSchema,
  TimeInForceSchema,
  TokenizationIssuerSchema,
  TokenizationMintCallbackSchema,
  TokenizationMintRequestSchema,
  TokenizationMintResponseSchema,
  TokenizationNetworkSchema,
  TokenizationRedeemRequestSchema,
  TokenizationRedeemResponseSchema,
  TokenizationRequestSchema,
  TradeAccountSchema,
  TradeMarkerSchema,
  TransactionSchema,
  TransferSchema,
  TransferStatusEventSchema,
  TravelRuleErrorResponseSchema,
  TravelRuleInfoSchema,
  UnexpectedErrorSchema,
  UpdateOrderRequestSchema,
  UpdateWhitelistedAddressTravelRuleInfoRequestSchema,
  WatchlistSchema,
  WatchlistWithoutAssetSchema,
  WhitelistedAddressSchema,
  BondStatusSchema,
  LegacyClockSchema,
  LegacyPublicCalendarRespSchema,
  TreasurySubtypeSchema,
  UsCorporatesRespSchema,
  UsTreasuriesRespSchema,
  _400Response,
  _401Response,
  _403Response,
  _429Response,
  _500Response,
  BadRequestResponse,
  ForbiddenResponse,
  IdempotencyKeyConflictResponse,
  NotAuthorizedResponse,
  NotFoundResponse,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    describeRoute({
      description:
        'Retrieves the first 1000 accounts that match the query parameters.\nSorting is based on creation time.\nThe created_after/created_before query parameters can be used to paginate the results.\nTo further limit the size of the response, the entities query parameter can be used to specify which properties are included in the response.\n',
      operationId: 'getAllAccounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AccountExtendedSchema))),
            },
          },
          description: 'A list of accounts that match the query parameters.\n',
        },
      },
      summary: 'Get All Accounts',
      tags: ['Accounts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          created_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          entities: Schema.optionalKey(
            Schema.Literals([
              'agreements',
              'contact',
              'disclosures',
              'documents',
              'identity',
              'trading_configurations',
              'trusted_contact',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts',
    describeRoute({
      description:
        'Create an account for a new or existing account holder. Required fields, eligibility, and initial status depend on the account type, enabled assets, and your correspondent configuration. Account status changes are available through the Account Status Events stream.\n\nTo create an account for an existing holder, provide `primary_account_holder_id` instead of inline holder information. Among the documented account types, existing holders are supported for trading and IRA accounts. Donor-advised accounts instead reference an existing legal entity with `entity_id`.\n',
      operationId: 'createAccount',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'malformed-request-body': {
                  summary: 'Malformed request body',
                  value: {
                    code: 40010000,
                    message:
                      'request body format is invalid: error decoding string \'""\': can\'t convert "" to decimal',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'The request body is malformed or cannot be decoded.',
        },
        '409': {
          description:
            'There is already an existing account registered with the same email address.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'conflicting-holder-data': {
                  summary: 'Conflicting inline and referenced holder data',
                  value: {
                    code: 40010001,
                    message:
                      'cannot specify primary_account_holder_id together with identity or contact or disclosures or minor_identity',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is well-formed but fails account-creation validation. This can include conflicting inline and referenced holder data, an unsupported account-type and holder combination, or an ineligible referenced party.',
        },
      },
      summary: 'Create an Account',
      tags: ['Accounts'],
    }),
    validator('json', Schema.toStandardSchemaV1(AccountCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id',
    describeRoute({
      description:
        "You can query a specific account that you submitted to Alpaca by passing into the query the account_id associated with the account you're retrieving.\n",
      operationId: 'getAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountExtendedSchema)),
            },
          },
          description:
            'Will return an AccountExtended if an account with account_id exists, otherwise will throw an error.',
        },
      },
      summary: 'Get An Account by ID',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/accounts/:account_id',
    describeRoute({
      description:
        'This operation updates account information.\n\nIf all parameters are valid and updates have been made, it returns with status code 200. The response is the account model.',
      operationId: 'patchAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountExtendedSchema)),
            },
          },
          description:
            'If all parameters are valid and updates have been made, it returns with status code 200. The response is the account model.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'The post body is not well formed.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 40310000,
                message:
                  'cannot change primary account holder to: d4dbe130-839d-4e0a-8d2f-312a2011729c',
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The requested update is forbidden. This includes attempting to change the immutable `primary_account_holder_id`.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description:
            'The request body contains an attribute that is not permitted to be updated or you are attempting to set an invalid value.',
        },
      },
      summary: 'Update an Account',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/ach_relationships',
    describeRoute({
      description: 'Returns a list of ACH Relationships for an account',
      operationId: 'getAccountACHRelationships',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ACHRelationshipSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Retrieve ACH Relationships for an account',
      tags: ['Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ statuses: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/ach_relationships',
    describeRoute({
      description:
        'Create a new ACHRelationship for an account\n\nIf successful, will return 200 code with a newly created ACH Relationship entity.',
      operationId: 'createACHRelationshipForAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ACHRelationshipSchema)),
            },
          },
          description: 'returns the newly created ACH Relationship entity.',
        },
        '400': BadRequestResponse,
        '401': NotAuthorizedResponse,
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The account already has an active relationship.',
        },
      },
      summary: 'Create an ACH Relationship',
      tags: ['Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateACHRelationshipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:account_id/ach_relationships/:ach_relationship_id',
    describeRoute({
      description: 'Delete an existing ACH relationship for an account',
      operationId: 'deleteACHRelationshipFromAccount',
      responses: {
        '204': { description: 'Success (No Content)' },
        '400': { description: 'the passed in account_id or relationship_id were invalid' },
        '404': { description: 'Relationship Not Found' },
      },
      summary: 'Delete an existing ACH relationship',
      tags: ['Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          ach_relationship_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/actions/close',
    describeRoute({
      description:
        'This operation closes an active account. The underlying records and information of the account are not deleted by this operation.\n\n**Before closing an account, you are responsible for closing all the positions and withdrawing all the money associated with that account. Learn more in the Positions Documentation.**',
      operationId: 'post-v1-accounts-account_id-actions-close',
      responses: { '204': { description: 'Success' }, '404': { description: 'Account Not Found' } },
      summary: 'Close an Account',
      tags: ['Accounts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/cip',
    describeRoute({
      description: "You can retrieve the CIP information you've submitted for a given account.",
      operationId: 'get-v1-accounts-account_id-cip',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CIPInfoSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve CIP information',
      tags: ['KYC'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/cip',
    describeRoute({
      description:
        'The customer identification program (CIP) API allows you to submit the CIP results received from your KYC provider.\n\nThe minimum requirements to open an individual financial account are delimited and you must verify the true identity of the account holder at account opening:\n\nName\nDate of birth\nAddress\nIdentification number (for a U.S. citizen, a taxpayer identification number)',
      operationId: 'post-v1-accounts-account_id-cip',
      responses: { '200': { description: 'OK' } },
      summary: 'Upload CIP information',
      tags: ['KYC'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CIPInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/documents',
    describeRoute({
      description:
        "This endpoint allows you to query all the account document based on an account ID. You can filter by date, or type of document.\n\nThese account documents are tax statements, trade confirmations, etc, generated by the Alpaca system. They are distinct from the owner documents you upload and later access via the account object's documents property.",
      operationId: 'getDocsForAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AccountDocumentSchema))),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Not found',
        },
      },
      summary: 'Retrieve a List of Account Documents',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'account_application',
              'account_statement',
              'crypto_account_statement',
              'options_application',
              'tax_statement',
              'trade_confirmation_json',
              'trade_confirmation',
            ]).annotate({ jsonSchemaExamples: ['account_statement'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/documents/:document_id/download',
    describeRoute({
      description:
        "This endpoint downloads an account document based on the document ID. The document will be in PDF format.\n\nThe operation returns a pre-signed downloadable link as a redirect with HTTP status code 301 if one is found.\n\nYou can retrieve a JSON version of a monthly statement by passing in the header accept: application/json header.\n\nThese account documents are tax statements, trade confirmations, etc, generated by the Alpaca system. They are distinct from the owner documents you upload and later access via the account object's documents property.\n",
      operationId: 'downloadDocFromAccount',
      responses: {
        '301': {
          description:
            'Redirect to the pre-signed download link for the account document PDF file.\n',
        },
        '404': { description: 'The document is not found.' },
      },
      security: [{ BasicAuth: [] }],
      summary: 'Download an Account Document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/documents/upload',
    describeRoute({
      description:
        'Upload documents for the primary account owner of an account.\n\nDocuments are binary objects whose contents are encoded in base64. Each encoded content size is limited to 10MB if you use Alpaca for KYCaaS. If you perform your own KYC there are no document size limitations.\n\nAs a convenience, documents of type w8ben may be uploaded as a JSON object using the content_data request property. The Alpaca system will then generate a formatted W-8 BEN document for subsequent downloads.\n\nNote that these owner documents are distinct from the account documents generated by Alpaca, such as tax statements and trade confirmations.',
      operationId: 'uploadDocToAccount',
      responses: {
        '204': { description: 'Success (No Content)' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Bad Request. The body in the request is not valid.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Not Found. No account was found for this account_id',
        },
      },
      summary: 'Upload Owner Documents for an Existing Account',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(OwnerDocumentUploadRequestSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/documents/w8ben/:document_id/download',
    describeRoute({
      description:
        'This endpoint allows you to download a W-8 BEN document for the primary owner of an account based on the document_id passed as a path parameter. The returned document is in PDF format.\n\nFor certain individuals, a W-8 BEN form should be submitted at onboarding. If the individual is not a registered U.S. taxpayer (not subject to a W-9), the W-8 BEN form may need to be submitted. The IRS explains which individuals this applies to and provides instructions on completing the form. Every three years, in addition to the calendar year it was signed, a new W-8 BEN form must be submitted.\n\nThe form can be submitted in JSON, JSONC, PNG, JPEG or PDF. If submitting it in JSON, please see the W-8 BEN completed with the corresponding field names for the API here.\n\nNote: The dates collected on the form are in a slightly different format than how they need to be submitted via Accounts API. It is requested by the user on the form in MM-DD-YYYY, but should be submitted as YYYY-MM-DD.',
      operationId: 'get-v1-accounts-account_id-documents-w8ben-document_id-download',
      responses: {
        '301': { description: 'Redirects to a presigned download link for the document PDF.' },
        '404': { description: 'Document Not Found' },
      },
      summary: 'Download the W8BEN document for the primary owner of an account',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, document_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/accounts/:account_id/onfido/sdk',
    describeRoute({
      description:
        'This request allows you to send Alpaca the result of the Onfido SDK flow in your app. A notification of a successful outcome is required for Alpaca to continue the KYC process.',
      operationId: 'patch-v1-accounts-account_id-onfido-sdk',
      responses: {
        '200': { description: 'OK' },
        '404': { description: 'Account Not Found' },
        '422': { description: 'Invalid input value for outcome.' },
      },
      summary: 'Update the Onfido SDK Outcome',
      tags: ['KYC'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outcome: OnfidoSDKOutcomeSchema,
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Any additional information related to the outcome',
            }),
          ),
          token: Schema.String.annotate({
            description:
              'The SDK token associated with the SDK flow you are updating the outcome for',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/onfido/sdk/tokens',
    describeRoute({
      description:
        'Get an SDK token to activate the Onfido SDK flow within your app. You will have to keep track of the SDK token so you can pass it back when you upload the SDK outcome. We recommend storing the token in memory rather than persistent storage to reduce any unnecessary overhead in your app.',
      operationId: 'get-v1-accounts-account_id-onfido-sdk-tokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'Example 1': { value: { token: 'header.payload.signature' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ token: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '422': {
          description:
            "Onfido applicant not yet created for account. If you haven't already contacted Alpaca to enable Onfido, please do so.",
        },
      },
      summary: 'Retrieve an Onfido SDK Token',
      tags: ['KYC'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          referrer: Schema.optionalKey(Schema.String),
          platform: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/options/approval',
    describeRoute({
      description:
        "This endpoint requests options trading for an account.\nFollowing submission, an assigned administrator will review the request.\nUpon approval, the account's options_approved_level parameter will be modified, granting the account the ability to participate in options trading.\nNote: This endpoint is only available for partners who have been enabled for Options BETA.",
      operationId: 'requestOptionsForAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptionsApprovalResponseSchema)),
            },
          },
          description: 'The request was submitted successfully.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The request body is invalid.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Client does not exist, you do not have access to the client, or "client_secret" is incorrect.\n',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The request body did not pass all validations.',
        },
      },
      summary: 'Request options trading for an account (BETA)',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OptionsApprovalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/recipient_banks',
    describeRoute({
      description: 'Retrieves Bank Relationships for an account',
      operationId: 'getRecipientBanks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BankSchema))),
            },
          },
          description:
            'An array of Bank relationships attached to this Account.\n\nAn empty array will be returned if no Bank relationships have been attached to this account',
        },
        '400': { description: 'Bad request. The body in the request is not valid.' },
      },
      summary: 'Retrieve Bank Relationships for an Account',
      tags: ['Funding', 'Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({ jsonSchemaExamples: ['ACTIVE'] }),
          ),
          bank_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/recipient_banks',
    describeRoute({
      description: 'If successful, retrieves Bank Relationships for an account',
      operationId: 'createRecipientBank',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BankSchema)) },
          },
          description: 'The created Bank relationship',
        },
        '400': { description: 'Bad Request' },
        '409': { description: 'A Bank relationship already exists for this account' },
      },
      summary: 'Create a Bank Relationship for an Account',
      tags: ['Funding', 'Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateBankRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:account_id/recipient_banks/:bank_id',
    describeRoute({
      description: 'If successful, deletes Bank Relationship for an account',
      operationId: 'deleteRecipientBank',
      responses: {
        '204': { description: 'Success (No Content)' },
        '400': { description: 'Bad Request' },
        '404': {
          description:
            'No Bank Relationship with the id specified by bank_id was found for this Account',
        },
      },
      summary: 'Delete a Bank Relationship for an Account',
      tags: ['Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          bank_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/tokenization/callback/mint',
    describeRoute({
      description:
        'This endpoint is used by the issuer to confirm the minting of tokenized assets previously requested by the Authorized Participant.',
      operationId: 'postTokenizationCallbackMint',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TokenizationRequestSchema)),
            },
          },
          description: 'Successfully confirmed minting of a tokenized asset.',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 40010000, message: 'failed to decode request body' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad request (e.g. failed to decode request body).',
        },
        '401': {
          content: {
            'application/json': {
              example: { code: 40110000, message: 'unauthorized' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Authentication credentials are missing or invalid.',
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 40310000, message: 'forbidden' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Caller is not authorized to perform this operation.',
        },
        '422': {
          content: {
            'application/json': {
              example: {
                code: 42210001,
                message: 'tokenization_request_id is required, tx_hash is required',
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'One or more request parameters are missing or invalid.',
        },
      },
      summary: 'Confirm Tokenized Asset Minted',
      tags: ['Tokenization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TokenizationMintCallbackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/tokenization/callback/redeem',
    describeRoute({
      description:
        "This endpoint is used by the tokenized asset issuer to confirm the redemption of tokens previously held in the Authorized Participant's wallet. When the issuer invokes this endpoint, Alpaca will  initiate a journal of the underlying asset into the Authorized Participant's account.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one redeem request. A subsequent request returns the previously created\nrequest with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when requesting a\nredemption. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate requests. Use a client-generated unique value (e.g. UUID).",
      operationId: 'postTokenizationRedeem',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TokenizationRedeemResponseSchema)),
            },
          },
          description: 'Successfully requested redemption of a tokenized asset.',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 40010000, message: 'failed to decode request body' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Bad request (e.g. malformed input, insufficient quantity, or account not authorized to redeem). Also returned when the `Idempotency-Key` header is malformed, or when replaying a request that was originally rejected.',
        },
        '401': {
          content: {
            'application/json': {
              example: { code: 40110000, message: 'unauthorized' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Authentication credentials are missing or invalid.',
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 40310000, message: 'forbidden' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Caller is not authorized to perform this operation.',
        },
        '422': {
          content: {
            'application/json': {
              example: {
                code: 42210001,
                message: 'issuer_request_id is required, tx_hash is required',
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'One or more request parameters are missing or invalid, or the same `Idempotency-Key` was reused with a different request body.',
        },
      },
      summary: 'Redeem a Tokenized Asset',
      tags: ['Tokenization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TokenizationRedeemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/tokenization/mint',
    describeRoute({
      description:
        "This endpoint is used by an Authorized Participant to request the minting of a tokenized asset. Alpaca will initiate a journal of the underlying asset from the Authorized Participant's account to the issuer's account.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one mint request. A subsequent request returns the previously created\nrequest with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when requesting a\nmint. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate requests. Use a client-generated unique value (e.g. UUID).",
      operationId: 'postTokenizationMintBroker',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TokenizationMintResponseSchema)),
            },
          },
          description: 'Successfully requested minting of a tokenized asset.',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 40010000, message: 'failed to decode request body' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Bad request (e.g. malformed input, insufficient position, or account not authorized to mint). Also returned when the `Idempotency-Key` header is malformed, or when replaying a request that was originally rejected.',
        },
        '401': {
          content: {
            'application/json': {
              example: { code: 40110000, message: 'unauthorized' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Authentication credentials are missing or invalid.',
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 40310000, message: 'forbidden' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Caller is not authorized to perform this operation.',
        },
        '422': {
          content: {
            'application/json': {
              example: { code: 42210001, message: 'issuer is required, network is required' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'One or more request parameters are missing or invalid, or the same `Idempotency-Key` was reused with a different request body.',
        },
      },
      summary: 'Mint a Tokenized Asset',
      tags: ['Tokenization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TokenizationMintRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests',
    describeRoute({
      description:
        'Retrieve tokenization requests for the account. This endpoint may be used by the tokenized asset issuer or by an Authorized Participant (AP). The list can contain both mint and redeem requests.',
      operationId: 'getTokenizationRequestsBroker',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TokenizationRequestSchema))),
            },
          },
          description: 'Successful response\n\nA list of tokenization requests',
        },
        '401': {
          content: {
            'application/json': {
              example: { code: 40110000, message: 'unauthorized' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Authentication credentials are missing or invalid.',
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 40310000, message: 'forbidden' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Caller is not authorized to perform this operation.',
        },
        '422': {
          content: {
            'application/json': {
              example: { code: 42210001, message: 'failed to parse after' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'One or more request parameters are missing or invalid.',
        },
      },
      summary: 'List Tokenization Requests',
      tags: ['Tokenization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['mint', 'redeem'])),
          status: Schema.optionalKey(Schema.Literals(['pending', 'rejected', 'completed'])),
          underlying_symbol: Schema.optionalKey(Schema.String),
          issuer: Schema.optionalKey(TokenizationIssuerSchema),
          network: Schema.optionalKey(TokenizationNetworkSchema),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests/:tokenization_request_id',
    describeRoute({
      description:
        'Retrieve a single tokenization request by its `tokenization_request_id`. This endpoint may be used by the tokenized asset issuer or by an Authorized Participant (AP), and returns either a mint or a redeem request.',
      operationId: 'getTokenizationRequestByIDBroker',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                created_at: '2025-11-04T18:38:01.942282Z',
                fees: '0.5',
                issuer: 'xstocks',
                network: 'solana',
                qty: '1.0',
                status: 'completed',
                token_symbol: 'TSLAx',
                tokenization_request_id: '5b1d6a3e-7f0a-4d2c-b8e1-9e6f1c0d2c4a',
                transfer_status: 'completed',
                tx_hash: '5J7ZxK4QwR3vH2pY1aB6sN8cM9tD0fA2eXyVwUjL3kPqR4mZcF7nB1tA8sH6dG2pE',
                type: 'mint',
                underlying_symbol: 'TSLA',
                updated_at: '2025-11-04T18:38:42.117004Z',
                wallet_address: '5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz',
              },
              schema: resolver(Schema.toStandardSchemaV1(TokenizationRequestSchema)),
            },
          },
          description: 'Successful response',
        },
        '401': {
          content: {
            'application/json': {
              example: { code: 40110000, message: 'unauthorized' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Authentication credentials are missing or invalid.',
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 40310000, message: 'forbidden' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Caller is not authorized to perform this operation.',
        },
        '404': {
          content: {
            'application/json': {
              example: { code: 40410000, message: 'tokenization request not found' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No tokenization request with the supplied `tokenization_request_id` exists for this account.',
        },
        '422': {
          content: {
            'application/json': {
              example: { code: 42210001, message: 'tokenization_request_id is not a valid UUID' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'The `tokenization_request_id` path parameter is not a valid UUID.',
        },
      },
      summary: 'Get Tokenization Request by ID',
      tags: ['Tokenization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          tokenization_request_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests:by_client_request_id',
    describeRoute({
      description:
        "Retrieve a single tokenization request by the Authorized Participant's `client_request_id`, the AP-supplied label originally passed on the mint request. Available to Authorized Participants and to issuers that are affiliated with the AP. Returns the matching mint request. If the AP has reused a `client_request_id` across multiple requests, the most recently created request is returned.",
      operationId: 'getTokenizationRequestByClientRequestIDBroker',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                created_at: '2025-11-04T18:38:01.942282Z',
                fees: '0.5',
                issuer: 'xstocks',
                network: 'solana',
                qty: '1.0',
                status: 'completed',
                token_symbol: 'TSLAx',
                tokenization_request_id: '5b1d6a3e-7f0a-4d2c-b8e1-9e6f1c0d2c4a',
                transfer_status: 'completed',
                tx_hash: '5J7ZxK4QwR3vH2pY1aB6sN8cM9tD0fA2eXyVwUjL3kPqR4mZcF7nB1tA8sH6dG2pE',
                type: 'mint',
                underlying_symbol: 'TSLA',
                updated_at: '2025-11-04T18:38:42.117004Z',
                wallet_address: '5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz',
              },
              schema: resolver(Schema.toStandardSchemaV1(TokenizationRequestSchema)),
            },
          },
          description: 'Successful response',
        },
        '401': {
          content: {
            'application/json': {
              example: { code: 40110000, message: 'unauthorized' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Authentication credentials are missing or invalid.',
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 40310000, message: 'forbidden' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Caller is not authorized to perform this operation.',
        },
        '404': {
          content: {
            'application/json': {
              example: { code: 40410000, message: 'tokenization request not found' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No tokenization request with the supplied `client_request_id` exists for this account.',
        },
        '422': {
          content: {
            'application/json': {
              example: { code: 42210001, message: 'client_request_id query parameter is required' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'The `client_request_id` query parameter is missing.',
        },
      },
      summary: 'Get Tokenization Request by `client_request_id`',
      tags: ['Tokenization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_request_id: Schema.String.annotate({
            jsonSchemaExamples: ['ap-request-2025-11-04-001'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests:by_issuer_request_id',
    describeRoute({
      description:
        'Retrieve a single tokenization request by the `issuer_request_id`. Returns either a mint or a redeem request. Can be called by issuers only.',
      operationId: 'getTokenizationRequestByIssuerRequestIDBroker',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                created_at: '2025-11-04T18:38:01.942282Z',
                fees: '0.5',
                issuer: 'xstocks',
                issuer_request_id: 'issuer-req-12345',
                network: 'solana',
                qty: '1.0',
                status: 'completed',
                token_symbol: 'TSLAx',
                tokenization_request_id: '5b1d6a3e-7f0a-4d2c-b8e1-9e6f1c0d2c4a',
                transfer_status: 'completed',
                tx_hash: '5J7ZxK4QwR3vH2pY1aB6sN8cM9tD0fA2eXyVwUjL3kPqR4mZcF7nB1tA8sH6dG2pE',
                type: 'mint',
                underlying_symbol: 'TSLA',
                updated_at: '2025-11-04T18:38:42.117004Z',
                wallet_address: '5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz',
              },
              schema: resolver(Schema.toStandardSchemaV1(TokenizationRequestSchema)),
            },
          },
          description: 'Successful response',
        },
        '401': {
          content: {
            'application/json': {
              example: { code: 40110000, message: 'unauthorized' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Authentication credentials are missing or invalid.',
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 40310000, message: 'forbidden' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Caller is not authorized to perform this operation.',
        },
        '404': {
          content: {
            'application/json': {
              example: { code: 40410000, message: 'tokenization request not found' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No tokenization request with the supplied `issuer_request_id` exists for this account, or the caller is not the tokenized asset issuer.',
        },
        '422': {
          content: {
            'application/json': {
              example: { code: 42210001, message: 'issuer_request_id query parameter is required' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'The `issuer_request_id` query parameter is missing.',
        },
      },
      summary: 'Get Tokenization Request by `issuer_request_id`',
      tags: ['Tokenization'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issuer_request_id: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEF123'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/transfers',
    describeRoute({
      description:
        'You can query a list of transfers for an account.\n\n\nYou can filter requested transfers by values such as direction and status.\n\nReturns a list of transfer entities ordered by created_at\n',
      operationId: 'getTransfersForAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      account_id: '449e7a5c-69d3-4b8a-aaaf-5c9b713ebc65',
                      additional_information: 'string',
                      amount: 'string',
                      bank_id: 'f1ae96de-94c1-468e-93a3-6b7213930ca8',
                      created_at: '2019-08-24T14:15:22Z',
                      direction: 'INCOMING',
                      expires_at: '2019-08-24T14:15:22Z',
                      id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
                      ira: {
                        distribution_reason: 'normal',
                        fed_withholding_amount: '102.5',
                        fed_withholding_pct: '10.25',
                        state_withholding_amount: '97.5',
                        state_withholding_pct: '9.75',
                        tax_year: '2024',
                      },
                      reason: 'string',
                      relationship_id: '81412018-ffa2-43f9-a3eb-d39f1c5e0f87',
                      status: 'QUEUED',
                      type: 'ach',
                      updated_at: '2019-08-24T14:15:22Z',
                    },
                  ],
                },
                'example-2': {
                  value: [
                    {
                      account_id: '449e7a5c-69d3-4b8a-aaaf-5c9b713ebc65',
                      additional_information: 'string',
                      amount: 'string',
                      bank_id: 'f1ae96de-94c1-468e-93a3-6b7213930ca8',
                      created_at: '2019-08-24T14:15:22Z',
                      direction: 'INCOMING',
                      expires_at: '2019-08-24T14:15:22Z',
                      id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
                      ira: {
                        distribution_reason: 'normal',
                        fed_withholding_amount: '102.5',
                        fed_withholding_pct: '10.25',
                        state_withholding_amount: '97.5',
                        state_withholding_pct: '9.75',
                        tax_year: '2024',
                      },
                      reason: 'string',
                      relationship_id: '81412018-ffa2-43f9-a3eb-d39f1c5e0f87',
                      status: 'QUEUED',
                      type: 'ach',
                      updated_at: '2019-08-24T14:15:22Z',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransferSchema))),
            },
          },
          description: 'Success.',
        },
      },
      summary: 'Retrieve List of Transfers for an Account.',
      tags: ['Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(Schema.Literals(['INCOMING', 'OUTGOING'])),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/transfers',
    describeRoute({
      description:
        'Create a new transfer to deposit money into or withdraw money from an account.\n\nTwo `transfer_type` values are accepted, and both are available in sandbox and production:\n\n- **`ach`** — supports both `INCOMING` (deposit) and `OUTGOING` (withdrawal) directions. A `relationship_id` from a previously created [ACH Relationship](https://docs.alpaca.markets/reference/createachrelationshipforaccount) is required.\n- **`wire`** — supports the `OUTGOING` (withdrawal) direction only. Incoming wires cannot be initiated through this endpoint; they are pushed in by the sending bank and recorded automatically. A `bank_id` from a previously created [Bank Relationship](https://docs.alpaca.markets/reference/createrecipientbank) is required, and the bank must be in `APPROVED` status before the transfer will progress past `QUEUED`.\n\nIn the sandbox environment, ACH deposits and withdrawals settle instantly against virtual funds. Outgoing wire withdrawals are accepted and simulated end-to-end — no funds are transmitted to a bank, but the transfer progresses to `COMPLETE` and the account is debited against virtual funds. Sandbox wire withdrawals are asynchronous (not instant) and auto-complete on weekdays only; transfers submitted on a weekend will not progress until Monday. To fund an account with an incoming wire in sandbox, use [Simulate an Incoming Wire Transfer](https://docs.alpaca.markets/reference/createincomingwire) (`POST /v1/testing/incoming_wires`). For more on funding accounts in sandbox, see [this tutorial](https://alpaca.markets/learn/fund-broker-api/).\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests for the same account with the same key and an identical\nrequest create only one transfer. A subsequent request returns `200` with the\npreviously created transfer, showing its current `status`, and the\n`Idempotency-Replayed: true` response header (no duplicate is created). If the same\nkey is used for the same account with a different request, the API returns\n`422 Unprocessable Entity`.\n\n- **Key**: at most 36 characters; an empty key, a longer one or one that is not\n  valid UTF-8 returns `400 Bad Request`. Send the bare value, without quotes: the\n  key is compared exactly as sent and is case-sensitive.\n- **Identical request**: requests are compared on `transfer_type`, `direction`,\n  `amount`, `relationship_id` / `bank_id`, `fee_payment_method`,\n  `additional_information` and `ira`. Fields are compared as sent: an\n  omitted field does not match the same field sent with its default value (for\n  example `fee_payment_method` or `ira.tax_year`). `amount` and the withholding\n  percentages are compared by value, so `100` matches `100.00`.\n- **Scope**: keys are scoped to the account in the path. The same key used for another\n  account is independent and creates a separate transfer.\n- **Concurrent requests**: two requests for the same account with the same key never\n  create two transfers. If they run at the same time, one creates the transfer and the\n  other returns it, or returns `422` if its request differs. Rarely, it can fail a\n  check while the first is still in progress; retry it with the same key.\n- **Failed requests**: a key is stored only when a transfer is created. If a request\n  fails (for example with a `4xx` or `5xx` response) and no transfer was created, a\n  retry with the same key, including one with a corrected request, is processed as a\n  new request.\n\n**Recommended for production**: Always supply `Idempotency-Key` when creating\ntransfers. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate transfers. Use a unique client-generated UUIDv7 or UUIDv4\nvalue for each transfer.',
      operationId: 'createTransferForAccount',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TransferSchema)) },
          },
          description: 'Successfully requested a transfer.',
          headers: { 'Idempotency-Replayed': { $ref: '#/components/headers/IdempotencyReplayed' } },
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                idempotencyKeyEmpty: {
                  summary: 'Empty Idempotency-Key',
                  value: { code: 40010001, message: 'idempotency key must not be empty' },
                },
                idempotencyKeyNotUTF8: {
                  summary: 'Idempotency-Key that is not valid UTF-8',
                  value: { code: 40010001, message: 'idempotency key must be valid UTF-8' },
                },
                idempotencyKeyQuoted: {
                  summary: 'Quoted Idempotency-Key longer than 36 characters',
                  value: {
                    code: 40010001,
                    message:
                      'idempotency key must be less than or equal to 36 characters; send the key without quotes',
                  },
                },
                idempotencyKeyTooLong: {
                  summary: 'Idempotency-Key longer than 36 characters',
                  value: {
                    code: 40010001,
                    message: 'idempotency key must be less than or equal to 36 characters',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is malformed. Reasons include:\n\n- The request body is malformed (e.g. invalid JSON).\n- `idempotency key must be less than or equal to 36 characters` — the `Idempotency-Key` header is longer than 36 characters.\n- `idempotency key must be less than or equal to 36 characters; send the key without quotes` — the `Idempotency-Key` header is longer than 36 characters and wrapped in double quotes.\n- `idempotency key must not be empty` — the `Idempotency-Key` header is present but empty.\n- `idempotency key must be valid UTF-8` — the `Idempotency-Key` header is not valid UTF-8.\n',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            "The account is not permitted to perform this transfer. Examples include:\n\n- `deposits are not permitted for this account` — the account's `depositable_status` is not `allowed` / `limited`.\n- `withdrawals are not permitted for this account` — the account's `withdrawable_status` is not `allowed` / `limited`.\n",
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                idempotencyKeyReused: {
                  summary: 'Idempotency-Key reused with a different request',
                  value: {
                    code: 42210000,
                    message: 'idempotency key was already used with a different request',
                  },
                },
                wireIncomingRejected: {
                  summary: 'Wire transfer with direction = INCOMING',
                  value: {
                    code: 40010001,
                    message: 'cannot submit incoming wire transfer using this API',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request was rejected by validation. Common reasons include:\n\n- `cannot submit incoming wire transfer using this API` — sent `transfer_type: wire` with `direction: INCOMING`. Incoming wires cannot be initiated through this endpoint.\n- `invalid relationship_id` / `bank_id required for wire transfer` — missing the required relationship/bank identifier for the chosen `transfer_type`.\n- `bank_id should be empty for ach transfer` / `relationship_id should be empty for wire transfer` — provided the wrong identifier for the chosen `transfer_type`.\n- `only wire transfer type can provide additional information for the transfer` — `additional_information` was supplied on a non-wire request.\n- `amount must be greater than 0.00` / `deposit amount must be greater than or equal to <min>` / `withdrawal amount must be greater than <min>` — amount fails the minimum-amount checks.\n- `transfer_type must be either ach or wire` / `direction must be either incoming or outgoing` — invalid enum values.\n- `idempotency key was already used with a different request` — the `Idempotency-Key` was already used for this account with a request that differs in a compared field (see **Idempotency** above).\n',
        },
      },
      summary: 'Request a New Transfer',
      tags: ['Funding', 'Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateTransferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:account_id/transfers/:transfer_id',
    describeRoute({
      description: 'Request to close a transfer',
      operationId: 'deleteTransfer',
      responses: {
        '200': { description: 'Success' },
        '404': { description: 'Transfer Not Found' },
      },
      summary: 'Request to Close a Transfer',
      tags: ['Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          transfer_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/wallets',
    describeRoute({
      description:
        'Lists wallets for the account given in the path parameter. If an asset is specified and no wallet for the account and asset pair exists one will be created. If no asset is specified only existing wallets will be listed for the account. An account may have at most one wallet per asset.',
      operationId: 'listCryptoFundingWallets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CryptoWalletSchema)) },
          },
          description:
            'A single wallet object if an asset is specified or an array of wallet objects if no asset is specified',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Retrieve Crypto Funding Wallets',
      tags: ['Crypto Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset: Schema.optionalKey(Schema.String),
          chain: Schema.optionalKey(Schema.Literals(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'])),
          network: Schema.optionalKey(Schema.Literals(['ethereum', 'solana'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/wallets/transfers',
    describeRoute({
      description:
        'Returns an array of all transfers associated with the given account across all wallets.',
      operationId: 'listCryptoFundingTransfers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CryptoTransferSchema)),
            },
          },
          description: 'An array of transfer objects',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Retrieve Crypto Funding Transfers',
      tags: ['Crypto Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/wallets/transfers',
    describeRoute({
      description:
        'Creates a withdrawal request. Note that outgoing withdrawals must be sent to a whitelisted address and you must whitelist addresses at least 24 hours in advance. If you attempt to withdraw funds to a non-whitelisted address then the transfer will be rejected.',
      operationId: 'createCryptoTransferForAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CryptoTransferSchema)),
            },
          },
          description: 'Successfully requested a transfer.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                TravelRuleValidationError: {
                  $ref: '#/components/examples/TravelRuleValidationError',
                },
                WalletError: { value: { message: 'asset cannot be empty' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(TravelRuleErrorResponseSchema)),
            },
          },
          description: 'The request or travel rule information is invalid.',
        },
      },
      summary: 'Request a New Withdrawal',
      tags: ['Crypto Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateCryptoTransferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/wallets/transfers/:transfer_id',
    describeRoute({
      description: 'Returns a specific wallet transfer by passing into the query the transfer_id.',
      operationId: 'getCryptoFundingTransfer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CryptoTransferSchema)),
            },
          },
          description: 'A single crypto transfer object',
        },
      },
      summary: 'Retrieve a Crypto Funding Transfer',
      tags: ['Crypto Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          transfer_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:account_id/wallets/whitelists',
    describeRoute({
      description:
        'Returns the list of whitelisted withdrawal addresses for the specified account.',
      operationId: 'listWhitelistedAddress',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhitelistedAddressSchema)),
            },
          },
          description: 'An array of whitelisted objects',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'An array of whitelisted addresses',
      tags: ['Crypto Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:account_id/wallets/whitelists',
    describeRoute({
      description:
        'Submits a new whitelisted withdrawal address for the specified account. The chain is derived from the supplied asset symbol and address, and the same address cannot be whitelisted twice on the same chain.\n\nWhere travel rule reporting applies to the account, supply travel rule information for the destination wallet. Use the `Search VASPs` endpoint to find the VASP DID for the destination exchange. For a self-hosted wallet, set `beneficiary_is_self_hosted` to true. If the exchange is not in the directory, provide its information in `beneficiary_manual_entry`.\n\nNote that whitelisted addresses must wait at least 24 hours before they can be used as a withdrawal destination.',
      operationId: 'createWhitelistedAddress',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhitelistedAddressSchema)),
            },
          },
          description: 'Successfully requested a whitelisted address',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                TravelRuleValidationError: {
                  $ref: '#/components/examples/TravelRuleValidationError',
                },
                WalletError: { value: { message: 'asset cannot be empty' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(TravelRuleErrorResponseSchema)),
            },
          },
          description: 'The request or travel rule information is invalid.',
        },
      },
      summary: 'Request a new whitelisted address',
      tags: ['Crypto Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.String.annotate({ description: 'The address to be whitelisted' }),
          ),
          asset: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Symbol of underlying asset for the whitelisted address',
            }),
          ),
          chain: Schema.optionalKey(
            Schema.Literals(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']).annotate({
              description:
                'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
            }),
          ),
          travel_rule_info: Schema.optionalKey(TravelRuleInfoSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:account_id/wallets/whitelists/:whitelisted_address_id',
    describeRoute({
      description:
        'Deletes a whitelisted withdrawal address from the specified account by ID. Subsequent withdrawals targeting the deleted address will be rejected.',
      operationId: 'deleteWhitelistedAddress',
      responses: { '200': { description: 'Successfully deleted a whitelisted address' } },
      summary: 'Delete a whitelisted address',
      tags: ['Crypto Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          whitelisted_address_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/accounts/:account_id/wallets/whitelists/:whitelisted_address_id/travel-rule-info',
    describeRoute({
      description:
        "You are required to supply travel rule information for the crypto wallets you're withdrawing to.\n\nIt is preferred that you use the `Search VASPs` endpoint to find the VASP DID for the exchange you are withdrawing to,\notherwise, if it's a self-hosted wallet, please set `beneficiary_is_self_hosted` to true.\n\nIf the exchange cannot be found in our directory, please supply the information manually using the `beneficiary_manual_entry` object.",
      operationId: 'updateWhitelistedAddressTravelRuleInfo',
      responses: {
        '200': { description: 'Successfully updated travel rule information' },
        '400': {
          content: {
            'application/json': {
              examples: {
                TravelRuleValidationError: {
                  $ref: '#/components/examples/TravelRuleValidationError',
                },
                WalletError: { value: { message: 'travel_rule_info is missing' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(TravelRuleErrorResponseSchema)),
            },
          },
          description: 'The request or travel rule information is invalid.',
        },
      },
      summary: 'Update travel rule information for a whitelisted wallet',
      tags: ['Crypto Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          whitelisted_address_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(UpdateWhitelistedAddressTravelRuleInfoRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/activities',
    describeRoute({
      description:
        'Returns a list of activities\n\nNotes:\n* Pagination is handled using the `page_token` and `page_size` parameters.\n* `page_token` represents the ID of the last item on your current page of results.\n   For example, if the ID of the last activity in your first response is `20220203000000000::045b3b8d-c566-4bef-b741-2bf598dd6ae7`, you would pass that value as `page_token` to retrieve the next page of results.\n\n* If specified with a `direction` of `desc`, for example, the results will end before the activity with the specified ID.\n* If specified with a `direction` of `asc`, results will begin with the activity immediately after the one specified.\n* `page_size` is the maximum number of entries to return in the response.\n* If `date` is not specified, the default and maximum value is 100.\n* If `date` is specified, the default behavior is to return all results, and there is no maximum page size.',
      operationId: 'getAccountActivities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ActivitySchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Retrieve Account Activities',
      tags: ['Accounts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          activity_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ActivityTypeFilterSchema)),
            ),
          ),
          category: Schema.optionalKey(Schema.Literals(['trade_activity', 'non_trade_activity'])),
          order_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/activities/:activity_type',
    describeRoute({
      description:
        "Retrieves an array of Activity by type.\n\nIf {activity_type} is provided as part of the URL, category cannot be provided as query parameter. They are mutually exclusive.\n\nNotes:\n* Pagination is handled using the `page_token` and `page_size` parameters.\n* `page_token` represents the ID of the end of your current page of results.\n  for example if in your first response the id of the last Activity item returned in the array was `20220203000000000::045b3b8d-c566-4bef-b741-2bf598dd6ae7`, you'd pass that value as `page_token` to get the next page of results\n\n* If specified with a `direction` of `desc`, for example, the results will end before the activity with the specified ID.\n* If specified with a `direction` of `asc`, results will begin with the activity immediately after the one specified.\n* `page_size` is the maximum number of entries to return in the response.\n* If `date` is not specified, the default and maximum value is 100.\n* If `date` is specified, the default behavior is to return all results, and there is no maximum page size.",
      operationId: 'getAccountActivitiesByType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ActivitySchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Retrieve Account Activities of Specific Type',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ activity_type: ActivityTypeFilterSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          order_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/ira_excess_contributions',
    describeRoute({
      description: 'Returns all overcontributed IRA accounts',
      operationId: 'listIRAExcessContributions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(OvercontributedIRAAccountSchema)),
              ),
            },
          },
          description: 'list of overcontributed IRA accounts',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Retrieve Excess Contributions',
      tags: ['IRA'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/options/approvals',
    describeRoute({
      description:
        'This endpoint retrieves options trading level approval requests. Query parameters can be specified to filter the results. If multiple query parameters are specified, the results will be filtered to include only those that match all of the specified parameters. Each query parameter can only be specified once.',
      operationId: 'requestListOptionsApprovals',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptionsApprovalsListSchema)),
            },
          },
          description: 'The request was submitted successfully.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The request body is invalid.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Client does not exist, you do not have access to the client, or "client_secret" is incorrect.\n',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'The correspondent entity does not have access to options approvals or the account does not exist.\n',
        },
      },
      summary: 'Retrieve options level approval requests (BETA)',
      tags: ['Accounts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'],
            }),
          ),
          requested_level: Schema.optionalKey(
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
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3])))
              .annotate({
                description:
                  'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
                jsonSchemaExamples: [3],
              }),
          ),
          approved_level: Schema.optionalKey(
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
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3])))
              .annotate({
                description:
                  'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
                jsonSchemaExamples: [3],
              }),
          ),
          status: Schema.optionalKey(OptionsApprovalStatusSchema),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          page_token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MA=='] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/positions',
    describeRoute({
      deprecated: true,
      description:
        "Retrieves a list of the account's open positions.\nThis endpoint is deprecated and will be removed in the future. Please use the [GET /v1/reporting/eod/positions endpoint](https://docs.alpaca.markets/reference/get-v1-reporting-eod-positions) instead.\n",
      operationId: 'get-v1-accounts-positions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Example 1': {
                  value: {
                    as_of: '2022-08-04T16:00:00-04:00',
                    positions: {
                      '000c8a47-7487-430b-94e1-e628a71cd123': [
                        {
                          asset_class: 'us_equity',
                          asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
                          asset_marginable: true,
                          avg_entry_price: '172.34',
                          change_today: '0',
                          cost_basis: '13.63999992516',
                          current_price: '166.13',
                          exchange: 'NASDAQ',
                          lastday_price: '166.13',
                          market_value: '13.14850404762',
                          qty: '0.079145874',
                          qty_available: '0.079145874',
                          side: 'long',
                          symbol: 'AAPL',
                          unrealized_intraday_pl: '0',
                          unrealized_intraday_plpc: '0',
                          unrealized_pl: '-0.49149587754',
                          unrealized_plpc: '-0.0360334223047464',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    as_of: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    positions: Schema.optionalKey(Schema.Struct({})),
                  }),
                ),
              ),
            },
          },
          description:
            "The response contains two fields:\n\nasof: the timestamp for which the positions are returned. It is always the last market close\n\npositions: an account-id to position list map, contains the requested page's accounts\nThe positions map is empty for the last page.\n\nNote: when fetching bulk positions, which can take multiple minutes depending on the number of accounts managed have, a market close can happen, and after that a new set of results might be returned. To make sure results are consistent, please always check that the as_of field didn't change during the whole fetching process.",
        },
      },
      summary: 'Bulk Fetch All Accounts Positions',
      tags: ['Trading'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agreements',
    describeRoute({
      description:
        'Create a signed agreement for a party.\n\nUse this endpoint to record party-level agreements after party creation (for example\n`certifications_and_resolutions_statement` when it was not included on `POST /v1/parties`),\nor to record per-account agreements that require an `account_id`.\nParty-level agreements cannot be added via `PATCH /v1/parties/{id}` — use this endpoint instead.\n\nSee [Business Trading Accounts — Party-Level Agreements](https://docs.alpaca.markets/us/docs/business-trading-accounts#party-level-agreements)\nfor the party-first onboarding flow.\n',
      operationId: 'createAgreement',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                perAccountNaturalPerson: {
                  summary: 'Per-account agreement created',
                  value: {
                    account_id: 'd7e8f9a0-b1c2-3d4e-5f67-890123456789',
                    agreement: 'customer_agreement',
                    ip_address: '192.168.1.100',
                    party_id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
                    revision: '19.2024.01',
                    signed_at: '2024-01-15T11:00:00Z',
                  },
                },
                perPartyLegalEntity: {
                  summary: 'Certifications and resolutions created',
                  value: {
                    agreement: 'certifications_and_resolutions_statement',
                    ip_address: '10.0.0.50',
                    party_id: 'e4d3c2b1-a098-7654-3210-fedcba987654',
                    revision: '01.2024.02',
                    signed_at: '2024-08-18T14:00:00Z',
                    signer_party_id: 'b5c7e1a2-3d4f-4e5a-8b6c-9d0e1f2a3b4c',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SignedAgreementSchema)),
            },
          },
          description: 'Agreement created successfully',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalidRequest: {
                  summary: 'Validation failed',
                  value: {
                    error: 'invalid_request',
                    error_description: 'Validation failed',
                    fields: [{ name: 'signer_party_id' }],
                  },
                },
                partyNotFound: {
                  summary: 'Party not found',
                  value: { error: 'party_not_found', error_description: 'Party not found' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(PartyErrorResponseSchema)),
            },
          },
          description:
            'Invalid request. Common causes include an unknown party_id (party_not_found),\nmissing required fields (including `party_id`), an invalid agreement type for\nthe party, a missing `account_id` for a per-account agreement, or an invalid\n`signer_party_id` for a legal entity.\n',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                forbidden: {
                  summary: 'Party belongs to another correspondent',
                  value: { error: 'forbidden', error_description: 'Access to party is forbidden' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(PartyErrorResponseSchema)),
            },
          },
          description: 'The party does not belong to the authenticated correspondent.',
        },
      },
      summary: 'Create a Signed Agreement',
      tags: ['Agreements'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateAgreementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets',
    describeRoute({
      description: 'Returns all assets',
      operationId: 'getAssets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssetSchema))),
            },
          },
          description: 'An array of asset objects.',
        },
      },
      summary: 'Retrieve All Assets',
      tags: ['Assets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['active', 'inactive', 'all'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('all')))
            .annotate({ jsonSchemaExamples: ['all'] }),
          asset_class: Schema.Literals(['us_equity', 'crypto'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('us_equity')))
            .annotate({ jsonSchemaExamples: ['us_equity'] }),
          attributes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'ptp_no_exception',
                  'ptp_with_exception',
                  'ipo',
                  'has_options',
                  'options_late_close',
                  'fractional_eh_enabled',
                  'overnight_tradable',
                  'overnight_halted',
                ]),
              ),
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({ jsonSchemaExamples: [['ptp_no_exception', 'ipo']] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/:symbol_or_asset_id',
    describeRoute({
      description: 'Returns the requested asset, if found',
      operationId: 'getAssetBySymbolOrId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssetSchema)) },
          },
          description: 'Returns asset',
        },
        '404': { description: 'Asset not found' },
      },
      summary: 'Retrieve an Asset by ID',
      tags: ['Assets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_asset_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/entry-requirements',
    describeRoute({
      description: 'Returns all entry-requirements',
      operationId: 'get-asset-entry-requirements',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AssetEntryRequirementsSchema)),
              ),
            },
          },
          description: 'An array of asset entry requirement objects.',
        },
      },
      summary: 'Retrieve Entry Requirements for requested assets',
      tags: ['Assets'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/fixed_income/us_corporates',
    describeRoute({
      description:
        'Serves the list of US corporates available at Alpaca. The response is sorted by ISIN.',
      operationId: 'UsCorporates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UsCorporatesRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Get US corporates',
      tags: ['Assets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bond_status: Schema.optionalKey(BondStatusSchema),
          isins: Schema.optionalKey(Schema.String),
          cusips: Schema.optionalKey(Schema.String),
          tickers: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/fixed_income/us_treasuries',
    describeRoute({
      description:
        'Serves the list of US treasuries available at Alpaca. The response is sorted by ISIN.',
      operationId: 'UsTreasuries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UsTreasuriesRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Get US treasuries',
      tags: ['Assets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subtype: Schema.optionalKey(TreasurySubtypeSchema),
          bond_status: Schema.optionalKey(BondStatusSchema),
          cusips: Schema.optionalKey(Schema.String),
          isins: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/calendar',
    describeRoute({
      description:
        'The calendar API serves the full list of market days from 1970 to 2029. It can also be queried by specifying a start and/or end time to narrow down the results. In addition to the dates, the response also contains the specific open and close times for the market days, taking into account early closures.\n',
      operationId: 'LegacyCalendar',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyPublicCalendarRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Get US Market Calendar',
      tags: ['Calendar'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_type: Schema.optionalKey(Schema.Literals(['TRADING', 'SETTLEMENT'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cash_interest/apr_tiers',
    describeRoute({
      description:
        'List all available APR tiers. These tiers may be assigned to an account, and will be used to determine the interest rate paid on uninvested cash balances.',
      operationId: 'get-v1-list-apr-tiers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListAPRTiersResponseSchema)),
            },
          },
          description:
            'Successful response, returns a list of APR tiers or none if no tiers are available.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unauthorized. Please check your API key and try again.',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Too many requests. Please wait a moment and try again.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'A server error occurred. Please contact Alpaca.',
        },
      },
      summary: 'List APR Tiers',
      tags: ['Cash Interest'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clock',
    describeRoute({
      description:
        'The clock API serves the current market timestamp, whether or not the market is currently open, as well as the times of the next market open and close.\n',
      operationId: 'LegacyClock',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyClockSchema)) },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Get US Market Clock',
      tags: ['Calendar'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/corporate_actions/announcements',
    describeRoute({
      deprecated: true,
      description:
        'This endpoint is deprecated, please use [the new corporate actions endpoint](https://docs.alpaca.markets/reference/corporateactions-1) instead.',
      operationId: 'getCorporateAnnouncements',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AnnouncementSchema))),
            },
          },
          description: 'OK',
        },
        '400': BadRequestResponse,
      },
      summary: 'Retrieve Announcements',
      tags: ['Corporate Actions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ca_types: Schema.String,
          since: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          until: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          symbol: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          date_type: Schema.optionalKey(
            Schema.Literals(['declaration_date', 'ex_date', 'record_date', 'payable_date']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/corporate_actions/announcements/:id',
    describeRoute({
      deprecated: true,
      description:
        'This endpoint is deprecated, please use [the new corporate actions endpoint](https://docs.alpaca.markets/reference/corporateactions-1) instead.',
      operationId: 'get-GET-v1-corporate_actions-announcements-id',
      responses: {
        '200': { description: 'An Announcement object.' },
        '400': { description: 'The body in the request is not valid' },
        '422': { description: 'Invalid input value.' },
        '500': { description: 'A server error occurred. Please contact Alpaca.' },
      },
      summary: 'Retrieve a Specific Announcement',
      tags: ['Corporate Actions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/country-info',
    describeRoute({
      description:
        'The Country Info API serves country information for every supported countries including risk ratings and supported crypto states where applicable.',
      operationId: 'queryCountryInfos',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                countries: {
                  summary: 'Example response',
                  value: {
                    USA: {
                      crypto_risk_rating: 'medium',
                      crypto_supported_states: [
                        'CA',
                        'CT',
                        'GA',
                        'IA',
                        'ID',
                        'IL',
                        'IN',
                        'KS',
                        'KY',
                        'MA',
                        'MD',
                        'ME',
                        'MI',
                        'MS',
                        'MO',
                        'MT',
                        'NC',
                        'ND',
                        'NE',
                        'OH',
                        'RI',
                        'SD',
                        'UT',
                        'VT',
                        'WA',
                      ],
                      full_name: 'United States of America',
                      securities_risk_rating: 'medium',
                    },
                    ZAF: {
                      crypto_risk_rating: 'high',
                      full_name: 'South Africa',
                      securities_risk_rating: 'high',
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CountryInfosSchema)),
            },
          },
          description: 'Returns the countries information as a map',
        },
      },
      summary: 'Retrieve countries information',
      tags: ['Country Info'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/accounts/status',
    describeRoute({
      description:
        "The accounts events API provides streaming of account changes as they occur, via SSE (server sent events). Past events can also be queried.\n\nEvents are generated for changes to the following account properties:\n- account_blocked\n- admin_configurations\n- cash_interest\n- crypto_status\n- kyc_results\n- options\n- status\n- trading_blocked\n\nOnly the changed properties are included in the event payload.\n\nQuery Parameter Rules:\n- `since_id` and `until_id` are deprecated and available only to select broker partners; use `since_ulid` and `until_ulid` instead\n- `since` is required if `until` specified\n- `since_id` is required if `until_id` specified\n- `since_ulid` is required if `until_ulid` specified\n- `since`, `since_id` and `since_ulid` can't be used at the same time\n\nBehavior:\nThis API supports querying a range of events, starting now or in the past. If the end of the range is in the future or not specified, the connection is kept open and future events are pushed.\n\nTo be specific:\n- if `since`, `since_id` or `since_ulid` is not specified, this will not return any historic data\n- if `until`, `until_id` or `until_ulid` is reached, the stream will end with a status of 200\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      operationId: 'subscribeToAccountStatusSSE',
      responses: {
        '200': {
          content: {
            'text/event-stream': {
              examples: {},
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AccountStatusEventSchema))),
            },
          },
          description:
            'Connected. Events will now start streaming as long as you keep the connection open.',
        },
      },
      summary: 'Subscribe to Account Status Events (SSE)',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          until_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          since_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/journals/status',
    describeRoute({
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to journal status updates as they get processed by our backoffice.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since_id` and `until_id` are deprecated and available only to select broker partners; use `since_ulid` and `until_ulid` instead\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since_ulid` required if `until_ulid` specified\n- `since`, `since_id` or `since_ulid`  can't be used at the same time\nBehavior:\n- if `since`, `since_id` or `since_ulid` not specified this will not return any historic data\n- if `until`, `until_id` or `until_ulid` reached stream will end (status 200)\n\n---\n\nThere is no compatibility between /v1/events/journals/status and /v2/events/journals/status, the ids (ulid) are always different, and the number of events might also different\n\nPlease note that the new `/v2` endpoint, is the same as, and was originally available under `/v2beta1`.\nWe encourage all customers to adjust their codebase from that interim beta endpoint to the `/v2` stable endpoint.\nIn the near future we will setup permanent redirect from `/v2beta1` to `/v2` before we completely remove the beta endpoint.\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      operationId: 'subscribeToJournalStatusSSE',
      responses: {
        '200': {
          content: {
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(JournalStatusEventSchema))),
            },
          },
          description:
            'Connected. Events will now start streaming as long as you keep the connection open.',
        },
      },
      summary: 'Subscribe to Journal Events (SSE) (Legacy)',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          until_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          since_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/nta',
    describeRoute({
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to non-trading activities updates as they get processed by our backoffice, for both end-user and firm accounts.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nYou can listen to when NTAs are pushed such as CSDs, JNLC (journals) or FEEs.\n\nQuery Params Rules:\n- `since_id` and `until_id` are deprecated and available only to select broker partners; use `since_ulid` and `until_ulid` instead\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since_ulid` required if `until_ulid` specified\n- `since`, `since_id` or `since_ulid`  can't be used at the same time\nBehavior:\n- if `since`, `since_id` or `since_ulid` not specified this will not return any historic data\n- if `until`, `until_id` or `until_ulid` reached stream will end (status 200)'",
      operationId: 'get-v1-events-nta',
      responses: {
        '200': {
          content: {
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(NonTradeActivityEventSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Subscribe to Non-Trading Activities Events (SSE)',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          until_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          since_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          include_preprocessing: Schema.optionalKey(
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
          group_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/transfers/status',
    describeRoute({
      deprecated: true,
      description:
        "**Deprecation notice**\n\nAs part of the deprecation process, the legacy transfer events API is now only available for existing broker-partners at `GET /v1/events/transfers/status` and for compatibility reasons.\n\nAll new broker partners will not have the option to use the legacy transfer events endpoint.\n\nThey should integrate with the new `/v2/events/funding/status` endpoint instead.\n\nAlso, all existing broker partners are now recommended to upgrade to the `/v2/events/funding/status` endpoint, which provides faster event delivery times.\n\n---\n\nThe Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to transfer status updates as they get processed by our backoffice, for both end-user and firm accounts.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since_id` and `until_id` are deprecated and available only to select broker partners; use `since_ulid` and `until_ulid` instead\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since_ulid` required if `until_ulid` specified\n- `since`, `since_id` or `since_ulid`  can't be used at the same time\nBehavior:\n- if `since`, `since_id` or `since_ulid` not specified this will not return any historic data\n- if `until`, `until_id` or `until_ulid` reached stream will end (status 200)\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.",
      operationId: 'subscribeToTransferStatusSSE',
      responses: {
        '200': {
          content: {
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransferStatusEventSchema))),
            },
          },
          description:
            'Connected. Events will now start streaming as long as you keep the connection open.',
        },
        '410': { description: 'Deprecated. The endpoint is not available for this partner.' },
      },
      summary: 'Subscribe to Transfer Events (SSE) (Legacy)',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          until_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          since_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/fpsl/analytics/:account_id/loans',
    describeRoute({
      description:
        'Returns aggregated FPSL interest and loan-activity counts for one account over a date range. Use this for "earned so far this month" customer UIs and for supervisory spot-checks against your internal accrual model.\n\nThe `{account_id}` path parameter accepts a account UUID (aggregation for that account).',
      operationId: 'get-v1-fpsl-analytics-account-loans',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FPSLAnalyticsLoansResponseSchema)),
            },
          },
          description: 'Returns the aggregated FPSL loan analytics for the account.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FPSLErrorSchema)) },
          },
          description:
            'One of the request parameters is invalid. See the returned message for details.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FPSLErrorSchema)) },
          },
          description:
            'Authentication headers are missing or invalid. Make sure you authenticate your request with a valid API key.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FPSLErrorSchema)) },
          },
          description: 'User has no access to a resource.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FPSLErrorSchema)) },
          },
          description:
            'Internal server error. We recommend retrying these later. If the issue persists, please contact us on Slack or on the Community Forum.',
        },
      },
      summary: 'Read FPSL Loans Analytics for an Account',
      tags: ['FPSL Program'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/fpsl/loans',
    describeRoute({
      description:
        'Returns a list of all FPSL loans that match the specified filter criteria, ordered in ascending order by `date`, `account_number`, and `symbol`. Each entry represents a loan of a `symbol` on a given `date`, made on behalf of the specified `account_number`.',
      operationId: 'get-v1-list-fpsl-loans',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListFPSLLoansResponseSchema)),
            },
          },
          description:
            'Returns a list of FPSL loans for the account, or an empty list if no loans are found.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FPSLErrorSchema)) },
          },
          description:
            'One of the request parameters is invalid. See the returned message for details.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FPSLErrorSchema)) },
          },
          description:
            'Authentication headers are missing or invalid. Make sure you authenticate your request with a valid API key.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FPSLErrorSchema)) },
          },
          description: 'User has no access to a resource.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FPSLErrorSchema)) },
          },
          description:
            'Internal server error. We recommend retrying these later. If the issue persists, please contact us on Slack or on the Community Forum.',
        },
      },
      summary: 'List FPSL Loans',
      tags: ['FPSL Program'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/fpsl/tiers',
    describeRoute({
      description: 'List all available FPSL tiers. These tiers may be assigned to an account.',
      operationId: 'get-v1-list-fpsl-tiers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FPSLTierSchema))),
            },
          },
          description:
            'Successful response, returns a list of FPSL tiers or none if no tiers are available.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unauthorized. Please check your API key and try again.',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Too many requests. Please wait a moment and try again.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'A server error occurred. Please contact Alpaca.',
        },
      },
      summary: 'List FPSL Tiers',
      tags: ['FPSL Program'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding',
    describeRoute({
      description:
        'Returns a list of instant funding records based on the query parameters. The results are\npaginated, sorted, and filtered based on the parameters provided.',
      operationId: 'get-v1-instant-funding-list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InstantFundingSchema))),
            },
          },
          description: 'list of transfers',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Get Instant Funding List',
      tags: ['Instant Funding'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(ListSortBySchema),
          sort_order: Schema.optionalKey(SortOrderSchema),
          limit: Schema.optionalKey(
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
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          system_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          deadline: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(InstantFundingStatusSchema),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/instant_funding',
    describeRoute({
      description:
        'Creates an instant funding request. The request will be processed and the funds will be\nmade available to the account in the form of a Memopost non trade activity. Upon settlement\nthe Memoposted will be corrected to a CSD activity.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one transfer. A subsequent request returns the previously created\ntransfer with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when creating\ntransfers. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate transfers. Use a client-generated unique value (e.g. UUID).\n',
      operationId: 'post-v1-instant-funding',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InstantFundingSchema)),
            },
          },
          description: 'Instant transfer request created.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Unprocessable Entity. Returned when an idempotency key is reused with a different request body.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Create an instant funding request',
      tags: ['Instant Funding'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateIFTransferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/:instant_funding_id',
    describeRoute({
      description: 'Returns an instant funding transfer based on the ID supplied.',
      operationId: 'get-v1-instant-funding-single',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InstantFundingSchema)),
            },
          },
          description: 'Successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Get an instant funding request',
      tags: ['Instant Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ instant_funding_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/instant_funding/:instant_funding_id',
    describeRoute({
      description: 'Cancels a single instant funding request based on the ID supplied if possible.',
      operationId: 'delete-v1-instant-funding-single',
      responses: {
        '204': { description: 'Successful response.' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Cancel an instant funding request',
      tags: ['Instant Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ instant_funding_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/limits',
    describeRoute({
      description:
        'Returns globally configured limits for the correspondent. These limits are used to determine\nthe maximum amount that can be extended to all accounts, and reaching this limit will result\nin further requests to create instant funding requests being rejected.',
      operationId: 'get-v1-instant-funding-correspondent-limits',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CorrespondentLimitSchema)),
            },
          },
          description: 'correspondent instant funding limits',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Get instant funding limits',
      tags: ['Instant Funding'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/limits/accounts',
    describeRoute({
      description: 'Returns the limits for individual partner accounts.',
      operationId: 'get-v1-instant-funding-account-limits',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AccountLimitSchema))),
            },
          },
          description: 'individual broker account limits',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Get instant funding account limits',
      tags: ['Instant Funding'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_numbers: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/reports',
    describeRoute({
      description:
        'Returns instant funding reports which are to be used for daily reconciliation reporting.',
      operationId: 'get-v1-instant-funding-reports',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ReportsResponseSchema))),
            },
          },
          description: 'Successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Get instant funding report',
      tags: ['Instant Funding'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_type: Schema.optionalKey(Schema.Literals(['summary', 'detail'])),
          system_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/settlements',
    describeRoute({
      description: 'Returns all settlements filtered by status if provided.',
      operationId: 'get-v1-instant-funding-settlements',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SettlementsResponseSchema)),
            },
          },
          description: 'Successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'List settlements',
      tags: ['Instant Funding'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ statuses: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/instant_funding/settlements',
    describeRoute({
      description:
        'Creates a new settlement, which will trigger the reconciliation process for all included\ntransfers and their interests. There is a limit of 50,000 transfers per settlement. If more\nthan 50,000 transfers need to be settled, they should be batched in multiple settlements.',
      operationId: 'post-v1-instant-funding-settlements',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SettlementResponseSchema)),
            },
          },
          description: 'Settlement created.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Create a new settlement',
      tags: ['Instant Funding'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateSettlementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instant_funding/settlements/:settlement_id',
    describeRoute({
      description: 'Returns the settlement specified by the path parameter.',
      operationId: 'get-v1-instant-funding-settlements-single',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SettlementResponseSchema)),
            },
          },
          description: 'Successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Get a single settlement',
      tags: ['Instant Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ settlement_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ipos',
    describeRoute({
      description:
        'Returns a paginated list of IPO offerings currently known to Alpaca.\n\nUse this endpoint to power IPO discovery surfaces (e.g. an "Upcoming IPOs" list). Real-time lifecycle changes (availability, prospectus, 60-minute mail, allocations, cancellations) are pushed over the [IPO Events Stream](#operation/subscribeToIPOEventsSSE).\n',
      operationId: 'listIPOOfferings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { default: { $ref: '#/components/examples/IPOOfferingListExample' } },
              schema: resolver(Schema.toStandardSchemaV1(IPOOfferingListResponseSchema)),
            },
          },
          description: 'A page of IPO offerings.',
        },
      },
      summary: 'List IPO Offerings',
      tags: ['IPO'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          availability: Schema.optionalKey(
            Schema.Literals(['available', 'not_available', 'closed']),
          ),
          ticker: Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ipos/:offering_reference',
    describeRoute({
      description:
        'Returns a single IPO offering by `offering_reference`.\n\nThe `offering_reference` value matches the one delivered on the [IPO Events Stream](#operation/subscribeToIPOEventsSSE).\n',
      operationId: 'getIPOOffering',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { default: { $ref: '#/components/examples/IPOOfferingGetExample' } },
              schema: resolver(Schema.toStandardSchemaV1(IPOOfferingResponseSchema)),
            },
          },
          description: 'The requested IPO offering.',
        },
        '404': { description: 'No IPO offering exists for the given `offering_reference`.' },
      },
      summary: 'Retrieve an IPO Offering',
      tags: ['IPO'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ offering_reference: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jit/settlements',
    describeRoute({
      description: 'Returns all JIT settlements filtered by status if provided.',
      operationId: 'get-v1-jit-settlements',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SettlementsResponseSchema)),
            },
          },
          description: 'Successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'List all JIT Settlements',
      tags: ['Funding'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ statuses: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jit/settlements',
    describeRoute({
      description:
        'Creates a new JIT settlement, which will trigger the reconciliation process for all included accounts. There is a limit of 150,000 accounts per settlement. If more than 150,000 accounts need to be settled, they should be batched in multiple settlements.\n',
      operationId: 'post-v1-jit-settlements',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SettlementResponseSchema)),
            },
          },
          description: 'Settlement created.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Create a new JIT settlement',
      tags: ['Funding'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateJITSettlementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jit/settlements/:settlement_id',
    describeRoute({
      description: 'Returns the JIT settlement specified by the path parameter.',
      operationId: 'get-v1-jit-settlements-single',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SettlementResponseSchema)),
            },
          },
          description: 'Successful response.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Get a single JIT settlement',
      tags: ['Funding'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ settlement_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journals',
    describeRoute({
      description: 'Returns an array of journal objects.',
      operationId: 'getAllJournals',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(JournalSchema))),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'One of the parameters is invalid.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Result set exceeds 100,000 records.',
        },
      },
      summary: 'Retrieve a List Journals',
      tags: ['Journals'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(JournalStatusSchema),
          entry_type: Schema.optionalKey(Schema.Literals(['JNLC', 'JNLS'])),
          to_account: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          from_account: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journals',
    describeRoute({
      description:
        'A journal can be JNLC (move cash) or JNLS (move shares), dictated by `entry_type`. Generally, journal requests are subject to approval and starts from the `pending` status. The status changes are propagated through the Event API. Under certain conditions agreed for the partner, such journal transactions that meet the criteria are executed right away.\n\n**Idempotency**: Reusing the same key with an identical request returns the\npreviously created journal without creating a duplicate. Reusing the same key with\na different request returns `422 Unprocessable Entity`.\n',
      operationId: 'createJournal',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JournalSchema)) },
          },
          description: 'The New Journal object',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'One of the parameters is invalid.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'The amount requested to move is not available.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'One of the account is not found.',
        },
        '422': IdempotencyKeyConflictResponse,
      },
      summary: 'Create a Journal',
      tags: ['Journals'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateJournalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/journals/:journal_id',
    describeRoute({
      description:
        'You can query a specific journal entry that you submitted to Alpaca by passing into the query the journal_id.\n\nWill return a journal entry if a journal entry with journal_id exists, otherwise will throw an error.',
      operationId: 'get-v1-journals-journal_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JournalSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a Single Journal Entry',
      tags: ['Journals'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ journal_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/journals/:journal_id',
    describeRoute({
      description:
        'You can delete a journal only while it is `pending` or `queued`. A journal that has moved past those statuses, including one that has been executed, cannot be deleted. To reverse an executed journal, create a mirror journal entry.',
      operationId: 'deleteJournalById',
      responses: {
        '204': { description: 'The cancel request succeeded. (No-content)\n' },
        '404': { description: 'The journal is not found.\n' },
        '422': { description: 'The journal is not pending or queued.\n' },
      },
      summary: 'Cancel a Journal',
      tags: ['Journals'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ journal_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journals/batch',
    describeRoute({
      description:
        'You can create a batch of journal requests by using this endpoint. This is enabled on JNLC type Journals for now only.\n\nEvery single request must be valid for the entire batch operation to succeed.\n\nIn the case of a successful request, the response will contain an array of journal objects with an extra attribute error_message in the case when a specific account fails to receive a journal.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one batch. A subsequent request returns the previously created\nbatch with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when creating\njournal batches. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate batches. Use a client-generated unique value (e.g. UUID).',
      operationId: 'createBatchJournal',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BatchJournalResponseSchema))),
            },
          },
          description:
            'an array of journal objects with an extra attribute error_message in the case when a specific account fails to receive a journal.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Unprocessable Entity. Returned when an idempotency key is reused with a different request body.',
        },
      },
      summary: 'Create a Batch Journal Transaction (One-to-Many)',
      tags: ['Journals'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BatchJournalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/journals/reverse_batch',
    describeRoute({
      description:
        'You can also create a batch journal request by using the following endpoint. This is enabled on JNLC for now only.\n\nNote that if there is an invalid account_id the whole batch operation will be canceled.\nEvery single request must be valid for the entire batch operation to succeed.\n\nA successful response contains an array of JNLC journal objects. If any account or entry is invalid, the whole batch operation is canceled and no per-item error result is returned.',
      operationId: 'post-v1-journals-reverse_batch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(JNLCSchema))),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Invalid Request Body' },
        '403': { description: 'Insufficient Balance (JNLC) or Insufficient Assets (JNLS)' },
        '404': { description: 'Account not found' },
      },
      summary: 'Create a Reverse Batch Journal Transaction (Many-to-One)',
      tags: ['Journals'],
    }),
    validator('json', Schema.toStandardSchemaV1(ReverseBatchJournalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/oauth/authorize',
    describeRoute({
      description: 'The operation issues an OAuth code which can be used in the OAuth code flow.\n',
      operationId: 'authorizeOAuthToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizeOAuthTokenResponseSchema)),
            },
          },
          description: 'Successfully issued a code.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description:
            'Client does not exist, you do not have access to the client, or "client_secret" is incorrect.\n',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Redirect URI or scope is invalid.\n',
        },
      },
      summary: 'Authorize an OAuth Token',
      tags: ['OAuth'],
    }),
    validator('json', Schema.toStandardSchemaV1(OAuthTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/oauth/clients/:client_id',
    describeRoute({
      description:
        'The endpoint returns the details of OAuth client to display in the authorization page.\n',
      operationId: 'getOAuthClient',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    client_id: '7a3c52a910e1dc2abbb14da2b6b8e711',
                    description: 'Sample description',
                    live_trading_approved: false,
                    name: 'TradingApp',
                    privacy_policy: '',
                    redirect_uri: ['http://localhost'],
                    status: 'ACTIVE',
                    terms_of_use: '',
                    url: 'http://test.com',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OathClientResponseSchema)),
            },
          },
          description: 'Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Client does not exist or you do not have access to the client.\n',
        },
      },
      summary: 'Get an OAuth client',
      tags: ['OAuth'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response_type: Schema.optionalKey(
            Schema.Literals(['code', 'token']).annotate({ jsonSchemaExamples: ['token'] }),
          ),
          redirect_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/authorize'] }),
          ),
          scope: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['general'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/oauth/token',
    describeRoute({
      description: 'The operation issues an OAuth code which can be used in the OAuth code flow.\n',
      operationId: 'issueOAuthToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    access_token: '87586f14-c3f4-4912-b107-f75bc17ff87a',
                    scope: 'general',
                    token_type: 'Bearer',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IssueOAuthTokenResponseSchema)),
            },
          },
          description: 'Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description:
            'Client does not exist, you do not have access to the client, or "client_secret" is incorrect.\n',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Redirect URI or scope is invalid.\n',
        },
      },
      summary: 'Issue an OAuth token',
      tags: ['OAuth'],
    }),
    validator('json', Schema.toStandardSchemaV1(OAuthTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/options/contracts',
    describeRoute({
      description:
        'This endpoint allows you to retrieve a list of option contracts based on various filtering criteria.\nBy default only active contracts that expire before the upcoming weekend are returned.\n',
      operationId: 'get-options-contracts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_page_token: Schema.optionalKey(NextPageTokenSchema),
                    option_contracts: Schema.Array(OptionContractSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Successful Response.',
        },
      },
      summary: 'Get Option Contracts (BETA)',
      tags: ['Assets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          underlying_symbols: Schema.optionalKey(Schema.String),
          show_deliverables: Schema.optionalKey(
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
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
          expiration_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expiration_date_gte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expiration_date_lte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          root_symbol: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['call', 'put'])),
          style: Schema.optionalKey(Schema.Literals(['american', 'european'])),
          strike_price_gte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          strike_price_lte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MA=='] })),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          ppind: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/options/contracts/:symbol_or_id',
    describeRoute({
      description:
        'Get an option contract by symbol or contract ID. The symbol or id should be passed in as a path parameter.',
      operationId: 'get-option-contract-symbol_or_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptionContractSchema)),
            },
          },
          description: 'An option contract',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Contract Not Found': {
                  value: {
                    code: 40410000,
                    message: 'option contract TSLA231110C00021000 not found',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      summary: 'Get an option contract by ID or Symbol (BETA)',
      tags: ['Assets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/portfolios',
    describeRoute({
      description:
        'Lists portfolios.\n\nWhen more than one query parameter is passed, only portfolios meeting all provided values will be returned (logical AND between parameter values).',
      operationId: 'get-v1-rebalancing-portfolios',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioSchema))),
            },
          },
          description: 'Array of Portfolios',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to call this endpoint, or rebalancing is not enabled for the correspondent. Use credentials with the required permission and try again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                invalid_query_parameter: {
                  $ref: '#/components/examples/rebalancing_invalid_query_parameter',
                },
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Retry with backoff. If it keeps happening, contact support.',
        },
      },
      summary: 'List Portfolios',
      tags: ['Rebalancing'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          symbol: Schema.optionalKey(Schema.String),
          portfolio_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive', 'needs_adjustment'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rebalancing/portfolios',
    describeRoute({
      description:
        'Creates a portfolio allocation containing securities and/or cash. Having no rebalancing conditions is allowed but the rebalance event would need to be triggered manually. Portfolios created with API may have multiple rebalance_conditions, but only one of type calendar.',
      operationId: 'post-v1-rebalancing-portfolios',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PortfolioSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                request_body_invalid: {
                  $ref: '#/components/examples/rebalancing_request_body_invalid',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request body is missing, is not valid JSON, or has a value of the wrong type. Send a JSON body that matches the endpoint and try again.',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to call this endpoint, or rebalancing is not enabled for the correspondent. Use credentials with the required permission and try again.',
        },
        '415': {
          content: {
            'application/json': {
              examples: {
                unsupported_media_type: {
                  $ref: '#/components/examples/rebalancing_unsupported_media_type',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The Content-Type header is not application/json. Set Content-Type to application/json and send the body again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                asset_not_found: { $ref: '#/components/examples/rebalancing_asset_not_found' },
                asset_not_fractionable: {
                  $ref: '#/components/examples/rebalancing_asset_not_fractionable',
                },
                asset_symbol_required: {
                  $ref: '#/components/examples/rebalancing_asset_symbol_required',
                },
                calendar_day_not_mmdd: {
                  $ref: '#/components/examples/rebalancing_calendar_day_not_mmdd',
                },
                calendar_day_not_number: {
                  $ref: '#/components/examples/rebalancing_calendar_day_not_number',
                },
                calendar_day_out_of_range: {
                  $ref: '#/components/examples/rebalancing_calendar_day_out_of_range',
                },
                calendar_day_required: {
                  $ref: '#/components/examples/rebalancing_calendar_day_required',
                },
                calendar_subtype_invalid: {
                  $ref: '#/components/examples/rebalancing_calendar_subtype_invalid',
                },
                calendar_weekday_invalid: {
                  $ref: '#/components/examples/rebalancing_calendar_weekday_invalid',
                },
                cash_weight_percent_empty: {
                  $ref: '#/components/examples/rebalancing_cash_weight_percent_empty',
                },
                condition_percent_not_decimal: {
                  $ref: '#/components/examples/rebalancing_condition_percent_not_decimal',
                },
                cooldown_days_invalid: {
                  $ref: '#/components/examples/rebalancing_cooldown_days_invalid',
                },
                crypto_asset: { $ref: '#/components/examples/rebalancing_crypto_asset' },
                drift_percent_not_decimal: {
                  $ref: '#/components/examples/rebalancing_drift_percent_not_decimal',
                },
                drift_percent_not_positive: {
                  $ref: '#/components/examples/rebalancing_drift_percent_not_positive',
                },
                drift_percent_precision: {
                  $ref: '#/components/examples/rebalancing_drift_percent_precision',
                },
                drift_percent_required: {
                  $ref: '#/components/examples/rebalancing_drift_percent_required',
                },
                drift_subtype_invalid: {
                  $ref: '#/components/examples/rebalancing_drift_subtype_invalid',
                },
                duplicate_absolute_drift: {
                  $ref: '#/components/examples/rebalancing_duplicate_absolute_drift',
                },
                duplicate_asset: { $ref: '#/components/examples/rebalancing_duplicate_asset' },
                duplicate_calendar_condition: {
                  $ref: '#/components/examples/rebalancing_duplicate_calendar_condition',
                },
                duplicate_on_update_condition: {
                  $ref: '#/components/examples/rebalancing_duplicate_on_update_condition',
                },
                duplicate_relative_drift: {
                  $ref: '#/components/examples/rebalancing_duplicate_relative_drift',
                },
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
                on_update_day_forbidden: {
                  $ref: '#/components/examples/rebalancing_on_update_day_forbidden',
                },
                on_update_percent_forbidden: {
                  $ref: '#/components/examples/rebalancing_on_update_percent_forbidden',
                },
                on_update_subtype_forbidden: {
                  $ref: '#/components/examples/rebalancing_on_update_subtype_forbidden',
                },
                schema_validation_failed: {
                  $ref: '#/components/examples/rebalancing_schema_validation_failed',
                },
                weight_percent_not_decimal: {
                  $ref: '#/components/examples/rebalancing_weight_percent_not_decimal',
                },
                weight_percent_not_positive: {
                  $ref: '#/components/examples/rebalancing_weight_percent_not_positive',
                },
                weights_must_sum_to_100: {
                  $ref: '#/components/examples/rebalancing_weights_must_sum_to_100',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Check whether the portfolio was created before retrying, because this request is not idempotent. If it keeps happening, contact support.',
        },
      },
      summary: 'Create Portfolio',
      tags: ['Rebalancing'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cooldown_days: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Text to describe portfolio' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of portfolio' })),
          rebalance_conditions: Schema.optionalKey(
            Schema.Array(RebalancingConditionsSchema).annotate({
              description: 'Rebalancing conditions for portfolio',
            }),
          ),
          weights: Schema.optionalKey(
            Schema.Array(PortfolioWeightRequestSchema).annotate({
              description:
                'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/portfolios/:portfolio_id',
    describeRoute({
      description: 'Get a portfolio by its ID.',
      operationId: 'get-v1-rebalancing-portfolios-portfolio_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PortfolioSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to call this endpoint, or rebalancing is not enabled for the correspondent. Use credentials with the required permission and try again.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                portfolio_not_found: {
                  $ref: '#/components/examples/rebalancing_portfolio_not_found',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No portfolio with this ID exists for your correspondent. Check the portfolio ID and try again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                invalid_portfolio_id: {
                  $ref: '#/components/examples/rebalancing_invalid_portfolio_id',
                },
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Retry with backoff. If it keeps happening, contact support.',
        },
      },
      summary: 'Get Portfolio by ID',
      tags: ['Rebalancing'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/rebalancing/portfolios/:portfolio_id',
    describeRoute({
      description:
        'Archives a portfolio (soft delete). Only permitted when the portfolio has no active subscriptions. Archived portfolios are hidden from the default list response and cannot be used for new subscriptions.',
      operationId: 'delete-v1-rebalancing-portfolios-portfolio_id',
      responses: {
        '204': { description: 'No Content' },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to call this endpoint, or rebalancing is not enabled for the correspondent. Use credentials with the required permission and try again.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                portfolio_not_found: {
                  $ref: '#/components/examples/rebalancing_portfolio_not_found',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No portfolio with this ID exists for your correspondent. Check the portfolio ID and try again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                invalid_portfolio_id: {
                  $ref: '#/components/examples/rebalancing_invalid_portfolio_id',
                },
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
                nested_portfolio_weights: {
                  $ref: '#/components/examples/rebalancing_nested_portfolio_weights',
                },
                portfolio_already_inactive: {
                  $ref: '#/components/examples/rebalancing_portfolio_already_inactive',
                },
                portfolio_has_subscriptions: {
                  $ref: '#/components/examples/rebalancing_portfolio_has_subscriptions',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Retry with backoff. If it keeps happening, contact support.',
        },
      },
      summary: 'Inactivate Portfolio By ID',
      tags: ['Rebalancing'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/rebalancing/portfolios/:portfolio_id',
    describeRoute({
      description:
        "Updates a portfolio. Only the fields provided are changed, and at least one of name, description, cooldown_days, weights, or rebalance_conditions is required. Omitting rebalance_conditions leaves the existing conditions unchanged; sending an empty array removes every condition. Updating a portfolio does not rebalance subscribed accounts by itself: each account is rebalanced the next time one of the portfolio's rebalance conditions is met during normal market hours, using the updated weights, and not while that account's cooldown is active. A portfolio with no rebalance conditions is rebalanced only when triggered manually.",
      operationId: 'patch-v1-rebalancing-portfolios-portfolio_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PortfolioSchema)) },
          },
          description: 'The updated portfolio',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                request_body_invalid: {
                  $ref: '#/components/examples/rebalancing_request_body_invalid',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request body is missing, is not valid JSON, or has a value of the wrong type. Send a JSON body that matches the endpoint and try again.',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to call this endpoint, or rebalancing is not enabled for the correspondent. Use credentials with the required permission and try again.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                portfolio_not_found: {
                  $ref: '#/components/examples/rebalancing_portfolio_not_found',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No portfolio with this ID exists for your correspondent. Check the portfolio ID and try again.',
        },
        '415': {
          content: {
            'application/json': {
              examples: {
                unsupported_media_type: {
                  $ref: '#/components/examples/rebalancing_unsupported_media_type',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The Content-Type header is not application/json. Set Content-Type to application/json and send the body again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                asset_not_found: { $ref: '#/components/examples/rebalancing_asset_not_found' },
                asset_not_fractionable: {
                  $ref: '#/components/examples/rebalancing_asset_not_fractionable',
                },
                asset_symbol_required: {
                  $ref: '#/components/examples/rebalancing_asset_symbol_required',
                },
                calendar_day_not_mmdd: {
                  $ref: '#/components/examples/rebalancing_calendar_day_not_mmdd',
                },
                calendar_day_not_number: {
                  $ref: '#/components/examples/rebalancing_calendar_day_not_number',
                },
                calendar_day_out_of_range: {
                  $ref: '#/components/examples/rebalancing_calendar_day_out_of_range',
                },
                calendar_day_required: {
                  $ref: '#/components/examples/rebalancing_calendar_day_required',
                },
                calendar_subtype_invalid: {
                  $ref: '#/components/examples/rebalancing_calendar_subtype_invalid',
                },
                calendar_weekday_invalid: {
                  $ref: '#/components/examples/rebalancing_calendar_weekday_invalid',
                },
                cash_weight_percent_empty: {
                  $ref: '#/components/examples/rebalancing_cash_weight_percent_empty',
                },
                condition_percent_not_decimal: {
                  $ref: '#/components/examples/rebalancing_condition_percent_not_decimal',
                },
                crypto_asset: { $ref: '#/components/examples/rebalancing_crypto_asset' },
                drift_percent_not_decimal: {
                  $ref: '#/components/examples/rebalancing_drift_percent_not_decimal',
                },
                drift_percent_not_positive: {
                  $ref: '#/components/examples/rebalancing_drift_percent_not_positive',
                },
                drift_percent_precision: {
                  $ref: '#/components/examples/rebalancing_drift_percent_precision',
                },
                drift_percent_required: {
                  $ref: '#/components/examples/rebalancing_drift_percent_required',
                },
                drift_subtype_invalid: {
                  $ref: '#/components/examples/rebalancing_drift_subtype_invalid',
                },
                duplicate_absolute_drift: {
                  $ref: '#/components/examples/rebalancing_duplicate_absolute_drift',
                },
                duplicate_asset: { $ref: '#/components/examples/rebalancing_duplicate_asset' },
                duplicate_calendar_condition: {
                  $ref: '#/components/examples/rebalancing_duplicate_calendar_condition',
                },
                duplicate_on_update_condition: {
                  $ref: '#/components/examples/rebalancing_duplicate_on_update_condition',
                },
                duplicate_relative_drift: {
                  $ref: '#/components/examples/rebalancing_duplicate_relative_drift',
                },
                empty_portfolio_update: {
                  $ref: '#/components/examples/rebalancing_empty_portfolio_update',
                },
                invalid_portfolio_id: {
                  $ref: '#/components/examples/rebalancing_invalid_portfolio_id',
                },
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
                nested_portfolio_weights: {
                  $ref: '#/components/examples/rebalancing_nested_portfolio_weights',
                },
                on_update_day_forbidden: {
                  $ref: '#/components/examples/rebalancing_on_update_day_forbidden',
                },
                on_update_percent_forbidden: {
                  $ref: '#/components/examples/rebalancing_on_update_percent_forbidden',
                },
                on_update_subtype_forbidden: {
                  $ref: '#/components/examples/rebalancing_on_update_subtype_forbidden',
                },
                schema_validation_failed: {
                  $ref: '#/components/examples/rebalancing_schema_validation_failed',
                },
                weight_percent_not_decimal: {
                  $ref: '#/components/examples/rebalancing_weight_percent_not_decimal',
                },
                weight_percent_not_positive: {
                  $ref: '#/components/examples/rebalancing_weight_percent_not_positive',
                },
                weights_must_sum_to_100: {
                  $ref: '#/components/examples/rebalancing_weights_must_sum_to_100',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Retry with backoff. If it keeps happening, contact support.',
        },
      },
      summary: 'Update Portfolio by ID',
      tags: ['Rebalancing'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            cooldown_days: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Used to update portfolio cooldown days.',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Used to update portfolio description.' }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Used to update portfolio name.' }),
            ),
            rebalance_conditions: Schema.optionalKey(
              Schema.Array(RebalancingConditionsSchema).annotate({
                description:
                  "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
              }),
            ),
            weights: Schema.optionalKey(
              Schema.Array(PortfolioWeightRequestSchema).annotate({
                description: 'Used to update portfolio weights.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => Object.keys(input).length >= 1)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/runs',
    describeRoute({
      description: 'Lists runs.',
      operationId: 'get-v1-rebalancing-runs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_page_token: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                      description:
                        'Offset to use as the next page_token, or null when there are no more\nruns. Set only when the page is full (result count equals the\nrequested limit).\n',
                      jsonSchemaExamples: [100],
                    }),
                    runs: Schema.Array(PortfolioRunSchema).annotate({
                      jsonSchemaExamples: [
                        [
                          {
                            account_id: '4db36989-6565-4011-9126-39fe6b3d9bf6',
                            id: '0f9e8a7b-1c2d-4e3f-9a0b-1c2d3e4f5a6b',
                            initiated_from: 'api',
                            portfolio_id: '9b2c1d4e-8f7a-4c3b-9d2e-1f0a8b7c6d5e',
                            status: 'COMPLETED_SUCCESS',
                            type: 'full_rebalance',
                            updated_at: '2025-01-15T16:30:00Z',
                          },
                        ],
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'The runs which match the query',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to call this endpoint, or rebalancing is not enabled for the correspondent. Use credentials with the required permission and try again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                invalid_query_parameter: {
                  $ref: '#/components/examples/rebalancing_invalid_query_parameter',
                },
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Retry with backoff. If it keeps happening, contact support.',
        },
      },
      summary: 'List All Runs.',
      tags: ['Rebalancing'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          page_token: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [100] }),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rebalancing/runs',
    describeRoute({
      description:
        "Creates a rebalance run.\n\nOmit `weights` or provide an empty array to create a subscription-driven run using the account's active subscription. Provide a non-empty `weights` array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.\n\nThe determination of a run's orders and the execution of a run take place during normal market hours. Runs can be initiated outside normal market hours but remain `QUEUED` until normal market hours.\n\nOnly one run in a non-terminal status is allowed at any time.",
      operationId: 'post-v1-rebalancing-runs',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': {
              examples: {
                request_body_invalid: {
                  $ref: '#/components/examples/rebalancing_request_body_invalid',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request body is missing, is not valid JSON, or has a value of the wrong type. Send a JSON body that matches the endpoint and try again.',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
                jit_correspondent: { $ref: '#/components/examples/rebalancing_jit_correspondent' },
                non_usd_account: { $ref: '#/components/examples/rebalancing_non_usd_account' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to perform this action, or rebalancing is not permitted for this correspondent or account.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                account_not_found_for_id: {
                  $ref: '#/components/examples/rebalancing_account_not_found_for_id',
                },
                correspondent_not_found: {
                  $ref: '#/components/examples/rebalancing_correspondent_not_found',
                },
                portfolio_not_found: {
                  $ref: '#/components/examples/rebalancing_portfolio_not_found',
                },
                subscription_required: {
                  $ref: '#/components/examples/rebalancing_subscription_required',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'The resource does not exist or is not visible to this correspondent.',
        },
        '415': {
          content: {
            'application/json': {
              examples: {
                unsupported_media_type: {
                  $ref: '#/components/examples/rebalancing_unsupported_media_type',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The Content-Type header is not application/json. Set Content-Type to application/json and send the body again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                account_not_funded: {
                  $ref: '#/components/examples/rebalancing_account_not_funded',
                },
                active_run_exists: { $ref: '#/components/examples/rebalancing_active_run_exists' },
                amount_not_decimal: {
                  $ref: '#/components/examples/rebalancing_amount_not_decimal',
                },
                asset_not_found: { $ref: '#/components/examples/rebalancing_asset_not_found' },
                asset_not_fractionable: {
                  $ref: '#/components/examples/rebalancing_asset_not_fractionable',
                },
                asset_symbol_required: {
                  $ref: '#/components/examples/rebalancing_asset_symbol_required',
                },
                cash_weight_percent_empty: {
                  $ref: '#/components/examples/rebalancing_cash_weight_percent_empty',
                },
                crypto_asset: { $ref: '#/components/examples/rebalancing_crypto_asset' },
                duplicate_asset: { $ref: '#/components/examples/rebalancing_duplicate_asset' },
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
                manual_run_with_subscription: {
                  $ref: '#/components/examples/rebalancing_manual_run_with_subscription',
                },
                partial_liquidation_unsupported: {
                  $ref: '#/components/examples/rebalancing_partial_liquidation_unsupported',
                },
                schema_validation_failed: {
                  $ref: '#/components/examples/rebalancing_schema_validation_failed',
                },
                weight_percent_not_decimal: {
                  $ref: '#/components/examples/rebalancing_weight_percent_not_decimal',
                },
                weight_percent_not_positive: {
                  $ref: '#/components/examples/rebalancing_weight_percent_not_positive',
                },
                weights_must_sum_to_100: {
                  $ref: '#/components/examples/rebalancing_weights_must_sum_to_100',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Check whether the run was created before retrying, because this request is not idempotent. If it keeps happening, contact support.',
        },
      },
      summary: 'Create Run',
      tags: ['Rebalancing'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The account to create the run for.',
          }),
          amount: Schema.optionalKey(
            Schema.NullOr(Schema.Union([Schema.String, Schema.Number])).annotate({
              description:
                'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
            }),
          ),
          type: Schema.Literals(['full_rebalance', 'invest_cash']).annotate({
            description: 'The kind of rebalance run to create.',
          }),
          weights: Schema.optionalKey(
            Schema.Array(PortfolioWeightRequestSchema).annotate({
              description:
                "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/runs/:run_id',
    describeRoute({
      description: 'Get a run by its ID.',
      operationId: 'get-v1-rebalancing-runs-run_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PortfolioRunSchema)) },
          },
          description: 'The run object',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to call this endpoint, or rebalancing is not enabled for the correspondent. Use credentials with the required permission and try again.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                run_not_found: { $ref: '#/components/examples/rebalancing_run_not_found' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No rebalance run with this ID exists for your correspondent. Check the run ID and try again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
                invalid_run_id: { $ref: '#/components/examples/rebalancing_invalid_run_id' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Retry with backoff. If it keeps happening, contact support.',
        },
      },
      summary: 'Get Run by ID',
      tags: ['Rebalancing'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/rebalancing/runs/:run_id',
    describeRoute({
      description:
        "Cancels a run so it does not start, or is not retried. Only a run in QUEUED or IN_PROGRESS can be canceled. A run in any other status is rejected. Canceling does not stop a run that is already placing orders: those orders are not canceled, and the run's final status can replace CANCELED.",
      operationId: 'delete-v1-rebalancing-runs-run_id',
      responses: {
        '204': { description: 'No Content' },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to call this endpoint, or rebalancing is not enabled for the correspondent. Use credentials with the required permission and try again.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                run_not_found: { $ref: '#/components/examples/rebalancing_run_not_found' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No rebalance run with this ID exists for your correspondent. Check the run ID and try again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
                invalid_run_id: { $ref: '#/components/examples/rebalancing_invalid_run_id' },
                run_cannot_be_canceled: {
                  $ref: '#/components/examples/rebalancing_run_cannot_be_canceled',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Retry with backoff. If it keeps happening, contact support.',
        },
      },
      summary: 'Cancel Run by ID',
      tags: ['Rebalancing'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/subscriptions',
    describeRoute({
      description: 'Lists subscriptions',
      operationId: 'get-v1-rebalancing-subscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_page_token: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                      description:
                        'Offset to use as the next page_token, or null when there are no more\nsubscriptions. Set only when the page is full (result count equals the\nrequested limit).\n',
                      jsonSchemaExamples: [100],
                    }),
                    subscriptions: Schema.Array(PortfolioSubscriptionSchema),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to call this endpoint, or rebalancing is not enabled for the correspondent. Use credentials with the required permission and try again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                invalid_query_parameter: {
                  $ref: '#/components/examples/rebalancing_invalid_query_parameter',
                },
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Retry with backoff. If it keeps happening, contact support.',
        },
      },
      summary: 'List All Subscriptions',
      tags: ['Rebalancing'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String),
          portfolio_id: Schema.optionalKey(Schema.String),
          page_token: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [100] }),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rebalancing/subscriptions',
    describeRoute({
      description:
        "Creates a subscription between an account and a portfolio.\n\n`trade_marker` is optional. Omitting it means `discretionary`. A discretionary subscription is rejected with 422 unless the correspondent's advisor is marked discretionary. Send `unsolicited` to create the subscription without that advisor flag. Existing subscriptions created before trade markers return `trade_marker: null` and their orders stay unmarked.",
      operationId: 'post-v1-rebalancing-subscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortfolioSubscriptionSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                request_body_invalid: {
                  $ref: '#/components/examples/rebalancing_request_body_invalid',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request body is missing, is not valid JSON, or has a value of the wrong type. Send a JSON body that matches the endpoint and try again.',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
                jit_correspondent: { $ref: '#/components/examples/rebalancing_jit_correspondent' },
                non_usd_account: { $ref: '#/components/examples/rebalancing_non_usd_account' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to perform this action, or rebalancing is not permitted for this correspondent or account.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                account_not_found: { $ref: '#/components/examples/rebalancing_account_not_found' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No account with that ID exists for your correspondent. Check the account ID and try again.',
        },
        '415': {
          content: {
            'application/json': {
              examples: {
                unsupported_media_type: {
                  $ref: '#/components/examples/rebalancing_unsupported_media_type',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The Content-Type header is not application/json. Set Content-Type to application/json and send the body again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                active_run_exists: { $ref: '#/components/examples/rebalancing_active_run_exists' },
                crypto_position: { $ref: '#/components/examples/rebalancing_crypto_position' },
                discretion_not_authorized: {
                  $ref: '#/components/examples/rebalancing_discretion_not_authorized',
                },
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
                invalid_trade_marker: {
                  $ref: '#/components/examples/rebalancing_invalid_trade_marker',
                },
                open_orders: { $ref: '#/components/examples/rebalancing_open_orders' },
                pattern_day_trader: {
                  $ref: '#/components/examples/rebalancing_pattern_day_trader',
                },
                portfolio_unavailable: {
                  $ref: '#/components/examples/rebalancing_portfolio_unavailable',
                },
                schema_validation_failed: {
                  $ref: '#/components/examples/rebalancing_schema_validation_failed',
                },
                subscription_already_exists: {
                  $ref: '#/components/examples/rebalancing_subscription_already_exists',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Check whether the subscription was created before retrying, because this request is not idempotent. If it keeps happening, contact support.',
        },
      },
      summary: 'Create Subscription',
      tags: ['Rebalancing'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
            }),
          ),
          portfolio_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Portfolio ID. Portfolio must be active' }),
          ),
          trade_marker: TradeMarkerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('discretionary')),
          ).annotate({
            description:
              "How trades for this subscription are marked. Omitted means discretionary. Discretionary requires the correspondent's advisor to be marked discretionary. Send unsolicited when that flag is not set.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rebalancing/subscriptions/:subscription_id',
    describeRoute({
      description: 'Get a subscription by its ID.',
      operationId: 'get-v1-rebalancing-subscriptions-subscription_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortfolioSubscriptionSchema)),
            },
          },
          description: 'The portfolio subscription',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to call this endpoint, or rebalancing is not enabled for the correspondent. Use credentials with the required permission and try again.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                subscription_not_found: {
                  $ref: '#/components/examples/rebalancing_subscription_not_found',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No subscription with this ID exists for your correspondent. Check the subscription ID and try again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
                invalid_subscription_id: {
                  $ref: '#/components/examples/rebalancing_invalid_subscription_id',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Retry with backoff. If it keeps happening, contact support.',
        },
      },
      summary: 'Get Subscription by ID',
      tags: ['Rebalancing'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/rebalancing/subscriptions/:subscription_id',
    describeRoute({
      description: 'Deletes the subscription which stops the rebalancing of an account.',
      operationId: 'delete-v1-rebalancing-subscriptions-subscription_id',
      responses: {
        '204': { description: 'No Content' },
        '401': {
          content: {
            'application/json': {
              examples: {
                unauthorized: { $ref: '#/components/examples/rebalancing_unauthorized' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request is not authenticated. Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                insufficient_permission: {
                  $ref: '#/components/examples/rebalancing_insufficient_permission',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'These credentials are not allowed to call this endpoint, or rebalancing is not enabled for the correspondent. Use credentials with the required permission and try again.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                invalid_request: { $ref: '#/components/examples/rebalancing_invalid_request' },
                invalid_subscription_id: {
                  $ref: '#/components/examples/rebalancing_invalid_subscription_id',
                },
                subscription_nothing_to_delete: {
                  $ref: '#/components/examples/rebalancing_subscription_nothing_to_delete',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The request failed validation or cannot be completed in its current state. The message describes the reason.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                internal_server_error: {
                  $ref: '#/components/examples/rebalancing_internal_server_error',
                },
                unexpected_error: { $ref: '#/components/examples/rebalancing_unexpected_error' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([ErrorSchema, UnexpectedErrorSchema])),
              ),
            },
          },
          description:
            'Something went wrong on our side while handling the request. Retry with backoff. If it keeps happening, contact support.',
        },
      },
      summary: 'Unsubscribe Account (Delete Subscription)',
      tags: ['Rebalancing'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/eod/aggregate_positions',
    describeRoute({
      description:
        "This API endpoint provides reporting data to partners for aggregate common stock and crypto positions across their account base. Partners can view historical snapshots of their holding across their entire account base. Please note that this API utilizes an 8:00 pm (EST) cutoff which aligns with the end of the Securities extended hours trading session as well as Alpaca's 24 hour Crypto trading window. Additionally, the endpoint supports indexing to help the partner efficiently filter by key information including date and symbol while being able to include or remove firm accounts.",
      operationId: 'get-v1-reporting-eod-aggregate_positions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AggregatePositionResponseSchema)),
              ),
            },
          },
          description:
            'Array of objects, each object pertains to the date specified in the request and a unique asset. See parameters below. Notes: Returns an empty array for non-trading days, assets with no positions are omitted.',
        },
      },
      summary: 'Retrieve Aggregate Positions',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          symbols: Schema.optionalKey(Schema.String),
          firm_accounts: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/eod/cash_interest',
    describeRoute({
      description:
        "This API retrieves a list of cash interest details for the given date(s) for a single account or all accounts. End-of-day (EOD) details are typically accessible after 8:00pm Eastern Time (ET) and reflect that day's ending state across cash balances, accrued interest, accrued fees, as well as additional ancillary details.",
      operationId: 'get-v1-get-eod-cash-interest-report',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EoDCashInterestReportResponseSchema)),
            },
          },
          description:
            'Successful response, returns a list of daily interest accruals and an optional next page token.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'A client error occurred. Please check the provided request parameters and try again.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unauthorized. Please check your API key and try again.',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Too many requests. Please wait a moment and try again.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'A server error occurred. Please contact Alpaca.',
        },
      },
      summary: 'Retrieve EOD Cash Interest Details',
      tags: ['Reporting', 'Cash Interest'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/eod/positions',
    describeRoute({
      description:
        "This API retrieves a comprehensive list of end-of-day positions for all accounts. End-of-day (EOD) positions are typically accessible after 4:00 am Eastern Time (ET) on the following day, providing a comprehensive view of the day's closing positions across all accounts.\nThis API currently only supports retrieving EOD positions for the last trading date.",
      operationId: 'get-v1-reporting-eod-positions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    asof: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({
                        description: "The date of the snapshot in the 'YYYY-MM-DD' format.",
                      }),
                    ),
                    next_page_token: Schema.optionalKey(NextPageTokenSchema),
                    positions: Schema.optionalKey(
                      Schema.Record(Schema.String, Schema.Array(PositionSchema)).annotate({
                        description: 'A detailed map of account IDs to their respective positions.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Successful response containing the end-of-day positions for the specified accounts.',
        },
        '422': {
          description:
            'This can be returned if the asof param does not match the latest snap available at Alpaca.',
        },
      },
      summary: 'Retrieve EOD Positions',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          asset: Schema.optionalKey(Schema.String),
          asof: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MA=='] })),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/testing/incoming_wires',
    describeRoute({
      description:
        "Simulate an incoming wire transfer to fund one of your accounts, without a real sending bank.\n\nThis endpoint is **only available in the sandbox environment**. Calling it in production returns `403`. In production, incoming wires are sent by the customer's bank and cannot be created through the API.\n\nIdentify the destination account by including an FFC (For Further Credit) string `FFC <correspondent>-<account_number>` in `wire_instructions`, where `<correspondent>` is your 4-character correspondent code and `<account_number>` is the account's 9-character account number.\n\n`currency` defaults to `USD` and must match the account's base currency. Supported currencies are `AUD`, `CAD`, `CHF`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `TRY`, and `USD`.\n\nThe wire is created with status `QUEUED` and processed asynchronously on the next worker run.",
      operationId: 'createIncomingWire',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                queued: {
                  summary: 'Newly created incoming wire',
                  value: {
                    account_number: '123456789',
                    amount: '1000',
                    batch_processed_at: '0001-01-01T00:00:00Z',
                    correspondent: 'TEST',
                    create_at: '2026-11-09T17:45:12.123456Z',
                    currency: 'USD',
                    delay_until: null,
                    id: '0b6c4a9e-2f4d-4b8a-9c1e-7f3d2a1b5c6d',
                    status: 'QUEUED',
                    wire_instructions: 'FFC TEST-123456789',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SimulatedIncomingWireSchema)),
            },
          },
          description: 'The simulated incoming wire was created.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                malformedBody: {
                  summary: 'Malformed request body',
                  value: { code: 40010000, message: 'request body format is invalid' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'The request body is malformed, for example invalid JSON.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                production: {
                  summary: 'Called in production',
                  value: {
                    code: 40310000,
                    message: 'testing incoming wires is only available to sandbox environments',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'The endpoint was called in production. It is only available in the sandbox environment.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                accountNotFound: {
                  summary: 'Unknown account number',
                  value: { code: 40410000, message: 'account number 123456789 does not exist' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No account with the account number in `wire_instructions` exists for your correspondent.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                invalidWireInstructions: {
                  summary: 'Wire instructions without an FFC string',
                  value: {
                    code: 40010001,
                    message: 'invalid wire instructions: must be in format FFC TEST-987654321',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "The request was rejected by validation. Common reasons include:\n\n- `invalid wire instructions: must be in format FFC TEST-987654321`: `wire_instructions` does not contain an FFC string.\n- `invalid correspondent used in wire instructions`: the correspondent in `wire_instructions` is not yours.\n- `currency does not match account's base currency`: `currency`, or the `USD` default, differs from the account's base currency.\n- `please contact support. currency is not supported for incoming_wire: <currency>`: `currency` is not a supported incoming wire currency.\n- `currency is not a valid currency`: `currency` is not a recognized currency code.\n- `amount should be greater than or equal to zero`: `amount` is 0 or negative. The amount must be greater than 0.\n",
        },
        default: {
          content: {
            'application/json': {
              examples: {
                internalError: {
                  summary: 'Internal server error',
                  value: { code: 50010000, message: 'internal server error occurred' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unexpected error.',
        },
      },
      summary: 'Simulate an Incoming Wire Transfer',
      tags: ['Funding'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateSimulatedIncomingWireRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/account',
    describeRoute({
      description:
        'As a broker you can view more trading details about your users.\n\nThe response is a Trading Account model.',
      operationId: 'getTradingAccount',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TradeAccountSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve Trading Details for an Account',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/trading/accounts/:account_id/account/configurations',
    describeRoute({
      description:
        "You can also set the margin settings for your users' account by passing a PATCH request. By default any account with funds under $2,000 is set a margin multiplier of 1.0, and accounts with over $2,000 are set to 2.0.",
      operationId: 'patch-PATCH-v1-trading-accounts-account_id-account-configurations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountConfigurationsSchema)),
            },
          },
          description: 'Response will contain the account configuration settings for the account.',
        },
      },
      summary: 'Update Trading Configurations for an Account',
      tags: ['Trading'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AccountConfigurationsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/account/portfolio/history',
    describeRoute({
      description:
        'Returns timeseries data about equity and profit/loss (P/L) of the account in requested timespan.',
      operationId: 'get-v1-trading-accounts-account_id-account-portfolio-history',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-cashflows': {
                  value: {
                    base_value: 8413.04,
                    base_value_asof: '2026-04-06',
                    cashflow: { CSD: [9.93, 10.13, 10.16, 0], DIV: [0, 0, 0.63, 0] },
                    equity: [8425.21, 8639.77, 8766.1, 8835.31],
                    profit_loss: [12.17, 214.56, 126.33, 69.21],
                    profit_loss_pct: [0.0014, 0.0255, 0.0146, 0.0079],
                    timeframe: '1D',
                    timestamp: [1775606400, 1775692800, 1775779200, 1775865600],
                  },
                },
                'example-intraday-query-15min-1d': {
                  value: {
                    base_value: 2774.16,
                    base_value_asof: '2023-10-18',
                    cashflow: {
                      CSD: [
                        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                        0, 0,
                      ],
                    },
                    equity: [
                      2773.79, 2769.04, 2768.65, 2765.11, 2763.03, 2763.17, 2763.17, 2763.47,
                      2763.91, 2768.13, 2774.98, 2757.94, 2757.65, 2774.54, 2775.58, 2775.28,
                      2767.9, 2762.26, 2762.56, 2756.99, 2756.84, 2752.43, 2752.13, 2748.44,
                      2751.23, 2747.54, 2748.74,
                    ],
                    profit_loss: [
                      -0.37, -5.12, -5.51, -9.05, -11.13, -10.99, -10.99, -10.69, -10.25, -6.03,
                      0.82, -16.22, -16.51, 0.38, 1.42, 1.12, -6.26, -11.9, -11.6, -17.17, -17.32,
                      -21.73, -22.03, -25.72, -22.93, -26.62, -25.42,
                    ],
                    profit_loss_pct: [
                      -0.0001, -0.0018, -0.002, -0.0033, -0.004, -0.004, -0.004, -0.0039, -0.0037,
                      -0.0022, 0.0003, -0.0058, -0.006, 0.0001, 0.0005, 0.0004, -0.0023, -0.0043,
                      -0.0042, -0.0062, -0.0062, -0.0078, -0.0079, -0.0093, -0.0083, -0.0096,
                      -0.0092,
                    ],
                    timeframe: '15Min',
                    timestamp: [
                      1697722200, 1697723100, 1697724000, 1697724900, 1697725800, 1697726700,
                      1697727600, 1697728500, 1697729400, 1697730300, 1697731200, 1697732100,
                      1697733000, 1697733900, 1697734800, 1697735700, 1697736600, 1697737500,
                      1697738400, 1697739300, 1697740200, 1697741100, 1697742000, 1697742900,
                      1697743800, 1697744700, 1697745600,
                    ],
                  },
                },
                'example-query-1d-7d': {
                  value: {
                    base_value: 2784.79,
                    cashflow: { CSD: [0, 0, 100, 0, 0] },
                    equity: [2784.79, 2794.79, 2805.46, 2774.16, 2748.73],
                    profit_loss: [0, 10.0022, 10.6692, -31.2996, -25.4232],
                    profit_loss_pct: [0, 0.0035, 0.0074, -0.0038, -0.0129],
                    timeframe: '1D',
                    timestamp: [1697241600, 1697500800, 1697587200, 1697673600, 1697760000],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(PortfolioHistorySchema)),
            },
          },
          description: 'Successful response.',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
        '401': {
          content: {
            'application/json': {
              example: { code: 401, message: 'unauthenticated' },
              schema: resolver(Schema.toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: 'Unauthorized (invalid or missing credentials).',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 403, message: 'forbidden' },
              schema: resolver(Schema.toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description:
            'Forbidden (the credentials are valid but lack the required grants or access to the requested account).',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
        '404': {
          content: {
            'application/json': {
              example: { code: 404, message: 'account not found' },
              schema: resolver(Schema.toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: 'Account not found.',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
        '422': {
          content: {
            'application/json': {
              example: { code: 40010001, message: 'query: "timeframe": invalid value: "2Min"' },
              schema: resolver(Schema.toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: 'The request parameters are invalid.',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
        '429': {
          content: {
            'application/json': {
              example: { code: 429, message: 'rate limit exceeded' },
              schema: resolver(Schema.toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: 'Rate limit exceeded.',
          headers: {
            'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' },
            'Retry-After': {
              description: 'Number of seconds to wait before retrying the request.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: {
            'application/json': {
              example: { code: 500, message: 'internal server error' },
              schema: resolver(Schema.toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: 'Unexpected server failure.',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
        '504': {
          content: {
            'application/json': {
              example: { code: 504, message: 'gateway timeout' },
              schema: resolver(Schema.toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: 'Gateway timeout.',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
      },
      summary: 'Get Account Portfolio History',
      tags: ['Portfolio History'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['7D', '4W', '1M', '1A'] }),
          ),
          timeframe: Schema.optionalKey(PortfolioHistoryTimeframeSchema),
          intraday_reporting: Schema.Literals([
            'market_hours',
            'extended_hours',
            'continuous',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('market_hours'))),
          start: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '2021-03-16T18:38:01Z',
                '2021-03-16T18:38:01-04:00',
                '2021-03-16',
              ],
            }),
          ),
          pnl_reset: Schema.Literals(['no_reset', 'per_day']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('per_day')),
          ),
          end: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '2021-03-16T18:38:01Z',
                '2021-03-16T18:38:01-04:00',
                '2021-03-16',
              ],
            }),
          ),
          extended_hours: Schema.optionalKey(Schema.String),
          cashflow_types: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/limits',
    describeRoute({
      description:
        'This endpoint is only available to accounts with the trading limits feature enabled, and not on JIT.\nThe daily trading limit is set at the correspondent level (or the account level) and is used as the limit for the total amount due to Alpaca on the date of settlement.\nThe limit in use returns the real time usage of this limit, based on the setup it uses the usage is calculated differently.\nIf the limit in use reaches the `daily_net_limit` or `available` is zero, further purchasing activity will be halted, however, the limit can be adjusted by reaching out to Alpaca with the proposed new limit and the reason for the change.',
      operationId: 'get-v1-account-trading-limits',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTradingLimitSchema)),
            },
          },
          description:
            'Returns the trading limit set for the account and the real-time usage of the limit',
        },
        '404': { description: 'Returned when the account is not configured for trading limits' },
      },
      summary: 'Retrieve real-time Trading Limits for an Account',
      tags: ['Trading'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/orders',
    describeRoute({
      description:
        'Retrieves a list of orders for the account, filtered by the supplied query parameters.\n\nEndpoint defaults to open orders if no parameters are provided.',
      operationId: 'getAllOrdersForAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrderSchema))),
            },
          },
          description:
            'Retrieves a list of orders for the account, filtered by the supplied query parameters.',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a List of Orders',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['open', 'closed', 'all'])),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [500] }),
          ),
          asset_class: Schema.optionalKey(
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
                Schema.Array(Schema.Literals(['us_equity', 'us_option', 'crypto', 'all'])),
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          nested: Schema.optionalKey(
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
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['AAPL,TSLA,MSFT'] }),
          ),
          qty_above: Schema.optionalKey(Schema.String),
          qty_below: Schema.optionalKey(Schema.String),
          subtag: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/orders',
    describeRoute({
      description:
        'Creating an order for your end customer. Each trading request must pass in the account_id in the URL.\n\n- Note that when submitting crypto orders, `market`, `limit` and `stop_limit` orders are supported while the supported `time_in_force` values are `gtc`, and `ioc`.\n- For equities and crypto we accept fractional orders as well with either `notional` or `qty` provided.\n- Note that submitting an options order is only available for partners who have been enabled for Options BETA.\n- For multi-leg options orders (`order_class: mleg`), `commission` is a per-contract rate charged on the option contracts in the strategy, and `commission_type: qty` is required whenever `commission` is non-zero. Omitting `commission`, or sending `0`, is accepted as no commission.\n- In case of Fixed Income, only `market` and `limit` order types with `day` `time_in_force` are supported, and order replacement is not supported.\nNote that submitting Fixed Income orders is only available for partners who have been enabled for Fixed Income.\n- Note that submitting DMA orders (using `advanced_instructions` with `algorithm: DMA`) is only available for partners/correspondents who have been enabled for DMA.\n- For IPO indications of interest (`asset_class: "ipo"`), the `symbol` is the offering reference returned by [`GET /v1/ipos`](#operation/listIPOOfferings) (e.g. `FI111225`). IPO orders are notional-only (`notional` required, `qty` must be omitted), buy-side, `market` type, and `gtc` time_in_force. Indications of interest can be replaced or canceled while the offering is open via [`PATCH /v1/trading/accounts/{account_id}/orders/{order_id}`](#operation/replaceOrderForAccount) and [`DELETE /v1/trading/accounts/{account_id}/orders/{order_id}`](#operation/deleteOrderForAccount).',
      operationId: 'createOrderForAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Bracket: { $ref: '#/components/examples/BracketOrderResponse' },
                Crypto: { $ref: '#/components/examples/CryptoOrderResponse' },
                Equity: { $ref: '#/components/examples/EquityOrderResponse' },
                IPO: { $ref: '#/components/examples/IPOOrderResponse' },
                MultilegOptions: { $ref: '#/components/examples/MultilegOptionsOrderResponse' },
                MultilegOptionsWithCommission: {
                  $ref: '#/components/examples/MultilegOptionsWithCommissionOrderResponse',
                },
                Options: { $ref: '#/components/examples/OptionOrderResponse' },
              },
              schema: resolver(Schema.toStandardSchemaV1(OrderSchema)),
            },
          },
          description: 'OK',
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': { description: 'Some parameters are not valid' },
      },
      summary: 'Create an Order for an Account',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/orders',
    describeRoute({
      description:
        'Attempts to cancel all open orders. A response will be provided for each order that is attempted to be cancelled.',
      operationId: 'deleteAllOrdersForAccount',
      responses: {
        '207': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [{ id: '872994c5-0620-40ad-8ae0-f224b9948df5', status: 200 }],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrderClosedResponseSchema))),
            },
          },
          description:
            'HTTP 207 Multi-Status with body, which is an array of objects that include the order id, http status code and an order object for each cancellation request.',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
      summary: 'Cancel all Open Orders For an Account',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/orders/:order_id',
    describeRoute({
      description: 'Retrieves a single order for the given order_id.',
      operationId: 'getOrderForAccount',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
          },
          description: 'The requested Order object',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve an Order by its ID',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          order_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/orders/:order_id',
    describeRoute({
      description:
        'Attempts to cancel an open order. If the order is no longer cancelable (for example if the status is "filled"), the server will respond with status 422, and reject the request.\n\nUpon acceptance of the cancel request, it returns status 204.',
      operationId: 'deleteOrderForAccount',
      responses: {
        '204': { description: 'Success (No Content)' },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
      summary: 'Cancel an Open Order',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          order_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/trading/accounts/:account_id/orders/:order_id',
    describeRoute({
      description:
        'Replaces a single order with updated parameters. Each parameter overrides the corresponding attribute of the existing order. The other attributes remain the same as the existing order.\n\nA success return code from a replaced order does NOT guarantee the existing open order has been replaced. If the existing open order is filled before the replacing (new) order reaches the execution venue, the replacing (new) order is rejected, and these events are sent in the trade_updates stream channel found [here](https://docs.alpaca.markets/reference/subscribetotradev2sse).\n\nWhile an order is being replaced, the account\'s buying power is reduced by the larger of the two orders that have been placed (the old order being replaced, and the newly placed order to replace it). If you are replacing a buy entry order with a higher limit price than the original order, the buying power is calculated based on the newly placed order. If you are replacing it with a lower limit price, the buying power is calculated based on the old order.\n\nNote: Order cannot be replaced when the status is `accepted`, `pending_new`, `pending_cancel` or `pending_replace`.\n\nNote: Notional orders for non-IPO asset classes cannot be replaced. Any attempt to modify a non-IPO notional order via this endpoint will be rejected; cancel it and submit a new one instead.\n\nNote: IPO indications of interest (`asset_class: "ipo"`) **are** notional and **can** be replaced via this endpoint by providing a new `notional` value. `qty` and `notional` are mutually exclusive on a single replace request.\n\nNote that submitting DMA orders (using `advanced_instructions` with `algorithm: DMA`) is only available for partners/correspondents who have been enabled for DMA.',
      operationId: 'replaceOrderForAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Equity: { $ref: '#/components/examples/EquityOrderResponse' },
                IPO: { $ref: '#/components/examples/IPOOrderResponse' },
                Options: { $ref: '#/components/examples/OptionOrderResponse' },
              },
              schema: resolver(Schema.toStandardSchemaV1(OrderSchema)),
            },
          },
          description: 'A new Order object with a new order_id',
        },
        '400': BadRequestResponse,
        '403': { description: 'Buying power or shares are not sufficient' },
        '404': NotFoundResponse,
      },
      summary: 'Replace an Order',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          order_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/orders/estimation',
    describeRoute({
      description:
        "Order estimation endpoint will display, based on user's account balance, the estimated quantity and price they will receive for their notional order.\n\nFor LCT - customer's order will include the Alpaca swap_fee, while correspondent side swap_fee is configurable in the API call. Utilizing this API does not result in a real order and after the calculation - the user's buying power reverts to the previous state.\n\nResponses and Errors are the same as with the Orders API\n\nPlease note that the estimation is based on the market condition at the time of submission and a live order will differ. The output should be considered indicative.\n\n**Note:** This does not support Crypto or non-market orders at this time.",
      operationId: 'get-v1-trading-accounts-account_id-orders-estimation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Estimate an Order',
      tags: ['Trading'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notional: Schema.optionalKey(Schema.String),
          side: Schema.optionalKey(OrderSideSchema),
          swap_fee_bps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          symbol: Schema.optionalKey(Schema.String),
          time_in_force: Schema.optionalKey(TimeInForceSchema),
          type: Schema.optionalKey(OrderTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/orders:by_client_order_id',
    describeRoute({
      description: 'Retrieves a single order specified by the client order ID.',
      operationId: 'getOrderByClientOrderIdForAccount',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
          },
          description: 'Successfully retrieved the order matching the client_order_id.',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieves a single order specified by the client order ID.',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ client_order_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/positions',
    describeRoute({
      description: 'List open positions for an account',
      operationId: 'getPositionsForAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PositionSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'List Open Positions for an Account',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/positions',
    describeRoute({
      description:
        "Closes (liquidates) all of the account's open long and short positions. The 207 response contains one result per position: `body` is the closing Order when `status` is 200, otherwise the error describing why that position was not closed.",
      operationId: 'closeAllPositionsForAccount',
      responses: {
        '207': {
          content: {
            'application/json': {
              examples: {
                'Partially Closed': {
                  value: [
                    {
                      body: {
                        asset_class: 'us_equity',
                        asset_id: 'a4778bc8-fad1-47b7-87fe-d5cde10d43f4',
                        canceled_at: null,
                        client_order_id: '17dbfab4-cb86-4e0a-8fa6-f0606b0a9a4e',
                        created_at: '2022-05-13T16:25:29.336330998Z',
                        expired_at: null,
                        extended_hours: false,
                        failed_at: null,
                        filled_at: null,
                        filled_avg_price: null,
                        filled_qty: '0',
                        hwm: null,
                        id: 'd1143025-89fc-4952-8936-db2409d899f3',
                        legs: null,
                        limit_price: null,
                        notional: null,
                        order_class: '',
                        order_type: 'market',
                        qty: '4',
                        replaced_at: null,
                        replaced_by: null,
                        replaces: null,
                        side: 'sell',
                        source: null,
                        status: 'accepted',
                        stop_price: null,
                        submitted_at: '2022-05-13T16:25:29.335776073Z',
                        symbol: 'TSLA',
                        time_in_force: 'day',
                        trail_percent: null,
                        trail_price: null,
                        type: 'market',
                        updated_at: '2022-05-13T16:25:29.336330998Z',
                      },
                      status: 200,
                      symbol: 'TSLA',
                    },
                    {
                      body: {
                        available: '2',
                        code: 40310000,
                        existing_qty: '2',
                        held_for_orders: '0',
                        message:
                          'insufficient qty available for order (requested: 10, available: 2)',
                        symbol: 'NVDA',
                      },
                      status: 403,
                      symbol: 'NVDA',
                    },
                  ],
                },
                'example-1': {
                  value: [
                    {
                      body: {
                        asset_class: 'us_equity',
                        asset_id: 'a4778bc8-fad1-47b7-87fe-d5cde10d43f4',
                        canceled_at: null,
                        client_order_id: '17dbfab4-cb86-4e0a-8fa6-f0606b0a9a4e',
                        created_at: '2022-05-13T16:25:29.336330998Z',
                        expired_at: null,
                        extended_hours: false,
                        failed_at: null,
                        filled_at: null,
                        filled_avg_price: null,
                        filled_qty: '0',
                        hwm: null,
                        id: 'd1143025-89fc-4952-8936-db2409d899f3',
                        legs: null,
                        limit_price: null,
                        notional: null,
                        order_class: '',
                        order_type: 'market',
                        qty: '4',
                        replaced_at: null,
                        replaced_by: null,
                        replaces: null,
                        side: 'sell',
                        source: null,
                        status: 'accepted',
                        stop_price: null,
                        submitted_at: '2022-05-13T16:25:29.335776073Z',
                        symbol: 'TSLA',
                        time_in_force: 'day',
                        trail_percent: null,
                        trail_price: null,
                        type: 'market',
                        updated_at: '2022-05-13T16:25:29.336330998Z',
                      },
                      status: 200,
                      symbol: 'TSLA',
                    },
                  ],
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PositionClosedResponseSchema)),
              ),
            },
          },
          description:
            'HTTP 207 Multi-Status with body; an array of objects that include the order id and http status code for each status request.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Invalid cancel_orders': {
                  value: { code: 40010001, message: 'cancel_orders must be true or false' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Invalid Parameters.\n\nOne or more parameters provided are invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Internal Server Error': {
                  value: { code: 50010000, message: 'internal server error occurred' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Request-level failure; no per-position results are returned. Positions that fail to close are reported in the 207 response.',
        },
      },
      summary: 'Close All Positions for an Account',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancel_orders: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_asset_id',
    describeRoute({
      description: "Retrieves the account's open position for the given symbol or asset_id.",
      operationId: 'getPositionsForAccountBySymbol',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PositionSchema)) },
          },
          description: 'The requested Position object',
        },
        '404': { description: "Account doesn't have a position for this symbol or asset_id " },
      },
      summary: 'Get an Open Position for account by Symbol or AssetId',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          symbol_or_asset_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_asset_id',
    describeRoute({
      description:
        "Closes (liquidates) the account's open position for the given symbol. Works for both long and short positions.",
      operationId: 'closePositionForAccountBySymbol',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Close a Position for an Account',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          symbol_or_asset_id: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          qty: Schema.optionalKey(Schema.String),
          percentage: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id/do-not-exercise',
    describeRoute({
      description:
        'This endpoint enables users to submit a do-not-exercise (DNE) instruction for a held option contract, preventing automatic exercise at expiry.\nBy default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry. This endpoint allows users to override that behavior.\nDNE requests will be processed immediately once received. DNE requests submitted between market close and midnight will be rejected to avoid any confusion about when the instruction will take effect.\nTo cancel a DNE request or to submit an exercise instruction, please contact our support team.',
      operationId: 'optionDoNotExercise',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DoNotExerciseResponseSchema)),
            },
          },
          description: 'Successful Response',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                'No Available Position': {
                  value: {
                    code: 40310000,
                    message: 'no available position for the specified contract',
                  },
                },
                'Short Position': {
                  value: { code: 40310001, message: 'cannot submit DNE for short position' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Invalid Symbol': {
                  value: { code: 42210000, message: 'invalid symbol_or_contract_id' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Invalid Symbol\n\nThe specified symbol_or_contract_id is invalid.',
        },
      },
      summary: 'Do Not Exercise an Options Position',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          symbol_or_contract_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DoNotExerciseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id/exercise',
    describeRoute({
      description:
        'This endpoint enables users to exercise a held option contract, converting it into the underlying asset based on the specified terms.\nAll available held shares of this option contract will be exercised.\nBy default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry.\nExercise requests will be processed immediately once received. Exercise requests submitted between market close and midnight will be rejected to avoid any confusion about when the exercise will settle.\nTo cancel an exercise request or to submit a Do-not-exercise (DNE) instruction, you can use the do-not-exercise endpoint or contact our support team.',
      operationId: 'optionExercise',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExerciseResponseSchema)),
            },
          },
          description: 'Successful Response',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                'No Available Position': {
                  value: {
                    code: 40310000,
                    message: 'no available position for the specified contract',
                  },
                },
                'Short Position': {
                  value: { code: 40310001, message: 'cannot exercise short position' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden\n\nAvailable position quantity is not sufficient.',
        },
      },
      summary: 'Exercise an Options Position',
      tags: ['Trading'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          symbol_or_contract_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExerciseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/watchlists',
    describeRoute({
      description: 'Fetch a list of all watchlists currently in an account.',
      operationId: 'getAllWatchlistsForAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(WatchlistWithoutAssetSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve all Watchlists for an Account',
      tags: ['Watchlist'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/watchlists',
    describeRoute({
      description: 'Returns the watchlist object',
      operationId: 'createWatchlistForAccount',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatchlistSchema)) },
          },
          description: 'Newly created watchlist',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Option Contract Not Addable': {
                  value: {
                    code: 40010001,
                    message: 'option contract is not active or tradable: AAPL250620C00100000',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Invalid Parameters.\n\nThe name is longer than 64 characters or already used, a symbol or option contract is not found (expired contracts count as not found), an option contract is not active or tradable, or a symbol is repeated.',
        },
      },
      summary: 'Create a New Watchlist for an Account',
      tags: ['Watchlist'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateWatchlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    describeRoute({
      description: 'Retrieve Watchlist by ID',
      operationId: 'getWatchlistForAccountById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatchlistSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Manage watchlists',
      tags: ['Watchlist'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          watchlist_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    describeRoute({
      description:
        'Replace entirely the set of securities contained in the watchlist while optionally renaming it. Destructive operation.',
      operationId: 'replaceWatchlistForAccountById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatchlistSchema)) },
          },
          description: 'Updated watchlist.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Option Contract Not Addable': {
                  value: {
                    code: 40010001,
                    message: 'option contract is not active or tradable: AAPL250620C00100000',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Invalid Parameters.\n\nThe name is longer than 64 characters or already used, a symbol or option contract is not found (expired contracts count as not found), or an option contract that is not already in the watchlist is not active or tradable.',
        },
      },
      summary: 'Update a Watchlist',
      tags: ['Watchlist'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          watchlist_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateWatchlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    describeRoute({
      description: 'Adds an asset to an existing watchlist.',
      operationId: 'post-v1-trading-accounts-account_id-watchlists-watchlist_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatchlistSchema)) },
          },
          description: 'OK',
        },
        '404': { description: 'The requested watchlist is not found.' },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Option Contract Not Addable': {
                  value: {
                    code: 40010001,
                    message: 'option contract is not active or tradable: AAPL250620C00100000',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Invalid Parameters.\n\nThe symbol or option contract is not found (expired contracts count as not found), the option contract is not active or tradable, or the symbol is already in the watchlist.',
        },
      },
      summary: 'Add an Asset to a Watchlist',
      tags: ['Watchlist'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          watchlist_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    describeRoute({
      description: 'Irrevocably delete a watchlist.',
      operationId: 'deleteWatchlistFromAccountById',
      responses: { '200': { description: 'Watchlist deleted.' } },
      summary: 'Remove a Watchlist',
      tags: ['Watchlist'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          watchlist_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id/:symbol',
    describeRoute({
      description: 'Delete one entry for an asset by symbol name',
      operationId: 'delete-DELETE-v1-trading-accounts-account_id-watchlists-watchlist_id-symbol',
      responses: {
        '200': { description: 'OK' },
        '404': { description: 'The requested watchlist is not found' },
      },
      summary: 'Remove a Symbol from a Watchlist',
      tags: ['Watchlist'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          watchlist_id: Schema.String,
          symbol: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transfers/jit/:ledger_id/balances',
    describeRoute({
      description: 'Returns an array of objects that correspond to each ledger account.',
      operationId: 'get-v1-transfers-jit-ledger_id-balances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    activity_amount: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of transactions related to the ledger during the specified date range ',
                      }),
                    ),
                    ending_balance: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Ledger balance at the end of the date range',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The ledger ID' }),
                    ),
                    ledger_name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The ledger name' }),
                    ),
                    ledger_no: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The ledger account number' }),
                    ),
                    starting_balance: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Ledger balance at the beginning of the date range',
                      }),
                    ),
                    transactions: Schema.optionalKey(Schema.Array(TransactionSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve JIT Ledger Balances',
      tags: ['Funding'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ledger_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transfers/jit/ledgers',
    describeRoute({
      description:
        'Returns an array of objects that correspond to each ledger account, each of which contains the following attributes.',
      operationId: 'get-v1-transfers-jit-ledgers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(JITLedgerAccountSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve JIT Ledgers',
      tags: ['Funding'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transfers/jit/limits',
    describeRoute({
      description:
        'The JIT Securities daily trading limit is set at the correspondent level and is used as the limit for the total amount due to Alpaca on the date of settlement. The limit in use returns the real time usage of this limit and is calculated by taking the net of trade and non-trade activity inflows and outflows. If the limit in use reaches the daily net limit, further purchasing activity will be halted, however, the limit can be adjusted by reaching out to Alpaca with the proposed new limit and the reason for the change. The limit is reset at the start of every trading day at 8.00 PM ET',
      operationId: 'get-v1-transfers-jit-limits',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                open_cash_secured_put: {
                  summary: 'Correspondent with an open cash-secured put (cash_held present)',
                  value: {
                    cash_held: '20000',
                    correspondent: 'EXMP',
                    daily_net_limit: '1000000',
                    executed_buys: '43140',
                    executed_sells: '0',
                    in_use_limit: '103140',
                    open_buys: '40000',
                    open_sells: '0',
                  },
                },
                us_equity: {
                  summary: 'US equity correspondent with open and executed activity',
                  value: {
                    correspondent: 'EXMP',
                    daily_net_limit: '1000000',
                    executed_buys: '55',
                    executed_sells: '0',
                    in_use_limit: '55',
                    open_buys: '0',
                    open_sells: '0',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DailyTradingLimitSchema)),
            },
          },
          description:
            'Returns the JIT Securities Daily Trading Limit Object based off of real time calculations.',
        },
      },
      summary: 'Retrieve Daily Trading Limits',
      tags: ['Funding'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transfers/jit/reports',
    describeRoute({
      description:
        'Retrieves a JIT report for the requested report type and system date. By default, the report is returned inline. For large reports, use response_type=download_url to receive a temporary signed download URL.\n\nGenerated SDKs return the JSON response. To retrieve a report through an SDK, set response_type=download_url and download the file from `url`.\n',
      operationId: 'get-v1-transfers-jit-reports',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                download_url: {
                  description: 'Returned when response_type is download_url.',
                  summary: 'Download URL response',
                  value: {
                    expires_at: '2026-04-14T23:55:00Z',
                    filename: 'ALPC-2026-04-14-common_stock-detail.csv',
                    url: '<signed_s3_url>',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(JITReportDownloadURLSchema)),
            },
            'application/pdf': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.instanceOf(File).annotate({
                    description: 'PDF payment report file, returned as an attachment.',
                  }),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.instanceOf(File).annotate({
                    description: 'CSV report file, returned as an attachment.',
                  }),
                ),
              ),
            },
          },
          description:
            'The report file when response_type is inline or omitted, or a temporary download link when response_type is download_url.',
          headers: {
            'Content-Disposition': {
              description:
                'Present when the report file is returned inline. Names the file with the same value that download_url returns in `filename`.',
              example: 'attachment;filename=ALPC-2026-04-14-common_stock-detail.csv',
              schema: {
                example: 'attachment;filename=ALPC-2026-04-14-common_stock-detail.csv',
                type: 'string',
              },
            },
          },
        },
      },
      summary: 'Retrieve JIT Reports',
      tags: ['Funding'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_type: JITReportTypeSchema,
          system_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          asset_class: Schema.optionalKey(Schema.Literals(['us_equity', 'crypto'])),
          response_type: Schema.Literals(['inline', 'download_url']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('inline')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/wallets/fees/estimate',
    describeRoute({
      description:
        'Returns the estimated on-chain network (gas) fee for a proposed crypto withdrawal at current chain conditions. Pass the `asset`, `from_address`, `to_address`, and `amount` you intend to send; the response reports the network fee that would be charged for the corresponding transaction.',
      operationId: 'getCryptoTransferEstimate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ fee: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'error',
        },
      },
      summary: 'Returns the estimated gas fee for a proposed transaction.',
      tags: ['Crypto Funding'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset: Schema.optionalKey(Schema.String),
          from_address: Schema.optionalKey(Schema.String),
          to_address: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/wallets/travel-rule/vasps',
    describeRoute({
      description:
        "Search for Virtual Asset Service Providers, or crypto exchanges, on Notabene's network.\nThis endpoint can be used to find the VASP DID for your beneficiary's exchange when submitting\ntravel rule information for your whitelisted wallets. Use the `q` parameter to search for exchanges.",
      operationId: 'searchVASPs',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                page: 1,
                pages: 1,
                total: 1,
                vasps: [
                  {
                    country: 'US',
                    did: 'did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4',
                    id: 'vasp-1',
                    name: 'Example Exchange',
                  },
                ],
              },
              schema: resolver(Schema.toStandardSchemaV1(SearchVASPsResponseSchema)),
            },
          },
          description:
            'Successful request. `vasps` lists each match and is an empty array when nothing matches.',
        },
      },
      summary: 'Search for VASPs',
      tags: ['Crypto Funding'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          emailDomain: Schema.optionalKey(Schema.String),
          chainalysisName: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          order: Schema.String.check(
            Schema.isPattern(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('name:ASC')))
            .annotate({ jsonSchemaExamples: ['name:ASC'] }),
          includeSubsidiaryVASPs: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
