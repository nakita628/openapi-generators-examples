import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwskendrafrontendserviceListexperienceentitiesModel = {
  ListExperienceEntitiesQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  ListExperienceEntitiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSKendraFrontendService.ListExperienceEntities'),
  }),
} as const

export type XAmzTargetAwskendrafrontendserviceListexperienceentitiesModel = {
  [k in keyof typeof XAmzTargetAwskendrafrontendserviceListexperienceentitiesModel]: UnwrapSchema<
    (typeof XAmzTargetAwskendrafrontendserviceListexperienceentitiesModel)[k]
  >
}
