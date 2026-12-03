import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwshawksnestservicefacadeGetmodelsModel = {
  GetModelsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetModelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSHawksNestServiceFacade.GetModels'),
  }),
} as const

export type XAmzTargetAwshawksnestservicefacadeGetmodelsModel = {
  [k in keyof typeof XAmzTargetAwshawksnestservicefacadeGetmodelsModel]: UnwrapSchema<
    (typeof XAmzTargetAwshawksnestservicefacadeGetmodelsModel)[k]
  >
}
