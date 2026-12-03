import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(Type.String()),
        externalId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/gw/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .patch('/gw/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post('/gw/api/v1/accounts/documents', (c) => { throw new Error('Not implemented') })
  .get(
    '/gw/api/v1/accounts/:accountId/tasks',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('pending'), Type.Literal('registration')], {
            default: 'registration',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/accounts/:accountId/tasks',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/tasks',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/balances/query',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
        instruction: Type.Union([QueryWithdrawableCashEquitySchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Union([
          Type.Literal('ACH_INSTRUCTION'),
          Type.Literal('OPEN_BANKING_INSTRUCTION'),
          Type.Literal('WITHDRAWAL_INSTRUCTION'),
          Type.Literal('TRADITIONAL_BANK_INSTRUCTION_VERIFICATION'),
          Type.Literal('DELETE_BANK_INSTRUCTION'),
          Type.Literal('PREDEFINED_DESTINATION_INSTRUCTION'),
          Type.Literal('EDDA_INSTRUCTION'),
        ]),
        instruction: Type.Union([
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
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Union([
          Type.Literal('QUERY_BANK_INSTRUCTION'),
          Type.Literal('QUERY_RECENT_RECURRING_EVENTS'),
          Type.Literal('QUERY_RECURRING_INSTRUCTIONS'),
        ]),
        instruction: Type.Union([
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
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Union([
          Type.Literal('ACH_INSTRUCTION'),
          Type.Literal('OPEN_BANKING_INSTRUCTION'),
          Type.Literal('WITHDRAWAL_INSTRUCTION'),
          Type.Literal('TRADITIONAL_BANK_INSTRUCTION_VERIFICATION'),
          Type.Literal('DELETE_BANK_INSTRUCTION'),
          Type.Literal('PREDEFINED_DESTINATION_INSTRUCTION'),
          Type.Literal('EDDA_INSTRUCTION'),
        ]),
        instructions: Type.Array(Type.Any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/gw/api/v1/echo/signed-jwt', (c) => { throw new Error('Not implemented') })
  .post(
    '/gw/api/v1/external-asset-transfers',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Union([
          Type.Literal('DWAC'),
          Type.Literal('FOP'),
          Type.Literal('COMPLEX_ASSET_TRANSFER'),
          Type.Literal('EXTERNAL_POSITION_TRANSFER'),
          Type.Literal('ISA_TRANSFER'),
        ]),
        instruction: Type.Union([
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
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Union([
          Type.Literal('DWAC'),
          Type.Literal('FOP'),
          Type.Literal('COMPLEX_ASSET_TRANSFER'),
          Type.Literal('EXTERNAL_POSITION_TRANSFER'),
        ]),
        instructions: Type.Array(Type.Any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Union([Type.Literal('DEPOSIT'), Type.Literal('WITHDRAWAL')]),
        instruction: Type.Union([DepositFundsInstructionSchema, WithdrawFundsInstructionSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers/query',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Union([
          Type.Literal('QUERY_WITHDRAWABLE_FUNDS'),
          Type.Literal('QUERY_IRA_CONTRIBUTIONS'),
        ]),
        instruction: Type.Union([QueryWithdrawableFundsSchema, QueryIRAContributionsSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers:bulk',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Union([Type.Literal('DEPOSIT'), Type.Literal('WITHDRAWAL')]),
        instructions: Type.Array(Type.Any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/cancel',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Literal('CANCEL_INSTRUCTION'),
        instruction: CancelInstructionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/cancel:bulk',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Literal('CANCEL_INSTRUCTION'),
        instructions: Type.Array(Type.Any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/query',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Literal('QUERY_RECENT_INSTRUCTIONS'),
        instruction: QueryRecentInstructionsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-asset-transfers',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Literal('INTERNAL_POSITION_TRANSFER'),
        instruction: InternalPositionTransferInstructionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-asset-transfers:bulk',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Literal('INTERNAL_POSITION_TRANSFER'),
        instructions: Type.Array(Type.Any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-cash-transfers',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Literal('INTERNAL_CASH_TRANSFER'),
        instruction: InternalCashTransferInstructionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-cash-transfers:bulk',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Literal('INTERNAL_CASH_TRANSFER'),
        instructions: Type.Array(Type.Any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/restrictions',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/restrictions/verify',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/sso-browser-sessions',
    tbValidator(
      'header',
      Type.Object({ authorization: Type.String({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/sso-sessions',
    tbValidator(
      'header',
      Type.Object({ authorization: Type.String({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/statements',
    tbValidator(
      'header',
      Type.Object({ authorization: Type.String({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    tbValidator('json', StmtRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/tax-documents',
    tbValidator(
      'header',
      Type.Object({ authorization: Type.String({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    tbValidator('json', TaxFormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/tax-vouchers',
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(
          Type.String({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/trade-confirmations',
    tbValidator(
      'header',
      Type.Object({ authorization: Type.String({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    tbValidator('json', TradeConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v2/external-asset-transfers',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Union([
          Type.Literal('DWAC'),
          Type.Literal('FOP'),
          Type.Literal('COMPLEX_ASSET_TRANSFER'),
          Type.Literal('EXTERNAL_POSITION_TRANSFER'),
        ]),
        instruction: Type.Union([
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
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator(
      'json',
      Type.Object({
        instructionType: Type.Union([
          Type.Literal('DWAC'),
          Type.Literal('FOP'),
          Type.Literal('COMPLEX_ASSET_TRANSFER'),
          Type.Literal('EXTERNAL_POSITION_TRANSFER'),
        ]),
        instructions: Type.Array(Type.Any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/status',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/status',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/requests/:requestId/status',
    tbValidator(
      'param',
      Type.Object({
        requestId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ type: Type.Union([Type.Literal('response'), Type.Literal('update')]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/requests/:requestId/status',
    tbValidator(
      'param',
      Type.Object({
        requestId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/login-messages',
    tbValidator(
      'query',
      Type.Object({
        loginMessageRequest: Type.Object({
          startDate: Type.String({ format: 'date' }),
          endDate: Type.String({ format: 'date' }),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('N'),
              Type.Literal('O'),
              Type.Literal('P'),
              Type.Literal('C'),
              Type.Literal('A'),
              Type.Literal('E'),
              Type.Literal('F'),
              Type.Literal('I'),
              Type.Literal('J'),
              Type.Literal('L'),
              Type.Literal('M'),
              Type.Literal('R'),
              Type.Literal('W'),
              Type.Literal('Q'),
            ]),
          ),
          type: Type.Optional(Type.String()),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/status',
    tbValidator(
      'query',
      Type.Object({
        accountStatusRequest: Type.Object({
          startDate: Type.String({ format: 'date' }),
          endDate: Type.String({ format: 'date' }),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('N'),
              Type.Literal('O'),
              Type.Literal('P'),
              Type.Literal('C'),
              Type.Literal('A'),
              Type.Literal('E'),
              Type.Literal('F'),
              Type.Literal('I'),
              Type.Literal('J'),
              Type.Literal('L'),
              Type.Literal('M'),
              Type.Literal('R'),
              Type.Literal('W'),
              Type.Literal('Q'),
            ]),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/details',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/kyc',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/login-messages',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ type: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/client-instructions/:clientInstructionId',
    tbValidator(
      'param',
      Type.Object({
        'client-id': Type.String({ examples: ['abc123'] }),
        clientInstructionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gw/api/v1/echo/https', (c) => { throw new Error('Not implemented') })
  .get(
    '/gw/api/v1/enumerations/complex-asset-transfer',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator('query', Type.Object({ instructionType: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/enumerations/:enumerationType',
    tbValidator('param', Type.Object({ enumeration: EnumerationTypeSchema })),
    tbValidator(
      'query',
      Type.Object({
        currency: Type.Optional(Type.String()),
        ibEntity: Type.Optional(Type.String()),
        mdStatusNonPro: Type.Optional(Type.String()),
        'form-number': Type.Optional(Type.String()),
        language: Type.Optional(
          Type.Union([
            Type.Literal('en'),
            Type.Literal('ar'),
            Type.Literal('de'),
            Type.Literal('es'),
            Type.Literal('fr'),
            Type.Literal('he'),
            Type.Literal('hu'),
            Type.Literal('it'),
            Type.Literal('ja'),
            Type.Literal('nl'),
            Type.Literal('pt'),
            Type.Literal('ru'),
            Type.Literal('zh_CN'),
            Type.Literal('zh_TW'),
          ]),
        ),
        accountId: Type.Optional(Type.String()),
        userName: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        citizenship: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/forms',
    tbValidator(
      'query',
      Type.Object({
        formNo: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        getDocs: Type.Optional(Type.String()),
        fromDate: Type.Optional(Type.String()),
        toDate: Type.Optional(Type.String()),
        language: Type.Optional(Type.String()),
        projection: Type.Optional(
          Type.Union([Type.Literal('PAYLOAD'), Type.Literal('DOCS'), Type.Literal('NONE')], {
            default: 'NONE',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/forms/required-forms',
    tbValidator(
      'query',
      Type.Object({
        requiredFormsRequest: Type.Object({
          residenceCountry: Type.Optional(Type.String()),
          accountType: Type.Optional(Type.String()),
          applicantType: Type.Optional(Type.String()),
          processType: Type.Optional(Type.String()),
          ira: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          iraType: Type.Optional(Type.String()),
          requestedSYEP: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          requestedFCBP: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          additionalAccount: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          additionalApplicant: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          mifidCategory: Type.Optional(Type.String()),
          tradingPermissions: Type.Optional(Type.Array(Type.String())),
          capability: Type.Optional(Type.Array(Type.String())),
          faTradingAccount: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/instruction-sets/:instructionSetId',
    tbValidator(
      'param',
      Type.Object({
        'client-id': Type.String({ examples: ['abc123'] }),
        instructionSetId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/instructions/:instructionId',
    tbValidator(
      'param',
      Type.Object({
        'client-id': Type.String({ examples: ['abc123'] }),
        instructionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/participating-banks',
    tbValidator('param', Type.Object({ 'client-id': Type.String({ examples: ['abc123'] }) })),
    tbValidator('query', Type.Object({ type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/requests',
    tbValidator(
      'query',
      Type.Object({
        requestDetails: Type.Object({
          startDate: Type.String({ format: 'date' }),
          endDate: Type.String({ format: 'date' }),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('N'),
              Type.Literal('O'),
              Type.Literal('P'),
              Type.Literal('C'),
              Type.Literal('A'),
              Type.Literal('E'),
              Type.Literal('F'),
              Type.Literal('I'),
              Type.Literal('J'),
              Type.Literal('L'),
              Type.Literal('M'),
              Type.Literal('R'),
              Type.Literal('W'),
              Type.Literal('Q'),
            ]),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/account',
    tbValidator(
      'query',
      Type.Object({
        masterUserName: Type.String({ maxLength: 64, examples: ['user1'] }),
        accountId: Type.String({ maxLength: 64, examples: ['U1000000'] }),
        isEmpTrack: Type.Optional(Type.String({ examples: ['T'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/ids',
    tbValidator(
      'query',
      Type.Object({
        masterUserName: Type.String({ maxLength: 64, examples: ['user1'] }),
        isEmpTrack: Type.Optional(Type.String({ examples: ['T'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/list',
    tbValidator(
      'query',
      Type.Object({
        masterUserName: Type.String({ maxLength: 64, examples: ['user1'] }),
        listId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        isEmpTrack: Type.Optional(Type.String({ examples: ['T'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/lists/ids',
    tbValidator(
      'query',
      Type.Object({
        masterUserName: Type.String({ maxLength: 64, examples: ['user1'] }),
        isEmpTrack: Type.Optional(Type.String({ examples: ['T'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/restriction',
    tbValidator(
      'query',
      Type.Object({
        masterUserName: Type.String({ maxLength: 64, examples: ['user1'] }),
        restrictionId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        isEmpTrack: Type.Optional(Type.String({ examples: ['T'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/restriction-scope',
    tbValidator(
      'query',
      Type.Object({
        masterUserName: Type.String({ maxLength: 64, examples: ['user1'] }),
        restrictionId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        isEmpTrack: Type.Optional(Type.String({ examples: ['T'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/user',
    tbValidator(
      'query',
      Type.Object({
        masterUserName: Type.String({ maxLength: 64, examples: ['user1'] }),
        userName: Type.String({ maxLength: 64, examples: ['user1'] }),
        isEmpTrack: Type.Optional(Type.String({ examples: ['T'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/statements/available',
    tbValidator('query', Type.Object({ accountId: Type.String({ examples: ['UXXXX'] }) })),
    tbValidator(
      'header',
      Type.Object({ authorization: Type.String({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-documents/available',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.String({ examples: ['UXXXX'] }),
        year: Type.String({ examples: ['2024'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ authorization: Type.String({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/active-countries',
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(
          Type.String({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/dividends',
    tbValidator(
      'query',
      Type.Object({ custAcctId: Type.String(), year: Type.String(), countryCode: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(
          Type.String({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/years',
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(
          Type.String({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/download',
    tbValidator('param', Type.Object({ requestPublicId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(
          Type.String({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/state',
    tbValidator('param', Type.Object({ requestPublicId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(
          Type.String({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/trade-confirmations/available',
    tbValidator('query', Type.Object({ accountId: Type.String({ examples: ['UXXXX'] }) })),
    tbValidator(
      'header',
      Type.Object({ authorization: Type.String({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/validations/usernames/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
