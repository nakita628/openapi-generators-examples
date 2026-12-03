import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  VectorSchema,
  FrameOffsetSchema,
  RegionSchema,
  FrameOffsetRegionSchema,
  EmojiSchema,
  CreateFolderRequestSchema,
  VariableCollectionChangeSchema,
  VariableModeChangeSchema,
  VariableChangeSchema,
  VariableModeValueSchema,
  ErrorResponsePayloadWithErrorBooleanSchema,
  CreateTeamRequestSchema,
  InviteTeamMembersRequestSchema,
  GetFileResponseResponse,
  GetFileNodesResponseResponse,
  GetImagesResponseResponse,
  GetImageFillsResponseResponse,
  GetFileMetaResponseResponse,
  PostFileDuplicateResponseResponse,
  PostFileDuplicateErrorResponseResponse,
  GetTeamProjectsResponseResponse,
  GetProjectMetaResponseResponse,
  GetProjectFilesResponseResponse,
  CreateFolderResponseResponse,
  GetFileVersionsResponseResponse,
  GetCommentsResponseResponse,
  PostCommentResponseResponse,
  DeleteCommentResponseResponse,
  GetCommentReactionsResponseResponse,
  PostCommentReactionResponseResponse,
  DeleteCommentReactionResponseResponse,
  GetMeResponseResponse,
  GetTeamComponentsResponseResponse,
  GetFileComponentsResponseResponse,
  GetComponentResponseResponse,
  GetTeamComponentSetsResponseResponse,
  GetFileComponentSetsResponseResponse,
  GetComponentSetResponseResponse,
  GetTeamStylesResponseResponse,
  GetFileStylesResponseResponse,
  GetStyleResponseResponse,
  GetActivityLogsResponseResponse,
  PostDeveloperLogsResponseResponse,
  GetAiUsageDailyResponseResponse,
  GetPaymentsResponseResponse,
  GetLocalVariablesResponseResponse,
  GetPublishedVariablesResponseResponse,
  PostVariablesResponseResponse,
  GetDevResourcesResponseResponse,
  PostDevResourcesResponseResponse,
  PutDevResourcesResponseResponse,
  DeleteDevResourceResponseResponse,
  GetLibraryAnalyticsComponentActionsResponseResponse,
  GetLibraryAnalyticsComponentUsagesResponseResponse,
  GetLibraryAnalyticsStyleActionsResponseResponse,
  GetLibraryAnalyticsStyleUsagesResponseResponse,
  GetLibraryAnalyticsVariableActionsResponseResponse,
  GetLibraryAnalyticsVariableUsagesResponseResponse,
  GetOEmbedResponseResponse,
  BadRequestErrorResponseWithErrMessageResponse,
  BadRequestErrorResponseWithErrorBooleanResponse,
  UnauthorizedErrorResponseWithErrorBooleanResponse,
  UnauthorizedErrorResponseWithErrMessageResponse,
  ForbiddenErrorResponseWithErrMessageResponse,
  ForbiddenErrorResponseWithErrorBooleanResponse,
  NotFoundErrorResponseWithErrMessageResponse,
  NotFoundErrorResponseWithErrorBooleanResponse,
  TooManyRequestsErrorResponseWithErrMessageResponse,
  TooManyRequestsErrorResponseWithErrorBooleanResponse,
  NotImplementedErrorResponseWithErrMessageResponse,
  InternalServerErrorResponseWithErrMessageResponse,
  InternalServerErrorResponseWithErrorBooleanResponse,
  TeamResponseResponse,
  InviteTeamMembersResponseResponse,
  PostTeamInvitesErrorResponseResponse,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/files/:file_key',
    describeRoute({
      tags: ['Files'],
      summary: 'Get file JSON',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['file_content:read', 'files:read'] },
      ],
      description:
        'Returns the document identified by `file_key` as a JSON object. The file key can be parsed from any Figma file url: `https://www.figma.com/file/{file_key}/{title}`.\n\nThe `document` property contains a node of type `DOCUMENT`.\n\nThe `components` property contains a mapping from node IDs to component metadata. This is to help you determine which components each instance comes from.',
      operationId: 'getFile',
      responses: {
        '200': GetFileResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'query',
      v.object({
        version: v.optional(v.string()),
        ids: v.optional(v.string()),
        depth: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        geometry: v.optional(v.string()),
        plugin_data: v.optional(v.string()),
        branch_data: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/nodes',
    describeRoute({
      tags: ['Files'],
      summary: 'Get file JSON for specific nodes',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['file_content:read', 'files:read'] },
      ],
      description:
        'Returns the nodes referenced to by `ids` as a JSON object. The nodes are retrieved from the Figma file referenced to by `file_key`.\n\nThe node ID and file key can be parsed from any Figma node url: `https://www.figma.com/file/{file_key}/{title}?node-id={id}`\n\nThe `name`, `lastModified`, `thumbnailUrl`, `editorType`, and `version` attributes are all metadata of the specified file.\n\nThe `linkAccess` field describes the file link share permission level. There are 5 types of permissions a shared link can have: `"inherit"`, `"view"`, `"edit"`, `"org_view"`, and `"org_edit"`. `"inherit"` is the default permission applied to files created in a team project, and will inherit the project\'s permissions. `"org_view"` and `"org_edit"` restrict the link to org users.\n\nThe `document` attribute contains a Node of type `DOCUMENT`.\n\nThe `components` key contains a mapping from node IDs to component metadata. This is to help you determine which components each instance comes from.\n\nBy default, no vector data is returned. To return vector data, pass the geometry=paths parameter to the endpoint.\nEach node can also inherit properties from applicable styles. The styles key contains a mapping from style IDs to style metadata.\n\nImportant: the nodes map may contain values that are `null`. This may be due to the node id not existing within the specified file.',
      operationId: 'getFileNodes',
      responses: {
        '200': GetFileNodesResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'query',
      v.object({
        ids: v.string(),
        version: v.optional(v.string()),
        depth: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        geometry: v.optional(v.string()),
        plugin_data: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/:file_key',
    describeRoute({
      tags: ['Files'],
      summary: 'Render images of file nodes',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['file_content:read', 'files:read'] },
      ],
      description:
        'Renders images from a file.\n\nIf no error occurs, `"images"` will be populated with a map from node IDs to URLs of the rendered images, and `"status"` will be omitted. The image assets will expire after 30 days. Images up to 32 megapixels can be exported. Any images that are larger will be scaled down.\n\nImportant: the image map may contain values that are `null`. This indicates that rendering of that specific node has failed. This may be due to the node id not existing, or other reasons such has the node having no renderable components. It is guaranteed that any node that was requested for rendering will be represented in this map whether or not the render succeeded.\n\nTo render multiple images from the same file, use the `ids` query parameter to specify multiple node ids.\n\n```\nGET /v1/images/:key?ids=1:2,1:3,1:4\n```\n',
      operationId: 'getImages',
      responses: {
        '200': GetImagesResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'query',
      v.object({
        ids: v.string(),
        version: v.optional(v.string()),
        scale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0.01, maximum: 4 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0.01),
            v.maxValue(4),
          ),
        ),
        format: v.optional(v.picklist(['jpg', 'png', 'svg', 'pdf']), 'png'),
        svg_outline_text: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
        svg_include_id: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        svg_include_node_id: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        svg_simplify_stroke: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
        contents_only: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
        use_absolute_bounds: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/images',
    describeRoute({
      tags: ['Files'],
      summary: 'Get image fills',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['file_content:read', 'files:read'] },
      ],
      description:
        'Returns download links for all images present in image fills in a document. Image fills are how Figma represents any user supplied images. When you drag an image into Figma, we create a rectangle with a single fill that represents the image, and the user is able to transform the rectangle (and properties on the fill) as they wish.\n\nThis endpoint returns a mapping from image references to the URLs at which the images may be download. Image URLs will expire after no more than 14 days. Image references are located in the output of the GET files endpoint under the `imageRef` attribute in a `Paint`.',
      operationId: 'getImageFills',
      responses: {
        '200': GetImageFillsResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/meta',
    describeRoute({
      tags: ['Files'],
      summary: 'Get file metadata',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['file_metadata:read', 'files:read'] },
      ],
      description: 'Get file metadata',
      operationId: 'getFileMeta',
      responses: {
        '200': GetFileMetaResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/duplicate',
    describeRoute({
      tags: ['Files'],
      summary: 'Duplicate a file',
      security: [{ OAuth2: ['file_duplicate:write'] }],
      description:
        "Duplicates a main file or branch into the specified folder as a new standalone file. The source file and destination folder must belong to the Enterprise plan associated with the private OAuth app. The authenticated user must be able to export the source file, edit the destination folder, and create files of the source editor type.\n\nThe copy uses the source's latest saved checkpoint and may not include recent unsaved changes. This endpoint is available only to Enterprise plans.",
      operationId: 'postFileDuplicate',
      responses: {
        '200': PostFileDuplicateResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': PostFileDuplicateErrorResponseResponse,
        '403': PostFileDuplicateErrorResponseResponse,
        '404': PostFileDuplicateErrorResponseResponse,
        '429': PostFileDuplicateErrorResponseResponse,
        '500': PostFileDuplicateErrorResponseResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'json',
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.description('The ID of the folder to create the duplicated file in.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams',
    describeRoute({
      tags: ['Teams'],
      summary: 'Create a team',
      security: [{ OAuth2: ['teams:write'] }],
      description:
        "Creates a team in the Enterprise plan associated with a private OAuth app. The app uses the authenticated user's permissions, and that user becomes the team owner. The request is subject to the same team-creation controls and permissions as team creation in Figma.",
      operationId: 'postTeam',
      responses: {
        '200': TeamResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '401': UnauthorizedErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('json', CreateTeamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id',
    describeRoute({
      tags: ['Teams'],
      summary: 'Get a team',
      security: [{ PlanAccessToken: [] }, { OAuth2: ['teams:read'] }],
      description:
        'Returns metadata for a team the caller can access. Private OAuth apps can use this endpoint for Professional, Organization, and Enterprise plans. Plan access tokens can use it for Organization and Enterprise plans.',
      operationId: 'getTeam',
      responses: {
        '200': TeamResponseResponse,
        '401': UnauthorizedErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ team_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:team_id/invites',
    describeRoute({
      tags: ['Teams'],
      summary: 'Invite users to a team',
      security: [{ OAuth2: ['team_members:write'] }],
      description:
        'Invites users to a team with the requested role. This endpoint is available only to private OAuth apps associated with an Enterprise plan, and the team must belong to that plan. The authenticated user must be allowed to grant the requested role on the team.\n\nEach email address is processed independently. Per-address failures are returned in `errors` with HTTP 200, even if `invites` is empty. Always check `errors` to determine which addresses could not be invited.\n\nExisting team members keep their current role when it is higher than the requested role.',
      operationId: 'postTeamInvites',
      responses: {
        '200': InviteTeamMembersResponseResponse,
        '400': {
          description: 'Bad request. The response may be JSON or HTML.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ErrorResponsePayloadWithErrorBooleanSchema,
                  v.partial(v.object({ status: v.literal(400) })),
                ]),
              ),
            },
            'text/html': { schema: resolver(v.string()) },
          },
        },
        '401': PostTeamInvitesErrorResponseResponse,
        '403': PostTeamInvitesErrorResponseResponse,
        '404': PostTeamInvitesErrorResponseResponse,
        '413': {
          description: 'Request body too large.',
          content: { 'text/html': { schema: resolver(v.string()) } },
        },
        '429': PostTeamInvitesErrorResponseResponse,
        '500': PostTeamInvitesErrorResponseResponse,
      },
    }),
    validator('param', v.object({ team_id: v.string() })),
    validator('json', InviteTeamMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id/projects',
    describeRoute({
      tags: ['Projects'],
      summary: '[Deprecated] Get projects in a team',
      deprecated: true,
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['projects:read', 'files:read'] },
      ],
      description:
        'Deprecated in favor of [Get top-level folders in a team](https://developers.figma.com/docs/rest-api/folders-endpoints/). You can use this endpoint to get a list of the top-level Projects (now called "folders") within the specified team. This will only return projects visible to the authenticated user or owner of the developer token. Note: it is not currently possible to programmatically obtain the team id of a user just from a token. To obtain a team id, navigate to a team page of a team you are a part of. The team id will be present in the URL after the word team and before your team name.',
      operationId: 'getTeamProjects',
      responses: {
        '200': GetTeamProjectsResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ team_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/meta',
    describeRoute({
      tags: ['Projects'],
      summary: '[Deprecated] Get project metadata',
      deprecated: true,
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['project_metadata:read'] },
      ],
      description:
        'Deprecated in favor of [Get folder metadata](https://developers.figma.com/docs/rest-api/folders-endpoints/). Get metadata for a project (now called a "folder").',
      operationId: 'getProjectMeta',
      responses: {
        '200': GetProjectMetaResponseResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/files',
    describeRoute({
      tags: ['Projects'],
      summary: '[Deprecated] Get files in a project',
      deprecated: true,
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['projects:read', 'files:read'] },
      ],
      description:
        'Deprecated in favor of [Get files in a folder](https://developers.figma.com/docs/rest-api/folders-endpoints/). Get a list of all the Files within the specified project (now called a "folder").',
      operationId: 'getProjectFiles',
      responses: {
        '200': GetProjectFilesResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ project_id: v.string() })),
    validator(
      'query',
      v.object({
        branch_data: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:team_id/folders',
    describeRoute({
      tags: ['Folders'],
      summary: 'Create a folder',
      security: [{ OAuth2: ['folders:write'] }],
      description:
        'Creates a top-level folder in a team. The team must belong to the Enterprise plan associated with the private OAuth app, and the authenticated user must be allowed to create a folder in the team.',
      operationId: 'postTeamFolder',
      responses: {
        '200': CreateFolderResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '401': UnauthorizedErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ team_id: v.string() })),
    validator('json', CreateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/versions',
    describeRoute({
      tags: ['Files'],
      summary: 'Get versions of a file',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['file_versions:read', 'files:read'] },
      ],
      description:
        'This endpoint fetches the version history of a file, allowing you to see the progression of a file over time. You can then use this information to render a specific version of the file, via another endpoint.',
      operationId: 'getFileVersions',
      responses: {
        '200': GetFileVersionsResponseResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.maxValue(50),
          ),
          before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          after: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/comments',
    describeRoute({
      tags: ['Comments'],
      summary: 'Get comments in a file',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['file_comments:read', 'files:read'] },
      ],
      description: 'Gets a list of comments left on the file.',
      operationId: 'getComments',
      responses: {
        '200': GetCommentsResponseResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          as_md: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/comments',
    describeRoute({
      tags: ['Comments'],
      summary: 'Add a comment to a file',
      security: [{ PersonalAccessToken: [] }, { OAuth2: ['file_comments:write'] }],
      description: 'Posts a new comment on the file.',
      operationId: 'postComment',
      responses: {
        '200': PostCommentResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'json',
      v.object({
        message: v.pipe(v.string(), v.description('The text contents of the comment to post.')),
        comment_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
            ),
          ),
        ),
        client_meta: v.optional(
          v.pipe(
            v.union([VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema]),
            v.description('The position where to place the comment.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id',
    describeRoute({
      tags: ['Comments'],
      summary: 'Delete a comment',
      security: [{ PersonalAccessToken: [] }, { OAuth2: ['file_comments:write'] }],
      description:
        'Deletes a specific comment. Only the person who made the comment is allowed to delete it.',
      operationId: 'deleteComment',
      responses: {
        '200': DeleteCommentResponseResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string(), comment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    describeRoute({
      tags: ['Comment Reactions'],
      summary: 'Get reactions for a comment',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['file_comments:read', 'files:read'] },
      ],
      description: 'Gets a paginated list of reactions left on the comment.',
      operationId: 'getCommentReactions',
      responses: {
        '200': GetCommentReactionsResponseResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string(), comment_id: v.string() })),
    validator('query', v.partial(v.object({ cursor: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    describeRoute({
      tags: ['Comment Reactions'],
      summary: 'Add a reaction to a comment',
      security: [{ PersonalAccessToken: [] }, { OAuth2: ['file_comments:write'] }],
      description: 'Posts a new comment reaction on a file comment.',
      operationId: 'postCommentReaction',
      responses: {
        '200': PostCommentReactionResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string(), comment_id: v.string() })),
    validator('json', v.object({ emoji: EmojiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    describeRoute({
      tags: ['Comment Reactions'],
      summary: 'Delete a reaction',
      security: [{ PersonalAccessToken: [] }, { OAuth2: ['file_comments:write'] }],
      description:
        'Deletes a specific comment reaction. Only the person who made the reaction is allowed to delete it.',
      operationId: 'deleteCommentReaction',
      responses: {
        '200': DeleteCommentReactionResponseResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string(), comment_id: v.string() })),
    validator('query', v.object({ emoji: EmojiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me',
    describeRoute({
      tags: ['Users'],
      summary: 'Get current user',
      security: [{ PersonalAccessToken: [] }, { OAuth2: ['current_user:read', 'files:read'] }],
      description: 'Returns the user information for the currently authenticated user.',
      operationId: 'getMe',
      responses: {
        '200': GetMeResponseResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id/components',
    describeRoute({
      tags: ['Components'],
      summary: 'Get team components',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['team_library_content:read', 'files:read'] },
      ],
      description: 'Get a paginated list of published components within a team library.',
      operationId: 'getTeamComponents',
      responses: {
        '200': GetTeamComponentsResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ team_id: v.string() })),
    validator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/components',
    describeRoute({
      tags: ['Components'],
      summary: 'Get file components',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['library_content:read', 'files:read'] },
      ],
      description: 'Get a list of published components within a file library.',
      operationId: 'getFileComponents',
      responses: {
        '200': GetFileComponentsResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/components/:key',
    describeRoute({
      tags: ['Components'],
      summary: 'Get component',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['library_assets:read', 'files:read'] },
      ],
      description: 'Get metadata on a component by key.',
      operationId: 'getComponent',
      responses: {
        '200': GetComponentResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id/component_sets',
    describeRoute({
      tags: ['Component Sets'],
      summary: 'Get team component sets',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['team_library_content:read', 'files:read'] },
      ],
      description: 'Get a paginated list of published component sets within a team library.',
      operationId: 'getTeamComponentSets',
      responses: {
        '200': GetTeamComponentSetsResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ team_id: v.string() })),
    validator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/component_sets',
    describeRoute({
      tags: ['Component Sets'],
      summary: 'Get file component sets',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['library_content:read', 'files:read'] },
      ],
      description: 'Get a list of published component sets within a file library.',
      operationId: 'getFileComponentSets',
      responses: {
        '200': GetFileComponentSetsResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/component_sets/:key',
    describeRoute({
      tags: ['Component Sets'],
      summary: 'Get component set',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['library_assets:read', 'files:read'] },
      ],
      description: 'Get metadata on a published component set by key.',
      operationId: 'getComponentSet',
      responses: {
        '200': GetComponentSetResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id/styles',
    describeRoute({
      tags: ['Styles'],
      summary: 'Get team styles',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['team_library_content:read', 'files:read'] },
      ],
      description: 'Get a paginated list of published styles within a team library.',
      operationId: 'getTeamStyles',
      responses: {
        '200': GetTeamStylesResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ team_id: v.string() })),
    validator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/styles',
    describeRoute({
      tags: ['Styles'],
      summary: 'Get file styles',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['library_content:read', 'files:read'] },
      ],
      description: 'Get a list of published styles within a file library.',
      operationId: 'getFileStyles',
      responses: {
        '200': GetFileStylesResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/styles/:key',
    describeRoute({
      tags: ['Styles'],
      summary: 'Get style',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['library_assets:read', 'files:read'] },
      ],
      description: 'Get metadata on a style by key.',
      operationId: 'getStyle',
      responses: {
        '200': GetStyleResponseResponse,
        '400': BadRequestErrorResponseWithErrMessageResponse,
        '403': ForbiddenErrorResponseWithErrMessageResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '500': InternalServerErrorResponseWithErrMessageResponse,
      },
    }),
    validator('param', v.object({ key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/activity_logs',
    describeRoute({
      tags: ['Activity Logs'],
      summary: 'Get activity logs',
      security: [{ PlanAccessToken: [] }, { OrgOAuth2: ['org:activity_log_read'] }],
      description: 'Returns a list of activity log events',
      operationId: 'getActivityLogs',
      responses: {
        '200': GetActivityLogsResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator(
      'query',
      v.object({
        events: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/developer_logs',
    describeRoute({
      tags: ['Developer Logs'],
      summary: 'Get developer logs',
      security: [{ PlanAccessToken: [] }],
      description:
        'Returns a list of developer log entries for REST API and MCP server requests made within the organization. This endpoint requires a plan access token with the `org:developer_log_read` scope.',
      operationId: 'getDeveloperLogs',
      responses: {
        '200': PostDeveloperLogsResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator(
      'json',
      v.object({
        token_type: v.optional(
          v.pipe(
            v.picklist(['plan_access_token', 'developer_token', 'oauth_token']),
            v.description('Filter by the type of token used for authentication.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter by token value(s). Multiple values can be separated by commas.'),
          ),
        ),
        token_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter by token name prefix(es). Multiple values can be separated by commas.',
            ),
          ),
        ),
        user_email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter by user email prefix(es). Multiple values can be separated by commas.',
            ),
          ),
        ),
        ip_address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter by IP address prefix(es). Multiple values can be separated by commas.',
            ),
          ),
        ),
        event_source: v.optional(
          v.pipe(v.picklist(['rest_api', 'mcp_server']), v.description('Filter by event source.')),
        ),
        date_range: v.pipe(
          v.optional(v.picklist(['last_24h', 'last_7d', 'last_30d']), 'last_30d'),
          v.description('Filter by date range.'),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
          v.description('Maximum number of entries to return.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description('A cursor returned from a previous request, used for pagination.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai_usage/daily',
    describeRoute({
      tags: ['AI Usage'],
      summary: 'Get daily AI credit usage',
      security: [{ PlanAccessToken: [] }],
      description:
        'Returns per-user, per-day AI credit usage for the plan associated with the calling token. This endpoint requires a plan access token with the `org:ai_metering_usage_read` scope.',
      operationId: 'getAiUsageDaily',
      responses: {
        '200': GetAiUsageDailyResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator(
      'query',
      v.object({
        start_date: v.string(),
        end_date: v.string(),
        user_email: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments',
    describeRoute({
      tags: ['Payments'],
      summary: 'Get payments',
      security: [{ PersonalAccessToken: [] }],
      description:
        "There are two methods to query for a user's payment information on a plugin, widget, or Community file. The first method, using plugin payment tokens, is typically used when making queries from a plugin's or widget's code. The second method, providing a user ID and resource ID, is typically used when making queries from anywhere else.\n\nNote that you can only query for resources that you own. In most cases, this means that you can only query resources that you originally created.",
      operationId: 'getPayments',
      responses: {
        '200': GetPaymentsResponseResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          plugin_payment_token: v.string(),
          user_id: v.string(),
          community_file_id: v.string(),
          plugin_id: v.string(),
          widget_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/variables/local',
    describeRoute({
      tags: ['Variables'],
      summary: 'Get local variables',
      security: [{ PersonalAccessToken: [] }, { OAuth2: ['file_variables:read'] }],
      description:
        '**This API is available to full members of Enterprise orgs.**\n\nThe `GET /v1/files/:file_key/variables/local` endpoint lets you enumerate local variables created in the file and remote variables used in the file. Remote variables are referenced by their `subscribed_id`.\n\nAs a part of the Variables related API additions, the `GET /v1/files/:file_key` endpoint now returns a `boundVariables` property, containing the `variableId` of the bound variable. The `GET /v1/files/:file_key/variables/local` endpoint can be used to get the full variable or variable collection object.\n\nNote that `GET /v1/files/:file_key/variables/published` does not return modes. Instead, you will need to use the `GET /v1/files/:file_key/variables/local` endpoint, in the same file, to examine the mode values.\n        ',
      operationId: 'getLocalVariables',
      responses: {
        '200': GetLocalVariablesResponseResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/variables/published',
    describeRoute({
      tags: ['Variables'],
      summary: 'Get published variables',
      security: [{ PersonalAccessToken: [] }, { OAuth2: ['file_variables:read'] }],
      description:
        '**This API is available to full members of Enterprise orgs.**\n\nThe `GET /v1/files/:file_key/variables/published` endpoint returns the variables that are published from the given file.\n\nThe response for this endpoint contains some key differences compared to the `GET /v1/files/:file_key/variables/local` endpoint:\n\n- Each variable and variable collection contains a `subscribed_id`.\n- Modes are omitted for published variable collections\n\nPublished variables have two ids: an id that is assigned in the file where it is created (`id`), and an id that is used by subscribing files (`subscribed_id`). The `id` and `key` are stable over the lifetime of the variable. The `subscribed_id` changes every time the variable is modified and published. The same is true for variable collections.\n\nThe `updatedAt` fields are ISO 8601 timestamps that indicate the last time that a change to a variable was published. For variable collections, this timestamp will change any time a variable in the collection is changed.',
      operationId: 'getPublishedVariables',
      responses: {
        '200': GetPublishedVariablesResponseResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/variables',
    describeRoute({
      tags: ['Variables'],
      summary: 'Create/modify/delete variables',
      security: [{ PersonalAccessToken: [] }, { OAuth2: ['file_variables:write'] }],
      description:
        '**This API is available to full members of Enterprise orgs with Editor seats.**\n\nThe `POST /v1/files/:file_key/variables` endpoint lets you bulk create, update, and delete variables and variable collections.\n\nThe request body supports the following 4 top-level arrays. Changes from these arrays will be applied in the below order, and within each array, by array order.\n\n- **variableCollections**: For creating, updating, and deleting variable collections\n- **variableModes**: For creating, updating, and deleting modes within variable collections\n  - Each collection can have a maximum of 40 modes\n  - Mode names cannot be longer than 40 characters\n- **variables**: For creating, updating, and deleting variables\n  - Each collection can have a maximum of 5000 variables\n  - Variable names must be unique within a collection and cannot contain certain special characters such as `.{}`\n- **variableModeValues**: For setting a variable value under a specific mode.\n  - When setting aliases, a variable cannot be aliased to itself or form an alias cycle\n  - Color variables can use a composed color value with `color` and `opacity` fields. At least one field must be a variable alias.\n\nTemporary ids can be used to reference an object later in the same POST request body. They can be used at create time in the `id` property of variable collections, modes, variables, and in the `initialModeId` property of variable collections. They are scoped to a single request body, and must be unique within the body. The mapping of temporary ids to real ids is returned in the response.\n\nThis endpoint has the following key behaviors:\n\n- The request body must be 4MB or less.\n- Must include an `action` property for collections, modes, and variables to tell the API whether to create, update, or delete the object.\n- When creating a collection, mode, or variable, you can include a temporary `id` that can be referenced in dependent objects in the same request. For example, you can create a new collection with the id `"my_new_collection"`. You can then set `variableCollectionId` to `"my_new_collection"` in new modes or variables. Temporary ids must be unique in the request body.\n- New collections always come with one mode. You can reference this mode by setting `initialModeId` to a temporary id in the request body. This is useful if you want to set values for variables in the mode in the `variableModeValues` array.\n  - The `tempIdToRealId` array returns a mapping of the temporary ids in the request, to the real ids of the newly created objects.\n- When adding new modes or variables, default variable values will be applied, consistent with what happens in the UI.\n- Everything to be created, updated, and deleted in the request body is treated as one atomic operation. If there is any validation failure, you will get a 400 status code response, and no changes will be persisted.\n- You will not be able to update remote variables or variable collections. You can only update variables in the file where they were originally created.',
      operationId: 'postVariables',
      responses: {
        '200': PostVariablesResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.looseObject({
            variableCollections: v.pipe(
              v.array(VariableCollectionChangeSchema),
              v.description('For creating, updating, and deleting variable collections.'),
            ),
            variableModes: v.pipe(
              v.array(VariableModeChangeSchema),
              v.description(
                'For creating, updating, and deleting modes within variable collections.',
              ),
            ),
            variables: v.pipe(
              v.array(VariableChangeSchema),
              v.description('For creating, updating, and deleting variables.'),
            ),
            variableModeValues: v.pipe(
              v.array(VariableModeValueSchema),
              v.description('For setting a specific value, given a variable and a mode.'),
            ),
          }),
        ),
        v.check((input) => Object.keys(input).length >= 1),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/dev_resources',
    describeRoute({
      tags: ['Dev Resources'],
      summary: 'Get dev resources',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['file_dev_resources:read'] },
      ],
      description: 'Get dev resources in a file',
      operationId: 'getDevResources',
      responses: {
        '200': GetDevResourcesResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator('query', v.partial(v.object({ node_ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/dev_resources',
    describeRoute({
      tags: ['Dev Resources'],
      summary: 'Update dev resources',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['file_dev_resources:write'] },
      ],
      description:
        'Bulk update dev resources across multiple files.\n\nIds for dev resources that are successfully updated will show up in the `links_updated` array in the response.\n\nIf there are any dev resources that cannot be updated, you may still get a 200 response. These resources will show up in the `errors` array.',
      operationId: 'putDevResources',
      responses: {
        '200': PutDevResourcesResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator(
      'json',
      v.object({
        dev_resources: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('Unique identifier of the dev resource')),
              name: v.optional(v.pipe(v.string(), v.description('The name of the dev resource.'))),
              url: v.optional(v.pipe(v.string(), v.description('The URL of the dev resource.'))),
            }),
          ),
          v.description('An array of dev resources.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dev_resources',
    describeRoute({
      tags: ['Dev Resources'],
      summary: 'Create dev resources',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['file_dev_resources:write'] },
      ],
      description:
        'Bulk create dev resources across multiple files.\nDev resources that are successfully created will show up in the links_created array in the response.\n\nIf there are any dev resources that cannot be created, you may still get a 200 response. These resources will show up in the errors array. Some reasons a dev resource cannot be created include:\n\n- Resource points to a `file_key` that cannot be found.\n- The node already has the maximum of 10 dev resources.\n- Another dev resource for the node has the same url.',
      operationId: 'postDevResources',
      responses: {
        '200': PostDevResourcesResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator(
      'json',
      v.object({
        dev_resources: v.pipe(
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the dev resource.')),
              url: v.pipe(v.string(), v.description('The URL of the dev resource.')),
              file_key: v.pipe(
                v.string(),
                v.description('The file key where the dev resource belongs.'),
              ),
              node_id: v.pipe(
                v.string(),
                v.description('The target node to attach the dev resource to.'),
              ),
            }),
          ),
          v.description('An array of dev resources.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/dev_resources/:dev_resource_id',
    describeRoute({
      tags: ['Dev Resources'],
      summary: 'Delete dev resource',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['file_dev_resources:write'] },
      ],
      description: 'Delete a dev resource from a file',
      operationId: 'deleteDevResource',
      responses: {
        '200': DeleteDevResourceResponseResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '404': NotFoundErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string(), dev_resource_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/actions',
    describeRoute({
      tags: ['Library Analytics'],
      summary: 'Get library analytics component action data.',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['library_analytics:read'] },
      ],
      description:
        'Returns a list of library analytics component actions data broken down by the requested dimension.',
      operationId: 'getLibraryAnalyticsComponentActions',
      responses: {
        '200': GetLibraryAnalyticsComponentActionsResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        group_by: v.picklist(['component', 'team']),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/usages',
    describeRoute({
      tags: ['Library Analytics'],
      summary: 'Get library analytics component usage data.',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['library_analytics:read'] },
      ],
      description:
        'Returns a list of library analytics component usage data broken down by the requested dimension.',
      operationId: 'getLibraryAnalyticsComponentUsages',
      responses: {
        '200': GetLibraryAnalyticsComponentUsagesResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'query',
      v.object({ cursor: v.optional(v.string()), group_by: v.picklist(['component', 'file']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/actions',
    describeRoute({
      tags: ['Library Analytics'],
      summary: 'Get library analytics style action data.',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['library_analytics:read'] },
      ],
      description:
        'Returns a list of library analytics style actions data broken down by the requested dimension.',
      operationId: 'getLibraryAnalyticsStyleActions',
      responses: {
        '200': GetLibraryAnalyticsStyleActionsResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        group_by: v.picklist(['style', 'team']),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/usages',
    describeRoute({
      tags: ['Library Analytics'],
      summary: 'Get library analytics style usage data.',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['library_analytics:read'] },
      ],
      description:
        'Returns a list of library analytics style usage data broken down by the requested dimension.',
      operationId: 'getLibraryAnalyticsStyleUsages',
      responses: {
        '200': GetLibraryAnalyticsStyleUsagesResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'query',
      v.object({ cursor: v.optional(v.string()), group_by: v.picklist(['style', 'file']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/actions',
    describeRoute({
      tags: ['Library Analytics'],
      summary: 'Get library analytics variable action data.',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['library_analytics:read'] },
      ],
      description:
        'Returns a list of library analytics variable actions data broken down by the requested dimension.',
      operationId: 'getLibraryAnalyticsVariableActions',
      responses: {
        '200': GetLibraryAnalyticsVariableActionsResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        group_by: v.picklist(['variable', 'team']),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/usages',
    describeRoute({
      tags: ['Library Analytics'],
      summary: 'Get library analytics variable usage data.',
      security: [
        { PersonalAccessToken: [] },
        { PlanAccessToken: [] },
        { OAuth2: ['library_analytics:read'] },
      ],
      description:
        'Returns a list of library analytics variable usage data broken down by the requested dimension.',
      operationId: 'getLibraryAnalyticsVariableUsages',
      responses: {
        '200': GetLibraryAnalyticsVariableUsagesResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '401': UnauthorizedErrorResponseWithErrorBooleanResponse,
        '403': ForbiddenErrorResponseWithErrorBooleanResponse,
        '429': TooManyRequestsErrorResponseWithErrorBooleanResponse,
        '500': InternalServerErrorResponseWithErrorBooleanResponse,
      },
    }),
    validator('param', v.object({ file_key: v.string() })),
    validator(
      'query',
      v.object({ cursor: v.optional(v.string()), group_by: v.picklist(['variable', 'file']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/oembed',
    describeRoute({
      tags: ['oEmbed'],
      summary: 'Get oEmbed data',
      description:
        'Returns oEmbed data for a Figma file or published Make site URL, following the [oEmbed specification](https://oembed.com/).',
      security: [{ PersonalAccessToken: [] }, { OAuth2: ['file_metadata:read'] }],
      operationId: 'getOEmbed',
      responses: {
        '200': GetOEmbedResponseResponse,
        '400': BadRequestErrorResponseWithErrorBooleanResponse,
        '404': NotFoundErrorResponseWithErrMessageResponse,
        '429': TooManyRequestsErrorResponseWithErrMessageResponse,
        '501': NotImplementedErrorResponseWithErrMessageResponse,
      },
    }),
    validator(
      'query',
      v.object({
        url: v.string(),
        maxwidth: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '800',
          ),
          v.metadata({ default: 800 }),
        ),
        maxheight: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '450',
          ),
          v.metadata({ default: 450 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
