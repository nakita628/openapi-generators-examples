import { Type, Codec } from 'typebox'

export const AuthHeaderParamsSchema = Type.String()
export const ExternalSkuNameParamParamsSchema = Type.Array(Type.String())
export const FromDateParamParamsSchema = Type.String()
export const HydrateParamParamsSchema = Type.Array(
  Type.Union([
    Type.Literal('integrator'),
    Type.Literal('lineItems'),
    Type.Literal('trackingNumbers.carrier'),
  ]),
)
export const LimitParamParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '80' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
      (value) => Number(value) <= 200,
      () => 'must be <= 200',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const MerchantParamParamsSchema = Type.Array(
  Codec(
    Type.Refine(
      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
      (value) => Number.isSafeInteger(Number(value)),
      () => 'must be a safe integer',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const PageParamParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
      (value) => Number(value) >= 1,
      () => 'must be >= 1',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const ToDateParamParamsSchema = Type.String()
export const WarehouseParamParamsSchema = Type.Array(
  Codec(
    Type.Refine(
      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
      (value) => Number.isSafeInteger(Number(value)),
      () => 'must be a safe integer',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)

export const ApiKeySecurityScheme = {
  description: '',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}
export const FdcAuthSecurityScheme = {
  flows: {
    implicit: {
      authorizationUrl: 'https://api.fulfillment.com/v2/oauth/authorize',
      scopes: { oms: 'read & write access' },
    },
    password: {
      refreshUrl: 'https://api.fulfillment.com/v2/oauth/access_token',
      scopes: { oms: 'read & write access' },
      tokenUrl: 'https://api.fulfillment.com/v2/oauth/access_token',
    },
  },
  type: 'oauth2',
}
