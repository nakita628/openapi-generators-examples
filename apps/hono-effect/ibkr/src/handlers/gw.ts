import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          externalId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/gw/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .patch('/gw/api/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post('/gw/api/v1/accounts/documents', (c) => { throw new Error('Not implemented') })
  .get(
    '/gw/api/v1/accounts/:accountId/tasks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['pending', 'registration']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('registration')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/accounts/:accountId/tasks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/tasks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/balances/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
          instruction: Schema.Union([QueryWithdrawableCashEquitySchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'ACH_INSTRUCTION',
            'OPEN_BANKING_INSTRUCTION',
            'WITHDRAWAL_INSTRUCTION',
            'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
            'DELETE_BANK_INSTRUCTION',
            'PREDEFINED_DESTINATION_INSTRUCTION',
            'EDDA_INSTRUCTION',
          ]),
          instruction: Schema.Union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'QUERY_BANK_INSTRUCTION',
            'QUERY_RECENT_RECURRING_EVENTS',
            'QUERY_RECURRING_INSTRUCTIONS',
          ]),
          instruction: Schema.Union([
            QueryBankInstructionSchema,
            QueryRecentRecurringEventsSchema,
            QueryRecurringInstructionsSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions:bulk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'ACH_INSTRUCTION',
            'OPEN_BANKING_INSTRUCTION',
            'WITHDRAWAL_INSTRUCTION',
            'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
            'DELETE_BANK_INSTRUCTION',
            'PREDEFINED_DESTINATION_INSTRUCTION',
            'EDDA_INSTRUCTION',
          ]),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/gw/api/v1/echo/signed-jwt', (c) => { throw new Error('Not implemented') })
  .post(
    '/gw/api/v1/external-asset-transfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'DWAC',
            'FOP',
            'COMPLEX_ASSET_TRANSFER',
            'EXTERNAL_POSITION_TRANSFER',
            'ISA_TRANSFER',
          ]),
          instruction: Schema.Union([
            FopInstructionSchema,
            DwacInstructionSchema,
            ComplexAssetTransferInstructionSchema,
            ExternalPositionTransferSchema,
            IsaTransferInstructionSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-asset-transfers:bulk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'DWAC',
            'FOP',
            'COMPLEX_ASSET_TRANSFER',
            'EXTERNAL_POSITION_TRANSFER',
          ]),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals(['DEPOSIT', 'WITHDRAWAL']),
          instruction: Schema.Union([
            DepositFundsInstructionSchema,
            WithdrawFundsInstructionSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals(['QUERY_WITHDRAWABLE_FUNDS', 'QUERY_IRA_CONTRIBUTIONS']),
          instruction: Schema.Union([QueryWithdrawableFundsSchema, QueryIRAContributionsSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers:bulk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals(['DEPOSIT', 'WITHDRAWAL']),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('CANCEL_INSTRUCTION'),
          instruction: CancelInstructionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/cancel:bulk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('CANCEL_INSTRUCTION'),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('QUERY_RECENT_INSTRUCTIONS'),
          instruction: QueryRecentInstructionsSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-asset-transfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('INTERNAL_POSITION_TRANSFER'),
          instruction: InternalPositionTransferInstructionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-asset-transfers:bulk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('INTERNAL_POSITION_TRANSFER'),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-cash-transfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('INTERNAL_CASH_TRANSFER'),
          instruction: InternalCashTransferInstructionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-cash-transfers:bulk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('INTERNAL_CASH_TRANSFER'),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/restrictions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/restrictions/verify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/sso-browser-sessions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/sso-sessions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/statements',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StmtRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/tax-documents',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaxFormRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/tax-vouchers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TradeConfirmationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v2/external-asset-transfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'DWAC',
            'FOP',
            'COMPLEX_ASSET_TRANSFER',
            'EXTERNAL_POSITION_TRANSFER',
          ]),
          instruction: Schema.Union([
            FopInstructionV2Schema,
            DwacInstructionV2Schema,
            ComplexAssetTransferInstructionV2Schema,
            ExternalPositionTransferV2Schema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v2/external-asset-transfers:bulk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'DWAC',
            'FOP',
            'COMPLEX_ASSET_TRANSFER',
            'EXTERNAL_POSITION_TRANSFER',
          ]),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/requests/:requestId/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['response', 'update']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/requests/:requestId/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/login-messages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginMessageRequest: Schema.Struct({
            startDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            endDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            offset: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
            ),
            limit: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
            ),
            status: Schema.optionalKey(
              Schema.Literals([
                'N',
                'O',
                'P',
                'C',
                'A',
                'E',
                'F',
                'I',
                'J',
                'L',
                'M',
                'R',
                'W',
                'Q',
              ]),
            ),
            type: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountStatusRequest: Schema.Struct({
            startDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            endDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            offset: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
            ),
            limit: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
            ),
            status: Schema.optionalKey(
              Schema.Literals([
                'N',
                'O',
                'P',
                'C',
                'A',
                'E',
                'F',
                'I',
                'J',
                'L',
                'M',
                'R',
                'W',
                'Q',
              ]),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/details',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/kyc',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/login-messages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/client-instructions/:clientInstructionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          clientInstructionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [-1988905739] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gw/api/v1/echo/https', (c) => { throw new Error('Not implemented') })
  .get(
    '/gw/api/v1/enumerations/complex-asset-transfer',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ instructionType: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/enumerations/:enumerationType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ enumeration: EnumerationTypeSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(Schema.String),
          ibEntity: Schema.optionalKey(Schema.String),
          mdStatusNonPro: Schema.optionalKey(Schema.String),
          'form-number': Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(
            Schema.Literals([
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
          ),
          accountId: Schema.optionalKey(Schema.String),
          userName: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          citizenship: Schema.optionalKey(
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
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          formNo: Schema.optionalKey(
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
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              ),
            ),
          ),
          getDocs: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          toDate: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          projection: Schema.Literals(['PAYLOAD', 'DOCS', 'NONE']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('NONE')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/forms/required-forms',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requiredFormsRequest: Schema.Struct({
            residenceCountry: Schema.optionalKey(Schema.String),
            accountType: Schema.optionalKey(Schema.String),
            applicantType: Schema.optionalKey(Schema.String),
            processType: Schema.optionalKey(Schema.String),
            ira: Schema.optionalKey(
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
            iraType: Schema.optionalKey(Schema.String),
            requestedSYEP: Schema.optionalKey(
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
            requestedFCBP: Schema.optionalKey(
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
            additionalAccount: Schema.optionalKey(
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
            additionalApplicant: Schema.optionalKey(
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
            mifidCategory: Schema.optionalKey(Schema.String),
            tradingPermissions: Schema.optionalKey(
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
              ),
            ),
            capability: Schema.optionalKey(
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
              ),
            ),
            faTradingAccount: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/instruction-sets/:instructionSetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionSetId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [-1988905739] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/instructions/:instructionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [-1988905739] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/participating-banks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestDetails: Schema.Struct({
            startDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            endDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            offset: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
            ),
            limit: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
            ),
            status: Schema.optionalKey(
              Schema.Literals([
                'N',
                'O',
                'P',
                'C',
                'A',
                'E',
                'F',
                'I',
                'J',
                'L',
                'M',
                'R',
                'W',
                'Q',
              ]),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/account',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          accountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['U1000000'] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/ids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          listId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(2147483647n),
          ).annotate({ jsonSchemaExamples: [2001] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/lists/ids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/restriction',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          restrictionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).annotate({ jsonSchemaExamples: [1001] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/restriction-scope',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          restrictionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).annotate({ jsonSchemaExamples: [1001] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          userName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/statements/available',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['UXXXX'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-documents/available',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['UXXXX'] }),
          year: Schema.String.annotate({ jsonSchemaExamples: ['2024'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/active-countries',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custAcctId: Schema.String,
          year: Schema.String,
          countryCode: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ requestPublicId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/state',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ requestPublicId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['UXXXX'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/validations/usernames/:username',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
