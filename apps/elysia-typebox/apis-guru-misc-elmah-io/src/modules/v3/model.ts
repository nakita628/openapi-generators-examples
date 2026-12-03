import { t, type UnwrapSchema } from 'elysia'
import {
  CreateBulkMessageResultSchema,
  CreateMessageSchema,
  DeploymentSchema,
  LogSchema,
  UptimeCheckSchema,
} from '../../components/schemas'

export const V3Model = {
  Deployments_GetAllResponse200: t.Array(DeploymentSchema),
  Deployments_GetParams: t.Object({ id: t.String() }),
  Deployments_DeleteParams: t.Object({ id: t.String() }),
  Heartbeats_CreateParams: t.Object({ id: t.String(), logId: t.String() }),
  Logs_GetAllResponse200: t.Array(LogSchema),
  Logs_GetParams: t.Object({ id: t.String() }),
  Logs_DiagnoseParams: t.Object({ id: t.String() }),
  Logs_DiagnoseResponse200: t.Array(t.String()),
  Logs_DisableParams: t.Object({ id: t.String() }),
  Logs_EnableParams: t.Object({ id: t.String() }),
  Messages_GetAllParams: t.Object({ logId: t.String() }),
  Messages_GetAllQuery: t.Object({
    pageIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 15 }),
    ),
    query: t.Optional(t.String()),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    includeHeaders: t.Optional(t.Boolean({ default: false })),
  }),
  Messages_CreateParams: t.Object({ logId: t.String() }),
  Messages_DeleteAllParams: t.Object({ logId: t.String() }),
  Messages_CreateBulkParams: t.Object({ logId: t.String() }),
  Messages_CreateBulkBody: t.Array(CreateMessageSchema),
  Messages_CreateBulkResponse200: t.Array(CreateBulkMessageResultSchema),
  Messages_FixAllParams: t.Object({ logId: t.String() }),
  Messages_GetParams: t.Object({ id: t.String(), logId: t.String() }),
  Messages_DeleteParams: t.Object({ id: t.String(), logId: t.String() }),
  Messages_FixParams: t.Object({ id: t.String(), logId: t.String() }),
  Messages_FixQuery: t.Object({ markAllAsFixed: t.Optional(t.Boolean({ default: false })) }),
  Messages_HideParams: t.Object({ id: t.String(), logId: t.String() }),
  SourceMaps_CreateOrUpdateParams: t.Object({ logId: t.String() }),
  SourceMaps_CreateOrUpdateBody: t.Form({
    MinifiedJavaScript: t.File({
      description:
        'The minified JavaScript file. Only files with an extension of .js and content type of text/javascript will be accepted.',
    }),
    Path: t.String({
      format: 'uri',
      maxLength: 2048,
      description:
        'An URL to the online minified JavaScript file. The URL can be absolute or relative but will always be converted to a relative path (no protocol, domain, and query parameters).\r\nelmah.io uses this path to lookup any lines in a JS stack trace that will need de-minification.',
    }),
    SourceMap: t.File({
      description:
        'The source map file. Only files with an extension of .map and content type of application/json will be accepted.',
    }),
  }),
  UptimeChecks_GetAllResponse200: t.Array(UptimeCheckSchema),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
