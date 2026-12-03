import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ 'accountId?': 'string', 'externalId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/gw/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .patch('/gw/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post('/gw/api/v1/accounts/documents', (c) => { throw new Error('Not implemented') })
  .get(
    '/gw/api/v1/accounts/:accountId/tasks',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'type?': "'pending' | 'registration'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/accounts/:accountId/tasks',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/tasks',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/balances/query',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType: "'QUERY_WITHDRAWABLE_CASH_EQUITY'",
        instruction: QueryWithdrawableCashEquitySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType:
          "'ACH_INSTRUCTION' | 'OPEN_BANKING_INSTRUCTION' | 'WITHDRAWAL_INSTRUCTION' | 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION' | 'DELETE_BANK_INSTRUCTION' | 'PREDEFINED_DESTINATION_INSTRUCTION' | 'EDDA_INSTRUCTION'",
        instruction: type(
          type(
            type(
              type(
                type(
                  type(TraditionalBankInstructionVerificationSchema).or(AchInstructionSchema),
                ).or(OpenBankingInstructionSchema),
              ).or(WithdrawalBankInstructionSchema),
            ).or(DeleteBankInstructionSchema),
          ).or(PredefinedDestinationInstructionSchema),
        ).or(EddaInstructionSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions/query',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType:
          "'QUERY_BANK_INSTRUCTION' | 'QUERY_RECENT_RECURRING_EVENTS' | 'QUERY_RECURRING_INSTRUCTIONS'",
        instruction: type(type(QueryBankInstructionSchema).or(QueryRecentRecurringEventsSchema)).or(
          QueryRecurringInstructionsSchema,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions:bulk',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType:
          "'ACH_INSTRUCTION' | 'OPEN_BANKING_INSTRUCTION' | 'WITHDRAWAL_INSTRUCTION' | 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION' | 'DELETE_BANK_INSTRUCTION' | 'PREDEFINED_DESTINATION_INSTRUCTION' | 'EDDA_INSTRUCTION'",
        instructions: 'unknown[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/gw/api/v1/echo/signed-jwt', (c) => { throw new Error('Not implemented') })
  .post(
    '/gw/api/v1/external-asset-transfers',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType:
          "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER' | 'ISA_TRANSFER'",
        instruction: type(
          type(
            type(type(FopInstructionSchema).or(DwacInstructionSchema)).or(
              ComplexAssetTransferInstructionSchema,
            ),
          ).or(ExternalPositionTransferSchema),
        ).or(IsaTransferInstructionSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-asset-transfers:bulk',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType: "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER'",
        instructions: 'unknown[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType: "'DEPOSIT' | 'WITHDRAWAL'",
        instruction: type(DepositFundsInstructionSchema).or(WithdrawFundsInstructionSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers/query',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType: "'QUERY_WITHDRAWABLE_FUNDS' | 'QUERY_IRA_CONTRIBUTIONS'",
        instruction: type(QueryWithdrawableFundsSchema).or(QueryIRAContributionsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers:bulk',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({ instructionType: "'DEPOSIT' | 'WITHDRAWAL'", instructions: 'unknown[]' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/cancel',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({ instructionType: "'CANCEL_INSTRUCTION'", instruction: CancelInstructionSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/cancel:bulk',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({ instructionType: "'CANCEL_INSTRUCTION'", instructions: 'unknown[]' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/query',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType: "'QUERY_RECENT_INSTRUCTIONS'",
        instruction: QueryRecentInstructionsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-asset-transfers',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType: "'INTERNAL_POSITION_TRANSFER'",
        instruction: InternalPositionTransferInstructionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-asset-transfers:bulk',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({ instructionType: "'INTERNAL_POSITION_TRANSFER'", instructions: 'unknown[]' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-cash-transfers',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType: "'INTERNAL_CASH_TRANSFER'",
        instruction: InternalCashTransferInstructionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-cash-transfers:bulk',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({ instructionType: "'INTERNAL_CASH_TRANSFER'", instructions: 'unknown[]' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/restrictions',
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/restrictions/verify',
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/sso-browser-sessions',
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/sso-sessions',
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/statements',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', StmtRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/tax-documents',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', TaxFormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/tax-vouchers',
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/trade-confirmations',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', TradeConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v2/external-asset-transfers',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType: "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER'",
        instruction: type(
          type(type(FopInstructionV2Schema).or(DwacInstructionV2Schema)).or(
            ComplexAssetTransferInstructionV2Schema,
          ),
        ).or(ExternalPositionTransferV2Schema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v2/external-asset-transfers:bulk',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator(
      'json',
      type({
        instructionType: "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER'",
        instructions: 'unknown[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/status',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/status',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/requests/:requestId/status',
    sValidator(
      'param',
      type({
        requestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ type: "'response' | 'update'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/requests/:requestId/status',
    sValidator(
      'param',
      type({
        requestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/login-messages',
    sValidator(
      'query',
      type({
        loginMessageRequest: type({
          startDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          endDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'offset?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          'limit?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
          'status?':
            "'N' | 'O' | 'P' | 'C' | 'A' | 'E' | 'F' | 'I' | 'J' | 'L' | 'M' | 'R' | 'W' | 'Q'",
          'type?': 'string',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/status',
    sValidator(
      'query',
      type({
        accountStatusRequest: type({
          startDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          endDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'offset?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          'limit?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
          'status?':
            "'N' | 'O' | 'P' | 'C' | 'A' | 'E' | 'F' | 'I' | 'J' | 'L' | 'M' | 'R' | 'W' | 'Q'",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/details',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/kyc',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/login-messages',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'type?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/client-instructions/:clientInstructionId',
    sValidator(
      'param',
      type({
        'client-id': 'string',
        clientInstructionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gw/api/v1/echo/https', (c) => { throw new Error('Not implemented') })
  .get(
    '/gw/api/v1/enumerations/complex-asset-transfer',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator('query', type({ instructionType: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/enumerations/:enumerationType',
    sValidator('param', type({ enumeration: EnumerationTypeSchema })),
    sValidator(
      'query',
      type({
        'currency?': 'string',
        'ibEntity?': 'string',
        'mdStatusNonPro?': 'string',
        'form-number?': 'string',
        'language?':
          "'en' | 'ar' | 'de' | 'es' | 'fr' | 'he' | 'hu' | 'it' | 'ja' | 'nl' | 'pt' | 'ru' | 'zh_CN' | 'zh_TW'",
        'accountId?': 'string',
        'userName?': 'string',
        'type?': 'string',
        'citizenship?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/forms',
    sValidator(
      'query',
      type({
        'formNo?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
        'getDocs?': 'string',
        'fromDate?': 'string',
        'toDate?': 'string',
        'language?': 'string',
        'projection?': "'PAYLOAD' | 'DOCS' | 'NONE'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/forms/required-forms',
    sValidator(
      'query',
      type({
        requiredFormsRequest: type({
          'residenceCountry?': 'string',
          'accountType?': 'string',
          'applicantType?': 'string',
          'processType?': 'string',
          'ira?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'iraType?': 'string',
          'requestedSYEP?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'requestedFCBP?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'additionalAccount?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'additionalApplicant?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'mifidCategory?': 'string',
          'tradingPermissions?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          'capability?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          'faTradingAccount?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/instruction-sets/:instructionSetId',
    sValidator(
      'param',
      type({
        'client-id': 'string',
        instructionSetId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/instructions/:instructionId',
    sValidator(
      'param',
      type({
        'client-id': 'string',
        instructionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/participating-banks',
    sValidator('param', type({ 'client-id': 'string' })),
    sValidator('query', type({ type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/requests',
    sValidator(
      'query',
      type({
        requestDetails: type({
          startDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          endDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'offset?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          'limit?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
          'status?':
            "'N' | 'O' | 'P' | 'C' | 'A' | 'E' | 'F' | 'I' | 'J' | 'L' | 'M' | 'R' | 'W' | 'Q'",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/account',
    sValidator(
      'query',
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        accountId: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'isEmpTrack?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/ids',
    sValidator(
      'query',
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'isEmpTrack?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/list',
    sValidator(
      'query',
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        listId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
        'isEmpTrack?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/lists/ids',
    sValidator(
      'query',
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'isEmpTrack?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/restriction',
    sValidator(
      'query',
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        restrictionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'isEmpTrack?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/restriction-scope',
    sValidator(
      'query',
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        restrictionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'isEmpTrack?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/user',
    sValidator(
      'query',
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        userName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'isEmpTrack?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/statements/available',
    sValidator('query', type({ accountId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-documents/available',
    sValidator('query', type({ accountId: 'string', year: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/active-countries',
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/dividends',
    sValidator('query', type({ custAcctId: 'string', year: 'string', countryCode: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/years',
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/download',
    sValidator('param', type({ requestPublicId: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/state',
    sValidator('param', type({ requestPublicId: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/trade-confirmations/available',
    sValidator('query', type({ accountId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/validations/usernames/:username',
    sValidator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
