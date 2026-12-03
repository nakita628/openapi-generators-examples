import { Type, Codec } from 'typebox'

export const LimitParamParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
      (value) => Number(value) <= 200,
      () => 'must be <= 200',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const OffsetParamParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
      (value) => Number.isSafeInteger(Number(value)),
      () => 'must be a safe integer',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const OrderByParamParamsSchema = Type.Literal('DATE')
export const OrderParamParamsSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])

export const BearerAuthSecurityScheme = {
  bearerFormat: 'API Access Token',
  scheme: 'bearer',
  type: 'http',
}

export const UnauthorisedErrorResponse = { description: 'Access Token is Invalid or missing' }
