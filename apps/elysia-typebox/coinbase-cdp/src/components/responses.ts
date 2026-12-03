import { t } from 'elysia'
import {
  BlockchainAddressSchema,
  ErrorSchema,
  X402SettleErrorReasonSchema,
  X402SettlePaymentRejectionSchema,
  X402SupportedPaymentKindSchema,
  X402VerifyInvalidReasonSchema,
  X402VerifyPaymentRejectionSchema,
} from './schemas'

export const IdempotencyErrorResponseSchema = ErrorSchema

export const EndpointUnavailableErrorResponseSchema = ErrorSchema

export const UnauthorizedErrorResponseSchema = ErrorSchema

export const ForbiddenErrorResponseSchema = ErrorSchema

export const RateLimitExceededResponseSchema = ErrorSchema

export const InternalServerErrorResponseSchema = ErrorSchema

export const BadGatewayErrorResponseSchema = ErrorSchema

export const ServiceUnavailableErrorResponseSchema = ErrorSchema

export const PaymentRequiredResponseSchema = ErrorSchema

export const AlreadyExistsErrorResponseSchema = ErrorSchema

export const PaymentMethodRequiredErrorResponseSchema = ErrorSchema

export const DelegationForbiddenErrorResponseSchema = ErrorSchema

export const TimedOutErrorResponseSchema = ErrorSchema

export const InvalidSQLQueryErrorResponseSchema = ErrorSchema

export const ClientClosedRequestErrorResponseSchema = ErrorSchema

export const X402VerifyResponseResponseSchema = t.Object({
  isValid: t.Boolean({ example: false, description: 'Indicates whether the payment is valid.' }),
  invalidReason: t.Optional(X402VerifyInvalidReasonSchema),
  invalidMessage: t.Optional(
    t.String({
      example: 'Insufficient funds',
      description: 'The message describing the invalid reason.',
    }),
  ),
  payer: BlockchainAddressSchema,
  extra: t.Optional(
    t.Object(
      {},
      {
        example: {},
        description: 'Optional scheme-specific verify metadata returned by the facilitator.',
      },
    ),
  ),
})

export const X402VerifyInvalidErrorResponseSchema = X402VerifyPaymentRejectionSchema

export const X402SettleResponseResponseSchema = t.Object({
  success: t.Boolean({
    example: false,
    description: 'Indicates whether the payment settlement is successful.',
  }),
  errorReason: t.Optional(X402SettleErrorReasonSchema),
  errorMessage: t.Optional(
    t.String({
      example: 'Insufficient funds',
      description: 'The message describing the error reason.',
    }),
  ),
  payer: BlockchainAddressSchema,
  transaction: t.String({
    pattern: '^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$',
    example: '0x89c91c789e57059b17285e7ba1716a1f5ff4c5dace0ea5a5135f26158d0421b9',
    description:
      'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.',
  }),
  network: t.String({ example: 'base', description: 'The network where the settlement occurred.' }),
  amount: t.Optional(
    t.String({ example: '1000000', description: 'The amount that was settled, in atomic units.' }),
  ),
  extra: t.Optional(
    t.Object(
      {},
      {
        example: {
          chargedAmount: '1000000',
          channelState: {
            channelId: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
            balance: '9000000',
            totalClaimed: '1000000',
            withdrawRequestedAt: 0,
            refundNonce: '0',
          },
          voucherState: {
            signedMaxClaimable: '1000000',
            signature:
              '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
          },
        },
        description: 'Optional scheme-specific success metadata returned by the facilitator.',
      },
    ),
  ),
})

export const X402SettleErrorResponseSchema = X402SettlePaymentRejectionSchema

export const X402SupportedPaymentKindsResponseResponseSchema = t.Object({
  kinds: t.Array(X402SupportedPaymentKindSchema, {
    example: [
      { x402Version: 2, scheme: 'exact', network: 'eip155:8453' },
      { x402Version: 2, scheme: 'exact', network: 'eip155:84532' },
      { x402Version: 2, scheme: 'exact', network: 'eip155:137' },
      { x402Version: 2, scheme: 'exact', network: 'eip155:42161' },
      { x402Version: 2, scheme: 'exact', network: 'eip155:480' },
      { x402Version: 2, scheme: 'exact', network: 'eip155:143' },
      {
        x402Version: 2,
        scheme: 'exact',
        network: 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
        extra: {
          feePayer: 'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
          transactionVersions: [0],
        },
      },
      {
        x402Version: 2,
        scheme: 'exact',
        network: 'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1',
        extra: {
          feePayer: 'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
          transactionVersions: [0],
        },
      },
      {
        x402Version: 2,
        scheme: 'upto',
        network: 'eip155:8453',
        extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
      },
      {
        x402Version: 2,
        scheme: 'upto',
        network: 'eip155:84532',
        extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
      },
      {
        x402Version: 2,
        scheme: 'upto',
        network: 'eip155:137',
        extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
      },
      {
        x402Version: 2,
        scheme: 'upto',
        network: 'eip155:42161',
        extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
      },
      {
        x402Version: 2,
        scheme: 'upto',
        network: 'eip155:480',
        extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
      },
      {
        x402Version: 2,
        scheme: 'upto',
        network: 'eip155:143',
        extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
      },
      {
        x402Version: 2,
        scheme: 'batch-settlement',
        network: 'eip155:8453',
        extra: {
          receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
          delegatedRefund: true,
        },
      },
      {
        x402Version: 2,
        scheme: 'batch-settlement',
        network: 'eip155:84532',
        extra: {
          receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
          delegatedRefund: true,
        },
      },
      {
        x402Version: 2,
        scheme: 'batch-settlement',
        network: 'eip155:137',
        extra: {
          receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
          delegatedRefund: true,
        },
      },
      {
        x402Version: 2,
        scheme: 'batch-settlement',
        network: 'eip155:42161',
        extra: {
          receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
          delegatedRefund: true,
        },
      },
      {
        x402Version: 2,
        scheme: 'batch-settlement',
        network: 'eip155:480',
        extra: {
          receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
          delegatedRefund: true,
        },
      },
      {
        x402Version: 2,
        scheme: 'batch-settlement',
        network: 'eip155:143',
        extra: {
          receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
          delegatedRefund: true,
        },
      },
      { x402Version: 1, scheme: 'exact', network: 'base' },
      { x402Version: 1, scheme: 'exact', network: 'base-sepolia' },
      {
        x402Version: 1,
        scheme: 'exact',
        network: 'solana',
        extra: {
          feePayer: 'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
          transactionVersions: [0],
        },
      },
      {
        x402Version: 1,
        scheme: 'exact',
        network: 'solana-devnet',
        extra: {
          feePayer: 'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
          transactionVersions: [0],
        },
      },
    ],
    description: 'The list of supported payment kinds.',
  }),
  extensions: t.Array(t.String(), {
    example: ['bazaar', 'builder-code', 'eip2612GasSponsoring'],
    description: 'The list of supported x402 extensions.',
  }),
  signers: t.Record(t.String(), t.Array(t.String()), {
    example: {
      'eip155:*': [
        '0x8F5cB67B49555E614892b7233CFdDEBFB746E531',
        '0x67B9CE703d9ce658d7C4ac3c289cEa112fE662Af',
        '0x68A96F41ff1e9F2E7b591A931A4AD224e7C07863',
        '0x97AcCe27D5069544480BDe0F04D9F47d7422a016',
        '0xa32cCda98ba7529705a059Bd2d213Da8de10d101',
      ],
      'solana:*': [
        'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
        'BFK9TLC3edb13K6v4YyH3DwPb5DSUpkWvb7XnqCL9b4F',
        'D6ZhtNQ5nT9ZnTHUbqXZsTx5MH2rPFiBBggX4hY1WePM',
        'GVJJ7rdGiXr5xaYbRwRbjfaJL7fmwRygFi1H6aGqDveb',
        'Hc3sdEAsCGQcpgfivywog9uwtk8gUBUZgsxdME1EJy88',
      ],
    },
    description:
      'A map of CAIP-2 network or protocol family patterns to their supported signer addresses.',
  }),
})
