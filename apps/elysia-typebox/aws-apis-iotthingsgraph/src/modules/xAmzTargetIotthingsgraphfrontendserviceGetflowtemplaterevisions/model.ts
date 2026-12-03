import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetIotthingsgraphfrontendserviceGetflowtemplaterevisionsModel = {
  GetFlowTemplateRevisionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetFlowTemplateRevisionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('IotThingsGraphFrontEndService.GetFlowTemplateRevisions'),
  }),
} as const

export type XAmzTargetIotthingsgraphfrontendserviceGetflowtemplaterevisionsModel = {
  [
    k in keyof typeof XAmzTargetIotthingsgraphfrontendserviceGetflowtemplaterevisionsModel
  ]: UnwrapSchema<(typeof XAmzTargetIotthingsgraphfrontendserviceGetflowtemplaterevisionsModel)[k]>
}
