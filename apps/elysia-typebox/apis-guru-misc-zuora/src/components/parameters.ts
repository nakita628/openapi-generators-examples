import { t } from 'elysia'

export const GLOBALHEADERAuthorizationOAuthParamsSchema = t.String()

export const GLOBALHEADERAuthorizationOAuthNotificationsParamsSchema = t.String()

export const GLOBALHEADERChargeMetricsAcceptParamsSchema = t.String()

export const GLOBALHEADERCursorParamsSchema = t.String()

export const GLOBALHEADERIfMatchParamsSchema = t.String()

export const GLOBALHEADERXZuoraWSDLVersionParamsSchema = t.String({ default: 79 })

export const GLOBALHEADERZuoraEntityIdsSingleParamsSchema = t.String()

export const GLOBALHEADERZuoraTrackIdParamsSchema = t.String({ maxLength: 64 })

export const GLOBALHEADEREntityIdParamsSchema = t.String()

export const GLOBALHEADEREntityNameParamsSchema = t.String()

export const GLOBALHEADERPageSizeUsageParamsSchema = t.Integer({
  format: 'int32',
  minimum: 25,
  maximum: 2000,
  default: 100,
})

export const GLOBALHEADERPageUsageParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 0,
})

export const GLOBALREQUESTPageParamsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  default: 1,
})

export const GLOBALREQUESTPageSizeParamsSchema = t.Integer({ maximum: 40, default: 20 })

export const GLOBALREQUESTPageSizeCatalogParamsSchema = t.Integer({ maximum: 40, default: 10 })

export const GLOBALREQUESTPageSizeEntityConnectionParamsSchema = t.Integer({
  maximum: 300,
  default: 30,
})

export const GLOBALREQUESTPageSizeFinanceAccountingParamsSchema = t.Integer({
  maximum: 300,
  default: 300,
})

export const GLOBALREQUESTPageSizeFinanceRevenueParamsSchema = t.Integer({
  maximum: 300,
  default: 8,
})

export const GLOBALREQUESTRejectUnknownFieldsParamsSchema = t.Boolean({ default: false })
