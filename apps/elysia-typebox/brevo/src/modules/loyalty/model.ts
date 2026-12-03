import { t, type UnwrapSchema } from 'elysia'
import {
  BalanceDefinitionSchema,
  LoyaltyProgramSchema,
  RuleConditionResponseSchema,
  TierSchema,
  TierGroupSchema,
  ValueResponseSchema,
} from '../../components/schemas'

export const LoyaltyModel = {
  getLoyaltyBalanceProgramsByPidActiveBalanceParams: t.Object({
    pid: t.String({ format: 'uuid' }),
  }),
  getLoyaltyBalanceProgramsByPidActiveBalanceQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    sortField: t.Optional(t.Literal('createdAt')),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    contactId: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    balanceDefinitionId: t.String({ format: 'uuid' }),
    includeInternal: t.Optional(t.Boolean()),
  }),
  getLoyaltyBalanceProgramsByPidActiveBalanceResponse200: t.Object(
    {
      count: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Total number of active balances.',
        }),
      ),
      loyaltyProgramId: t.Optional(
        t.String({ format: 'uuid', description: 'Unique identifier of the loyalty program.' }),
      ),
      contactId: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unique identifier of the contact.',
        }),
      ),
      balanceDefinitionId: t.Optional(
        t.String({ format: 'uuid', description: 'Unique identifier of the balance definition.' }),
      ),
      activeBalances: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(
              t.String({ format: 'uuid', description: 'Unique identifier of the balance entry.' }),
            ),
            amount: t.Optional(
              t.Number({ format: 'float', description: 'Current balance amount.' }),
            ),
            createdAt: t.Optional(
              t.Date({ description: 'Timestamp when the balance was created.' }),
            ),
            expiresAt: t.Optional(
              t.Date({ description: 'Timestamp when the balance expires (if applicable).' }),
            ),
          }),
          { description: 'List of active balances.' },
        ),
      ),
    },
    { description: 'Active balance response for a specific contact and balance definition.' },
  ),
  getBalanceDefinitionListParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  getBalanceDefinitionListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 200 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    sortField: t.Optional(
      t.UnionEnum(['name', 'created_at', 'updated_at'], { default: 'updated_at' }),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    version: t.Optional(t.UnionEnum(['active', 'draft'], { default: 'draft' })),
  }),
  getBalanceDefinitionListResponse200: t.Object({
    items: t.Optional(
      t.Array(BalanceDefinitionSchema, { description: 'list of balance definitions' }),
    ),
  }),
  postLoyaltyBalanceProgramsByPidBalanceDefinitionsParams: t.Object({
    pid: t.String({ format: 'uuid' }),
  }),
  postLoyaltyBalanceProgramsByPidBalanceDefinitionsBody: t.Object(
    {
      balanceAvailabilityDurationModifier: t.Optional(
        t.UnionEnum(['noModification', 'startOfPeriod', 'endOfPeriod'], {
          description: 'Defines when the balance expires within the selected duration.',
          default: undefined,
        }),
      ),
      balanceAvailabilityDurationUnit: t.Optional(
        t.UnionEnum(['day', 'week', 'month', 'year'], {
          description: 'Unit of time for balance validity.',
          default: undefined,
        }),
      ),
      balanceAvailabilityDurationValue: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of time units before the balance expires.',
        }),
      ),
      balanceExpirationDate: t.Optional(
        t.Date({
          description:
            'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
        }),
      ),
      balanceOptionAmountOvertakingStrategy: t.Optional(
        t.UnionEnum(['strict', 'partial'], {
          description: 'Defines whether partial credit is allowed when reaching max balance.',
          default: undefined,
        }),
      ),
      balanceOptionCreditRounding: t.Optional(
        t.UnionEnum(['lower', 'upper', 'natural'], {
          description: 'Defines rounding strategy for credit transactions.',
          default: undefined,
        }),
      ),
      balanceOptionDebitRounding: t.Optional(
        t.UnionEnum(['lower', 'upper', 'natural'], {
          description: 'Defines rounding strategy for debit transactions.',
          default: undefined,
        }),
      ),
      description: t.Optional(
        t.String({ maxLength: 256, description: 'Short description of the balance definition.' }),
      ),
      imageRef: t.Optional(t.String({ description: 'URL of an optional image reference.' })),
      maxAmount: t.Optional(t.Number({ description: 'Maximum allowable balance amount.' })),
      maxCreditAmountLimit: t.Optional(
        t.Number({ description: 'Maximum credit allowed per operation.' }),
      ),
      maxDebitAmountLimit: t.Optional(
        t.Number({ description: 'Maximum debit allowed per operation.' }),
      ),
      meta: t.Optional(
        t.Object(
          {
            isInternal: t.Optional(
              t.Boolean({ description: 'Indicates whether the balance definition is internal.' }),
            ),
          },
          {
            example: { isInternal: true },
            description: 'Additional metadata for the balance definition.',
          },
        ),
      ),
      minAmount: t.Optional(t.Number({ description: 'Minimum allowable balance amount.' })),
      name: t.String({ maxLength: 128, description: 'Name of the balance definition.' }),
      unit: t.UnionEnum(
        [
          'POINTS',
          'EUR',
          'USD',
          'MXN',
          'GBP',
          'INR',
          'CAD',
          'SGD',
          'RON',
          'JPY',
          'MYR',
          'CLP',
          'PEN',
          'MAD',
          'AUD',
          'CHF',
          'BRL',
        ],
        { description: 'Unit of balance measurement.', default: undefined },
      ),
    },
    {
      description:
        'Payload for creating a new balance definition, specifying expiration rules, rounding strategies, and constraints.',
    },
  ),
  getBalanceDefinitionParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    bdid: t.String({ format: 'uuid' }),
  }),
  getBalanceDefinitionQuery: t.Object({
    version: t.Optional(t.UnionEnum(['active', 'draft'], { default: 'draft' })),
  }),
  updateBalanceDefinitionParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    bdid: t.String({ format: 'uuid' }),
  }),
  updateBalanceDefinitionBody: t.Object(
    {
      balanceAvailabilityDurationModifier: t.Optional(
        t.UnionEnum(['noModification', 'startOfPeriod', 'endOfPeriod'], {
          description: 'Defines when the balance expires within the selected duration.',
          default: undefined,
        }),
      ),
      balanceAvailabilityDurationUnit: t.Optional(
        t.UnionEnum(['day', 'week', 'month', 'year'], {
          description: 'Unit of time for balance validity.',
          default: undefined,
        }),
      ),
      balanceAvailabilityDurationValue: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of time units before the balance expires.',
        }),
      ),
      balanceExpirationDate: t.Optional(
        t.String({ description: 'Expiration date (`dd/mm` format) or empty if not applicable.' }),
      ),
      balanceOptionAmountOvertakingStrategy: t.Optional(
        t.UnionEnum(['strict', 'partial'], {
          description: 'Defines whether partial credit is allowed when reaching max balance.',
          default: undefined,
        }),
      ),
      balanceOptionCreditRounding: t.Optional(
        t.UnionEnum(['lower', 'upper', 'natural'], {
          description: 'Rounding strategy for credit transactions.',
          default: undefined,
        }),
      ),
      balanceOptionDebitRounding: t.Optional(
        t.UnionEnum(['lower', 'upper', 'natural'], {
          description: 'Rounding strategy for debit transactions.',
          default: undefined,
        }),
      ),
      description: t.Optional(
        t.String({ maxLength: 256, description: 'Short description of the balance definition.' }),
      ),
      imageRef: t.Optional(t.String({ description: 'URL of an optional image reference.' })),
      maxAmount: t.Optional(t.Number({ description: 'Maximum allowable balance amount.' })),
      maxCreditAmountLimit: t.Optional(
        t.Number({ description: 'Maximum credit allowed per operation.' }),
      ),
      maxDebitAmountLimit: t.Optional(
        t.Number({ description: 'Maximum debit allowed per operation.' }),
      ),
      meta: t.Optional(
        t.Object(
          {
            isInternal: t.Optional(
              t.Boolean({ description: 'Indicates whether the balance definition is internal.' }),
            ),
          },
          {
            example: { isInternal: true },
            description: 'Optional metadata for the balance definition.',
          },
        ),
      ),
      minAmount: t.Optional(t.Number({ description: 'Minimum allowable balance amount.' })),
      name: t.String({ maxLength: 128, description: 'Name of the balance definition.' }),
      unit: t.UnionEnum(
        [
          'POINTS',
          'EUR',
          'USD',
          'MXN',
          'GBP',
          'INR',
          'CAD',
          'SGD',
          'RON',
          'JPY',
          'MYR',
          'CLP',
          'PEN',
          'MAD',
          'AUD',
          'CHF',
          'BRL',
        ],
        { description: 'Unit of balance measurement.', default: undefined },
      ),
    },
    {
      description:
        'Payload for updating an existing balance definition, including expiry rules, rounding strategies, and constraints.',
    },
  ),
  deleteBalanceDefinitionParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    bdid: t.String({ format: 'uuid' }),
  }),
  createBalanceLimitParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    bdid: t.String({ format: 'uuid' }),
  }),
  createBalanceLimitBody: t.Object(
    {
      constraintType: t.UnionEnum(['transaction', 'amount'], {
        description: 'Defines whether the limit applies to transaction count or amount.',
        default: undefined,
      }),
      durationUnit: t.UnionEnum(['day', 'week', 'month', 'year'], {
        description: 'Unit of time for which the limit is applicable.',
        default: undefined,
      }),
      durationValue: t.Integer({
        maximum: 9007199254740991,
        description: 'Number of time units for the balance limit.',
      }),
      slidingSchedule: t.Optional(
        t.Boolean({ description: 'Determines if the limit resets on a rolling schedule.' }),
      ),
      transactionType: t.UnionEnum(['credit', 'debit'], {
        description: 'Specifies whether the limit applies to credit or debit transactions.',
        default: undefined,
      }),
      value: t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum allowed value for the specified constraint type.',
      }),
    },
    { description: 'Payload for setting transaction or amount-based limits on a balance.' },
  ),
  getBalanceLimitParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    bdid: t.String({ format: 'uuid' }),
    blid: t.String({ format: 'uuid' }),
  }),
  getBalanceLimitQuery: t.Object({
    version: t.Optional(t.UnionEnum(['active', 'draft'], { default: 'draft' })),
  }),
  updateBalanceLimitParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    bdid: t.String({ format: 'uuid' }),
    blid: t.String({ format: 'uuid' }),
  }),
  updateBalanceLimitBody: t.Object(
    {
      constraintType: t.UnionEnum(['transaction', 'amount'], {
        description: 'Defines whether the limit applies to transaction count or amount.',
        default: undefined,
      }),
      durationUnit: t.UnionEnum(['day', 'week', 'month', 'year'], {
        description: 'Unit of time for which the limit is applicable.',
        default: undefined,
      }),
      durationValue: t.Integer({
        maximum: 9007199254740991,
        description: 'Number of time units for the balance limit.',
      }),
      slidingSchedule: t.Optional(
        t.Boolean({ description: 'Determines if the limit resets on a rolling schedule.' }),
      ),
      transactionType: t.UnionEnum(['credit', 'debit'], {
        description: 'Specifies whether the limit applies to credit or debit transactions.',
        default: undefined,
      }),
      value: t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum allowed value for the specified constraint type.',
      }),
    },
    {
      description:
        'Payload for updating an existing balance limit, specifying constraints on transactions or amounts.',
    },
  ),
  deleteBalanceLimitParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    bdid: t.String({ format: 'uuid' }),
    blid: t.String({ format: 'uuid' }),
  }),
  getContactBalancesParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  getContactBalancesQuery: t.Object({
    includeInternal: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    sortField: t.Optional(t.UnionEnum(['updatedAt', 'value'], { default: undefined })),
    balanceDefinitionId: t.String({ format: 'uuid' }),
  }),
  getContactBalancesResponse200: t.Object({
    balanceDefinitionId: t.Optional(t.String()),
    balances: t.Optional(
      t.Array(
        t.Object({
          contactId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          loyaltySubscriptionId: t.Optional(t.String()),
          updatedAt: t.Optional(t.String()),
          value: t.Optional(t.Number()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    loyaltyProgramId: t.Optional(t.String()),
  }),
  createBalanceOrderParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  createBalanceOrderBody: t.Object(
    {
      amount: t.Number({ description: 'Order amount (must be non-zero).' }),
      balanceDefinitionId: t.String({
        description: 'Unique identifier (UUID) of the associated balance definition.',
      }),
      contactId: t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Unique identifier of the contact placing the order (must be ≥ 1).',
      }),
      dueAt: t.String({ description: 'RFC3339 timestamp specifying when the order is due.' }),
      expiresAt: t.Optional(
        t.String({ description: 'Optional RFC3339 timestamp defining order expiration.' }),
      ),
      meta: t.Optional(
        t.Object({}, { description: 'Optional metadata associated with the order.' }),
      ),
      source: t.UnionEnum(['engine', 'user'], {
        description: 'Specifies the origin of the order.',
        default: undefined,
      }),
    },
    { description: 'Payload for creating an order linked to a balance definition.' },
  ),
  createBalanceOrderResponse200: t.Object(
    {
      amount: t.Number({ description: 'Order amount (must not be zero).' }),
      balanceDefinitionId: t.Optional(
        t.String({
          description: 'Optional unique identifier (UUID) of the associated balance definition.',
        }),
      ),
      contactId: t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Unique identifier of the contact placing the order (must be ≥ 1).',
      }),
      createdAt: t.String({
        description: 'RFC3339 timestamp indicating when the order was created.',
      }),
      dueAt: t.String({
        description: 'RFC3339 timestamp specifying when the order is due in the future.',
      }),
      expiresAt: t.Optional(
        t.String({
          description: 'Optional RFC3339 timestamp defining order expiration in the future.',
        }),
      ),
      id: t.Optional(t.String({ description: 'Unique identifier for the balance order.' })),
      loyaltyProgramId: t.String({
        description: 'Unique identifier of the loyalty program associated with the order.',
      }),
      meta: t.Optional(
        t.Object({}, { description: 'Optional metadata associated with the order.' }),
      ),
      processedAt: t.Optional(
        t.String({
          description: 'Optional RFC3339 timestamp indicating when the order was processed.',
        }),
      ),
      transactionid: t.Optional(
        t.String({ description: 'Optional reference to the associated transaction ID.' }),
      ),
      updatedAt: t.String({
        description: 'RFC3339 timestamp indicating the last update to the order.',
      }),
    },
    {
      description:
        'Represents an order linked to a balance definition, including amount, due date, and transaction details.',
    },
  ),
  getSubscriptionBalancesParams: t.Object({ cid: t.String(), pid: t.String({ format: 'uuid' }) }),
  getSubscriptionBalancesQuery: t.Object({ includeInternal: t.Optional(t.Boolean()) }),
  getSubscriptionBalancesResponse200: t.Object({
    loyaltyProgramId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier of the loyalty program.' }),
    ),
    contactId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier of the contact.',
      }),
    ),
    balance: t.Optional(
      t.Array(
        t.Object({
          balanceDefinitionId: t.Optional(
            t.String({ format: 'uuid', description: 'Balance definition ID.' }),
          ),
          value: t.Optional(
            t.Number({
              format: 'float',
              description: 'Aggregate balance value for this definition.',
            }),
          ),
        }),
        { description: 'Aggregate balance per balance definition.' },
      ),
    ),
  }),
  postLoyaltyBalanceProgramsByPidSubscriptionsByCidBalancesParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    cid: t.String({ format: 'uuid' }),
  }),
  postLoyaltyBalanceProgramsByPidSubscriptionsByCidBalancesBody: t.Object(
    {
      balanceDefinitionId: t.String({
        description:
          'Unique identifier (UUID) of the balance definition associated with the new balance.',
      }),
    },
    { description: 'Payload for creating a new balance linked to a specific balance definition.' },
  ),
  postLoyaltyBalanceProgramsByPidSubscriptionsByCidBalancesResponse200: t.Object({
    id: t.Optional(t.String({ format: 'uuid', description: 'Unique identifier for the balance.' })),
    amount: t.Optional(
      t.Number({ format: 'float', description: 'The current amount available in the balance.' }),
    ),
    loyaltyProgramId: t.Optional(t.String({ format: 'uuid', description: 'Loyalty program ID.' })),
    organizationId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Organization ID.' }),
    ),
    contactId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Contact ID.' }),
    ),
    balanceDefinitionId: t.Optional(
      t.String({ format: 'uuid', description: 'Balance definition ID.' }),
    ),
    createdAt: t.Optional(t.Date({ description: 'Timestamp of when the balance was created.' })),
    expiresAt: t.Optional(t.Date({ description: 'Expiration timestamp of the balance.' })),
    consumedAt: t.Optional(
      t.Date({ description: 'Timestamp of when the balance was last consumed.' }),
    ),
  }),
  getLoyaltyBalanceProgramsByPidTransactionHistoryParams: t.Object({
    pid: t.String({ format: 'uuid' }),
  }),
  getLoyaltyBalanceProgramsByPidTransactionHistoryQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    sortField: t.Optional(t.Literal('createdAt', { default: 'createdAt' })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    contactId: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    balanceDefinitionId: t.String({ format: 'uuid' }),
    status: t.Optional(
      t.UnionEnum(['draft', 'completed', 'rejected', 'cancelled', 'expired'], {
        default: undefined,
      }),
    ),
    transactionType: t.Optional(t.UnionEnum(['credit', 'debit'], { default: undefined })),
    loyaltySubscriptionId: t.Optional(t.String()),
  }),
  getLoyaltyBalanceProgramsByPidTransactionHistoryResponse200: t.Object(
    {
      balanceDefinitionId: t.Optional(
        t.String({ description: 'Unique identifier of the associated balance definition.' }),
      ),
      contactId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Unique identifier of the contact related to the transactions.',
        }),
      ),
      count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Total number of transactions in the history.',
        }),
      ),
      loyaltyProgramId: t.Optional(
        t.String({ description: 'Unique identifier of the associated loyalty program.' }),
      ),
      transactionHistory: t.Optional(
        t.Array(
          t.Object(
            {
              amount: t.Optional(
                t.Number({ format: 'float', description: 'The transaction amount.' }),
              ),
              transactionType: t.Optional(
                t.UnionEnum(['credit', 'debit'], {
                  description: 'The type of the transaction.',
                  default: undefined,
                }),
              ),
              balanceExpirationDate: t.Optional(
                t.String({
                  description: 'Expiration date of the balance associated with this transaction.',
                }),
              ),
              cancelledAt: t.Optional(
                t.String({
                  description: 'Timestamp when the transaction was canceled, if applicable.',
                }),
              ),
              completedAt: t.Optional(
                t.String({
                  description: 'Timestamp when the transaction was successfully completed.',
                }),
              ),
              createdAt: t.Optional(
                t.String({ description: 'Timestamp when the transaction was initiated.' }),
              ),
              id: t.Optional(t.String({ description: 'Unique identifier of the transaction.' })),
              meta: t.Optional(
                t.Object({}, { description: 'Optional metadata associated with the transaction.' }),
              ),
              rejectReason: t.Optional(
                t.String({ description: 'Reason for rejection, if the transaction was declined.' }),
              ),
              rejectedAt: t.Optional(
                t.String({ description: 'Timestamp when the transaction was rejected.' }),
              ),
              status: t.Optional(
                t.String({
                  description:
                    'Current status of the transaction (e.g., pending, completed, rejected).',
                }),
              ),
            },
            {
              description:
                'Represents a record of a past transaction, including status and key timestamps.',
            },
          ),
          { description: 'List of past transactions associated with the balance.' },
        ),
      ),
    },
    {
      description:
        'Response containing transaction history details for a specific balance and contact.',
    },
  ),
  beginTransactionParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  beginTransactionBody: t.Object(
    {
      amount: t.Number({
        description:
          'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
      }),
      transactionType: t.Optional(
        t.UnionEnum(['credit', 'debit'], {
          description:
            'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
          default: undefined,
        }),
      ),
      balanceDefinitionId: t.String({
        format: 'uuid',
        description: 'Unique identifier (UUID) of the associated balance definition.',
      }),
      contactId: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
        }),
      ),
      LoyaltySubscriptionId: t.Optional(
        t.String({
          description:
            'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
        }),
      ),
      meta: t.Optional(
        t.Object({}, { description: 'Optional metadata associated with the transaction.' }),
      ),
      ttl: t.Optional(
        t.Integer({
          minimum: 10,
          maximum: 9007199254740991,
          description:
            'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
        }),
      ),
      eventTime: t.Optional(
        t.Date({
          description:
            'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
        }),
      ),
      autoComplete: t.Optional(
        t.Boolean({ description: 'Whether the transaction should be automatically completed.' }),
      ),
      balanceExpiryInMinutes: t.Optional(
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
        }),
      ),
    },
    {
      description:
        'Payload for creating a transaction, specifying balance details and optional expiration.',
    },
  ),
  cancelTransactionParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    tid: t.String({ format: 'uuid' }),
  }),
  completeTransactionParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    tid: t.String({ format: 'uuid' }),
  }),
  getLPListQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort_field: t.Optional(
      t.UnionEnum(['name', 'created_at', 'updated_at'], { default: undefined }),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  }),
  getLPListResponse200: t.Object({
    items: t.Optional(t.Array(LoyaltyProgramSchema, { description: 'Loyalty Program list' })),
  }),
  createNewLPBody: t.Object({
    description: t.Optional(
      t.String({
        maxLength: 256,
        description: 'Optional description of the loyalty program (max 256 chars).',
      }),
    ),
    documentId: t.Optional(t.String({ description: 'Optional unique document ID.' })),
    meta: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Optional metadata related to the loyalty program.',
      }),
    ),
    name: t.String({
      maxLength: 128,
      description: 'Required name of the loyalty program (max 128 chars).',
    }),
  }),
  getLoyaltyProgramInfoParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  updateLoyaltyProgramParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  updateLoyaltyProgramBody: t.Object({
    description: t.Optional(t.String({ description: 'Loyalty Program description' })),
    meta: t.Optional(t.Object({}, { description: 'Loyalty Program meta data' })),
    name: t.String({ description: 'Loyalty Program name' }),
  }),
  deleteLoyaltyProgramParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  partiallyUpdateLoyaltyProgramParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  partiallyUpdateLoyaltyProgramBody: t.Object({
    description: t.Optional(t.String({ description: 'Loyalty Program description' })),
    meta: t.Optional(t.Object({}, { description: 'Loyalty Program meta data' })),
    name: t.Optional(t.String({ description: 'Loyalty Program name' })),
  }),
  getParameterSubscriptionInfoParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  getParameterSubscriptionInfoQuery: t.Object({
    contactId: t.Optional(t.String()),
    params: t.Optional(t.String()),
    loyaltySubscriptionId: t.Optional(t.String()),
    includeInternal: t.Optional(t.Boolean()),
  }),
  getParameterSubscriptionInfoResponse200: t.Object({
    balance: t.Optional(
      t.Object({
        balances: t.Optional(
          t.Array(
            t.Object({
              balanceDefinitionId: t.Optional(
                t.String({ description: 'Unique identifier for the balance definition).' }),
              ),
              balanceDefinitionName: t.Optional(
                t.String({ description: 'Name of the balance definition.' }),
              ),
              value: t.Optional(t.Number({ description: 'The amount of the balance.' })),
            }),
            { description: 'List of balance details associated with the contact.' },
          ),
        ),
        contactId: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Unique identifier of the contact.',
          }),
        ),
        loyaltyProgramId: t.Optional(
          t.String({ description: 'Unique identifier of the loyalty program.' }),
        ),
      }),
    ),
    loyaltyProgramName: t.Optional(t.String({ description: 'Name of the loyalty program.' })),
    members: t.Optional(
      t.Array(
        t.Object({
          createdAt: t.Optional(
            t.String({ description: 'Timestamp when the member was created.' }),
          ),
          memberContactId: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Unique identifier of the member.',
            }),
          ),
          updatedAt: t.Optional(
            t.String({ description: 'Timestamp when the member was last updated.' }),
          ),
        }),
        { description: 'List of members associated with the subscription.' },
      ),
    ),
    membership: t.Optional(
      t.Object(
        {
          createdAt: t.Optional(
            t.Date({ description: 'Timestamp when the subscription was created.' }),
          ),
          loyaltySubscriptionId: t.Optional(
            t.String({ description: 'Unique identifier of the loyalty subscription.' }),
          ),
          updatedAt: t.Optional(
            t.Date({ description: 'Timestamp when the subscription was last updated.' }),
          ),
        },
        {
          description:
            'Membership details of the subscription. Returned when the subscription could be resolved from the provided `contactId` or `loyaltySubscriptionId`.',
        },
      ),
    ),
    reward: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String({ description: 'Reward code assigned to the contact.' })),
          contactId: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Unique identifier of the contact.',
            }),
          ),
          createdAt: t.Optional(
            t.String({ description: 'Timestamp when the reward was created.' }),
          ),
          expirationDate: t.Optional(t.String({ description: 'Expiration date of the reward.' })),
          id: t.Optional(t.String({ description: 'Unique identifier of the reward.' })),
          loyaltyProgramId: t.Optional(
            t.String({ description: 'Unique identifier of the loyalty program.' }),
          ),
          meta: t.Optional(
            t.Record(t.String(), t.Unknown(), {
              description: 'Additional metadata related to the reward.',
            }),
          ),
          publicDescription: t.Optional(
            t.String({
              description:
                'Customer-facing description of the reward, as configured on the reward definition.',
            }),
          ),
          rewardId: t.Optional(
            t.String({ description: 'Unique identifier of the reward definition.' }),
          ),
          rewardName: t.Optional(
            t.String({
              description:
                'Customer-facing name of the reward. Falls back to the internal reward name when no public name is set.',
            }),
          ),
          unit: t.Optional(
            t.UnionEnum(
              [
                'PERCENT',
                'EUR',
                'USD',
                'MXN',
                'GBP',
                'INR',
                'CAD',
                'SGD',
                'RON',
                'JPY',
                'MYR',
                'CLP',
                'PEN',
                'MAD',
                'AUD',
                'CHF',
                'BRL',
              ],
              {
                description:
                  "Unit the reward's value is expressed in — one of the currency codes listed below, or PERCENT. Omitted when the reward has no unit (e.g. free-product rewards).",
                default: undefined,
              },
            ),
          ),
          updatedAt: t.Optional(
            t.Date({ description: 'Timestamp when the reward was last updated.' }),
          ),
          validFrom: t.Optional(
            t.Date({ description: 'Date from which the voucher becomes valid.' }),
          ),
          value: t.Optional(
            t.Number({
              format: 'double',
              description:
                "The value recorded when this reward was attributed to the contact — a snapshot, not necessarily the reward's current configured value. Omitted when not set.",
            }),
          ),
        }),
        { description: 'List of rewards associated with the subscription.' },
      ),
    ),
    tier: t.Optional(
      t.Array(
        t.Object({
          contactId: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Unique identifier of the contact.',
            }),
          ),
          createdAt: t.Optional(t.String({ description: 'Timestamp when the tier was assigned.' })),
          groupId: t.Optional(
            t.String({ description: 'Unique identifier of the group associated with the tier.' }),
          ),
          groupName: t.Optional(
            t.String({ description: 'Name of the group associated with the tier.' }),
          ),
          loyaltyProgramId: t.Optional(
            t.String({ description: 'Unique identifier of the loyalty program.' }),
          ),
          meta: t.Optional(
            t.Record(t.String(), t.Unknown(), {
              description: 'Additional metadata related to the tier.',
            }),
          ),
          tierId: t.Optional(t.String({ description: 'Unique identifier of the tier.' })),
          tierName: t.Optional(t.String({ description: 'Name of the tier.' })),
          updatedAt: t.Optional(
            t.String({ description: 'Timestamp when the tier was last updated' }),
          ),
        }),
        { description: 'List of tier assignments for the subscription.' },
      ),
    ),
  }),
  deleteContactSubscriptionParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    cid: t.Integer({ maximum: 9007199254740991 }),
  }),
  publishLoyaltyProgramParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  subscribeMemberToASubscriptionParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  subscribeMemberToASubscriptionBody: t.Object({
    contactId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Required if LoyaltySubscriptionId is not provided, must be greater than 0',
      }),
    ),
    loyaltySubscriptionId: t.Optional(
      t.String({
        maxLength: 64,
        description: 'Required if ContactId is not provided, max length 64',
      }),
    ),
    memberContactIds: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      minItems: 1,
      description: 'Required, each item must be greater than or equal to 1',
    }),
  }),
  subscribeMemberToASubscriptionResponse200: t.Object({
    organizationId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier of the organization.',
      }),
    ),
    ownerContactId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier of the subscription owner.',
      }),
    ),
    memberContactIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'List of unique member contact IDs.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({ description: 'Timestamp when the subscription member was created.' }),
    ),
    updatedAt: t.Optional(
      t.Date({ description: 'Timestamp when the subscription member was last updated.' }),
    ),
  }),
  deleteContactMembersParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  deleteContactMembersQuery: t.Object({ memberContactIds: t.String() }),
  subscribeToLoyaltyProgramParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  subscribeToLoyaltyProgramBody: t.Object({
    contactId: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Required contact ID; must be greater than 0.',
    }),
    loyaltySubscriptionId: t.Optional(
      t.String({ maxLength: 64, description: 'Optional subscription ID (max length 64).' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
      }),
    ),
    meta: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Optional metadata associated with the subscription.',
      }),
    ),
  }),
  subscribeToLoyaltyProgramResponse200: t.Object({
    organizationId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier of the organization.',
      }),
    ),
    loyaltyProgramId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier of the loyalty program.' }),
    ),
    versionId: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Version number of the subscription.' }),
    ),
    contactId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier of the contact.',
      }),
    ),
    loyaltySubscriptionId: t.Optional(
      t.String({ description: 'Unique identifier of the subscription.' }),
    ),
    meta: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Metadata associated with the subscription.',
      }),
    ),
    createdAt: t.Optional(t.Date({ description: 'Timestamp when the subscription was created.' })),
    updatedAt: t.Optional(
      t.Date({ description: 'Timestamp when the subscription was last updated.' }),
    ),
  }),
  getCodeCountParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    cpid: t.String({ format: 'uuid' }),
  }),
  getCodeCountResponse200: t.Object({
    count: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Number of codes' }),
    ),
  }),
  getLoyaltyOfferProgramsByPidOffersParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  getLoyaltyOfferProgramsByPidOffersQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    state: t.Optional(t.String({ default: 'all' })),
    version: t.Optional(t.UnionEnum(['active', 'draft'], { default: 'draft' })),
  }),
  getLoyaltyOfferProgramsByPidOffersResponse200: t.Object({
    items: t.Optional(
      t.Array(
        t.Object({
          createdAt: t.Optional(
            t.Date({ description: 'Timestamp for when this reward was created' }),
          ),
          endDate: t.Optional(
            t.Date({ description: 'Timestamp for when this reward attribution ended' }),
          ),
          id: t.Optional(
            t.String({ format: 'uuid', description: 'Unique identifier for the reward' }),
          ),
          loyaltyProgramId: t.Optional(
            t.String({
              format: 'uuid',
              description: 'Loyalty Program to which current reward is associated',
            }),
          ),
          name: t.Optional(t.String({ description: 'Name of the reward' })),
          publicImage: t.Optional(t.String({ description: 'Public image of the reward' })),
          startDate: t.Optional(
            t.Date({ description: 'Timestamp for when this reward attribution started' }),
          ),
          state: t.Optional(t.String({ description: 'State of the reward' })),
          updatedAt: t.Optional(
            t.Date({ description: 'Timestamp for when this reward attribution was updated' }),
          ),
        }),
        { description: 'Items for the current reward' },
      ),
    ),
    totalCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Count of the associated parameter in current reward',
      }),
    ),
  }),
  createRewardParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  createRewardBody: t.Object({
    name: t.String({ maxLength: 128, description: 'Internal name of the reward' }),
    publicDescription: t.Optional(
      t.String({ maxLength: 500, description: 'Public facing description of the reward' }),
    ),
    publicImage: t.Optional(
      t.String({ format: 'uri', description: 'URL of the public image for the reward' }),
    ),
    publicName: t.Optional(
      t.String({ maxLength: 128, description: 'Public facing name of the reward' }),
    ),
  }),
  createRewardResponse200: t.Object({
    id: t.Optional(t.String({ format: 'uuid', description: 'Unique identifier for the reward' })),
    loyaltyProgramId: t.Optional(
      t.String({ format: 'uuid', description: 'Loyalty program to which the reward belongs' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the reward' })),
    publicDescription: t.Optional(t.String({ description: 'Public description of the reward' })),
    publicImage: t.Optional(t.String({ description: 'Public image URL of the reward' })),
    publicName: t.Optional(t.String({ description: 'Public name of the reward' })),
    createdAt: t.Optional(t.Date({ description: 'Timestamp when the reward was created' })),
    updatedAt: t.Optional(t.Date({ description: 'Timestamp when the reward was last updated' })),
  }),
  createVoucherParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  createVoucherBody: t.Object({
    code: t.Optional(
      t.String({ maxLength: 128, description: 'Code generated to attribute reward to a contact' }),
    ),
    contactId: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Contact to attribute the reward',
      }),
    ),
    expirationDate: t.Optional(t.String({ description: 'Reward expiration date' })),
    loyaltySubscriptionId: t.Optional(
      t.String({ description: 'One of contactId or loyaltySubscriptionId is required' }),
    ),
    meta: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Offer meta information (key/value object)',
      }),
    ),
    rewardId: t.String({ format: 'uuid', description: 'Reward id' }),
    value: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0.01,
        maximum: 99999999.99,
        description: 'Value of the selected reward config',
      }),
    ),
    validFrom: t.Optional(
      t.String({
        description:
          "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
      }),
    ),
  }),
  createVoucherResponse200: t.Object({
    code: t.Optional(t.String({ description: 'Generated code' })),
    consumedAt: t.Optional(
      t.String({ description: 'Timestamp for when this reward was consumed' }),
    ),
    contactId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Id of the contact that attributed the reward',
      }),
    ),
    createdAt: t.Optional(t.Date({ description: 'Timestamp for when this reward was created' })),
    expirationDate: t.Optional(t.Date({ description: 'Expiration date of the reward' })),
    id: t.Optional(t.String({ format: 'uuid', description: 'Unique identifier' })),
    loyaltyProgramId: t.Optional(
      t.String({ description: 'Loyalty Program Id to which attributed reward belongs' }),
    ),
    meta: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'Additional data to define the reward' }),
    ),
    rewardId: t.Optional(t.String({ description: 'Unique identifier for the reward' })),
    updatedAt: t.Optional(t.Date({ description: 'Timestamp for when this reward was updated' })),
    value: t.Optional(
      t.Number({ format: 'double', description: 'Value of the selected reward config' }),
    ),
    validFrom: t.Optional(t.Date({ description: 'Date from which the voucher becomes valid' })),
  }),
  createVoucherResponse400: t.String(),
  redeemVoucherParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  redeemVoucherBody: t.Object({
    attributedRewardId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the attributed reward' }),
    ),
    code: t.Optional(t.String({ description: 'Redemption code for the reward' })),
    contactId: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Unique identifier for the contact',
      }),
    ),
    loyaltySubscriptionId: t.Optional(
      t.String({ description: 'Identifier for the loyalty subscription' }),
    ),
    meta: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Additional metadata associated with the redeem request',
      }),
    ),
    order: t.Optional(
      t.Object({
        amount: t.Optional(
          t.Number({ format: 'float64', description: 'Total amount of the order' }),
        ),
        billing: t.Optional(
          t.Object({
            address: t.Optional(t.String({ description: 'Address of the user' })),
            city: t.Optional(t.String({ description: 'City of the user' })),
            countryCode: t.Optional(t.String({ description: 'Country code of the user' })),
            paymentMethod: t.Optional(
              t.String({ description: 'Payment method opted by the user' }),
            ),
            phone: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Phone number of the user',
              }),
            ),
            postCode: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: "Postal Code of user's location",
              }),
            ),
            region: t.Optional(t.String({ description: 'Region where user resides' })),
          }),
        ),
        contact_id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Unique identifier for the contact',
          }),
        ),
        coupons: t.Optional(
          t.Array(t.String(), { description: 'List of coupon codes applied to the order' }),
        ),
        createdAt: t.Optional(t.Date({ description: 'Timestamp when the order was created' })),
        email: t.Optional(
          t.String({ format: 'email', description: 'Email address associated with the order' }),
        ),
        id: t.Optional(t.String({ description: 'Unique identifier for the order' })),
        identifiers: t.Optional(
          t.Object({
            ext_id: t.Optional(t.String({ description: 'External identifier for the order' })),
            loyalty_subscription_id: t.Optional(
              t.String({ description: 'Identifier for the loyalty subscription' }),
            ),
          }),
        ),
        products: t.Optional(
          t.Array(
            t.Object({
              category: t.Optional(
                t.Array(t.String(), { description: 'List of categories the product belongs to' }),
              ),
              price: t.Optional(
                t.Number({ format: 'float64', description: 'Price of the product' }),
              ),
              productId: t.Optional(t.String({ description: 'Unique identifier for the product' })),
              quantity: t.Optional(
                t.Number({ format: 'float64', description: 'Quantity of the product' }),
              ),
              variantId: t.Optional(
                t.String({ description: 'Identifier for the product variant' }),
              ),
            }),
            { description: 'List of products in the order' },
          ),
        ),
        status: t.Optional(t.String({ description: 'Current status of the order' })),
        storeId: t.Optional(
          t.String({ description: 'Identifier for the store where the order was placed' }),
        ),
        updatedAt: t.Optional(t.Date({ description: 'Timestamp when the order was last updated' })),
      }),
    ),
    rewardId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the reward' }),
    ),
    ttl: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Time to live in seconds for the redemption request',
      }),
    ),
    autoComplete: t.Optional(
      t.Boolean({ description: 'Whether the redemption should be automatically completed' }),
    ),
  }),
  completeRedeemTransactionParams: t.Object({ pid: t.String({ format: 'uuid' }), tid: t.String() }),
  revokeVouchersParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  revokeVouchersQuery: t.Object({ attributedRewardIds: t.Optional(t.String()) }),
  validateRewardParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  validateRewardBody: t.Object({
    attributedRewardId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the attributed reward' }),
    ),
    code: t.Optional(t.String({ description: 'Validation code for the reward' })),
    contactId: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Unique identifier for the contact',
      }),
    ),
    loyaltySubscriptionId: t.Optional(
      t.String({ description: 'Identifier for the loyalty subscription' }),
    ),
    pointOfSellId: t.Optional(t.String({ description: 'Identifier for the point of sale' })),
    rewardId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the reward' }),
    ),
  }),
  validateRewardResponse200: t.Object({
    authorize: t.Optional(t.Boolean({ description: 'Boolean value to authorize a reward or not' })),
  }),
  getLoyaltyOfferProgramsByPidRewardsByRidParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    rid: t.String({ format: 'uuid' }),
  }),
  getLoyaltyOfferProgramsByPidRewardsByRidQuery: t.Object({
    version: t.Optional(t.UnionEnum(['active', 'draft'], { default: 'draft' })),
  }),
  getLoyaltyOfferProgramsByPidRewardsByRidResponse200: t.Object({
    attributionPerConsumer: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of times a consumer can be attributed this reward',
      }),
    ),
    balanceDefinitionId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the balance definition' }),
    ),
    code: t.Optional(t.String({ description: 'Unique code for the reward' })),
    codeCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Total number of codes generated',
      }),
    ),
    codeGeneratorId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the code generator' }),
    ),
    codePoolId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the code pool' }),
    ),
    config: t.Optional(t.String({ description: 'Configuration settings for the reward' })),
    createdAt: t.Optional(t.Date({ description: 'Timestamp when the reward was created' })),
    disabledAt: t.Optional(t.Date({ description: 'Disabled date of the reward' })),
    endDate: t.Optional(t.Date({ description: 'End date of the reward validity' })),
    expirationDate: t.Optional(t.Date({ description: 'Expiration date of the reward' })),
    expirationModifier: t.Optional(
      t.UnionEnum(['startOfPeriod', 'endOfPeriod', 'noModification'], {
        description:
          'Select startOfPeriod to configure rewards expiry on start of day/week/month/year. Select endOfPeriod to configure reward expiry on end of day/week/month/year, else select noModification',
        default: 'noModification',
      }),
    ),
    expirationUnit: t.Optional(
      t.String({
        description: "Unit of time for the rewards's availability (e.g., day/week/month/year).",
      }),
    ),
    expirationValue: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of days/weeks/month/year for reward expiry',
      }),
    ),
    generator: t.Optional(
      t.Object({
        createdAt: t.Optional(t.String({ description: 'Timestamp when the reward was created' })),
        description: t.Optional(
          t.String({ description: 'Public facing description of the reward' }),
        ),
        id: t.Optional(
          t.String({ format: 'uuid', description: 'Unique identifier for the reward' }),
        ),
        name: t.Optional(t.String({ description: 'Name of the reward' })),
        pattern: t.Optional(t.String({ description: 'Generated pattern' })),
        updatedAt: t.Optional(t.Date({ description: 'Timestamp when the reward was created' })),
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid', description: 'Unique identifier for the reward' })),
    limits: t.Optional(
      t.Array(
        t.Object({
          createdAt: t.Optional(
            t.Date({ description: 'Timestamp when the reward limit was created' }),
          ),
          durationUnit: t.Optional(
            t.String({
              description:
                "Unit of time for the reward limit's availability (e.g., day/week/month/year).",
            }),
          ),
          durationValue: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of days/weeks/month/year for reward limit',
            }),
          ),
          limitValue: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Value of the limit' }),
          ),
          rewardLimitId: t.Optional(
            t.String({ description: 'Unique identifier for the reward limit' }),
          ),
          slidingSchedule: t.Optional(
            t.Boolean({
              description:
                'Select true to calculate all redeems/attributions from the previous value of selected durationUnit to the current time',
            }),
          ),
          type: t.Optional(t.String({ description: 'Type of reward' })),
          updatedAt: t.Optional(
            t.Date({ description: 'Timestamp when the reward limit was created' }),
          ),
        }),
        { description: 'Attribution / Redeem Limits for the reward' },
      ),
    ),
    loyaltyProgramId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Id of the loyalty program to which the current reward belongs to',
      }),
    ),
    meta: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'Additional data for reward definition' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the reward' })),
    products: t.Optional(
      t.Array(
        t.Object({
          createdAt: t.Optional(
            t.String({ description: 'Timestamp when the product was created' }),
          ),
          imageRef: t.Optional(t.String({ description: 'URL of the product image' })),
          productId: t.Optional(t.String({ description: 'Unique identifier for the product' })),
          value: t.Optional(t.String({ description: 'string' })),
        }),
        { description: 'Selected products for reward definition' },
      ),
    ),
    publicDescription: t.Optional(t.String({ description: 'Public description for the reward' })),
    publicImage: t.Optional(t.String({ description: 'Public Image for the reward' })),
    publicName: t.Optional(t.String({ description: 'Public name for the reward' })),
    redeemPerConsumer: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Defines the redeem limit for the consumer',
      }),
    ),
    redeemRules: t.Optional(
      t.Array(t.String(), { description: 'Rules defined to redeem a reward' }),
    ),
    rewardConfigs: t.Optional(
      t.Object({
        attribution: t.Optional(t.String({ description: 'Attribution config of the reward' })),
        code: t.Optional(t.String({ description: 'Code config of the reward' })),
        value: t.Optional(t.String({ description: 'Value config of the reward' })),
      }),
    ),
    rule: t.Optional(
      t.Object({
        condition: t.Optional(RuleConditionResponseSchema),
        createdAt: t.Optional(t.String({ description: 'Timestamp when the rule was created' })),
        description: t.Optional(t.String({ description: 'Description of the rule' })),
        event: t.Optional(
          t.Object({
            name: t.Optional(t.String({ description: 'Name of the event' })),
            source: t.Optional(t.String({ description: 'Source of the event' })),
          }),
        ),
        isInternal: t.Optional(
          t.Boolean({ description: "Metric to identify if it's an internal rule or not" }),
        ),
        loyaltyProgramId: t.Optional(
          t.String({ description: 'Loyalty Program id to which current rule is associated' }),
        ),
        loyaltyVersionId: t.Optional(
          t.Integer({
            format: 'int16',
            maximum: 9007199254740991,
            description: 'Loyalty Version id to which current rule is associated',
          }),
        ),
        meta: t.Optional(t.Object({}, { description: 'Additional data to define the rule' })),
        name: t.Optional(t.String({ description: 'Rule name' })),
        results: t.Optional(
          t.Array(
            t.Object({
              action: t.Optional(t.String({ description: 'Action for the defined rule' })),
              parameters: t.Optional(
                t.Array(
                  t.Object({
                    name: t.Optional(t.String({ description: 'Name of the rule' })),
                    value: t.Optional(ValueResponseSchema),
                  }),
                  { description: 'Parameters to define the reward' },
                ),
              ),
              service: t.Optional(
                t.String({ description: 'Selected service to define the reward' }),
              ),
            }),
            { description: 'Results of the rule definition' },
          ),
        ),
        ruleId: t.Optional(t.String({ description: 'Unique identifier for the rule' })),
        ruleType: t.Optional(t.String({ description: 'Type of the rule' })),
        updatedAt: t.Optional(t.String({ description: 'Timestamp when the rule was updated' })),
      }),
    ),
    startDate: t.Optional(t.Date({ description: 'Start date of attribution of the reward' })),
    subtractBalanceDefinitionId: t.Optional(
      t.String({
        description: 'Id of the selected balance while redeeming / attributing a reward',
      }),
    ),
    subtractBalanceStrategy: t.Optional(
      t.String({ description: 'Strategy of the Balance while redeeming / attributing a reward' }),
    ),
    subtractBalanceValue: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Amount of balance to be selected while redeeming / attributing a reward',
      }),
    ),
    subtractTotalBalance: t.Optional(
      t.Boolean({ description: 'Value to indicate to subtract full balance or not' }),
    ),
    totalAttribution: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Defines the limit to which a consumer can attribute a reward',
      }),
    ),
    totalRedeem: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Defines the limit to which a consumer can redeem a reward',
      }),
    ),
    triggerId: t.Optional(
      t.String({ description: 'Id of the Rule to be updated for that reward' }),
    ),
    unit: t.Optional(t.String({ description: 'Selected unit of the balance' })),
    updatedAt: t.Optional(
      t.String({ description: 'Timestamp for when this reward was last updated.' }),
    ),
    value: t.Optional(
      t.Number({
        format: 'float64',
        description: 'Value of metric in selected config for reward definition',
      }),
    ),
    valueType: t.Optional(
      t.String({ description: 'Type of config selected for reward definition' }),
    ),
  }),
  getLoyaltyOfferProgramsByPidVouchersParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  getLoyaltyOfferProgramsByPidVouchersQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    sortField: t.Optional(t.UnionEnum(['updatedAt', 'createdAt'], { default: 'updatedAt' })),
    contactId: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    metadata_key_value: t.Optional(t.String()),
    rewardId: t.Optional(t.String()),
  }),
  getLoyaltyOfferProgramsByPidVouchersResponse200: t.Object({
    contactId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Contact id associated with the current reward',
      }),
    ),
    contactRewards: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String({ description: 'Generated code' })),
          consumedAt: t.Optional(
            t.String({ description: 'Timestamp when the reward limit was consumed' }),
          ),
          createdAt: t.Optional(
            t.String({ description: 'Timestamp when the reward limit was created' }),
          ),
          expirationDate: t.Optional(t.String({ description: 'Reward expiration date' })),
          id: t.Optional(t.String({ description: 'Unique identifier for the contact' })),
          meta: t.Optional(
            t.Record(t.String(), t.Unknown(), { description: 'Additional data for the reward' }),
          ),
          rewardId: t.Optional(t.String({ description: 'Unique identifier for the reward' })),
          unit: t.Optional(
            t.String({ description: 'Unit of the balance selected in the reward definition' }),
          ),
          updatedAt: t.Optional(
            t.String({ description: 'Timestamp when the reward limit was updated' }),
          ),
          value: t.Optional(
            t.Number({ format: 'double', description: 'Value of the selected reward config' }),
          ),
          validFrom: t.Optional(
            t.Date({ description: 'Date from which the voucher becomes valid' }),
          ),
        }),
        { description: 'List of all the rewards for current contact' },
      ),
    ),
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Count of the rewards associated with the current contact',
      }),
    ),
    loyaltyProgramId: t.Optional(t.String({ description: 'Loyalty Program Id for the contact' })),
    loyaltySubscriptionId: t.Optional(
      t.String({ description: 'Loyalty Subscription Id for the contact' }),
    ),
  }),
  addSubscriptionToTierParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    cid: t.String({ format: 'uuid' }),
    tid: t.String({ format: 'uuid' }),
  }),
  addSubscriptionToTierResponse200: t.Object({
    contactId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Contact to which the tier is assigned',
      }),
    ),
    createdAt: t.Optional(t.Date()),
    groupId: t.Optional(
      t.String({ format: 'uuid', description: 'Group Id to which the tier is associated' }),
    ),
    id: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the assigned tier' }),
    ),
    loyaltyProgramId: t.Optional(
      t.String({ format: 'uuid', description: 'Associated loyalty program Id' }),
    ),
    meta: t.Optional(t.Record(t.String(), t.Unknown(), { description: 'object' })),
    updatedAt: t.Optional(t.Date()),
  }),
  getListOfTierGroupsParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  getListOfTierGroupsQuery: t.Object({
    version: t.Optional(t.UnionEnum(['active', 'draft'], { default: 'draft' })),
  }),
  getListOfTierGroupsResponse200: t.Object({ items: t.Optional(t.Array(TierGroupSchema)) }),
  createTierGroupParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  createTierGroupBody: t.Object({
    downgradeStrategy: t.Optional(
      t.UnionEnum(['real_time', 'membership_anniversary', 'tier_anniversary'], {
        description:
          'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
        default: 'real_time',
      }),
    ),
    name: t.String({ description: 'Name of the tier group' }),
    meta: t.Optional(
      t.Object(
        {
          isInternal: t.Optional(
            t.Boolean({ description: 'Indicates whether the tier group is internal.' }),
          ),
        },
        { example: { isInternal: true }, description: 'Additional metadata for the tier group.' },
      ),
    ),
    tierOrder: t.Optional(
      t.Array(t.String(), { description: 'Order of the tiers in the group in ascending order' }),
    ),
    upgradeStrategy: t.Optional(
      t.UnionEnum(['real_time', 'membership_anniversary', 'tier_anniversary'], {
        description:
          'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
        default: 'real_time',
      }),
    ),
    upgradeSchedule: t.Optional(
      t.Object(
        {
          durationValue: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Duration value for the schedule.',
            }),
          ),
          durationUnit: t.Optional(
            t.UnionEnum(['day', 'week', 'month', 'year'], {
              description: 'Duration unit for the schedule.',
              default: undefined,
            }),
          ),
          durationModifier: t.Optional(
            t.UnionEnum(['start_of_period', 'end_of_period'], {
              description: 'Modifier for the duration.',
              default: undefined,
            }),
          ),
          scheduledDate: t.Optional(t.String({ description: 'Scheduled date in DD/MM format.' })),
        },
        {
          description:
            'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
        },
      ),
    ),
    downgradeSchedule: t.Optional(
      t.Object(
        {
          durationValue: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Duration value for the schedule.',
            }),
          ),
          durationUnit: t.Optional(
            t.UnionEnum(['day', 'week', 'month', 'year'], {
              description: 'Duration unit for the schedule.',
              default: undefined,
            }),
          ),
          durationModifier: t.Optional(
            t.UnionEnum(['start_of_period', 'end_of_period'], {
              description: 'Modifier for the duration.',
              default: undefined,
            }),
          ),
          scheduledDate: t.Optional(t.String({ description: 'Scheduled date in DD/MM format.' })),
        },
        {
          description:
            'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
        },
      ),
    ),
  }),
  getTierGroupParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    gid: t.String({ format: 'uuid' }),
  }),
  getTierGroupQuery: t.Object({
    version: t.Optional(t.UnionEnum(['active', 'draft'], { default: 'draft' })),
  }),
  updateTierGroupParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    gid: t.String({ format: 'uuid' }),
  }),
  updateTierGroupBody: t.Object({
    downgradeStrategy: t.UnionEnum(['real_time', 'membership_anniversary', 'tier_anniversary'], {
      description:
        'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
      default: 'real_time',
    }),
    name: t.String({ description: 'Name of the tier group' }),
    meta: t.Optional(
      t.Object(
        {
          isInternal: t.Optional(
            t.Boolean({ description: 'Indicates whether the tier group is internal.' }),
          ),
        },
        { example: { isInternal: true }, description: 'Additional metadata for the tier group.' },
      ),
    ),
    tierOrder: t.Array(t.String({ format: 'uuid' }), {
      example: [],
      description: 'Order of the tiers in the group in ascending order',
    }),
    upgradeStrategy: t.UnionEnum(['real_time', 'membership_anniversary', 'tier_anniversary'], {
      description:
        'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
      default: 'real_time',
    }),
  }),
  deleteTierGroupParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    gid: t.String({ format: 'uuid' }),
  }),
  deleteTierGroupResponse204: t.String(),
  createTierForTierGroupParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    gid: t.String({ format: 'uuid' }),
  }),
  createTierForTierGroupBody: t.Object({
    accessConditions: t.Array(
      t.Object({
        balanceDefinitionId: t.Optional(
          t.String({
            format: 'uuid',
            description: 'Balance definition identifier for accessing the tier',
          }),
        ),
        minimumValue: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Minimum value required to access the tier',
          }),
        ),
      }),
    ),
    imageRef: t.Optional(t.String({ description: 'Image of the tier' })),
    name: t.String({ description: 'Name of the tier to be created' }),
    tierRewards: t.Optional(
      t.Array(
        t.Object({
          rewardId: t.Optional(
            t.String({ format: 'uuid', description: 'Reward unique identifier' }),
          ),
        }),
      ),
    ),
  }),
  getLoyaltyProgramTierParams: t.Object({ pid: t.String({ format: 'uuid' }) }),
  getLoyaltyProgramTierQuery: t.Object({
    version: t.Optional(t.UnionEnum(['active', 'draft'], { default: 'draft' })),
  }),
  getLoyaltyProgramTierResponse200: t.Object({ items: t.Optional(t.Array(TierSchema)) }),
  updateTierParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    tid: t.String({ format: 'uuid' }),
  }),
  updateTierBody: t.Object({
    accessConditions: t.Array(
      t.Object({
        balanceDefinitionId: t.Optional(
          t.String({
            format: 'uuid',
            description: 'Balance definition identifier for accessing the tier',
          }),
        ),
        minimumValue: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Minimum value required to access the tier',
          }),
        ),
      }),
    ),
    imageRef: t.Optional(t.String({ description: 'Image of the tier' })),
    name: t.String({ description: 'Name of the tier to be created' }),
    tierRewards: t.Array(
      t.Object({
        rewardId: t.Optional(t.String({ format: 'uuid', description: 'Reward unique identifier' })),
      }),
    ),
  }),
  deleteTierParams: t.Object({
    pid: t.String({ format: 'uuid' }),
    tid: t.String({ format: 'uuid' }),
  }),
  deleteTierResponse204: t.String(),
} as const

export type LoyaltyModel = {
  [k in keyof typeof LoyaltyModel]: UnwrapSchema<(typeof LoyaltyModel)[k]>
}
