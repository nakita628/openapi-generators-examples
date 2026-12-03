import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetServicequotasv20190624ListservicequotaincreaserequestsintemplateModel = {
  ListServiceQuotaIncreaseRequestsInTemplateQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListServiceQuotaIncreaseRequestsInTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate'),
  }),
} as const

export type XAmzTargetServicequotasv20190624ListservicequotaincreaserequestsintemplateModel = {
  [
    k in keyof typeof XAmzTargetServicequotasv20190624ListservicequotaincreaserequestsintemplateModel
  ]: UnwrapSchema<
    (typeof XAmzTargetServicequotasv20190624ListservicequotaincreaserequestsintemplateModel)[k]
  >
}
