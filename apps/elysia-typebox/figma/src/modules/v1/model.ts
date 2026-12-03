import { t, type UnwrapSchema } from 'elysia'
import {
  ActivityLogSchema,
  AiUsageDailyRowSchema,
  CommentSchema,
  ComponentSchema,
  ComponentSetSchema,
  DevResourceSchema,
  DeveloperLogSchema,
  DocumentNodeSchema,
  EmojiSchema,
  ErrorResponsePayloadWithErrMessageSchema,
  ErrorResponsePayloadWithErrorBooleanSchema,
  FolderSchema,
  FrameOffsetSchema,
  FrameOffsetRegionSchema,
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
  LocalVariableSchema,
  LocalVariableCollectionSchema,
  NodeSchema,
  PaymentInformationSchema,
  ProjectSchema,
  PublishedComponentSchema,
  PublishedComponentSetSchema,
  PublishedStyleSchema,
  PublishedVariableSchema,
  PublishedVariableCollectionSchema,
  ReactionSchema,
  RegionSchema,
  ResponseCursorSchema,
  ResponsePaginationSchema,
  RoleSchema,
  StyleSchema,
  UserSchema,
  VariableChangeSchema,
  VariableCollectionChangeSchema,
  VariableModeChangeSchema,
  VariableModeValueSchema,
  VectorSchema,
  VersionSchema,
} from '../../components/schemas'

export const V1Model = {
  getFileParams: t.Object({ file_key: t.String() }),
  getFileQuery: t.Object({
    version: t.Optional(t.String()),
    ids: t.Optional(t.String()),
    depth: t.Optional(t.Number()),
    geometry: t.Optional(t.String()),
    plugin_data: t.Optional(t.String()),
    branch_data: t.Optional(t.Boolean({ default: false })),
  }),
  getFileResponse200: t.Object({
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
    linkAccess: t.Optional(
      t.String({ description: 'The share permission level of the file link.' }),
    ),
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
  }),
  getFileResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getFileResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getFileResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getFileResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getFileResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getFileNodesParams: t.Object({ file_key: t.String() }),
  getFileNodesQuery: t.Object({
    ids: t.String(),
    version: t.Optional(t.String()),
    depth: t.Optional(t.Number()),
    geometry: t.Optional(t.String()),
    plugin_data: t.Optional(t.String()),
  }),
  getFileNodesResponse200: t.Object({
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
  }),
  getFileNodesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getFileNodesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getFileNodesResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getFileNodesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getFileNodesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getImagesParams: t.Object({ file_key: t.String() }),
  getImagesQuery: t.Object({
    ids: t.String(),
    version: t.Optional(t.String()),
    scale: t.Optional(t.Number({ minimum: 0.01, maximum: 4 })),
    format: t.Optional(t.UnionEnum(['jpg', 'png', 'svg', 'pdf'], { default: 'png' })),
    svg_outline_text: t.Optional(t.Boolean({ default: true })),
    svg_include_id: t.Optional(t.Boolean({ default: false })),
    svg_include_node_id: t.Optional(t.Boolean({ default: false })),
    svg_simplify_stroke: t.Optional(t.Boolean({ default: true })),
    contents_only: t.Optional(t.Boolean({ default: true })),
    use_absolute_bounds: t.Optional(t.Boolean({ default: false })),
  }),
  getImagesResponse200: t.Object({
    err: t.Null(),
    images: t.Record(
      t.String(),
      t.Union([
        t.String({ format: 'uri', description: 'A URL to the requested image.' }),
        t.Null(),
      ]),
      { description: 'A map from node IDs to URLs of the rendered images.' },
    ),
  }),
  getImagesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getImagesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getImagesResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getImagesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getImagesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getImageFillsParams: t.Object({ file_key: t.String() }),
  getImageFillsResponse200: t.Object({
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
  }),
  getImageFillsResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getImageFillsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getImageFillsResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getImageFillsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getImageFillsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getFileMetaParams: t.Object({ file_key: t.String() }),
  getFileMetaResponse200: t.Object({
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
  }),
  getFileMetaResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getFileMetaResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getFileMetaResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getFileMetaResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getFileMetaResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  postFileDuplicateParams: t.Object({ file_key: t.String() }),
  postFileDuplicateBody: t.Object({
    folder_id: t.String({ description: 'The ID of the folder to create the duplicated file in.' }),
  }),
  postFileDuplicateResponse200: t.Object({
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
  }),
  postFileDuplicateResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  postFileDuplicateResponse401: t.Union([
    ErrorResponsePayloadWithErrMessageSchema,
    ErrorResponsePayloadWithErrorBooleanSchema,
  ]),
  postFileDuplicateResponse403: t.Union([
    ErrorResponsePayloadWithErrMessageSchema,
    ErrorResponsePayloadWithErrorBooleanSchema,
  ]),
  postFileDuplicateResponse404: t.Union([
    ErrorResponsePayloadWithErrMessageSchema,
    ErrorResponsePayloadWithErrorBooleanSchema,
  ]),
  postFileDuplicateResponse429: t.Union([
    ErrorResponsePayloadWithErrMessageSchema,
    ErrorResponsePayloadWithErrorBooleanSchema,
  ]),
  postFileDuplicateResponse500: t.Union([
    ErrorResponsePayloadWithErrMessageSchema,
    ErrorResponsePayloadWithErrorBooleanSchema,
  ]),
  postTeamResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  postTeamResponse401: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  postTeamResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  postTeamResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  postTeamResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getTeamParams: t.Object({ team_id: t.String() }),
  getTeamResponse401: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getTeamResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getTeamResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getTeamResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  postTeamInvitesParams: t.Object({ team_id: t.String() }),
  postTeamInvitesResponse200: t.Object({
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
  }),
  postTeamInvitesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Optional(t.Literal(400)) }),
  ]),
  postTeamInvitesResponse401: t.Union([
    ErrorResponsePayloadWithErrMessageSchema,
    ErrorResponsePayloadWithErrorBooleanSchema,
  ]),
  postTeamInvitesResponse403: t.Union([
    ErrorResponsePayloadWithErrMessageSchema,
    ErrorResponsePayloadWithErrorBooleanSchema,
  ]),
  postTeamInvitesResponse404: t.Union([
    ErrorResponsePayloadWithErrMessageSchema,
    ErrorResponsePayloadWithErrorBooleanSchema,
  ]),
  postTeamInvitesResponse429: t.Union([
    ErrorResponsePayloadWithErrMessageSchema,
    ErrorResponsePayloadWithErrorBooleanSchema,
  ]),
  postTeamInvitesResponse500: t.Union([
    ErrorResponsePayloadWithErrMessageSchema,
    ErrorResponsePayloadWithErrorBooleanSchema,
  ]),
  getTeamProjectsParams: t.Object({ team_id: t.String() }),
  getTeamProjectsResponse200: t.Object({
    name: t.String({ description: "The team's name." }),
    projects: t.Array(ProjectSchema, { description: 'An array of projects.' }),
  }),
  getTeamProjectsResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getTeamProjectsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getTeamProjectsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getTeamProjectsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getProjectMetaParams: t.Object({ project_id: t.String() }),
  getProjectMetaResponse200: t.Object({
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
  }),
  getProjectMetaResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getProjectMetaResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getProjectMetaResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getProjectMetaResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getProjectFilesParams: t.Object({ project_id: t.String() }),
  getProjectFilesQuery: t.Object({ branch_data: t.Optional(t.Boolean({ default: false })) }),
  getProjectFilesResponse200: t.Object({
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
  }),
  getProjectFilesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getProjectFilesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getProjectFilesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getProjectFilesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  postTeamFolderParams: t.Object({ team_id: t.String() }),
  postTeamFolderResponse200: t.Intersect([
    FolderSchema,
    t.Object({
      sharing_audience_control: t.UnionEnum(
        ['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit'],
        { description: 'The audience that can access the folder.', default: undefined },
      ),
      created_at: t.Date({ description: 'The time at which the folder was created.' }),
    }),
  ]),
  postTeamFolderResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  postTeamFolderResponse401: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  postTeamFolderResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  postTeamFolderResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  postTeamFolderResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  postTeamFolderResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getFileVersionsParams: t.Object({ file_key: t.String() }),
  getFileVersionsQuery: t.Object({
    page_size: t.Optional(t.Number({ maximum: 50 })),
    before: t.Optional(t.Number()),
    after: t.Optional(t.Number()),
  }),
  getFileVersionsResponse200: t.Object({
    versions: t.Array(VersionSchema, { description: 'An array of versions.' }),
    pagination: ResponsePaginationSchema,
  }),
  getFileVersionsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getFileVersionsResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getFileVersionsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getFileVersionsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getCommentsParams: t.Object({ file_key: t.String() }),
  getCommentsQuery: t.Object({ as_md: t.Optional(t.Boolean()) }),
  getCommentsResponse200: t.Object({
    comments: t.Array(CommentSchema, { description: 'An array of comments.' }),
  }),
  getCommentsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getCommentsResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getCommentsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getCommentsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  postCommentParams: t.Object({ file_key: t.String() }),
  postCommentBody: t.Object({
    message: t.String({ description: 'The text contents of the comment to post.' }),
    comment_id: t.Optional(
      t.String({
        description:
          'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
      }),
    ),
    client_meta: t.Optional(
      t.Union([VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema], {
        description: 'The position where to place the comment.',
      }),
    ),
  }),
  postCommentResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  postCommentResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  postCommentResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  postCommentResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  postCommentResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  deleteCommentParams: t.Object({ file_key: t.String(), comment_id: t.String() }),
  deleteCommentResponse200: t.Object({
    status: t.Literal(200, { description: 'The status of the request.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
  }),
  deleteCommentResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  deleteCommentResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  deleteCommentResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  deleteCommentResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getCommentReactionsParams: t.Object({ file_key: t.String(), comment_id: t.String() }),
  getCommentReactionsQuery: t.Object({ cursor: t.Optional(t.String()) }),
  getCommentReactionsResponse200: t.Object({
    reactions: t.Array(ReactionSchema, { description: 'An array of reactions.' }),
    pagination: ResponsePaginationSchema,
  }),
  getCommentReactionsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getCommentReactionsResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getCommentReactionsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getCommentReactionsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  postCommentReactionParams: t.Object({ file_key: t.String(), comment_id: t.String() }),
  postCommentReactionBody: t.Object({ emoji: EmojiSchema }),
  postCommentReactionResponse200: t.Object({
    status: t.Literal(200, { description: 'The status of the request.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
  }),
  postCommentReactionResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  postCommentReactionResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  postCommentReactionResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  postCommentReactionResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  postCommentReactionResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  deleteCommentReactionParams: t.Object({ file_key: t.String(), comment_id: t.String() }),
  deleteCommentReactionQuery: t.Object({
    emoji: t.String({
      description:
        'The emoji type of reaction as shortcode (e.g. `:heart:`, `:+1::skin-tone-2:`). The list of accepted emoji shortcodes can be found in [this file](https://raw.githubusercontent.com/missive/emoji-mart/main/packages/emoji-mart-data/sets/14/native.json) under the top-level emojis and aliases fields, with optional skin tone modifiers when applicable.',
    }),
  }),
  deleteCommentReactionResponse200: t.Object({
    status: t.Literal(200, { description: 'The status of the request.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
  }),
  deleteCommentReactionResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  deleteCommentReactionResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  deleteCommentReactionResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  deleteCommentReactionResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getMeResponse200: t.Intersect([
    UserSchema,
    t.Object({
      email: t.String({
        description:
          "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
      }),
    }),
  ]),
  getMeResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getMeResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getMeResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getTeamComponentsParams: t.Object({ team_id: t.String() }),
  getTeamComponentsQuery: t.Object({
    page_size: t.Optional(t.Number({ default: 30 })),
    after: t.Optional(t.Number()),
    before: t.Optional(t.Number()),
  }),
  getTeamComponentsResponse200: t.Object({
    status: t.Literal(200, { description: 'The status of the request.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
    meta: t.Object({
      components: t.Array(PublishedComponentSchema),
      cursor: t.Optional(ResponseCursorSchema),
    }),
  }),
  getTeamComponentsResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getTeamComponentsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getTeamComponentsResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getTeamComponentsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getTeamComponentsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getFileComponentsParams: t.Object({ file_key: t.String() }),
  getFileComponentsResponse200: t.Object({
    status: t.Literal(200, { description: 'The status of the request.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
    meta: t.Object({ components: t.Array(PublishedComponentSchema) }),
  }),
  getFileComponentsResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getFileComponentsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getFileComponentsResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getFileComponentsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getFileComponentsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getComponentParams: t.Object({ key: t.String() }),
  getComponentResponse200: t.Object({
    status: t.Literal(200, { description: 'The status of the request.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
    meta: PublishedComponentSchema,
  }),
  getComponentResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getComponentResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getComponentResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getComponentResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getComponentResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getTeamComponentSetsParams: t.Object({ team_id: t.String() }),
  getTeamComponentSetsQuery: t.Object({
    page_size: t.Optional(t.Number({ default: 30 })),
    after: t.Optional(t.Number()),
    before: t.Optional(t.Number()),
  }),
  getTeamComponentSetsResponse200: t.Object({
    status: t.Literal(200, { description: 'The status of the request.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
    meta: t.Object({
      component_sets: t.Array(PublishedComponentSetSchema),
      cursor: t.Optional(ResponseCursorSchema),
    }),
  }),
  getTeamComponentSetsResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getTeamComponentSetsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getTeamComponentSetsResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getTeamComponentSetsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getTeamComponentSetsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getFileComponentSetsParams: t.Object({ file_key: t.String() }),
  getFileComponentSetsResponse200: t.Object({
    status: t.Literal(200, { description: 'The status of the request.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
    meta: t.Object({ component_sets: t.Array(PublishedComponentSetSchema) }),
  }),
  getFileComponentSetsResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getFileComponentSetsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getFileComponentSetsResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getFileComponentSetsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getFileComponentSetsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getComponentSetParams: t.Object({ key: t.String() }),
  getComponentSetResponse200: t.Object({
    status: t.Literal(200, { description: 'The status of the request.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
    meta: PublishedComponentSetSchema,
  }),
  getComponentSetResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getComponentSetResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getComponentSetResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getComponentSetResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getComponentSetResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getTeamStylesParams: t.Object({ team_id: t.String() }),
  getTeamStylesQuery: t.Object({
    page_size: t.Optional(t.Number({ default: 30 })),
    after: t.Optional(t.Number()),
    before: t.Optional(t.Number()),
  }),
  getTeamStylesResponse200: t.Object({
    status: t.Literal(200, { description: 'The status of the request.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
    meta: t.Object({
      styles: t.Array(PublishedStyleSchema),
      cursor: t.Optional(ResponseCursorSchema),
    }),
  }),
  getTeamStylesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getTeamStylesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getTeamStylesResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getTeamStylesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getTeamStylesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getFileStylesParams: t.Object({ file_key: t.String() }),
  getFileStylesResponse200: t.Object({
    status: t.Literal(200, { description: 'The status of the request.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
    meta: t.Object({ styles: t.Array(PublishedStyleSchema) }),
  }),
  getFileStylesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getFileStylesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getFileStylesResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getFileStylesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getFileStylesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getStyleParams: t.Object({ key: t.String() }),
  getStyleResponse200: t.Object({
    status: t.Literal(200, { description: 'The status of the request.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
    meta: PublishedStyleSchema,
  }),
  getStyleResponse400: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getStyleResponse403: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getStyleResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getStyleResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getStyleResponse500: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getActivityLogsQuery: t.Object({
    events: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
    limit: t.Optional(t.Number()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
  }),
  getActivityLogsResponse200: t.Object({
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
  }),
  getActivityLogsResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getActivityLogsResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getActivityLogsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getActivityLogsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getActivityLogsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getDeveloperLogsBody: t.Object({
    token_type: t.Optional(
      t.UnionEnum(['plan_access_token', 'developer_token', 'oauth_token'], {
        description: 'Filter by the type of token used for authentication.',
        default: undefined,
      }),
    ),
    token: t.Optional(
      t.String({
        description: 'Filter by token value(s). Multiple values can be separated by commas.',
      }),
    ),
    token_name: t.Optional(
      t.String({
        description: 'Filter by token name prefix(es). Multiple values can be separated by commas.',
      }),
    ),
    user_email: t.Optional(
      t.String({
        description: 'Filter by user email prefix(es). Multiple values can be separated by commas.',
      }),
    ),
    ip_address: t.Optional(
      t.String({
        description: 'Filter by IP address prefix(es). Multiple values can be separated by commas.',
      }),
    ),
    event_source: t.Optional(
      t.UnionEnum(['rest_api', 'mcp_server'], {
        description: 'Filter by event source.',
        default: undefined,
      }),
    ),
    date_range: t.Optional(
      t.UnionEnum(['last_24h', 'last_7d', 'last_30d'], {
        description: 'Filter by date range.',
        default: 'last_30d',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of entries to return.',
        default: 25,
      }),
    ),
    cursor: t.Optional(
      t.String({ description: 'A cursor returned from a previous request, used for pagination.' }),
    ),
  }),
  getDeveloperLogsResponse200: t.Object({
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
  }),
  getDeveloperLogsResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getDeveloperLogsResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getDeveloperLogsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getDeveloperLogsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getDeveloperLogsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getAiUsageDailyQuery: t.Object({
    start_date: t.String(),
    end_date: t.String(),
    user_email: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1000 })),
    cursor: t.Optional(t.String()),
  }),
  getAiUsageDailyResponse200: t.Object({
    rows: t.Array(AiUsageDailyRowSchema, {
      description:
        'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
    }),
    next_cursor: t.String({
      description:
        'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
    }),
    has_next_page: t.Boolean({ description: 'Whether there is a next page of results to fetch.' }),
  }),
  getAiUsageDailyResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getAiUsageDailyResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getAiUsageDailyResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getAiUsageDailyResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getAiUsageDailyResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getPaymentsQuery: t.Object({
    plugin_payment_token: t.Optional(t.String()),
    user_id: t.Optional(t.String()),
    community_file_id: t.Optional(t.String()),
    plugin_id: t.Optional(t.String()),
    widget_id: t.Optional(t.String()),
  }),
  getPaymentsResponse200: t.Object({
    status: t.Literal(200, { description: 'The response status code.' }),
    error: t.Literal(false, {
      description: 'For successful requests, this value is always `false`.',
    }),
    meta: PaymentInformationSchema,
  }),
  getPaymentsResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getPaymentsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getPaymentsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getLocalVariablesParams: t.Object({ file_key: t.String() }),
  getLocalVariablesResponse200: t.Object({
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
  }),
  getLocalVariablesResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getLocalVariablesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getLocalVariablesResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getLocalVariablesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getLocalVariablesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getPublishedVariablesParams: t.Object({ file_key: t.String() }),
  getPublishedVariablesResponse200: t.Object({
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
  }),
  getPublishedVariablesResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getPublishedVariablesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getPublishedVariablesResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getPublishedVariablesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getPublishedVariablesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  postVariablesParams: t.Object({ file_key: t.String() }),
  postVariablesBody: t.Object(
    {
      variableCollections: t.Optional(
        t.Array(VariableCollectionChangeSchema, {
          description: 'For creating, updating, and deleting variable collections.',
        }),
      ),
      variableModes: t.Optional(
        t.Array(VariableModeChangeSchema, {
          description: 'For creating, updating, and deleting modes within variable collections.',
        }),
      ),
      variables: t.Optional(
        t.Array(VariableChangeSchema, {
          description: 'For creating, updating, and deleting variables.',
        }),
      ),
      variableModeValues: t.Optional(
        t.Array(VariableModeValueSchema, {
          description: 'For setting a specific value, given a variable and a mode.',
        }),
      ),
    },
    { minProperties: 1 },
  ),
  postVariablesResponse200: t.Object({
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
  }),
  postVariablesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  postVariablesResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  postVariablesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  postVariablesResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  postVariablesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  postVariablesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getDevResourcesParams: t.Object({ file_key: t.String() }),
  getDevResourcesQuery: t.Object({ node_ids: t.Optional(t.String()) }),
  getDevResourcesResponse200: t.Object({
    dev_resources: t.Array(DevResourceSchema, { description: 'An array of dev resources.' }),
  }),
  getDevResourcesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getDevResourcesResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getDevResourcesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getDevResourcesResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getDevResourcesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getDevResourcesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  putDevResourcesBody: t.Object({
    dev_resources: t.Array(
      t.Object({
        id: t.String({ description: 'Unique identifier of the dev resource' }),
        name: t.Optional(t.String({ description: 'The name of the dev resource.' })),
        url: t.Optional(t.String({ description: 'The URL of the dev resource.' })),
      }),
      { description: 'An array of dev resources.' },
    ),
  }),
  putDevResourcesResponse200: t.Object({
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
  }),
  putDevResourcesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  putDevResourcesResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  putDevResourcesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  putDevResourcesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  putDevResourcesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  postDevResourcesBody: t.Object({
    dev_resources: t.Array(
      t.Object({
        name: t.String({ description: 'The name of the dev resource.' }),
        url: t.String({ description: 'The URL of the dev resource.' }),
        file_key: t.String({ description: 'The file key where the dev resource belongs.' }),
        node_id: t.String({ description: 'The target node to attach the dev resource to.' }),
      }),
      { description: 'An array of dev resources.' },
    ),
  }),
  postDevResourcesResponse200: t.Object({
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
  }),
  postDevResourcesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  postDevResourcesResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  postDevResourcesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  postDevResourcesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  postDevResourcesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  deleteDevResourceParams: t.Object({ file_key: t.String(), dev_resource_id: t.String() }),
  deleteDevResourceResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  deleteDevResourceResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  deleteDevResourceResponse404: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  deleteDevResourceResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  deleteDevResourceResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsComponentActionsParams: t.Object({ file_key: t.String() }),
  getLibraryAnalyticsComponentActionsQuery: t.Object({
    cursor: t.Optional(t.String()),
    group_by: t.UnionEnum(['component', 'team'], { default: undefined }),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
  }),
  getLibraryAnalyticsComponentActionsResponse200: t.Object({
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
  }),
  getLibraryAnalyticsComponentActionsResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsComponentActionsResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsComponentActionsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsComponentActionsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsComponentActionsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsComponentUsagesParams: t.Object({ file_key: t.String() }),
  getLibraryAnalyticsComponentUsagesQuery: t.Object({
    cursor: t.Optional(t.String()),
    group_by: t.UnionEnum(['component', 'file'], { default: undefined }),
  }),
  getLibraryAnalyticsComponentUsagesResponse200: t.Object({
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
  }),
  getLibraryAnalyticsComponentUsagesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsComponentUsagesResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsComponentUsagesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsComponentUsagesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsComponentUsagesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsStyleActionsParams: t.Object({ file_key: t.String() }),
  getLibraryAnalyticsStyleActionsQuery: t.Object({
    cursor: t.Optional(t.String()),
    group_by: t.UnionEnum(['style', 'team'], { default: undefined }),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
  }),
  getLibraryAnalyticsStyleActionsResponse200: t.Object({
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
  }),
  getLibraryAnalyticsStyleActionsResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsStyleActionsResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsStyleActionsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsStyleActionsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsStyleActionsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsStyleUsagesParams: t.Object({ file_key: t.String() }),
  getLibraryAnalyticsStyleUsagesQuery: t.Object({
    cursor: t.Optional(t.String()),
    group_by: t.UnionEnum(['style', 'file'], { default: undefined }),
  }),
  getLibraryAnalyticsStyleUsagesResponse200: t.Object({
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
  }),
  getLibraryAnalyticsStyleUsagesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsStyleUsagesResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsStyleUsagesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsStyleUsagesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsStyleUsagesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsVariableActionsParams: t.Object({ file_key: t.String() }),
  getLibraryAnalyticsVariableActionsQuery: t.Object({
    cursor: t.Optional(t.String()),
    group_by: t.UnionEnum(['variable', 'team'], { default: undefined }),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
  }),
  getLibraryAnalyticsVariableActionsResponse200: t.Object({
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
  }),
  getLibraryAnalyticsVariableActionsResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsVariableActionsResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsVariableActionsResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsVariableActionsResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsVariableActionsResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsVariableUsagesParams: t.Object({ file_key: t.String() }),
  getLibraryAnalyticsVariableUsagesQuery: t.Object({
    cursor: t.Optional(t.String()),
    group_by: t.UnionEnum(['variable', 'file'], { default: undefined }),
  }),
  getLibraryAnalyticsVariableUsagesResponse200: t.Object({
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
  }),
  getLibraryAnalyticsVariableUsagesResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsVariableUsagesResponse401: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(401, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsVariableUsagesResponse403: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(403, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsVariableUsagesResponse429: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getLibraryAnalyticsVariableUsagesResponse500: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(500, { description: 'Status code' }) }),
  ]),
  getOEmbedQuery: t.Object({
    url: t.String(),
    maxwidth: t.Optional(t.Integer({ maximum: 9007199254740991, default: 800 })),
    maxheight: t.Optional(t.Integer({ maximum: 9007199254740991, default: 450 })),
  }),
  getOEmbedResponse200: t.Object({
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
  }),
  getOEmbedResponse400: t.Intersect([
    ErrorResponsePayloadWithErrorBooleanSchema,
    t.Object({ status: t.Literal(400, { description: 'Status code' }) }),
  ]),
  getOEmbedResponse404: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(404, { description: 'Status code' }) }),
  ]),
  getOEmbedResponse429: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(429, { description: 'Status code' }) }),
  ]),
  getOEmbedResponse501: t.Intersect([
    ErrorResponsePayloadWithErrMessageSchema,
    t.Object({ status: t.Literal(501, { description: 'Status code' }) }),
  ]),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
