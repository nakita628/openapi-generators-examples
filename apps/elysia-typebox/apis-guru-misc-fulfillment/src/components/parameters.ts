import { t } from 'elysia'

export const AuthHeaderParamsSchema = t.String()

export const ExternalSkuNameParamParamsSchema = t.Array(t.String())

export const FromDateParamParamsSchema = t.String()

export const HydrateParamParamsSchema = t.Array(
  t.UnionEnum(['integrator', 'lineItems', 'trackingNumbers.carrier'], { default: undefined }),
)

export const LimitParamParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 80 })

export const MerchantParamParamsSchema = t.Array(t.Integer({ maximum: 9007199254740991 }))

export const PageParamParamsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  default: 1,
})

export const ToDateParamParamsSchema = t.String()

export const WarehouseParamParamsSchema = t.Array(t.Integer({ maximum: 9007199254740991 }))
