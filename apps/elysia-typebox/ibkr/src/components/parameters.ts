import { t } from 'elysia'

export const AccountIdRequestParamParamsSchema = t.String({ example: 'UXXXX' })

export const AuthorizationHeaderParamParamsSchema = t.String({
  example: 'Bearer eyJ0eXAiOiJKV1...',
})

export const IsEmpTrackParamsSchema = t.String({ example: 'T' })

export const MasterUserNameParamsSchema = t.String({ maxLength: 64, example: 'user1' })

export const TaxYearRequestParamParamsSchema = t.String({ example: '2024' })

export const ClientIdPathParamParamsSchema = t.String({ example: 'abc123' })

export const ClientInstructionIdPathParamParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  example: -1988905739,
})

export const InstructionIdPathParamParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  example: -1988905739,
})

export const InstructionSetIdPathParamParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  example: -1988905739,
})
