import { t, type UnwrapSchema } from 'elysia'
import {
  ErrorResponsePayloadWithErrMessageSchema,
  ErrorResponsePayloadWithErrorBooleanSchema,
  FolderSchema,
  ResponsePaginationSchema,
  WebhookV2Schema,
  WebhookV2EventSchema,
  WebhookV2RequestSchema,
  WebhookV2StatusSchema,
} from '../../components/schemas'

export const V2Model = {
  getTeamFoldersParams: t.Object({ team_id: t.String() }),
  getTeamFoldersResponse200: t.Object({
    name: t.String({ description: "The team's name." }),
    folders: t.Array(FolderSchema, {
      description:
        "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
    }),
  }),
  getTeamFoldersResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getTeamFoldersResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getTeamFoldersResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getTeamFoldersResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getTeamFoldersResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getFolderFoldersParams: t.Object({ folder_id: t.String() }),
  getFolderFoldersResponse200: t.Object({
    name: t.String({ description: "The parent folder's name." }),
    folders: t.Array(FolderSchema, {
      description:
        "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
    }),
  }),
  getFolderFoldersResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getFolderFoldersResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getFolderFoldersResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getFolderFoldersResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getFolderFoldersResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getFolderFilesParams: t.Object({ folder_id: t.String() }),
  getFolderFilesQuery: t.Object({ branch_data: t.Optional(t.Boolean({ default: false })) }),
  getFolderFilesResponse200: t.Object({
    name: t.String({ description: "The folder's name." }),
    files: t.Array(
      t.Object({
        key: t.String({ description: "The file's key." }),
        name: t.String({ description: "The file's name." }),
        thumbnail_url: t.Optional(t.String({ description: "The file's thumbnail URL." })),
        last_modified: t.Date({
          description: 'The UTC ISO 8601 time at which the file was last modified.',
        }),
        branches: t.Optional(
          t.Array(
            t.Object({
              key: t.String({ description: "The branch's file key." }),
              name: t.String({ description: "The branch's name." }),
              thumbnail_url: t.Optional(t.String({ description: "The branch's thumbnail URL." })),
              last_modified: t.Date({
                description: 'The UTC ISO 8601 time at which the branch was last modified.',
              }),
            }),
            {
              description:
                "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
            },
          ),
        ),
      }),
      { description: 'An array of the files directly in the folder.' },
    ),
  }),
  getFolderFilesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getFolderFilesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getFolderFilesResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getFolderFilesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getFolderFilesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getFolderMetaParams: t.Object({ folder_id: t.String() }),
  getFolderMetaResponse200: t.Object({
    id: t.String({ description: 'The ID of the folder.' }),
    name: t.String({ description: 'The name of the folder.' }),
    thumbnail_url: t.Union([
      t.String({
        description: 'A URL to a thumbnail image of the folder. Null if the folder has no files.',
      }),
      t.Null(),
    ]),
    file_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of files in the folder.',
    }),
    updated_at: t.Date({
      description: 'The UTC ISO 8601 time at which the folder was last updated.',
    }),
    created_at: t.Date({ description: 'The UTC ISO 8601 time at which the folder was created.' }),
  }),
  getFolderMetaResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getFolderMetaResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getFolderMetaResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getFolderMetaResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getWebhooksQuery: t.Object({
    context: t.Optional(t.String()),
    context_id: t.Optional(t.String()),
    plan_api_id: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
  }),
  getWebhooksResponse200: t.Object({
    webhooks: t.Array(WebhookV2Schema, { description: 'An array of webhooks.' }),
    pagination: t.Optional(ResponsePaginationSchema),
  }),
  getWebhooksResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getWebhooksResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  postWebhookBody: t.Object({
    event_type: WebhookV2EventSchema,
    team_id: t.Optional(
      t.String({
        description:
          "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
        deprecated: true,
      }),
    ),
    context: t.String({
      description: 'Context to create the webhook for. Must be "team", "project", or "file".',
    }),
    context_id: t.String({
      description: 'The id of the context you want to receive updates about.',
    }),
    endpoint: t.String({
      description:
        'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
    }),
    passcode: t.String({
      description:
        'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
    }),
    status: t.Optional(WebhookV2StatusSchema),
    description: t.Optional(
      t.String({
        description:
          'User provided description or name for the webhook. Max length 150 characters.',
      }),
    ),
  }),
  postWebhookResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  postWebhookResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  postWebhookResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  postWebhookResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getWebhookParams: t.Object({ webhook_id: t.String() }),
  getWebhookResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getWebhookResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getWebhookResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getWebhookResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getWebhookResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  putWebhookParams: t.Object({ webhook_id: t.String() }),
  putWebhookBody: t.Object({
    event_type: WebhookV2EventSchema,
    endpoint: t.String({
      description:
        'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
    }),
    passcode: t.String({
      description:
        'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
    }),
    status: t.Optional(WebhookV2StatusSchema),
    description: t.Optional(
      t.String({
        description:
          'User provided description or name for the webhook. Max length 150 characters.',
      }),
    ),
  }),
  putWebhookResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  putWebhookResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  putWebhookResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  putWebhookResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  putWebhookResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  deleteWebhookParams: t.Object({ webhook_id: t.String() }),
  deleteWebhookResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  deleteWebhookResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  deleteWebhookResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  deleteWebhookResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  deleteWebhookResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getTeamWebhooksParams: t.Object({ team_id: t.String() }),
  getTeamWebhooksResponse200: t.Object({
    webhooks: t.Array(WebhookV2Schema, { description: 'An array of webhooks.' }),
  }),
  getTeamWebhooksResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getTeamWebhooksResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getTeamWebhooksResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getTeamWebhooksResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getWebhookRequestsParams: t.Object({ webhook_id: t.String() }),
  getWebhookRequestsResponse200: t.Object({
    requests: t.Array(WebhookV2RequestSchema, { description: 'An array of webhook requests.' }),
  }),
  getWebhookRequestsResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getWebhookRequestsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getWebhookRequestsResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getWebhookRequestsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getWebhookRequestsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
