import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.partial(v.object({ accountId: v.string(), externalId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/gw/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .patch('/gw/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post('/gw/api/v1/accounts/documents', (c) => { throw new Error('Not implemented') })
  .get(
    '/gw/api/v1/accounts/:accountId/tasks',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.object({ type: v.optional(v.picklist(['pending', 'registration']), 'registration') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/accounts/:accountId/tasks',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/tasks',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/balances/query',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
        instruction: v.union([QueryWithdrawableCashEquitySchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.picklist([
          'ACH_INSTRUCTION',
          'OPEN_BANKING_INSTRUCTION',
          'WITHDRAWAL_INSTRUCTION',
          'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
          'DELETE_BANK_INSTRUCTION',
          'PREDEFINED_DESTINATION_INSTRUCTION',
          'EDDA_INSTRUCTION',
        ]),
        instruction: v.union([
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
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.picklist([
          'QUERY_BANK_INSTRUCTION',
          'QUERY_RECENT_RECURRING_EVENTS',
          'QUERY_RECURRING_INSTRUCTIONS',
        ]),
        instruction: v.union([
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
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.picklist([
          'ACH_INSTRUCTION',
          'OPEN_BANKING_INSTRUCTION',
          'WITHDRAWAL_INSTRUCTION',
          'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
          'DELETE_BANK_INSTRUCTION',
          'PREDEFINED_DESTINATION_INSTRUCTION',
          'EDDA_INSTRUCTION',
        ]),
        instructions: v.array(v.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/gw/api/v1/echo/signed-jwt', (c) => { throw new Error('Not implemented') })
  .post(
    '/gw/api/v1/external-asset-transfers',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.picklist([
          'DWAC',
          'FOP',
          'COMPLEX_ASSET_TRANSFER',
          'EXTERNAL_POSITION_TRANSFER',
          'ISA_TRANSFER',
        ]),
        instruction: v.union([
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
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.picklist([
          'DWAC',
          'FOP',
          'COMPLEX_ASSET_TRANSFER',
          'EXTERNAL_POSITION_TRANSFER',
        ]),
        instructions: v.array(v.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.picklist(['DEPOSIT', 'WITHDRAWAL']),
        instruction: v.union([DepositFundsInstructionSchema, WithdrawFundsInstructionSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers/query',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.picklist(['QUERY_WITHDRAWABLE_FUNDS', 'QUERY_IRA_CONTRIBUTIONS']),
        instruction: v.union([QueryWithdrawableFundsSchema, QueryIRAContributionsSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers:bulk',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.picklist(['DEPOSIT', 'WITHDRAWAL']),
        instructions: v.array(v.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/cancel',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.literal('CANCEL_INSTRUCTION'),
        instruction: CancelInstructionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/cancel:bulk',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.literal('CANCEL_INSTRUCTION'),
        instructions: v.array(v.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/query',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.literal('QUERY_RECENT_INSTRUCTIONS'),
        instruction: QueryRecentInstructionsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-asset-transfers',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.literal('INTERNAL_POSITION_TRANSFER'),
        instruction: InternalPositionTransferInstructionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-asset-transfers:bulk',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.literal('INTERNAL_POSITION_TRANSFER'),
        instructions: v.array(v.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-cash-transfers',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.literal('INTERNAL_CASH_TRANSFER'),
        instruction: InternalCashTransferInstructionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-cash-transfers:bulk',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.literal('INTERNAL_CASH_TRANSFER'),
        instructions: v.array(v.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/restrictions',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/restrictions/verify',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/sso-browser-sessions',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/sso-sessions',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/statements',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
      }),
    ),
    sValidator('json', StmtRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/tax-documents',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
      }),
    ),
    sValidator('json', TaxFormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/tax-vouchers',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/trade-confirmations',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
      }),
    ),
    sValidator('json', TradeConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v2/external-asset-transfers',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.picklist([
          'DWAC',
          'FOP',
          'COMPLEX_ASSET_TRANSFER',
          'EXTERNAL_POSITION_TRANSFER',
        ]),
        instruction: v.union([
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
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        instructionType: v.picklist([
          'DWAC',
          'FOP',
          'COMPLEX_ASSET_TRANSFER',
          'EXTERNAL_POSITION_TRANSFER',
        ]),
        instructions: v.array(v.any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/status',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/status',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/requests/:requestId/status',
    sValidator(
      'param',
      v.object({
        requestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.object({ type: v.picklist(['response', 'update']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/requests/:requestId/status',
    sValidator(
      'param',
      v.object({
        requestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/login-messages',
    sValidator(
      'query',
      v.object({
        loginMessageRequest: v.object({
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          offset: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          limit: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
          ),
          status: v.optional(
            v.picklist(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q']),
          ),
          type: v.optional(v.string()),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/status',
    sValidator(
      'query',
      v.object({
        accountStatusRequest: v.object({
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          offset: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          limit: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
          ),
          status: v.optional(
            v.picklist(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q']),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/details',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/kyc',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/login-messages',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ type: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/client-instructions/:clientInstructionId',
    sValidator(
      'param',
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        clientInstructionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [-1988905739] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gw/api/v1/echo/https', (c) => { throw new Error('Not implemented') })
  .get(
    '/gw/api/v1/enumerations/complex-asset-transfer',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator('query', v.object({ instructionType: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/enumerations/:enumerationType',
    sValidator('param', v.object({ enumeration: EnumerationTypeSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          currency: v.string(),
          ibEntity: v.string(),
          mdStatusNonPro: v.string(),
          'form-number': v.string(),
          language: v.picklist([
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
          ]),
          accountId: v.string(),
          userName: v.string(),
          type: v.string(),
          citizenship: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/forms',
    sValidator(
      'query',
      v.object({
        formNo: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        ),
        getDocs: v.optional(v.string()),
        fromDate: v.optional(v.string()),
        toDate: v.optional(v.string()),
        language: v.optional(v.string()),
        projection: v.optional(v.picklist(['PAYLOAD', 'DOCS', 'NONE']), 'NONE'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/forms/required-forms',
    sValidator(
      'query',
      v.object({
        requiredFormsRequest: v.partial(
          v.object({
            residenceCountry: v.string(),
            accountType: v.string(),
            applicantType: v.string(),
            processType: v.string(),
            ira: v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            iraType: v.string(),
            requestedSYEP: v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            requestedFCBP: v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            additionalAccount: v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            additionalApplicant: v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            mifidCategory: v.string(),
            tradingPermissions: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            capability: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            faTradingAccount: v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/instruction-sets/:instructionSetId',
    sValidator(
      'param',
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionSetId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [-1988905739] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/instructions/:instructionId',
    sValidator(
      'param',
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [-1988905739] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/participating-banks',
    sValidator(
      'param',
      v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    sValidator('query', v.object({ type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/requests',
    sValidator(
      'query',
      v.object({
        requestDetails: v.object({
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          offset: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          limit: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
          ),
          status: v.optional(
            v.picklist(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q']),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/account',
    sValidator(
      'query',
      v.object({
        masterUserName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.metadata({ examples: ['user1'] }),
        ),
        accountId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.metadata({ examples: ['U1000000'] }),
        ),
        isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/ids',
    sValidator(
      'query',
      v.object({
        masterUserName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.metadata({ examples: ['user1'] }),
        ),
        isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/list',
    sValidator(
      'query',
      v.object({
        masterUserName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.metadata({ examples: ['user1'] }),
        ),
        listId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(2147483647n),
          ),
          v.metadata({ examples: [2001] }),
        ),
        isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/lists/ids',
    sValidator(
      'query',
      v.object({
        masterUserName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.metadata({ examples: ['user1'] }),
        ),
        isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/restriction',
    sValidator(
      'query',
      v.object({
        masterUserName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.metadata({ examples: ['user1'] }),
        ),
        restrictionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.metadata({ examples: [1001] }),
        ),
        isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/restriction-scope',
    sValidator(
      'query',
      v.object({
        masterUserName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.metadata({ examples: ['user1'] }),
        ),
        restrictionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.metadata({ examples: [1001] }),
        ),
        isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/user',
    sValidator(
      'query',
      v.object({
        masterUserName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.metadata({ examples: ['user1'] }),
        ),
        userName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.metadata({ examples: ['user1'] }),
        ),
        isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/statements/available',
    sValidator(
      'query',
      v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['UXXXX'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-documents/available',
    sValidator(
      'query',
      v.object({
        accountId: v.pipe(v.string(), v.metadata({ examples: ['UXXXX'] })),
        year: v.pipe(v.string(), v.metadata({ examples: ['2024'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/active-countries',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/dividends',
    sValidator(
      'query',
      v.object({ custAcctId: v.string(), year: v.string(), countryCode: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/years',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/download',
    sValidator('param', v.object({ requestPublicId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/state',
    sValidator('param', v.object({ requestPublicId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/trade-confirmations/available',
    sValidator(
      'query',
      v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['UXXXX'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/validations/usernames/:username',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
