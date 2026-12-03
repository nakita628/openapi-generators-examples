import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivityLogSchema,
  AiUsageDailyRowSchema,
  CommentSchema,
  ComponentSchema,
  ComponentSetSchema,
  CreateTeamRequestSchema,
  DevResourceSchema,
  DeveloperLogSchema,
  DocumentNodeSchema,
  EmojiSchema,
  FolderSchema,
  FrameOffsetRegionSchema,
  FrameOffsetSchema,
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
  RegionSchema,
  ResponseCursorSchema,
  ResponsePaginationSchema,
  RoleSchema,
  StyleSchema,
  TeamSchema,
  UserSchema,
  VariableChangeSchema,
  VariableCollectionChangeSchema,
  VariableModeChangeSchema,
  VariableModeValueSchema,
  VectorSchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1FilesFileKey: t.procedure
    .input(
      type({
        file_key: 'string',
        'version?': 'string',
        'ids?': 'string',
        'depth?': 'number',
        'geometry?': 'string',
        'plugin_data?': 'string',
        'branch_data?': 'boolean',
      }),
    )
    .output(
      type({
        name: type('string').describe('The name of the file as it appears in the editor.'),
        role: RoleSchema.describe(
          'The role of the user making the API request in relation to the file.',
        ),
        lastModified: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the file was last modified.'),
        editorType: type("'figma' | 'figjam'").describe(
          'The type of editor associated with this file.',
        ),
        'thumbnailUrl?': type('string').describe('A URL to a thumbnail image of the file.'),
        version: type('string').describe(
          'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
        ),
        document: DocumentNodeSchema,
        components: type({ '[string]': ComponentSchema }).describe(
          'A mapping from component IDs to component metadata.',
        ),
        componentSets: type({ '[string]': ComponentSetSchema }).describe(
          'A mapping from component set IDs to component set metadata.',
        ),
        schemaVersion: type('number').describe(
          'The version of the file schema that this file uses.',
        ),
        styles: type({ '[string]': StyleSchema }).describe(
          'A mapping from style IDs to style metadata.',
        ),
        'linkAccess?': type('string').describe('The share permission level of the file link.'),
        'mainFileKey?': type('string').describe(
          'The key of the main file for this file. If present, this file is a component or component set.',
        ),
        'branches?': type(
          type({
            key: type('string').describe('The key of the branch.'),
            name: type('string').describe('The name of the branch.'),
            thumbnail_url: type('string').describe('A URL to a thumbnail image of the branch.'),
            last_modified: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The UTC ISO 8601 time at which the branch was last modified.'),
          }),
        )
          .array()
          .describe('A list of branches for this file.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyNodes: t.procedure
    .input(
      type({
        file_key: 'string',
        ids: 'string',
        'version?': 'string',
        'depth?': 'number',
        'geometry?': 'string',
        'plugin_data?': 'string',
      }),
    )
    .output(
      type({
        name: type('string').describe('The name of the file as it appears in the editor.'),
        role: RoleSchema.describe(
          'The role of the user making the API request in relation to the file.',
        ),
        lastModified: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the file was last modified.'),
        editorType: type("'figma' | 'figjam'").describe(
          'The type of editor associated with this file.',
        ),
        thumbnailUrl: type('string').describe('A URL to a thumbnail image of the file.'),
        version: type('string').describe(
          'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
        ),
        nodes: type({
          '[string]': type({
            document: NodeSchema,
            components: type({ '[string]': ComponentSchema }).describe(
              'A mapping from component IDs to component metadata.',
            ),
            componentSets: type({ '[string]': ComponentSetSchema }).describe(
              'A mapping from component set IDs to component set metadata.',
            ),
            schemaVersion: type('number').describe(
              'The version of the file schema that this file uses.',
            ),
            styles: type({ '[string]': StyleSchema }).describe(
              'A mapping from style IDs to style metadata.',
            ),
          }),
        }).describe('A mapping from node IDs to node metadata.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesFileKey: t.procedure
    .input(
      type({
        file_key: 'string',
        ids: 'string',
        'version?': 'string',
        'scale?': 'number >= 0.01 & number <= 4',
        'format?': "'jpg' | 'png' | 'svg' | 'pdf'",
        'svg_outline_text?': 'boolean',
        'svg_include_id?': 'boolean',
        'svg_include_node_id?': 'boolean',
        'svg_simplify_stroke?': 'boolean',
        'contents_only?': 'boolean',
        'use_absolute_bounds?': 'boolean',
      }),
    )
    .output(
      type({
        err: type('null').describe('For successful requests, this value is always `null`.'),
        images: type({
          '[string]': type('string.url | null').describe('A URL to the requested image.'),
        }).describe('A map from node IDs to URLs of the rendered images.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyImages: t.procedure
    .input(type({ file_key: 'string' }))
    .output(
      type({
        error: type('false').describe('For successful requests, this value is always `false`.'),
        status: type('200').describe('Status code'),
        meta: type({
          images: type({
            '[string]': type('string.url').describe('A URL to the requested image fill.'),
          }).describe('A map of image references to URLs of the image fills.'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyMeta: t.procedure
    .input(type({ file_key: 'string' }))
    .output(
      type({
        file: type({
          name: type('string').describe('The name of the file.'),
          'folder_name?': type('string').describe('The name of the project containing the file.'),
          last_touched_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The UTC ISO 8601 time at which the file content was last modified.'),
          creator: UserSchema.describe('The user who created the file.'),
          'last_touched_by?': UserSchema.describe('The user who last modified the file contents.'),
          'thumbnail_url?': type('string').describe('A URL to a thumbnail image of the file.'),
          editorType: type("'figma' | 'figjam' | 'slides' | 'buzz' | 'sites' | 'make'").describe(
            'The type of editor associated with this file.',
          ),
          'role?': RoleSchema.describe(
            'The role of the user making the API request in relation to the file.',
          ),
          'link_access?': LinkAccessSchema.describe(
            'Access policy for users who have the link to the file.',
          ),
          'url?': type('string').describe('The URL of the file.'),
          'version?': type('string').describe(
            'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          ),
        }).describe('The file metadata.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyDuplicate: t.procedure
    .input(
      type({
        file_key: 'string',
        folder_id: type('string').describe(
          'The ID of the folder to create the duplicated file in.',
        ),
      }),
    )
    .output(
      type({
        file_key: type('string').describe('The key of the newly created standalone file.'),
        name: type('string').describe('The name of the duplicated file.'),
        folder_id: type('string').describe('The ID of the folder containing the duplicated file.'),
        editor_type: type("'figma' | 'figjam' | 'slides' | 'buzz' | 'make'").describe(
          'The type of editor associated with the duplicated file.',
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the duplicated file was created.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Teams: t.procedure
    .input(CreateTeamRequestSchema)
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamId: t.procedure
    .input(type({ team_id: 'string' }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TeamsTeamIdInvites: t.procedure
    .input(
      type({
        team_id: 'string',
        emails: type('string.email[]')
          .and(type('1 <= unknown[] <= 99'))
          .describe('The email addresses to invite.'),
        role: type("'viewer' | 'editor' | 'admin'").describe(
          'The role to grant each invited member. Existing roles are never downgraded.',
        ),
      }),
    )
    .output(
      type({
        invites: type(
          type({
            email: type('string.email').describe('The normalized email address that was invited.'),
            role: type("'viewer' | 'editor' | 'admin'").describe(
              'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
            ),
          }),
        )
          .array()
          .describe(
            'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
          ),
        errors: type(
          type({
            email: type('string.email').describe(
              'The normalized email address that could not be invited.',
            ),
            error: type('string').describe('A human-readable explanation of the failure.'),
          }),
        )
          .array()
          .describe(
            'The email addresses that could not be invited. The other addresses in the request are still processed.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdProjects: t.procedure
    .input(type({ team_id: 'string' }))
    .output(
      type({
        name: type('string').describe("The team's name."),
        projects: type(ProjectSchema).array().describe('An array of projects.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMeta: t.procedure
    .input(type({ project_id: 'string' }))
    .output(
      type({
        id: type('string').describe('The unique identifier of the project.'),
        name: type('string').describe('The name of the project.'),
        thumbnail_url: type('string | null').describe(
          'A URL to a thumbnail image of the project. May be null if the project has no files.',
        ),
        file_count: type('number.integer').describe('The number of files in the project.'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the project was last updated.'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the project was created.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdFiles: t.procedure
    .input(type({ project_id: 'string', 'branch_data?': 'boolean' }))
    .output(
      type({
        name: type('string').describe("The project's name."),
        files: type(
          type({
            key: type('string').describe("The file's key."),
            name: type('string').describe("The file's name."),
            'thumbnail_url?': type('string').describe("The file's thumbnail URL."),
            last_modified: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The UTC ISO 8601 time at which the file was last modified.'),
          }),
        )
          .array()
          .describe('An array of files.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TeamsTeamIdFolders: t.procedure
    .input(
      type({
        team_id: 'string',
        name: type('string').describe('The name of the folder.'),
        sharing_audience_control: type(
          "'plan_view' | 'plan_edit' | 'invite_only' | 'workspace_view' | 'workspace_edit'",
        ).describe(
          'The audience that can access the folder. Workspace audiences require the specified team to belong to a workspace.',
        ),
      }),
    )
    .output(
      type(FolderSchema).and(
        type({
          sharing_audience_control: type(
            "'plan_view' | 'plan_edit' | 'invite_only' | 'workspace_view' | 'workspace_edit'",
          ).describe('The audience that can access the folder.'),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time at which the folder was created.'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyVersions: t.procedure
    .input(
      type({
        file_key: 'string',
        'page_size?': 'number <= 50',
        'before?': 'number',
        'after?': 'number',
      }),
    )
    .output(
      type({
        versions: type(VersionSchema).array().describe('An array of versions.'),
        pagination: ResponsePaginationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyComments: t.procedure
    .input(type({ file_key: 'string', 'as_md?': 'boolean' }))
    .output(type({ comments: type(CommentSchema).array().describe('An array of comments.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyComments: t.procedure
    .input(
      type({
        file_key: 'string',
        message: type('string').describe('The text contents of the comment to post.'),
        'comment_id?': type('string').describe(
          'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
        ),
        'client_meta?': type(type(type(VectorSchema).or(FrameOffsetSchema)).or(RegionSchema))
          .or(FrameOffsetRegionSchema)
          .describe('The position where to place the comment.'),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileKeyCommentsCommentId: t.procedure
    .input(type({ file_key: 'string', comment_id: 'string' }))
    .output(
      type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyCommentsCommentIdReactions: t.procedure
    .input(type({ file_key: 'string', comment_id: 'string', 'cursor?': 'string' }))
    .output(
      type({
        reactions: type(ReactionSchema).array().describe('An array of reactions.'),
        pagination: ResponsePaginationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyCommentsCommentIdReactions: t.procedure
    .input(type({ file_key: 'string', comment_id: 'string', emoji: EmojiSchema }))
    .output(
      type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileKeyCommentsCommentIdReactions: t.procedure
    .input(type({ file_key: 'string', comment_id: 'string', emoji: EmojiSchema }))
    .output(
      type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Me: t.procedure
    .output(
      type(UserSchema).and(
        type({
          email: type('string').describe(
            "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdComponents: t.procedure
    .input(
      type({ team_id: 'string', 'page_size?': 'number', 'after?': 'number', 'before?': 'number' }),
    )
    .output(
      type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({
          components: type(PublishedComponentSchema).array(),
          'cursor?': ResponseCursorSchema,
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyComponents: t.procedure
    .input(type({ file_key: 'string' }))
    .output(
      type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({ components: type(PublishedComponentSchema).array() }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ComponentsKey: t.procedure
    .input(type({ key: 'string' }))
    .output(
      type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: PublishedComponentSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdComponentSets: t.procedure
    .input(
      type({ team_id: 'string', 'page_size?': 'number', 'after?': 'number', 'before?': 'number' }),
    )
    .output(
      type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({
          component_sets: type(PublishedComponentSetSchema).array(),
          'cursor?': ResponseCursorSchema,
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyComponentSets: t.procedure
    .input(type({ file_key: 'string' }))
    .output(
      type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({ component_sets: type(PublishedComponentSetSchema).array() }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ComponentSetsKey: t.procedure
    .input(type({ key: 'string' }))
    .output(
      type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: PublishedComponentSetSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdStyles: t.procedure
    .input(
      type({ team_id: 'string', 'page_size?': 'number', 'after?': 'number', 'before?': 'number' }),
    )
    .output(
      type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({ styles: type(PublishedStyleSchema).array(), 'cursor?': ResponseCursorSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyStyles: t.procedure
    .input(type({ file_key: 'string' }))
    .output(
      type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({ styles: type(PublishedStyleSchema).array() }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StylesKey: t.procedure
    .input(type({ key: 'string' }))
    .output(
      type({
        status: type('200').describe('The status of the request.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: PublishedStyleSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ActivityLogs: t.procedure
    .input(
      type({
        'events?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
        'limit?': 'number',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(
      type({
        'status?': type('200').describe('The response status code.'),
        'error?': type('false').describe('For successful requests, this value is always `false`.'),
        'meta?': type({
          'activity_logs?': type(ActivityLogSchema)
            .array()
            .describe(
              'An array of activity logs sorted by timestamp in ascending order by default.',
            ),
          'cursor?': type('string').describe('Encodes the last event (the most recent event)'),
          'next_page?': type('boolean').describe('Whether there is a next page of events'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeveloperLogs: t.procedure
    .input(
      type({
        'token_type?': type("'plan_access_token' | 'developer_token' | 'oauth_token'").describe(
          'Filter by the type of token used for authentication.',
        ),
        'token?': type('string').describe(
          'Filter by token value(s). Multiple values can be separated by commas.',
        ),
        'token_name?': type('string').describe(
          'Filter by token name prefix(es). Multiple values can be separated by commas.',
        ),
        'user_email?': type('string').describe(
          'Filter by user email prefix(es). Multiple values can be separated by commas.',
        ),
        'ip_address?': type('string').describe(
          'Filter by IP address prefix(es). Multiple values can be separated by commas.',
        ),
        'event_source?': type("'rest_api' | 'mcp_server'").describe('Filter by event source.'),
        'date_range?': type("'last_24h' | 'last_7d' | 'last_30d'").describe(
          'Filter by date range.',
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of entries to return.',
        ),
        'cursor?': type('string').describe(
          'A cursor returned from a previous request, used for pagination.',
        ),
      }),
    )
    .output(
      type({
        status: type('200').describe('The response status code.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({
          items: type(DeveloperLogSchema)
            .array()
            .describe('An array of developer log entries sorted by timestamp in descending order.'),
          'cursor?': type('string | null').describe(
            'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
          ),
          has_more: type('boolean').describe(
            'Whether there are more results available after this page.',
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiUsageDaily: t.procedure
    .input(
      type({
        start_date: 'string',
        end_date: 'string',
        'user_email?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        rows: type(AiUsageDailyRowSchema)
          .array()
          .describe(
            'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
          ),
        next_cursor: type('string').describe(
          'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
        ),
        has_next_page: type('boolean').describe(
          'Whether there is a next page of results to fetch.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Payments: t.procedure
    .input(
      type({
        'plugin_payment_token?': 'string',
        'user_id?': 'string',
        'community_file_id?': 'string',
        'plugin_id?': 'string',
        'widget_id?': 'string',
      }),
    )
    .output(
      type({
        status: type('200').describe('The response status code.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: PaymentInformationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyVariablesLocal: t.procedure
    .input(type({ file_key: 'string' }))
    .output(
      type({
        status: type('200').describe('The response status code.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({
          variables: type({ '[string]': LocalVariableSchema }).describe(
            'A map of variable ids to variables',
          ),
          variableCollections: type({ '[string]': LocalVariableCollectionSchema }).describe(
            'A map of variable collection ids to variable collections',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyVariablesPublished: t.procedure
    .input(type({ file_key: 'string' }))
    .output(
      type({
        status: type('200').describe('The response status code.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({
          variables: type({ '[string]': PublishedVariableSchema }).describe(
            'A map of variable ids to variables',
          ),
          variableCollections: type({ '[string]': PublishedVariableCollectionSchema }).describe(
            'A map of variable collection ids to variable collections',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyVariables: t.procedure
    .input(
      type({
        file_key: 'string',
        'variableCollections?': type(VariableCollectionChangeSchema)
          .array()
          .describe('For creating, updating, and deleting variable collections.'),
        'variableModes?': type(VariableModeChangeSchema)
          .array()
          .describe('For creating, updating, and deleting modes within variable collections.'),
        'variables?': type(VariableChangeSchema)
          .array()
          .describe('For creating, updating, and deleting variables.'),
        'variableModeValues?': type(VariableModeValueSchema)
          .array()
          .describe('For setting a specific value, given a variable and a mode.'),
      }),
    )
    .output(
      type({
        status: type('200').describe('The response status code.'),
        error: type('false').describe('For successful requests, this value is always `false`.'),
        meta: type({
          tempIdToRealId: type({ '[string]': 'string' }).describe(
            'A map of temporary ids in the request to the real ids of the newly created objects',
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyDevResources: t.procedure
    .input(type({ file_key: 'string', 'node_ids?': 'string' }))
    .output(
      type({
        dev_resources: type(DevResourceSchema).array().describe('An array of dev resources.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DevResources: t.procedure
    .input(
      type({
        dev_resources: type(
          type({
            id: type('string').describe('Unique identifier of the dev resource'),
            'name?': type('string').describe('The name of the dev resource.'),
            'url?': type('string').describe('The URL of the dev resource.'),
          }),
        )
          .array()
          .describe('An array of dev resources.'),
      }),
    )
    .output(
      type({
        'links_updated?': type(DevResourceSchema).array().describe('An array of links updated.'),
        'errors?': type(
          type({
            'id?': type('string').describe('The id of the dev resource.'),
            error: type('string').describe('The error message.'),
          }),
        )
          .array()
          .describe('An array of errors.'),
        links_created: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevResources: t.procedure
    .input(
      type({
        dev_resources: type(
          type({
            name: type('string').describe('The name of the dev resource.'),
            url: type('string').describe('The URL of the dev resource.'),
            file_key: type('string').describe('The file key where the dev resource belongs.'),
            node_id: type('string').describe('The target node to attach the dev resource to.'),
          }),
        )
          .array()
          .describe('An array of dev resources.'),
      }),
    )
    .output(
      type({
        links_created: type(DevResourceSchema).array().describe('An array of links created.'),
        'errors?': type(
          type({
            'file_key?': type('string | null').describe('The file key.'),
            'node_id?': type('string | null').describe('The node id.'),
            error: type('string').describe('The error message.'),
          }),
        )
          .array()
          .describe('An array of errors.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileKeyDevResourcesDevResourceId: t.procedure
    .input(type({ file_key: 'string', dev_resource_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyComponentActions: t.procedure
    .input(
      type({
        file_key: 'string',
        'cursor?': 'string',
        group_by: "'component' | 'team'",
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    )
    .output(
      type({
        rows: type(type(LibraryAnalyticsComponentActionsByAssetSchema).array())
          .or(type(LibraryAnalyticsComponentActionsByTeamSchema).array())
          .describe('An array of analytics data.'),
        next_page: type('boolean').describe(
          'Whether there is a next page of data that can be fetched.',
        ),
        'cursor?': type('string').describe(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyComponentUsages: t.procedure
    .input(type({ file_key: 'string', 'cursor?': 'string', group_by: "'component' | 'file'" }))
    .output(
      type({
        rows: type(type(LibraryAnalyticsComponentUsagesByAssetSchema).array())
          .or(type(LibraryAnalyticsComponentUsagesByFileSchema).array())
          .describe('An array of analytics data.'),
        next_page: type('boolean').describe(
          'Whether there is a next page of data that can be fetched.',
        ),
        'cursor?': type('string').describe(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyStyleActions: t.procedure
    .input(
      type({
        file_key: 'string',
        'cursor?': 'string',
        group_by: "'style' | 'team'",
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    )
    .output(
      type({
        rows: type(type(LibraryAnalyticsStyleActionsByAssetSchema).array())
          .or(type(LibraryAnalyticsStyleActionsByTeamSchema).array())
          .describe('An array of analytics data.'),
        next_page: type('boolean').describe(
          'Whether there is a next page of data that can be fetched.',
        ),
        'cursor?': type('string').describe(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyStyleUsages: t.procedure
    .input(type({ file_key: 'string', 'cursor?': 'string', group_by: "'style' | 'file'" }))
    .output(
      type({
        rows: type(type(LibraryAnalyticsStyleUsagesByAssetSchema).array())
          .or(type(LibraryAnalyticsStyleUsagesByFileSchema).array())
          .describe('An array of analytics data.'),
        next_page: type('boolean').describe(
          'Whether there is a next page of data that can be fetched.',
        ),
        'cursor?': type('string').describe(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyVariableActions: t.procedure
    .input(
      type({
        file_key: 'string',
        'cursor?': 'string',
        group_by: "'variable' | 'team'",
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    )
    .output(
      type({
        rows: type(type(LibraryAnalyticsVariableActionsByAssetSchema).array())
          .or(type(LibraryAnalyticsVariableActionsByTeamSchema).array())
          .describe('An array of analytics data.'),
        next_page: type('boolean').describe(
          'Whether there is a next page of data that can be fetched.',
        ),
        'cursor?': type('string').describe(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyVariableUsages: t.procedure
    .input(type({ file_key: 'string', 'cursor?': 'string', group_by: "'variable' | 'file'" }))
    .output(
      type({
        rows: type(type(LibraryAnalyticsVariableUsagesByAssetSchema).array())
          .or(type(LibraryAnalyticsVariableUsagesByFileSchema).array())
          .describe('An array of analytics data.'),
        next_page: type('boolean').describe(
          'Whether there is a next page of data that can be fetched.',
        ),
        'cursor?': type('string').describe(
          'The cursor to use to fetch the next page of data. Not present if next_page is false.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Oembed: t.procedure
    .input(type({ url: 'string', 'maxwidth?': 'number.integer', 'maxheight?': 'number.integer' }))
    .output(
      type({
        version: type('string').describe('The oEmbed specification version. Always "1.0".'),
        type: type('string').describe('The oEmbed response type. Always "rich".'),
        title: type('string').describe('The title of the Figma file or published Make site.'),
        'key?': type('string').describe(
          'The key of the Figma file. Not present for published Makes',
        ),
        url: type('string').describe('The canonical URL of the resource.'),
        provider_name: type('string').describe(
          'The name of the content provider. Always "Figma" or "Make".',
        ),
        provider_url: type('string').describe(
          'The URL of the content provider\'s website. Always "https://www.figma.com".',
        ),
        cache_age: type('number.integer').describe(
          'Suggested cache lifetime for this response in seconds. Always 3600.',
        ),
        width: type('number.integer').describe('Width of the embed in pixels.'),
        height: type('number.integer').describe('Height of the embed in pixels.'),
        html: type('string').describe(
          'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
        ),
        'is_published_site?': type('boolean').describe(
          'Only present and "true" when the resource is a published Make.',
        ),
        'folder_name?': type('string').describe(
          'The name of the folder containing the file, if the file resides in a folder.',
        ),
        'thumbnail_url?': type('string').describe('URL of a thumbnail image for the file.'),
        'thumbnail_width?': type('number.integer').describe(
          'Width of the thumbnail image in pixels.',
        ),
        'thumbnail_height?': type('number.integer').describe(
          'Height of the thumbnail image in pixels.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
