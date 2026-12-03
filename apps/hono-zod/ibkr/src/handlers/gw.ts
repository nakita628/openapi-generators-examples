import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AchInstructionSchema,
  CancelInstructionSchema,
  ComplexAssetTransferInstructionSchema,
  ComplexAssetTransferInstructionV2Schema,
  DeleteBankInstructionSchema,
  DepositFundsInstructionSchema,
  DwacInstructionSchema,
  DwacInstructionV2Schema,
  EddaInstructionSchema,
  EnumerationTypeSchema,
  ExternalPositionTransferSchema,
  ExternalPositionTransferV2Schema,
  FopInstructionSchema,
  FopInstructionV2Schema,
  InternalCashTransferInstructionSchema,
  InternalPositionTransferInstructionSchema,
  IsaTransferInstructionSchema,
  OpenBankingInstructionSchema,
  PredefinedDestinationInstructionSchema,
  QueryBankInstructionSchema,
  QueryIRAContributionsSchema,
  QueryRecentInstructionsSchema,
  QueryRecentRecurringEventsSchema,
  QueryRecurringInstructionsSchema,
  QueryWithdrawableCashEquitySchema,
  QueryWithdrawableFundsSchema,
  StmtRequestSchema,
  TaxFormRequestSchema,
  TradeConfirmationRequestSchema,
  TraditionalBankInstructionVerificationSchema,
  WithdrawFundsInstructionSchema,
  WithdrawalBankInstructionSchema,
} from '../components'

export const gwHandler = new Hono()
  .get(
    '/gw/api/v1/accounts',
    sValidator(
      'query',
      z.object({ accountId: z.string().exactOptional(), externalId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/gw/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .patch('/gw/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post('/gw/api/v1/accounts/documents', (c) => { throw new Error('Not implemented') })
  .get(
    '/gw/api/v1/accounts/:accountId/tasks',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['pending', 'registration']).default('registration').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/accounts/:accountId/tasks',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/tasks',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/balances/query',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
        instruction: z.xor([QueryWithdrawableCashEquitySchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.enum([
          'ACH_INSTRUCTION',
          'OPEN_BANKING_INSTRUCTION',
          'WITHDRAWAL_INSTRUCTION',
          'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
          'DELETE_BANK_INSTRUCTION',
          'PREDEFINED_DESTINATION_INSTRUCTION',
          'EDDA_INSTRUCTION',
        ]),
        instruction: z.xor([
          TraditionalBankInstructionVerificationSchema,
          AchInstructionSchema,
          OpenBankingInstructionSchema,
          WithdrawalBankInstructionSchema,
          DeleteBankInstructionSchema,
          PredefinedDestinationInstructionSchema,
          EddaInstructionSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions/query',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.enum([
          'QUERY_BANK_INSTRUCTION',
          'QUERY_RECENT_RECURRING_EVENTS',
          'QUERY_RECURRING_INSTRUCTIONS',
        ]),
        instruction: z.xor([
          QueryBankInstructionSchema,
          QueryRecentRecurringEventsSchema,
          QueryRecurringInstructionsSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions:bulk',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.enum([
          'ACH_INSTRUCTION',
          'OPEN_BANKING_INSTRUCTION',
          'WITHDRAWAL_INSTRUCTION',
          'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
          'DELETE_BANK_INSTRUCTION',
          'PREDEFINED_DESTINATION_INSTRUCTION',
          'EDDA_INSTRUCTION',
        ]),
        instructions: z.array(z.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/gw/api/v1/echo/signed-jwt', (c) => { throw new Error('Not implemented') })
  .post(
    '/gw/api/v1/external-asset-transfers',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.enum([
          'DWAC',
          'FOP',
          'COMPLEX_ASSET_TRANSFER',
          'EXTERNAL_POSITION_TRANSFER',
          'ISA_TRANSFER',
        ]),
        instruction: z.xor([
          FopInstructionSchema,
          DwacInstructionSchema,
          ComplexAssetTransferInstructionSchema,
          ExternalPositionTransferSchema,
          IsaTransferInstructionSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-asset-transfers:bulk',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.enum([
          'DWAC',
          'FOP',
          'COMPLEX_ASSET_TRANSFER',
          'EXTERNAL_POSITION_TRANSFER',
        ]),
        instructions: z.array(z.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.enum(['DEPOSIT', 'WITHDRAWAL']),
        instruction: z.union([DepositFundsInstructionSchema, WithdrawFundsInstructionSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers/query',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.enum(['QUERY_WITHDRAWABLE_FUNDS', 'QUERY_IRA_CONTRIBUTIONS']),
        instruction: z.xor([QueryWithdrawableFundsSchema, QueryIRAContributionsSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers:bulk',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.enum(['DEPOSIT', 'WITHDRAWAL']),
        instructions: z.array(z.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/cancel',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.literal('CANCEL_INSTRUCTION'),
        instruction: CancelInstructionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/cancel:bulk',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.literal('CANCEL_INSTRUCTION'),
        instructions: z.array(z.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/query',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.literal('QUERY_RECENT_INSTRUCTIONS'),
        instruction: QueryRecentInstructionsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-asset-transfers',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.literal('INTERNAL_POSITION_TRANSFER'),
        instruction: InternalPositionTransferInstructionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-asset-transfers:bulk',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.literal('INTERNAL_POSITION_TRANSFER'),
        instructions: z.array(z.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-cash-transfers',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.literal('INTERNAL_CASH_TRANSFER'),
        instruction: InternalCashTransferInstructionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-cash-transfers:bulk',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.literal('INTERNAL_CASH_TRANSFER'),
        instructions: z.array(z.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/restrictions',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/restrictions/verify',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/sso-browser-sessions',
    sValidator(
      'header',
      z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/sso-sessions',
    sValidator(
      'header',
      z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/statements',
    sValidator(
      'header',
      z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    sValidator('json', StmtRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/tax-documents',
    sValidator(
      'header',
      z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    sValidator('json', TaxFormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/tax-vouchers',
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/trade-confirmations',
    sValidator(
      'header',
      z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    sValidator('json', TradeConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v2/external-asset-transfers',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.enum([
          'DWAC',
          'FOP',
          'COMPLEX_ASSET_TRANSFER',
          'EXTERNAL_POSITION_TRANSFER',
        ]),
        instruction: z.xor([
          FopInstructionV2Schema,
          DwacInstructionV2Schema,
          ComplexAssetTransferInstructionV2Schema,
          ExternalPositionTransferV2Schema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v2/external-asset-transfers:bulk',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator(
      'json',
      z.object({
        instructionType: z.enum([
          'DWAC',
          'FOP',
          'COMPLEX_ASSET_TRANSFER',
          'EXTERNAL_POSITION_TRANSFER',
        ]),
        instructions: z.array(z.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/status',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/status',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/requests/:requestId/status',
    sValidator('param', z.object({ requestId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ type: z.enum(['response', 'update']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/requests/:requestId/status',
    sValidator('param', z.object({ requestId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/login-messages',
    sValidator(
      'query',
      z.object({
        loginMessageRequest: z.object({
          startDate: z.iso.date(),
          endDate: z.iso.date(),
          offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
          limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
          status: z
            .enum(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q'])
            .exactOptional(),
          type: z.string().exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/status',
    sValidator(
      'query',
      z.object({
        accountStatusRequest: z.object({
          startDate: z.iso.date(),
          endDate: z.iso.date(),
          offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
          limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
          status: z
            .enum(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q'])
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/details',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/kyc',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/login-messages',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ type: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/client-instructions/:clientInstructionId',
    sValidator(
      'param',
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        clientInstructionId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [-1988905739] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gw/api/v1/echo/https', (c) => { throw new Error('Not implemented') })
  .get(
    '/gw/api/v1/enumerations/complex-asset-transfer',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator('query', z.object({ instructionType: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/enumerations/:enumerationType',
    sValidator('param', z.object({ enumeration: EnumerationTypeSchema })),
    sValidator(
      'query',
      z.object({
        currency: z.string().exactOptional(),
        ibEntity: z.string().exactOptional(),
        mdStatusNonPro: z.string().exactOptional(),
        'form-number': z.string().exactOptional(),
        language: z
          .enum([
            'en',
            'ar',
            'de',
            'es',
            'fr',
            'he',
            'hu',
            'it',
            'ja',
            'nl',
            'pt',
            'ru',
            'zh_CN',
            'zh_TW',
          ])
          .exactOptional(),
        accountId: z.string().exactOptional(),
        userName: z.string().exactOptional(),
        type: z.string().exactOptional(),
        citizenship: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/forms',
    sValidator(
      'query',
      z.object({
        formNo: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        getDocs: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        toDate: z.string().exactOptional(),
        language: z.string().exactOptional(),
        projection: z.enum(['PAYLOAD', 'DOCS', 'NONE']).default('NONE').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/forms/required-forms',
    sValidator(
      'query',
      z.object({
        requiredFormsRequest: z.object({
          residenceCountry: z.string().exactOptional(),
          accountType: z.string().exactOptional(),
          applicantType: z.string().exactOptional(),
          processType: z.string().exactOptional(),
          ira: z.stringbool().exactOptional(),
          iraType: z.string().exactOptional(),
          requestedSYEP: z.stringbool().exactOptional(),
          requestedFCBP: z.stringbool().exactOptional(),
          additionalAccount: z.stringbool().exactOptional(),
          additionalApplicant: z.stringbool().exactOptional(),
          mifidCategory: z.string().exactOptional(),
          tradingPermissions: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .exactOptional(),
          capability: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .exactOptional(),
          faTradingAccount: z.stringbool().exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/instruction-sets/:instructionSetId',
    sValidator(
      'param',
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionSetId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [-1988905739] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/instructions/:instructionId',
    sValidator(
      'param',
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [-1988905739] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/participating-banks',
    sValidator('param', z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) })),
    sValidator('query', z.object({ type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/requests',
    sValidator(
      'query',
      z.object({
        requestDetails: z.object({
          startDate: z.iso.date(),
          endDate: z.iso.date(),
          offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
          limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
          status: z
            .enum(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q'])
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/account',
    sValidator(
      'query',
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        accountId: z
          .string()
          .max(64)
          .meta({ examples: ['U1000000'] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/ids',
    sValidator(
      'query',
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/list',
    sValidator(
      'query',
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        listId: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(2147483647n))
          .meta({ examples: [2001] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/lists/ids',
    sValidator(
      'query',
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/restriction',
    sValidator(
      'query',
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        restrictionId: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1001] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/restriction-scope',
    sValidator(
      'query',
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        restrictionId: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1001] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/user',
    sValidator(
      'query',
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        userName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/statements/available',
    sValidator('query', z.object({ accountId: z.string().meta({ examples: ['UXXXX'] }) })),
    sValidator(
      'header',
      z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-documents/available',
    sValidator(
      'query',
      z.object({
        accountId: z.string().meta({ examples: ['UXXXX'] }),
        year: z.string().meta({ examples: ['2024'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/active-countries',
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/dividends',
    sValidator(
      'query',
      z.object({ custAcctId: z.string(), year: z.string(), countryCode: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/years',
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/download',
    sValidator('param', z.object({ requestPublicId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/state',
    sValidator('param', z.object({ requestPublicId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/trade-confirmations/available',
    sValidator('query', z.object({ accountId: z.string().meta({ examples: ['UXXXX'] }) })),
    sValidator(
      'header',
      z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/validations/usernames/:username',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
