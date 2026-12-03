export const IdempotencyErrorExample = {
  value: {
    errorType: 'idempotency_error',
    errorMessage:
      "Idempotency key '8e03978e-40d5-43e8-bc93-6894a57f9324' was already used with a different request payload. Please try again with a new idempotency key.",
  },
} as const

export const EndpointUnavailableServiceUnavailableExample = {
  summary: 'API-wide outage',
  value: {
    errorType: 'service_unavailable',
    errorMessage: 'Service unavailable. Please try again later.',
  },
} as const

export const EndpointUnavailableExample = {
  summary: 'Endpoint disabled by operator',
  value: {
    errorType: 'endpoint_unavailable',
    errorMessage: 'This endpoint is temporarily unavailable. Please try again later.',
  },
} as const

export const UnauthorizedExample = {
  value: { errorType: 'unauthorized', errorMessage: 'The request is not properly authenticated.' },
} as const

export const ForbiddenExample = {
  value: { errorType: 'forbidden', errorMessage: 'User forbidden from performing the action.' },
} as const

export const RateLimitExceededExample = {
  value: { errorType: 'rate_limit_exceeded', errorMessage: 'Rate limit exceeded.' },
} as const

export const InternalServerErrorExample = {
  value: {
    errorType: 'internal_server_error',
    errorMessage: 'An internal server error occurred. Please try again later.',
  },
} as const

export const BadGatewayExample = {
  value: { errorType: 'bad_gateway', errorMessage: 'Bad gateway. Please try again later.' },
} as const

export const ServiceUnavailableExample = {
  value: {
    errorType: 'service_unavailable',
    errorMessage: 'Service unavailable. Please try again later.',
  },
} as const

export const ListTransfersResponseExample = {
  summary: 'Page containing a regular and an FX (completed) transfer',
  value: {
    transfers: [
      {
        transferId: 'transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
        status: 'quoted',
        source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
        target: {
          address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
          network: 'base',
          asset: 'usdc',
        },
        sourceAmount: '103.50',
        sourceAsset: 'usd',
        targetAmount: '100.00',
        targetAsset: 'usdc',
        exchangeRate: { sourceAsset: 'usd', targetAsset: 'usdc', rate: '1' },
        fees: [
          { type: 'bank', amount: '2.50', asset: 'usd' },
          { type: 'conversion', amount: '1.00', asset: 'usd' },
        ],
        expiresAt: '2023-10-08T14:45:00Z',
        createdAt: '2023-10-08T14:30:00Z',
        updatedAt: '2023-10-08T14:30:00Z',
        metadata: { invoiceId: '12345', reference: 'Payment for invoice #12345' },
      },
      {
        transferId: 'transfer_bf3948c1-ab57-5gf8-cde3-ddd33e046225',
        status: 'completed',
        source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
        target: { accountId: 'account_bf3948c1-ab57-5af8-cde3-ddd33e046225', asset: 'eur' },
        sourceAmount: '100.00',
        sourceAsset: 'usdc',
        targetAmount: '85.02',
        targetAsset: 'eur',
        exchangeRate: { sourceAsset: 'usdc', targetAsset: 'eur', rate: '0.8502' },
        fees: [{ type: 'conversion', amount: '0.01', asset: 'usdc' }],
        estimate: {
          exchangeRate: { sourceAsset: 'usdc', targetAsset: 'eur', rate: '0.85' },
          targetAmount: '85.00',
          targetAsset: 'eur',
          fees: [{ type: 'conversion', amount: '0.01', asset: 'usdc' }],
          estimatedAt: '2023-10-08T14:30:00Z',
        },
        completedAt: '2023-10-08T14:31:05Z',
        createdAt: '2023-10-08T14:30:00Z',
        updatedAt: '2023-10-08T14:31:05Z',
      },
    ],
  },
} as const

export const RegularTransferQuotedExample = {
  summary: 'Regular transfer in quoted state (USD → USDC at 1:1)',
  value: {
    transferId: 'transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114',
    status: 'quoted',
    source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usd' },
    target: {
      address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
      network: 'base',
      asset: 'usdc',
    },
    sourceAmount: '103.50',
    sourceAsset: 'usd',
    targetAmount: '100.00',
    targetAsset: 'usdc',
    exchangeRate: { sourceAsset: 'usd', targetAsset: 'usdc', rate: '1' },
    fees: [
      { type: 'bank', amount: '2.50', asset: 'usd' },
      { type: 'conversion', amount: '1.00', asset: 'usd' },
    ],
    expiresAt: '2023-10-08T14:45:00Z',
    createdAt: '2023-10-08T14:30:00Z',
    updatedAt: '2023-10-08T14:30:00Z',
    metadata: { invoiceId: '12345', reference: 'Payment for invoice #12345' },
  },
} as const

export const FxTransferQuotedExample = {
  summary: 'Trade-backed FX transfer in quoted state (USDC → EUR)',
  value: {
    transferId: 'transfer_bf3948c1-ab57-5gf8-cde3-ddd33e046225',
    status: 'quoted',
    source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
    target: { accountId: 'account_bf3948c1-ab57-5af8-cde3-ddd33e046225', asset: 'eur' },
    sourceAmount: '100.00',
    sourceAsset: 'usdc',
    estimate: {
      exchangeRate: { sourceAsset: 'usdc', targetAsset: 'eur', rate: '0.85' },
      targetAmount: '85.00',
      targetAsset: 'eur',
      fees: [{ type: 'conversion', amount: '0.01', asset: 'usdc' }],
      estimatedAt: '2023-10-08T14:30:00Z',
    },
    expiresAt: '2023-10-08T14:30:10Z',
    createdAt: '2023-10-08T14:30:00Z',
    updatedAt: '2023-10-08T14:30:00Z',
  },
} as const

export const FxTransferCompletedExample = {
  summary:
    'Trade-backed FX transfer in completed state (top-level actuals + immutable estimate snapshot)',
  value: {
    transferId: 'transfer_bf3948c1-ab57-5gf8-cde3-ddd33e046225',
    status: 'completed',
    source: { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
    target: { accountId: 'account_bf3948c1-ab57-5af8-cde3-ddd33e046225', asset: 'eur' },
    sourceAmount: '100.00',
    sourceAsset: 'usdc',
    targetAmount: '85.02',
    targetAsset: 'eur',
    exchangeRate: { sourceAsset: 'usdc', targetAsset: 'eur', rate: '0.8502' },
    fees: [{ type: 'conversion', amount: '0.01', asset: 'usdc' }],
    estimate: {
      exchangeRate: { sourceAsset: 'usdc', targetAsset: 'eur', rate: '0.85' },
      targetAmount: '85.00',
      targetAsset: 'eur',
      fees: [{ type: 'conversion', amount: '0.01', asset: 'usdc' }],
      estimatedAt: '2023-10-08T14:30:00Z',
    },
    completedAt: '2023-10-08T14:31:05Z',
    createdAt: '2023-10-08T14:30:00Z',
    updatedAt: '2023-10-08T14:31:05Z',
  },
} as const

export const PaymentRequiredExample = {
  value: {
    errorType: 'payment_required',
    errorMessage: 'An x402 payment is required to access the requested resource.',
  },
} as const

export const IdempotencyKeyAlreadyExistsExample = {
  value: {
    errorType: 'already_exists',
    errorMessage: 'Another request with the same idempotency key is currently processing.',
  },
} as const

export const PaymentMethodRequiredExample = {
  value: {
    errorType: 'payment_method_required',
    errorMessage:
      'A valid payment method is required to complete this operation. Please add a payment method to your account at https://portal.cdp.coinbase.com.',
  },
} as const

export const DelegationForbiddenForbiddenExample = {
  value: {
    errorType: 'forbidden',
    errorMessage: 'Unable to complete the requested signing or sending operation for this address.',
  },
} as const

export const DelegationNotFoundExample = {
  value: {
    errorType: 'delegation_not_found',
    errorMessage:
      'Unable to complete this operation. No active delegation grant was found. Create a delegation for this operation and try again.',
  },
} as const

export const DelegationExpiredExample = {
  value: {
    errorType: 'delegation_expired',
    errorMessage:
      'The delegation grant has expired. Create a new delegation grant and retry the request.',
  },
} as const

export const DelegationRevokedExample = {
  value: {
    errorType: 'delegation_revoked',
    errorMessage: 'The delegation grant has been revoked. Please create a new delegation.',
  },
} as const

export const DelegationNotAuthorizedExample = {
  value: {
    errorType: 'delegation_not_authorized',
    errorMessage: 'The delegation grant does not authorize this operation.',
  },
} as const

export const DelegationNotEnabledExample = {
  value: {
    errorType: 'delegation_not_enabled',
    errorMessage: 'Delegated signing is not enabled for this project.',
  },
} as const

export const TimedOutExample = {
  value: {
    errorType: 'timed_out',
    errorMessage: 'The request timed out because the server did not respond in time.',
  },
} as const

export const UnsupportedQueryExample = {
  value: { errorType: 'invalid_sql_query', errorMessage: 'INSERTs are not supported.' },
} as const

export const InvalidSqlExample = {
  value: {
    errorType: 'invalid_sql_query',
    errorMessage: "SQL syntax error: Invalid table name 'invalid_table'.",
  },
} as const

export const QueryTooLongExample = {
  value: {
    errorType: 'invalid_sql_query',
    errorMessage: 'Query exceeds maximum length of 10,000 characters.',
  },
} as const

export const ClientClosedRequestExample = {
  value: {
    errorType: 'client_closed_request',
    errorMessage: 'The client closed the request before the server could send a response.',
  },
} as const
