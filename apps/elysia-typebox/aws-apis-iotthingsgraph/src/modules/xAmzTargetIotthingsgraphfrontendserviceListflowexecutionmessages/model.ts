import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetIotthingsgraphfrontendserviceListflowexecutionmessagesModel = {
  ListFlowExecutionMessagesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListFlowExecutionMessagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('IotThingsGraphFrontEndService.ListFlowExecutionMessages'),
  }),
} as const

export type XAmzTargetIotthingsgraphfrontendserviceListflowexecutionmessagesModel = {
  [
    k in keyof typeof XAmzTargetIotthingsgraphfrontendserviceListflowexecutionmessagesModel
  ]: UnwrapSchema<(typeof XAmzTargetIotthingsgraphfrontendserviceListflowexecutionmessagesModel)[k]>
}
