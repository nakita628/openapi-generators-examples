import { t } from 'elysia'
import {
  ActivityLogSchema,
  AiUsageDailyRowSchema,
  CommentSchema,
  ComponentSchema,
  ComponentSetSchema,
  DevResourceSchema,
  DeveloperLogSchema,
  DocumentNodeSchema,
  ErrorResponsePayloadWithErrMessageSchema,
  ErrorResponsePayloadWithErrorBooleanSchema,
  FolderSchema,
  LibraryAnalyticsComponentActionsByAssetSchema,
  LibraryAnalyticsComponentActionsByTeamSchema,
  LibraryAnalyticsComponentUsagesByAssetSchema,
  LibraryAnalyticsComponentUsagesByFileSchema,
  LibraryAnalyticsStyleActionsByAssetSchema,
  LibraryAnalyticsStyleActionsByTeamSchema,
  LibraryAnalyticsStyleUsagesByAssetSchema,
  LibraryAnalyticsStyleUsagesByFileSchema,
  LibraryAnalyticsVariableActionsByAssetSchema,
  LibraryAnalyticsVariableActionsByTeamSchema,
  LibraryAnalyticsVariableUsagesByAssetSchema,
  LibraryAnalyticsVariableUsagesByFileSchema,
  LinkAccessSchema,
  LocalVariableCollectionSchema,
  LocalVariableSchema,
  NodeSchema,
  PaymentInformationSchema,
  ProjectSchema,
  PublishedComponentSchema,
  PublishedComponentSetSchema,
  PublishedStyleSchema,
  PublishedVariableCollectionSchema,
  PublishedVariableSchema,
  ReactionSchema,
  ResponseCursorSchema,
  ResponsePaginationSchema,
  RoleSchema,
  StyleSchema,
  TeamSchema,
  UserSchema,
  VersionSchema,
  WebhookV2RequestSchema,
  WebhookV2Schema,
} from './schemas'

export const GetFileResponseResponseSchema = t.Object({
  name: t.String({ description: 'The name of the file as it appears in the editor.' }),
  role: RoleSchema,
  lastModified: t.Date({
    description: 'The UTC ISO 8601 time at which the file was last modified.',
  }),
  editorType: t.UnionEnum(['figma', 'figjam'], {
    description: 'The type of editor associated with this file.',
    default: undefined,
  }),
  thumbnailUrl: t.Optional(t.String({ description: 'A URL to a thumbnail image of the file.' })),
  version: t.String({
    description:
      'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
  }),
  document: DocumentNodeSchema,
  components: t.Record(t.String(), ComponentSchema, {
    description: 'A mapping from component IDs to component metadata.',
  }),
  componentSets: t.Record(t.String(), ComponentSetSchema, {
    description: 'A mapping from component set IDs to component set metadata.',
  }),
  schemaVersion: t.Number({
    description: 'The version of the file schema that this file uses.',
    default: 0,
  }),
  styles: t.Record(t.String(), StyleSchema, {
    description: 'A mapping from style IDs to style metadata.',
  }),
  linkAccess: t.Optional(t.String({ description: 'The share permission level of the file link.' })),
  mainFileKey: t.Optional(
    t.String({
      description:
        'The key of the main file for this file. If present, this file is a component or component set.',
    }),
  ),
  branches: t.Optional(
    t.Array(
      t.Object({
        key: t.String({ description: 'The key of the branch.' }),
        name: t.String({ description: 'The name of the branch.' }),
        thumbnail_url: t.String({ description: 'A URL to a thumbnail image of the branch.' }),
        last_modified: t.Date({
          description: 'The UTC ISO 8601 time at which the branch was last modified.',
        }),
      }),
      { description: 'A list of branches for this file.' },
    ),
  ),
})

export const GetFileNodesResponseResponseSchema = t.Object({
  name: t.String({ description: 'The name of the file as it appears in the editor.' }),
  role: RoleSchema,
  lastModified: t.Date({
    description: 'The UTC ISO 8601 time at which the file was last modified.',
  }),
  editorType: t.UnionEnum(['figma', 'figjam'], {
    description: 'The type of editor associated with this file.',
    default: undefined,
  }),
  thumbnailUrl: t.String({ description: 'A URL to a thumbnail image of the file.' }),
  version: t.String({
    description:
      'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
  }),
  nodes: t.Record(
    t.String(),
    t.Object({
      document: NodeSchema,
      components: t.Record(t.String(), ComponentSchema, {
        description: 'A mapping from component IDs to component metadata.',
      }),
      componentSets: t.Record(t.String(), ComponentSetSchema, {
        description: 'A mapping from component set IDs to component set metadata.',
      }),
      schemaVersion: t.Number({
        description: 'The version of the file schema that this file uses.',
        default: 0,
      }),
      styles: t.Record(t.String(), StyleSchema, {
        description: 'A mapping from style IDs to style metadata.',
      }),
    }),
    { description: 'A mapping from node IDs to node metadata.' },
  ),
})

export const GetImagesResponseResponseSchema = t.Object({
  err: t.Null(),
  images: t.Record(
    t.String(),
    t.Union([t.String({ format: 'uri', description: 'A URL to the requested image.' }), t.Null()]),
    { description: 'A map from node IDs to URLs of the rendered images.' },
  ),
})

export const GetImageFillsResponseResponseSchema = t.Object({
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  status: t.Literal(200, { description: 'Status code' }),
  meta: t.Object({
    images: t.Record(
      t.String(),
      t.String({ format: 'uri', description: 'A URL to the requested image fill.' }),
      { description: 'A map of image references to URLs of the image fills.' },
    ),
  }),
})

export const GetFileMetaResponseResponseSchema = t.Object({
  file: t.Object(
    {
      name: t.String({ description: 'The name of the file.' }),
      folder_name: t.Optional(
        t.String({ description: 'The name of the project containing the file.' }),
      ),
      last_touched_at: t.Date({
        description: 'The UTC ISO 8601 time at which the file content was last modified.',
      }),
      creator: UserSchema,
      last_touched_by: t.Optional(UserSchema),
      thumbnail_url: t.Optional(
        t.String({ description: 'A URL to a thumbnail image of the file.' }),
      ),
      editorType: t.UnionEnum(['figma', 'figjam', 'slides', 'buzz', 'sites', 'make'], {
        description: 'The type of editor associated with this file.',
        default: undefined,
      }),
      role: t.Optional(RoleSchema),
      link_access: t.Optional(LinkAccessSchema),
      url: t.Optional(t.String({ description: 'The URL of the file.' })),
      version: t.Optional(
        t.String({
          description:
            'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
        }),
      ),
    },
    { description: 'The file metadata.' },
  ),
})

export const PostFileDuplicateResponseResponseSchema = t.Object({
  file_key: t.String({ description: 'The key of the newly created standalone file.' }),
  name: t.String({ description: 'The name of the duplicated file.' }),
  folder_id: t.String({ description: 'The ID of the folder containing the duplicated file.' }),
  editor_type: t.UnionEnum(['figma', 'figjam', 'slides', 'buzz', 'make'], {
    description: 'The type of editor associated with the duplicated file.',
    default: undefined,
  }),
  created_at: t.Date({
    description: 'The UTC ISO 8601 time at which the duplicated file was created.',
  }),
})

export const PostFileDuplicateErrorResponseResponseSchema = t.Union([
  ErrorResponsePayloadWithErrMessageSchema,
  ErrorResponsePayloadWithErrorBooleanSchema,
])

export const GetTeamProjectsResponseResponseSchema = t.Object({
  name: t.String({ description: "The team's name." }),
  projects: t.Array(ProjectSchema, { description: 'An array of projects.' }),
})

export const GetProjectMetaResponseResponseSchema = t.Object({
  id: t.String({ description: 'The unique identifier of the project.' }),
  name: t.String({ description: 'The name of the project.' }),
  thumbnail_url: t.Union([
    t.String({
      description:
        'A URL to a thumbnail image of the project. May be null if the project has no files.',
    }),
    t.Null(),
  ]),
  file_count: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of files in the project.',
  }),
  updated_at: t.Date({
    description: 'The UTC ISO 8601 time at which the project was last updated.',
  }),
  created_at: t.Date({ description: 'The UTC ISO 8601 time at which the project was created.' }),
})

export const GetProjectFilesResponseResponseSchema = t.Object({
  name: t.String({ description: "The project's name." }),
  files: t.Array(
    t.Object({
      key: t.String({ description: "The file's key." }),
      name: t.String({ description: "The file's name." }),
      thumbnail_url: t.Optional(t.String({ description: "The file's thumbnail URL." })),
      last_modified: t.Date({
        description: 'The UTC ISO 8601 time at which the file was last modified.',
      }),
    }),
    { description: 'An array of files.' },
  ),
})

export const CreateFolderResponseResponseSchema = t.Intersect([
  FolderSchema,
  t.Object({
    sharing_audience_control: t.UnionEnum(
      ['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit'],
      { description: 'The audience that can access the folder.', default: undefined },
    ),
    created_at: t.Date({ description: 'The time at which the folder was created.' }),
  }),
])

export const GetTeamFoldersResponseResponseSchema = t.Object({
  name: t.String({ description: "The team's name." }),
  folders: t.Array(FolderSchema, {
    description:
      "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
  }),
})

export const GetFolderFoldersResponseResponseSchema = t.Object({
  name: t.String({ description: "The parent folder's name." }),
  folders: t.Array(FolderSchema, {
    description:
      "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
  }),
})

export const GetFolderMetaResponseResponseSchema = t.Object({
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
})

export const GetFolderFilesResponseResponseSchema = t.Object({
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
})

export const GetFileVersionsResponseResponseSchema = t.Object({
  versions: t.Array(VersionSchema, { description: 'An array of versions.' }),
  pagination: ResponsePaginationSchema,
})

export const GetCommentsResponseResponseSchema = t.Object({
  comments: t.Array(CommentSchema, { description: 'An array of comments.' }),
})

export const PostCommentResponseResponseSchema = CommentSchema

export const DeleteCommentResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The status of the request.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
})

export const GetCommentReactionsResponseResponseSchema = t.Object({
  reactions: t.Array(ReactionSchema, { description: 'An array of reactions.' }),
  pagination: ResponsePaginationSchema,
})

export const PostCommentReactionResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The status of the request.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
})

export const DeleteCommentReactionResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The status of the request.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
})

export const GetMeResponseResponseSchema = t.Intersect([
  UserSchema,
  t.Object({
    email: t.String({
      description:
        "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
    }),
  }),
])

export const GetTeamComponentsResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The status of the request.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: t.Object({
    components: t.Array(PublishedComponentSchema),
    cursor: t.Optional(ResponseCursorSchema),
  }),
})

export const GetFileComponentsResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The status of the request.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: t.Object({ components: t.Array(PublishedComponentSchema) }),
})

export const GetComponentResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The status of the request.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: PublishedComponentSchema,
})

export const GetTeamComponentSetsResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The status of the request.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: t.Object({
    component_sets: t.Array(PublishedComponentSetSchema),
    cursor: t.Optional(ResponseCursorSchema),
  }),
})

export const GetFileComponentSetsResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The status of the request.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: t.Object({ component_sets: t.Array(PublishedComponentSetSchema) }),
})

export const GetComponentSetResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The status of the request.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: PublishedComponentSetSchema,
})

export const GetTeamStylesResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The status of the request.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: t.Object({
    styles: t.Array(PublishedStyleSchema),
    cursor: t.Optional(ResponseCursorSchema),
  }),
})

export const GetFileStylesResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The status of the request.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: t.Object({ styles: t.Array(PublishedStyleSchema) }),
})

export const GetStyleResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The status of the request.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: PublishedStyleSchema,
})

export const PostWebhookResponseResponseSchema = WebhookV2Schema

export const GetWebhookResponseResponseSchema = WebhookV2Schema

export const GetWebhooksResponseResponseSchema = t.Object({
  webhooks: t.Array(WebhookV2Schema, { description: 'An array of webhooks.' }),
  pagination: t.Optional(ResponsePaginationSchema),
})

export const PutWebhookResponseResponseSchema = WebhookV2Schema

export const DeleteWebhookResponseResponseSchema = WebhookV2Schema

export const GetTeamWebhooksResponseResponseSchema = t.Object({
  webhooks: t.Array(WebhookV2Schema, { description: 'An array of webhooks.' }),
})

export const GetWebhookRequestsResponseResponseSchema = t.Object({
  requests: t.Array(WebhookV2RequestSchema, { description: 'An array of webhook requests.' }),
})

export const GetActivityLogsResponseResponseSchema = t.Object({
  status: t.Optional(t.Literal(200, { description: 'The response status code.' })),
  error: t.Optional(
    t.Literal(false, { description: 'For successful requests, this value is always `false`.' }),
  ),
  meta: t.Optional(
    t.Object({
      activity_logs: t.Optional(
        t.Array(ActivityLogSchema, {
          description:
            'An array of activity logs sorted by timestamp in ascending order by default.',
        }),
      ),
      cursor: t.Optional(
        t.String({ description: 'Encodes the last event (the most recent event)' }),
      ),
      next_page: t.Optional(t.Boolean({ description: 'Whether there is a next page of events' })),
    }),
  ),
})

export const PostDeveloperLogsResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The response status code.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: t.Object({
    items: t.Array(DeveloperLogSchema, {
      description: 'An array of developer log entries sorted by timestamp in descending order.',
    }),
    cursor: t.Optional(
      t.Union([
        t.String({
          description:
            'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
        }),
        t.Null(),
      ]),
    ),
    has_more: t.Boolean({
      description: 'Whether there are more results available after this page.',
    }),
  }),
})

export const GetAiUsageDailyResponseResponseSchema = t.Object({
  rows: t.Array(AiUsageDailyRowSchema, {
    description:
      'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
  }),
  next_cursor: t.String({
    description:
      'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
  }),
  has_next_page: t.Boolean({ description: 'Whether there is a next page of results to fetch.' }),
})

export const GetPaymentsResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The response status code.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: PaymentInformationSchema,
})

export const GetLocalVariablesResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The response status code.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: t.Object({
    variables: t.Record(t.String(), LocalVariableSchema, {
      description: 'A map of variable ids to variables',
    }),
    variableCollections: t.Record(t.String(), LocalVariableCollectionSchema, {
      description: 'A map of variable collection ids to variable collections',
    }),
  }),
})

export const GetPublishedVariablesResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The response status code.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: t.Object({
    variables: t.Record(t.String(), PublishedVariableSchema, {
      description: 'A map of variable ids to variables',
    }),
    variableCollections: t.Record(t.String(), PublishedVariableCollectionSchema, {
      description: 'A map of variable collection ids to variable collections',
    }),
  }),
})

export const PostVariablesResponseResponseSchema = t.Object({
  status: t.Literal(200, { description: 'The response status code.' }),
  error: t.Literal(false, {
    description: 'For successful requests, this value is always `false`.',
  }),
  meta: t.Object({
    tempIdToRealId: t.Record(t.String(), t.String(), {
      description:
        'A map of temporary ids in the request to the real ids of the newly created objects',
    }),
  }),
})

export const GetDevResourcesResponseResponseSchema = t.Object({
  dev_resources: t.Array(DevResourceSchema, { description: 'An array of dev resources.' }),
})

export const PostDevResourcesResponseResponseSchema = t.Object({
  links_created: t.Array(DevResourceSchema, { description: 'An array of links created.' }),
  errors: t.Optional(
    t.Array(
      t.Object({
        file_key: t.Optional(t.Union([t.String({ description: 'The file key.' }), t.Null()])),
        node_id: t.Optional(t.Union([t.String({ description: 'The node id.' }), t.Null()])),
        error: t.String({ description: 'The error message.' }),
      }),
      { description: 'An array of errors.' },
    ),
  ),
})

export const PutDevResourcesResponseResponseSchema = t.Object({
  links_updated: t.Optional(
    t.Array(DevResourceSchema, { description: 'An array of links updated.' }),
  ),
  errors: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ description: 'The id of the dev resource.' })),
        error: t.String({ description: 'The error message.' }),
      }),
      { description: 'An array of errors.' },
    ),
  ),
})

export const DeleteDevResourceResponseResponseSchema = t.Void()

export const GetLibraryAnalyticsComponentActionsResponseResponseSchema = t.Object({
  rows: t.Union(
    [
      t.Array(LibraryAnalyticsComponentActionsByAssetSchema),
      t.Array(LibraryAnalyticsComponentActionsByTeamSchema),
    ],
    { description: 'An array of analytics data.' },
  ),
  next_page: t.Boolean({
    description: 'Whether there is a next page of data that can be fetched.',
  }),
  cursor: t.Optional(
    t.String({
      description:
        'The cursor to use to fetch the next page of data. Not present if next_page is false.',
    }),
  ),
})

export const GetLibraryAnalyticsComponentUsagesResponseResponseSchema = t.Object({
  rows: t.Union(
    [
      t.Array(LibraryAnalyticsComponentUsagesByAssetSchema),
      t.Array(LibraryAnalyticsComponentUsagesByFileSchema),
    ],
    { description: 'An array of analytics data.' },
  ),
  next_page: t.Boolean({
    description: 'Whether there is a next page of data that can be fetched.',
  }),
  cursor: t.Optional(
    t.String({
      description:
        'The cursor to use to fetch the next page of data. Not present if next_page is false.',
    }),
  ),
})

export const GetLibraryAnalyticsStyleActionsResponseResponseSchema = t.Object({
  rows: t.Union(
    [
      t.Array(LibraryAnalyticsStyleActionsByAssetSchema),
      t.Array(LibraryAnalyticsStyleActionsByTeamSchema),
    ],
    { description: 'An array of analytics data.' },
  ),
  next_page: t.Boolean({
    description: 'Whether there is a next page of data that can be fetched.',
  }),
  cursor: t.Optional(
    t.String({
      description:
        'The cursor to use to fetch the next page of data. Not present if next_page is false.',
    }),
  ),
})

export const GetLibraryAnalyticsStyleUsagesResponseResponseSchema = t.Object({
  rows: t.Union(
    [
      t.Array(LibraryAnalyticsStyleUsagesByAssetSchema),
      t.Array(LibraryAnalyticsStyleUsagesByFileSchema),
    ],
    { description: 'An array of analytics data.' },
  ),
  next_page: t.Boolean({
    description: 'Whether there is a next page of data that can be fetched.',
  }),
  cursor: t.Optional(
    t.String({
      description:
        'The cursor to use to fetch the next page of data. Not present if next_page is false.',
    }),
  ),
})

export const GetLibraryAnalyticsVariableActionsResponseResponseSchema = t.Object({
  rows: t.Union(
    [
      t.Array(LibraryAnalyticsVariableActionsByAssetSchema),
      t.Array(LibraryAnalyticsVariableActionsByTeamSchema),
    ],
    { description: 'An array of analytics data.' },
  ),
  next_page: t.Boolean({
    description: 'Whether there is a next page of data that can be fetched.',
  }),
  cursor: t.Optional(
    t.String({
      description:
        'The cursor to use to fetch the next page of data. Not present if next_page is false.',
    }),
  ),
})

export const GetLibraryAnalyticsVariableUsagesResponseResponseSchema = t.Object({
  rows: t.Union(
    [
      t.Array(LibraryAnalyticsVariableUsagesByAssetSchema),
      t.Array(LibraryAnalyticsVariableUsagesByFileSchema),
    ],
    { description: 'An array of analytics data.' },
  ),
  next_page: t.Boolean({
    description: 'Whether there is a next page of data that can be fetched.',
  }),
  cursor: t.Optional(
    t.String({
      description:
        'The cursor to use to fetch the next page of data. Not present if next_page is false.',
    }),
  ),
})

export const GetOEmbedResponseResponseSchema = t.Object({
  version: t.String({ description: 'The oEmbed specification version. Always "1.0".' }),
  type: t.String({ description: 'The oEmbed response type. Always "rich".' }),
  title: t.String({ description: 'The title of the Figma file or published Make site.' }),
  key: t.Optional(
    t.String({ description: 'The key of the Figma file. Not present for published Makes' }),
  ),
  url: t.String({ description: 'The canonical URL of the resource.' }),
  provider_name: t.String({
    description: 'The name of the content provider. Always "Figma" or "Make".',
  }),
  provider_url: t.String({
    description: 'The URL of the content provider\'s website. Always "https://www.figma.com".',
  }),
  cache_age: t.Integer({
    maximum: 9007199254740991,
    description: 'Suggested cache lifetime for this response in seconds. Always 3600.',
  }),
  width: t.Integer({ maximum: 9007199254740991, description: 'Width of the embed in pixels.' }),
  height: t.Integer({ maximum: 9007199254740991, description: 'Height of the embed in pixels.' }),
  html: t.String({
    description:
      'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
  }),
  is_published_site: t.Optional(
    t.Boolean({ description: 'Only present and "true" when the resource is a published Make.' }),
  ),
  folder_name: t.Optional(
    t.String({
      description: 'The name of the folder containing the file, if the file resides in a folder.',
    }),
  ),
  thumbnail_url: t.Optional(t.String({ description: 'URL of a thumbnail image for the file.' })),
  thumbnail_width: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Width of the thumbnail image in pixels.',
    }),
  ),
  thumbnail_height: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Height of the thumbnail image in pixels.',
    }),
  ),
})

export const BadRequestErrorResponseWithErrMessageResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrMessageSchema,
  t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
])

export const BadRequestErrorResponseWithErrorBooleanResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrorBooleanSchema,
  t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
])

export const UnauthorizedErrorResponseWithErrorBooleanResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrorBooleanSchema,
  t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
])

export const UnauthorizedErrorResponseWithErrMessageResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrMessageSchema,
  t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
])

export const ForbiddenErrorResponseWithErrMessageResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrMessageSchema,
  t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
])

export const ForbiddenErrorResponseWithErrorBooleanResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrorBooleanSchema,
  t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
])

export const NotFoundErrorResponseWithErrMessageResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrMessageSchema,
  t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
])

export const NotFoundErrorResponseWithErrorBooleanResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrorBooleanSchema,
  t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
])

export const TooManyRequestsErrorResponseWithErrMessageResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrMessageSchema,
  t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
])

export const TooManyRequestsErrorResponseWithErrorBooleanResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrorBooleanSchema,
  t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
])

export const NotImplementedErrorResponseWithErrMessageResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrMessageSchema,
  t.Object({ status: t.Literal(501, { description: 'Status code' }) }),
])

export const InternalServerErrorResponseWithErrMessageResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrMessageSchema,
  t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
])

export const InternalServerErrorResponseWithErrorBooleanResponseSchema = t.Intersect([
  ErrorResponsePayloadWithErrorBooleanSchema,
  t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
])

export const TeamResponseResponseSchema = TeamSchema

export const InviteTeamMembersResponseResponseSchema = t.Object({
  invites: t.Array(
    t.Object({
      email: t.String({
        format: 'email',
        description: 'The normalized email address that was invited.',
      }),
      role: t.UnionEnum(['viewer', 'editor', 'admin'], {
        description:
          'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
        default: undefined,
      }),
    }),
    {
      description:
        'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
    },
  ),
  errors: t.Array(
    t.Object({
      email: t.String({
        format: 'email',
        description: 'The normalized email address that could not be invited.',
      }),
      error: t.String({ description: 'A human-readable explanation of the failure.' }),
    }),
    {
      description:
        'The email addresses that could not be invited. The other addresses in the request are still processed.',
    },
  ),
})

export const PostTeamInvitesErrorResponseResponseSchema = t.Union([
  ErrorResponsePayloadWithErrMessageSchema,
  ErrorResponsePayloadWithErrorBooleanSchema,
])
