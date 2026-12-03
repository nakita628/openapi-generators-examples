import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetServicequotasv20190624PutservicequotaincreaserequestintotemplateModel = {
  PutServiceQuotaIncreaseRequestIntoTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate'),
  }),
} as const

export type XAmzTargetServicequotasv20190624PutservicequotaincreaserequestintotemplateModel = {
  [
    k in keyof typeof XAmzTargetServicequotasv20190624PutservicequotaincreaserequestintotemplateModel
  ]: UnwrapSchema<
    (typeof XAmzTargetServicequotasv20190624PutservicequotaincreaserequestintotemplateModel)[k]
  >
}
