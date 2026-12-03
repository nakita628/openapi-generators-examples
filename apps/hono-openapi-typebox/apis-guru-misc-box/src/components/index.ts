import { Type, type Static } from 'typebox'

export const FileBaseSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({
      description:
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
      examples: ['12345'],
    }),
    type: Type.Literal('file', { description: '`file`', examples: ['file'] }),
  },
  {
    ref: 'File--Base',
    description:
      'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  },
)

export type FileBase = Static<typeof FileBaseSchema>

export const FileVersionBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier that represent a file version.',
      examples: ['12345'],
    }),
    type: Type.Literal('file_version', {
      description: '`file_version`',
      examples: ['file_version'],
    }),
  },
  {
    ref: 'FileVersion--Base',
    description:
      'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  },
)

export type FileVersionBase = Static<typeof FileVersionBaseSchema>

export const FileVersionMiniSchema = Type.Intersect(
  [
    FileVersionBaseSchema,
    Type.Object({
      sha1: Type.Optional(
        Type.String({
          description: 'The SHA1 hash of this version of the file.',
          examples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'],
        }),
      ),
    }),
  ],
  {
    ref: 'FileVersion--Mini',
    description:
      'A mini representation of a file version, used when\nnested within another resource.',
  },
)

export type FileVersionMini = Static<typeof FileVersionMiniSchema>

export const FileMiniSchema = Type.Intersect(
  [
    FileBaseSchema,
    Type.Object({
      file_version: Type.Optional(
        Type.Intersect([
          FileVersionMiniSchema,
          Type.Any({ description: 'The information about the current version of the file.' }),
        ]),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the file', examples: ['Contract.pdf'] }),
      ),
      sequence_id: Type.Optional(
        Type.Intersect([
          Type.String({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            examples: ['3'],
          }),
          Type.Any(),
        ]),
      ),
      sha1: Type.Optional(
        Type.String({
          description:
            'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
          examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
        }),
      ),
    }),
  ],
  {
    ref: 'File--Mini',
    description: 'A mini representation of a file, used when\nnested under another resource.',
  },
)

export type FileMini = Static<typeof FileMiniSchema>

export const FileScopeSchema = Type.Object(
  {
    object: Type.Optional(
      Type.Intersect([
        FileMiniSchema,
        Type.Any({ description: 'The file for which the file can be accessed' }),
      ]),
    ),
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('annotation_edit'),
          Type.Literal('annotation_view_all'),
          Type.Literal('annotation_view_self'),
          Type.Literal('base_explorer'),
          Type.Literal('base_picker'),
          Type.Literal('base_preview'),
          Type.Literal('base_upload'),
          Type.Literal('item_delete'),
          Type.Literal('item_download'),
          Type.Literal('item_preview'),
          Type.Literal('item_rename'),
          Type.Literal('item_share'),
        ],
        { description: 'The file scopes for the file access', examples: ['item_download'] },
      ),
    ),
  },
  {
    ref: 'FileScope',
    description: 'A relation between a file and the scopes for which the file can be accessed',
  },
)

export type FileScope = Static<typeof FileScopeSchema>

export const AccessTokenSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({
        description: 'The requested access token.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
    ),
    expires_in: Type.Optional(
      Type.Integer({
        description: 'The time in seconds in seconds by which this token will expire.',
        examples: [3600],
      }),
    ),
    issued_token_type: Type.Optional(
      Type.Literal('urn:ietf:params:oauth:token-type:access_token', {
        description:
          'The type of downscoped access token returned. This is only\nreturned if an access token has been downscoped.',
        examples: ['urn:ietf:params:oauth:token-type:access_token'],
      }),
    ),
    refresh_token: Type.Optional(
      Type.String({
        description:
          'The refresh token for this access token, which can be used\nto request a new access token when the current one expires.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
    ),
    restricted_to: Type.Optional(
      Type.Array(FileScopeSchema, {
        description:
          'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
      }),
    ),
    token_type: Type.Optional(
      Type.Literal('bearer', {
        description: 'The type of access token returned.',
        examples: ['bearer'],
      }),
    ),
  },
  { ref: 'AccessToken', description: 'A token that can be used to make authenticated API calls.' },
)

export type AccessToken = Static<typeof AccessTokenSchema>

export const ClassificationSchema = Type.Object(
  {
    $canEdit: Type.Optional(
      Type.Boolean({
        description: 'Whether an end user can change the classification.',
        examples: [true],
      }),
    ),
    $parent: Type.Optional(
      Type.String({
        description:
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
        examples: ['folder_59449484661,'],
      }),
    ),
    $scope: Type.Optional(
      Type.String({
        description:
          'The scope of the enterprise that this classification has been\napplied for.\n\nThis will be in the format `enterprise_{enterprise_id}`.',
        examples: ['enterprise_27335'],
      }),
    ),
    $template: Type.Optional(
      Type.Literal('securityClassification-6VMVochwUWo', {
        description: '`securityClassification-6VMVochwUWo`',
        examples: ['securityClassification-6VMVochwUWo'],
      }),
    ),
    $type: Type.Optional(
      Type.String({
        description:
          'The unique ID of this classification instance. This will be include\nthe name of the classification template and a unique ID.',
        examples: ['securityClassification-6VMVochwUWo-fd31537a-0f95-4d86-9f2b-5974a29978f8'],
      }),
    ),
    $typeVersion: Type.Optional(
      Type.Number({
        description:
          'The version of the metadata template. This version starts at 0 and\nincreases every time the template is updated. This is mostly for internal\nuse.',
        examples: [5],
      }),
    ),
    $version: Type.Optional(
      Type.Integer({
        description:
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a classification is updated.',
        examples: [1],
      }),
    ),
    Box__Security__Classification__Key: Type.Optional(
      Type.String({
        description: 'The name of the classification applied to the item.',
        examples: ['Sensitive'],
      }),
    ),
  },
  {
    ref: 'Classification',
    description:
      'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
  },
)

export type Classification = Static<typeof ClassificationSchema>

export const ClassificationTemplateSchema = Type.Object(
  {
    copyInstanceOnItemCopy: Type.Optional(
      Type.Boolean({
        description: 'Classifications are always copied along when the file or folder is\ncopied.',
        examples: [true],
      }),
    ),
    displayName: Type.Optional(
      Type.Literal('Classification', {
        description: 'The name of this template as shown in web and mobile interfaces.',
        examples: ['Classification'],
      }),
    ),
    fields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            displayName: Type.Optional(
              Type.Literal('Classification', {
                description: '`Classification`',
                examples: ['Classification'],
              }),
            ),
            hidden: Type.Optional(
              Type.Boolean({
                description: 'Classifications are always visible to web and mobile users.',
                examples: [false],
              }),
            ),
            id: Type.Optional(
              Type.String({
                description: 'The unique ID of the field.',
                examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
              }),
            ),
            key: Type.Optional(
              Type.Literal('Box__Security__Classification__Key', {
                description: '`Box__Security__Classification__Key`',
                examples: ['Box__Security__Classification__Key'],
              }),
            ),
            options: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.String({
                        description: 'The unique ID of this classification.',
                        examples: ['46aea176-3483-4431-856c-6b5b13d1cc50'],
                      }),
                    ),
                    key: Type.Optional(
                      Type.String({
                        description: 'The display name and key for this classification.',
                        examples: ['Sensitive'],
                      }),
                    ),
                    staticConfig: Type.Optional(
                      Type.Object(
                        {
                          classification: Type.Optional(
                            Type.Object(
                              {
                                classificationDefinition: Type.Optional(
                                  Type.String({
                                    description: 'A longer description of the classification.',
                                    examples: ['Sensitive information'],
                                  }),
                                ),
                                colorID: Type.Optional(
                                  Type.Number({
                                    description:
                                      'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                                    examples: [4],
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Additional information about the classification.\n\nThis is not an exclusive list of properties, and\nmore object fields might be returned. These fields\nare used for internal Box Shield and Box Governance\npurposes and no additional value must be derived from\nthese fields.',
                              },
                            ),
                          ),
                        },
                        { description: 'Additional information about the classification.' },
                      ),
                    ),
                  },
                  { description: 'A single classification available in this enterprise.' },
                ),
                {
                  minItems: 1,
                  description: 'A list of classifications available in this enterprise.',
                },
              ),
            ),
            type: Type.Optional(
              Type.Literal('enum', { description: '`enum`', examples: ['enum'] }),
            ),
          },
          {
            description:
              'The metadata template field that represents the available\nclassifications.',
          },
        ),
        {
          minItems: 1,
          maxItems: 1,
          description:
            'A list of fields for this classification template. This includes\nonly one field, the `Box__Security__Classification__Key`, which defines\nthe different classifications available in this enterprise.',
        },
      ),
    ),
    hidden: Type.Optional(
      Type.Boolean({
        description: 'This template is always available in web and mobile interfaces.',
        examples: [false],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the classification template.',
        examples: ['58063d82-4128-7b43-bba9-92f706befcdf'],
      }),
    ),
    scope: Type.Optional(
      Type.String({
        description:
          'The scope of the classification template. This is in the format\n`enterprise_{id}` where the `id` is the enterprise ID.',
        examples: ['enterprise_123456'],
      }),
    ),
    templateKey: Type.Optional(
      Type.Literal('securityClassification-6VMVochwUWo', {
        description: '`securityClassification-6VMVochwUWo`',
        examples: ['securityClassification-6VMVochwUWo'],
      }),
    ),
    type: Type.Literal('metadata_template', {
      description: '`metadata_template`',
      examples: ['metadata_template'],
    }),
  },
  {
    ref: 'ClassificationTemplate',
    description:
      'A metadata template that holds the security classifications\ndefined by an enterprise.',
  },
)

export type ClassificationTemplate = Static<typeof ClassificationTemplateSchema>

export const ClientErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('created'),
          Type.Literal('accepted'),
          Type.Literal('no_content'),
          Type.Literal('redirect'),
          Type.Literal('not_modified'),
          Type.Literal('bad_request'),
          Type.Literal('unauthorized'),
          Type.Literal('forbidden'),
          Type.Literal('not_found'),
          Type.Literal('method_not_allowed'),
          Type.Literal('conflict'),
          Type.Literal('precondition_failed'),
          Type.Literal('too_many_requests'),
          Type.Literal('internal_server_error'),
          Type.Literal('unavailable'),
          Type.Literal('item_name_invalid'),
          Type.Literal('insufficient_scope'),
        ],
        { description: 'A Box-specific error code', examples: ['item_name_invalid'] },
      ),
    ),
    context_info: Type.Optional(
      Type.Object(
        {
          message: Type.Optional(
            Type.String({
              description: 'More details on the error.',
              examples: ['Something went wrong.'],
            }),
          ),
        },
        {
          description:
            'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
        },
      ),
    ),
    help_url: Type.Optional(
      Type.String({
        description: 'A URL that links to more information about why this error occurred.',
        examples: [
          'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
        ],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A short message describing the error.',
        examples: ['Method Not Allowed'],
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
        examples: ['abcdef123456'],
      }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'The HTTP status of the response.', examples: [400] }),
    ),
    type: Type.Optional(Type.Literal('error', { description: '`error`', examples: ['error'] })),
  },
  { ref: 'ClientError', description: 'A generic error' },
)

export type ClientError = Static<typeof ClientErrorSchema>

export const TermsOfServiceBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this terms of service.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('terms_of_service', {
        description: '`terms_of_service`',
        examples: ['terms_of_service'],
      }),
    ),
  },
  {
    ref: 'TermsOfService--Base',
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  },
)

export type TermsOfServiceBase = Static<typeof TermsOfServiceBaseSchema>

export const UserBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for this user', examples: ['11446498'] }),
    ),
    type: Type.Literal('user', { description: '`user`', examples: ['user'] }),
  },
  {
    ref: 'User--Base',
    description: 'A mini representation of a user, used when\nnested within another resource.',
  },
)

export type UserBase = Static<typeof UserBaseSchema>

export const UserMiniSchema = Type.Intersect(
  [
    UserBaseSchema,
    Type.Object({
      login: Type.Optional(
        Type.String({
          format: 'email',
          description: 'The primary email address of this user',
          examples: ['ceo@example.com'],
        }),
      ),
      name: Type.Optional(
        Type.String({
          maxLength: 50,
          description: 'The display name of this user',
          examples: ['Aaron Levie'],
        }),
      ),
    }),
  ],
  {
    ref: 'User--Mini',
    description:
      'A mini representation of a user, as can be returned when nested within other\nresources.',
  },
)

export type UserMini = Static<typeof UserMiniSchema>

export const FolderBaseSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({
      description:
        'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
      examples: ['12345'],
    }),
    type: Type.Literal('folder', { description: '`folder`', examples: ['folder'] }),
  },
  {
    ref: 'Folder--Base',
    description:
      'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  },
)

export type FolderBase = Static<typeof FolderBaseSchema>

export const FolderMiniSchema = Type.Intersect(
  [
    FolderBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({ description: 'The name of the folder.', examples: ['Contracts'] }),
      ),
      sequence_id: Type.Optional(
        Type.Intersect([
          Type.String({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            examples: ['3'],
          }),
          Type.Any(),
        ]),
      ),
    }),
  ],
  {
    ref: 'Folder--Mini',
    description:
      'A mini representation of a file version, used when\nnested under another resource.',
  },
)

export type FolderMini = Static<typeof FolderMiniSchema>

export const FileSchema = Type.Intersect(
  [
    FileMiniSchema,
    Type.Object({
      content_created_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      content_modified_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date and time when the file was created on Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created this file' }),
        ]),
      ),
      description: Type.Optional(
        Type.String({
          maxLength: 256,
          description: 'The optional description of this file',
          examples: ['Contract for Q1 renewal'],
        }),
      ),
      item_status: Type.Optional(
        Type.Union([Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')], {
          description:
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          examples: ['active'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date and time when the file was last updated on Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who last modified this file' }),
          Type.Any(),
        ]),
      ),
      owned_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who owns this file' }),
          Type.Any(),
        ]),
      ),
      parent: Type.Optional(
        Type.Union([
          Type.Intersect([
            FolderMiniSchema,
            Type.Any({ description: 'The folder that this file is located within.' }),
          ]),
          Type.Null(),
        ]),
      ),
      path_collection: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              entries: Type.Array(FolderMiniSchema, {
                description: 'The parent folders for this item',
              }),
              total_count: Type.Integer({
                description: 'The number of folders in this list.',
                examples: [1],
              }),
            },
            { description: 'A list of parent folders for an item.' },
          ),
          Type.Any({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
          Type.Any(),
        ]),
      ),
      purged_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The time at which this file is expected to be purged\nfrom the trash.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      shared_link: Type.Optional(
        Type.Union([
          Type.Intersect([
            Type.Object(
              {
                access: Type.Optional(
                  Type.Union(
                    [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                    {
                      description:
                        'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                      examples: ['open'],
                    },
                  ),
                ),
                download_count: Type.Integer({
                  description: 'The number of times this item has been downloaded.',
                  examples: [3],
                }),
                download_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                      examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                    }),
                    Type.Null(),
                  ]),
                ),
                effective_access: Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                    examples: ['company'],
                  },
                ),
                effective_permission: Type.Union(
                  [
                    Type.Literal('can_edit'),
                    Type.Literal('can_download'),
                    Type.Literal('can_preview'),
                    Type.Literal('no_access'),
                  ],
                  {
                    description:
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    examples: ['can_download'],
                  },
                ),
                is_password_enabled: Type.Boolean({
                  description: 'Defines if the shared link requires a password to access the item.',
                  examples: [true],
                }),
                permissions: Type.Optional(
                  Type.Object(
                    {
                      can_download: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                        examples: [true],
                      }),
                      can_edit: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                        examples: [false],
                      }),
                      can_preview: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                        examples: [true],
                      }),
                    },
                    {
                      description:
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                    },
                  ),
                ),
                preview_count: Type.Integer({
                  description: 'The number of times this item has been previewed.',
                  examples: [3],
                }),
                unshared_at: Type.Optional(
                  Type.Union([
                    Type.String({
                      format: 'date-time',
                      description:
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                      examples: ['2018-04-13T13:53:23-07:00'],
                    }),
                    Type.Null(),
                  ]),
                ),
                url: Type.String({
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                  examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
                }),
                vanity_name: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                      examples: ['my_url'],
                    }),
                    Type.Null(),
                  ]),
                ),
                vanity_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                      examples: ['https://acme.app.box.com/v/my_url/'],
                    }),
                    Type.Null(),
                  ]),
                ),
                accessed: Type.Unknown(),
              },
              {
                description:
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              },
            ),
            Type.Any({
              description:
                'The shared link for this file. This will be\n`null` if no shared link has been created for this\nfile.',
            }),
          ]),
          Type.Null(),
        ]),
      ),
      size: Type.Optional(
        Type.Integer({
          description:
            'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
          examples: [629644],
        }),
      ),
      trashed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The time at which this file was put in the trash.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'File',
    description:
      'A standard representation of a file, as returned from any\nfile API endpoints by default',
  },
)

export type File = Static<typeof FileSchema>

export const WebLinkBaseSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
        examples: ['1'],
      }),
    ),
    id: Type.String({
      description: 'The unique identifier for this web link',
      examples: ['11446498'],
    }),
    type: Type.Literal('web_link', { description: '`web_link`', examples: ['web_link'] }),
  },
  {
    ref: 'WebLink--Base',
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  },
)

export type WebLinkBase = Static<typeof WebLinkBaseSchema>

export const WebLinkMiniSchema = Type.Intersect(
  [
    WebLinkBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({ description: 'The name of the web link', examples: ['My Bookmark'] }),
      ),
      sequence_id: Type.Optional(
        Type.Intersect([
          Type.String({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            examples: ['3'],
          }),
          Type.Any(),
        ]),
      ),
      url: Type.Optional(
        Type.String({
          description: 'The URL this web link points to',
          examples: ['https://www.example.com/example/1234'],
        }),
      ),
    }),
  ],
  {
    ref: 'WebLink--Mini',
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  },
)

export type WebLinkMini = Static<typeof WebLinkMiniSchema>

export const ItemsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(Type.Union([FileMiniSchema, FolderMiniSchema, WebLinkMiniSchema]), {
          description: 'The items in this collection.',
        }),
      ),
    }),
  ],
  {
    ref: 'Items',
    description: 'A list of files, folders, and web links in\ntheir mini representation.',
  },
)

export type Items = Static<typeof ItemsSchema>

export const FolderSchema = Type.Intersect(
  [
    FolderMiniSchema,
    Type.Object({
      content_created_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The date and time at which this folder was originally\ncreated.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      content_modified_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The date and time at which this folder was last updated.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      created_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created this folder' }),
          Type.Any(),
        ]),
      ),
      description: Type.Optional(
        Type.Intersect([
          Type.String({
            maxLength: 256,
            description: 'The optional description of this folder',
            examples: ['Legal contracts for the new ACME deal'],
          }),
          Type.Any(),
        ]),
      ),
      folder_upload_email: Type.Optional(
        Type.Union([
          Type.Object({
            access: Type.Optional(
              Type.Union([Type.Literal('open'), Type.Literal('collaborators')], {
                description:
                  'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                examples: ['open'],
              }),
            ),
            email: Type.Optional(
              Type.String({
                format: 'email',
                description: 'The optional upload email address for this folder.',
                examples: ['upload.Contracts.asd7asd@u.box.com'],
              }),
            ),
          }),
          Type.Null(),
        ]),
      ),
      item_collection: Type.Optional(
        Type.Intersect([
          ItemsSchema,
          Type.Any({
            description:
              "A page of the items that are in the folder.\n\nThis field can only be requested when querying a folder's\ninformation, not when querying a folder's items.",
          }),
          Type.Any(),
        ]),
      ),
      item_status: Type.Optional(
        Type.Union([Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')], {
          description:
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          examples: ['active'],
        }),
      ),
      modified_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      modified_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who last modified this folder.' }),
          Type.Any(),
        ]),
      ),
      owned_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who owns this folder.' }),
          Type.Any(),
        ]),
      ),
      parent: Type.Optional(
        Type.Union([
          Type.Intersect([
            FolderMiniSchema,
            Type.Any({
              description:
                'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
            }),
          ]),
          Type.Null(),
        ]),
      ),
      path_collection: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              entries: Type.Array(FolderMiniSchema, {
                description: 'The parent folders for this item',
              }),
              total_count: Type.Integer({
                description: 'The number of folders in this list.',
                examples: [1],
              }),
            },
            { description: 'A list of parent folders for an item.' },
          ),
          Type.Any({
            description:
              'The tree of folders that this folder is contained in,\nstarting at the root.',
          }),
          Type.Any(),
        ]),
      ),
      purged_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The time at which this folder is expected to be purged\nfrom the trash.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      shared_link: Type.Optional(
        Type.Union([
          Type.Intersect([
            Type.Object(
              {
                access: Type.Optional(
                  Type.Union(
                    [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                    {
                      description:
                        'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                      examples: ['open'],
                    },
                  ),
                ),
                download_count: Type.Integer({
                  description: 'The number of times this item has been downloaded.',
                  examples: [3],
                }),
                download_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                      examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                    }),
                    Type.Null(),
                  ]),
                ),
                effective_access: Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                    examples: ['company'],
                  },
                ),
                effective_permission: Type.Union(
                  [
                    Type.Literal('can_edit'),
                    Type.Literal('can_download'),
                    Type.Literal('can_preview'),
                    Type.Literal('no_access'),
                  ],
                  {
                    description:
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    examples: ['can_download'],
                  },
                ),
                is_password_enabled: Type.Boolean({
                  description: 'Defines if the shared link requires a password to access the item.',
                  examples: [true],
                }),
                permissions: Type.Optional(
                  Type.Object(
                    {
                      can_download: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                        examples: [true],
                      }),
                      can_edit: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                        examples: [false],
                      }),
                      can_preview: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                        examples: [true],
                      }),
                    },
                    {
                      description:
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                    },
                  ),
                ),
                preview_count: Type.Integer({
                  description: 'The number of times this item has been previewed.',
                  examples: [3],
                }),
                unshared_at: Type.Optional(
                  Type.Union([
                    Type.String({
                      format: 'date-time',
                      description:
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                      examples: ['2018-04-13T13:53:23-07:00'],
                    }),
                    Type.Null(),
                  ]),
                ),
                url: Type.String({
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                  examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
                }),
                vanity_name: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                      examples: ['my_url'],
                    }),
                    Type.Null(),
                  ]),
                ),
                vanity_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                      examples: ['https://acme.app.box.com/v/my_url/'],
                    }),
                    Type.Null(),
                  ]),
                ),
                accessed: Type.Unknown(),
              },
              {
                description:
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              },
            ),
            Type.Any({
              description:
                'The shared link for this folder. This will be\n`null` if no shared link has been created for this\nfolder.',
            }),
          ]),
          Type.Null(),
        ]),
      ),
      size: Type.Optional(
        Type.Integer({
          description:
            'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
          examples: [629644],
        }),
      ),
      trashed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The time at which this folder was put in the trash.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'Folder',
    description:
      'A standard representation of a folder, as returned from any\nfolder API endpoints by default',
  },
)

export type Folder = Static<typeof FolderSchema>

export const WebLinkSchema = Type.Intersect(
  [
    WebLinkMiniSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When this file was created on Box’s servers.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created this web link' }),
        ]),
      ),
      description: Type.Optional(
        Type.String({
          description:
            'The description accompanying the web link. This is\nvisible within the Box web application.',
          examples: ['Example page'],
        }),
      ),
      item_status: Type.Optional(
        Type.Union([Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')], {
          description:
            'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
          examples: ['active'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When this file was last updated on the Box\nservers.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who last modified this web link' }),
        ]),
      ),
      owned_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who owns this web link' }),
        ]),
      ),
      parent: Type.Optional(
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({ description: 'The parent object the web link belongs to' }),
        ]),
      ),
      path_collection: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              entries: Type.Array(FolderMiniSchema, {
                description: 'The parent folders for this item',
              }),
              total_count: Type.Integer({
                description: 'The number of folders in this list.',
                examples: [1],
              }),
            },
            { description: 'A list of parent folders for an item.' },
          ),
          Type.Any({
            description:
              'The tree of folders that this web link is contained in,\nstarting at the root.',
          }),
          Type.Any(),
        ]),
      ),
      purged_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When this file will be permanently deleted.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      shared_link: Type.Optional(
        Type.Union([
          Type.Intersect([
            Type.Object(
              {
                access: Type.Optional(
                  Type.Union(
                    [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                    {
                      description:
                        'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                      examples: ['open'],
                    },
                  ),
                ),
                download_count: Type.Integer({
                  description: 'The number of times this item has been downloaded.',
                  examples: [3],
                }),
                download_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                      examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                    }),
                    Type.Null(),
                  ]),
                ),
                effective_access: Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                    examples: ['company'],
                  },
                ),
                effective_permission: Type.Union(
                  [
                    Type.Literal('can_edit'),
                    Type.Literal('can_download'),
                    Type.Literal('can_preview'),
                    Type.Literal('no_access'),
                  ],
                  {
                    description:
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    examples: ['can_download'],
                  },
                ),
                is_password_enabled: Type.Boolean({
                  description: 'Defines if the shared link requires a password to access the item.',
                  examples: [true],
                }),
                permissions: Type.Optional(
                  Type.Object(
                    {
                      can_download: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                        examples: [true],
                      }),
                      can_edit: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                        examples: [false],
                      }),
                      can_preview: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                        examples: [true],
                      }),
                    },
                    {
                      description:
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                    },
                  ),
                ),
                preview_count: Type.Integer({
                  description: 'The number of times this item has been previewed.',
                  examples: [3],
                }),
                unshared_at: Type.Optional(
                  Type.Union([
                    Type.String({
                      format: 'date-time',
                      description:
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                      examples: ['2018-04-13T13:53:23-07:00'],
                    }),
                    Type.Null(),
                  ]),
                ),
                url: Type.String({
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                  examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
                }),
                vanity_name: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                      examples: ['my_url'],
                    }),
                    Type.Null(),
                  ]),
                ),
                vanity_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                      examples: ['https://acme.app.box.com/v/my_url/'],
                    }),
                    Type.Null(),
                  ]),
                ),
                accessed: Type.Unknown(),
              },
              {
                description:
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              },
            ),
            Type.Any({
              description:
                'The shared link object for this item. Will be\n`null` if no shared link has been created.',
            }),
          ]),
          Type.Null(),
        ]),
      ),
      trashed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When this file was moved to the trash.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'WebLink',
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  },
)

export type WebLink = Static<typeof WebLinkSchema>

export const CollaborationSchema = Type.Object(
  {
    acceptance_requirements_status: Type.Optional(
      Type.Object({
        strong_password_requirement: Type.Optional(
          Type.Object({
            enterprise_has_strong_password_required_for_external_users: Type.Optional(
              Type.Boolean({
                description:
                  'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content.',
                examples: [true],
              }),
            ),
            user_has_strong_password: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether or not the user has a strong password set for their\naccount. The field is `null` when a strong password is not\nrequired.',
                  examples: [true],
                }),
                Type.Null(),
              ]),
            ),
          }),
        ),
        terms_of_service_requirement: Type.Optional(
          Type.Object({
            is_accepted: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
                  examples: [true],
                }),
                Type.Null(),
              ]),
            ),
            terms_of_service: Type.Optional(
              Type.Intersect([
                TermsOfServiceBaseSchema,
                Type.Any({
                  description:
                    'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
                }),
              ]),
            ),
          }),
        ),
        two_factor_authentication_requirement: Type.Optional(
          Type.Object({
            enterprise_has_two_factor_auth_enabled: Type.Optional(
              Type.Boolean({
                description:
                  'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
                examples: [true],
              }),
            ),
            user_has_two_factor_authentication_enabled: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
                  examples: [true],
                }),
                Type.Null(),
              ]),
            ),
          }),
        ),
      }),
    ),
    accessible_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user or group that is granted access' }),
      ]),
    ),
    acknowledged_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the `status` of the collaboration object changed to\n`accepted` or `rejected`',
        examples: ['2012-12-12T10:55:20-08:00'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the collaboration object was created',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who created the collaboration object' }),
        Type.Any({
          examples: [
            [
              { id: 33224412 },
              { type: 'user' },
              { login: 'dylan@example.com' },
              { name: 'Dylan Smith' },
            ],
          ],
        }),
      ]),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the collaboration will expire, or `null` if no expiration\ndate is set.',
          examples: ['2012-12-26T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this collaboration.',
        examples: ['12345678'],
      }),
    ),
    invite_email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The email address used to invite an unregistered collaborator, if\nthey are not a registered user.',
          examples: ['john@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    item: Type.Optional(
      Type.Union([
        Type.Intersect([
          Type.Union([FileSchema, FolderSchema, WebLinkSchema]),
          Type.Any({
            description:
              'The file or folder to which access is granted. The field is\n`null` when the collaboration `status` is `pending`.',
          }),
        ]),
        Type.Null(),
      ]),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the collaboration object was last modified',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('editor'),
          Type.Literal('viewer'),
          Type.Literal('previewer'),
          Type.Literal('uploader'),
          Type.Literal('previewer uploader'),
          Type.Literal('viewer uploader'),
          Type.Literal('co-owner'),
          Type.Literal('owner'),
        ],
        { description: 'The level of access granted.', examples: ['editor'] },
      ),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('accepted'), Type.Literal('pending'), Type.Literal('rejected')], {
        description: 'The status of the collaboration invitation.',
        examples: ['accepted'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('collaboration', {
        description: '`collaboration`',
        examples: ['collaboration'],
      }),
    ),
  },
  {
    ref: 'Collaboration',
    description:
      'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
  },
)

export type Collaboration = Static<typeof CollaborationSchema>

export const CollaborationAllowlistEntrySchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the entry was created at',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    direction: Type.Optional(
      Type.Union([Type.Literal('inbound'), Type.Literal('outbound'), Type.Literal('both')], {
        description: 'The direction of the collaborations to allow.',
        examples: ['both'],
      }),
    ),
    domain: Type.Optional(
      Type.String({ description: 'The whitelisted domain', examples: ['example.com'] }),
    ),
    enterprise: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description: 'The unique identifier for this enterprise.',
                examples: ['11446498'],
              }),
            ),
            name: Type.Optional(
              Type.String({ description: 'The name of the enterprise', examples: ['Acme Inc.'] }),
            ),
            type: Type.Optional(
              Type.Literal('enterprise', { description: '`enterprise`', examples: ['enterprise'] }),
            ),
          },
          { description: 'A representation of a Box enterprise' },
        ),
        Type.Any({ description: 'The enterprise this list is applied to' }),
      ]),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for this entry', examples: ['11446498'] }),
    ),
    type: Type.Optional(
      Type.Literal('collaboration_whitelist_entry', {
        description: '`collaboration_whitelist_entry`',
        examples: ['collaboration_whitelist_entry'],
      }),
    ),
  },
  {
    ref: 'CollaborationAllowlistEntry',
    description:
      'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
  },
)

export type CollaborationAllowlistEntry = Static<typeof CollaborationAllowlistEntrySchema>

export const CollaborationAllowlistEntriesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(CollaborationAllowlistEntrySchema)) }),
  ],
  {
    ref: 'CollaborationAllowlistEntries',
    description: 'A list of allowed domains for collaboration.',
  },
)

export type CollaborationAllowlistEntries = Static<typeof CollaborationAllowlistEntriesSchema>

export const CollaborationAllowlistExemptTargetSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the entry was created',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    enterprise: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description: 'The unique identifier for this enterprise.',
                examples: ['11446498'],
              }),
            ),
            name: Type.Optional(
              Type.String({ description: 'The name of the enterprise', examples: ['Acme Inc.'] }),
            ),
            type: Type.Optional(
              Type.Literal('enterprise', { description: '`enterprise`', examples: ['enterprise'] }),
            ),
          },
          { description: 'A representation of a Box enterprise' },
        ),
        Type.Any({ description: 'The enterprise this entry belongs to' }),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this exemption',
        examples: ['11446498'],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the entry was modified',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('collaboration_whitelist', {
        description: '`collaboration_whitelist`',
        examples: ['collaboration_whitelist'],
      }),
    ),
    user: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description: 'The unique identifier for this enterprise.',
                examples: ['11446498'],
              }),
            ),
            name: Type.Optional(
              Type.String({ description: 'The name of the enterprise', examples: ['Acme Inc.'] }),
            ),
            type: Type.Optional(
              Type.Literal('enterprise', { description: '`enterprise`', examples: ['enterprise'] }),
            ),
          },
          { description: 'A representation of a Box enterprise' },
        ),
        Type.Any({ description: 'The user that has been exempt' }),
      ]),
    ),
  },
  {
    ref: 'CollaborationAllowlistExemptTarget',
    description:
      'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  },
)

export type CollaborationAllowlistExemptTarget = Static<
  typeof CollaborationAllowlistExemptTargetSchema
>

export const CollaborationAllowlistExemptTargetsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(CollaborationAllowlistExemptTargetSchema)) }),
  ],
  {
    ref: 'CollaborationAllowlistExemptTargets',
    description:
      'A list of users that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  },
)

export type CollaborationAllowlistExemptTargets = Static<
  typeof CollaborationAllowlistExemptTargetsSchema
>

export const CollaborationsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(CollaborationSchema)) }),
  ],
  { ref: 'Collaborations', description: 'A list of collaborations' },
)

export type Collaborations = Static<typeof CollaborationsSchema>

export const CollectionSchema = Type.Object(
  {
    collection_type: Type.Optional(
      Type.Literal('favorites', {
        description:
          'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
        examples: ['favorites'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this collection.',
        examples: ['11446498'],
      }),
    ),
    name: Type.Optional(
      Type.Literal('Favorites', {
        description: 'The name of the collection.',
        examples: ['Favorites'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('collection', { description: '`collection`', examples: ['collection'] }),
    ),
  },
  {
    ref: 'Collection',
    description:
      'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
  },
)

export type Collection = Static<typeof CollectionSchema>

export const CollectionsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(CollectionSchema)) }),
  ],
  { ref: 'Collections', description: 'A list of collections' },
)

export type Collections = Static<typeof CollectionsSchema>

export const CommentBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this comment.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('comment', { description: '`comment`', examples: ['comment'] }),
    ),
  },
  { ref: 'Comment--Base', description: 'Base representation of a comment.' },
)

export type CommentBase = Static<typeof CommentBaseSchema>

export const CommentSchema = Type.Intersect(
  [
    CommentBaseSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time this comment was created',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'A mini user object representing the author of the\ncomment' }),
        ]),
      ),
      is_reply_comment: Type.Optional(
        Type.Boolean({
          description: 'Whether or not this comment is a reply to another\ncomment',
          examples: [true],
        }),
      ),
      item: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description: 'The unique identifier for this object',
                  examples: ['11446498'],
                }),
              ),
              type: Type.Optional(
                Type.String({ description: 'The type for this object', examples: ['file'] }),
              ),
            },
            { description: 'The bare basic reference for an object' },
          ),
          Type.Any({ description: 'The file this comment was placed on' }),
        ]),
      ),
      message: Type.Optional(
        Type.String({
          description: 'The text of the comment, as provided by the user',
          examples: ['@Aaron Levie these tigers are cool!'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time this comment was last modified',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
    }),
  ],
  { ref: 'Comment', description: 'Standard representation of a comment.' },
)

export type Comment = Static<typeof CommentSchema>

export const CommentFullSchema = Type.Intersect(
  [
    CommentSchema,
    Type.Object({
      tagged_message: Type.Optional(
        Type.String({
          description:
            "The string representing the comment text with\n@mentions included. @mention format is @[id:username]\nwhere `id` is user's Box ID and `username` is\ntheir display name.",
          examples: ['@[1234567:Aaron Levie] these tigers are cool!'],
        }),
      ),
    }),
  ],
  {
    ref: 'Comment--Full',
    description:
      'Comments are messages created on files. Comments\ncan be made independently or created as responses to other\ncomments',
  },
)

export type CommentFull = Static<typeof CommentFullSchema>

export const CommentsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(CommentSchema)) }),
  ],
  { ref: 'Comments', description: 'A list of comments' },
)

export type Comments = Static<typeof CommentsSchema>

export const FileConflictSchema = Type.Intersect(
  [
    FileMiniSchema,
    Type.Object({
      file_version: Type.Optional(FileVersionMiniSchema),
      sha1: Type.Optional(
        Type.String({
          description: 'The SHA1 hash of the file.',
          examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
        }),
      ),
    }),
  ],
  { ref: 'FileConflict', description: 'A representation of a file that is used to show' },
)

export type FileConflict = Static<typeof FileConflictSchema>

export const ConflictErrorSchema = Type.Intersect(
  [
    ClientErrorSchema,
    Type.Object({
      context_info: Type.Optional(
        Type.Object({
          conflicts: Type.Optional(
            Type.Array(FileConflictSchema, {
              description: 'A list of the file conflicts that caused this error.',
            }),
          ),
        }),
      ),
    }),
  ],
  {
    ref: 'ConflictError',
    description: 'The error that occurs when a file can not be created due\nto a conflict.',
  },
)

export type ConflictError = Static<typeof ConflictErrorSchema>

export const DevicePinnerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this device pin.',
        examples: ['11446498'],
      }),
    ),
    owned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user that the device pin belongs to' }),
      ]),
    ),
    product_name: Type.Optional(
      Type.String({ description: 'The type of device being pinned', examples: ['iPad'] }),
    ),
    type: Type.Optional(
      Type.Literal('device_pinner', {
        description: '`device_pinner`',
        examples: ['device_pinner'],
      }),
    ),
  },
  {
    ref: 'DevicePinner',
    description:
      'Device pins allow enterprises to control what devices can\nuse native Box applications.',
  },
)

export type DevicePinner = Static<typeof DevicePinnerSchema>

export const DevicePinnersSchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(DevicePinnerSchema)),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        examples: [200],
        default: 100,
      }),
    ),
    next_marker: Type.Optional(
      Type.Integer({
        description: 'The marker for the start of the next page of results.',
        examples: [3000],
      }),
    ),
    order: Type.Optional(
      Type.Array(
        Type.Object(
          {
            by: Type.Optional(
              Type.Literal('id', { description: 'The field that is ordered by', examples: ['id'] }),
            ),
            direction: Type.Optional(
              Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
                description: 'The direction to order by, either ascending or descending',
                examples: ['asc'],
              }),
            ),
          },
          { description: 'The order in which a pagination is ordered' },
        ),
        { description: 'The order by which items are returned.' },
      ),
    ),
  },
  { ref: 'DevicePinners', description: 'A list of device pins' },
)

export type DevicePinners = Static<typeof DevicePinnersSchema>

export const EmailAliasSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'The email address', examples: ['alias@example.com'] }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for this object', examples: ['11446498'] }),
    ),
    is_confirmed: Type.Optional(
      Type.Boolean({
        description: 'Whether the email address has been confirmed',
        examples: [true],
      }),
    ),
    type: Type.Optional(
      Type.Literal('email_alias', { description: '`email_alias`', examples: ['email_alias'] }),
    ),
  },
  { ref: 'EmailAlias', description: 'An email alias for a user.' },
)

export type EmailAlias = Static<typeof EmailAliasSchema>

export const EmailAliasesSchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(EmailAliasSchema)),
    total_count: Type.Optional(
      Type.Integer({ description: 'The number of email aliases.', examples: [5000] }),
    ),
  },
  { ref: 'EmailAliases', description: 'A list of email aliases' },
)

export type EmailAliases = Static<typeof EmailAliasesSchema>

export const EnterpriseBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this enterprise',
        examples: ['1910967'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('enterprise', { description: '`enterprise`', examples: ['enterprise'] }),
    ),
  },
  {
    ref: 'Enterprise--Base',
    description:
      'A mini representation of a enterprise, used when\nnested within another resource.',
  },
)

export type EnterpriseBase = Static<typeof EnterpriseBaseSchema>

export const UserSchema = Type.Intersect(
  [
    UserMiniSchema,
    Type.Object({
      address: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'The user’s address',
          examples: ['900 Jefferson Ave, Redwood City, CA 94063'],
        }),
      ),
      avatar_url: Type.Optional(
        Type.String({
          description: 'URL of the user’s avatar image',
          examples: ['https://www.box.com/api/avatar/large/181216415'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the user object was created',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      job_title: Type.Optional(
        Type.String({ maxLength: 100, description: 'The user’s job title', examples: ['CEO'] }),
      ),
      language: Type.Optional(
        Type.String({
          description:
            'The language of the user, formatted in modified version of the\n[ISO 639-1](/guides/api-calls/language-codes) format.',
          examples: ['en'],
        }),
      ),
      max_upload_size: Type.Optional(
        Type.Integer({
          description: 'The maximum individual file size in bytes the user can have',
          examples: [2147483648],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the user object was last modified',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      notification_email: Type.Optional(
        Type.Union([
          Type.Object(
            {
              email: Type.Optional(
                Type.String({
                  description: 'The email address to send the notifications to.',
                  examples: ['notifications@example.com'],
                }),
              ),
              is_confirmed: Type.Optional(
                Type.Boolean({
                  description: 'Specifies if this email address has been confirmed.',
                  examples: [true],
                }),
              ),
            },
            {
              description:
                "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.",
            },
          ),
          Type.Null(),
        ]),
      ),
      phone: Type.Optional(
        Type.String({
          maxLength: 100,
          description: 'The user’s phone number',
          examples: ['6509241374'],
        }),
      ),
      space_amount: Type.Optional(
        Type.Integer({
          description: 'The user’s total available space amount in bytes',
          examples: [11345156112],
        }),
      ),
      space_used: Type.Optional(
        Type.Integer({
          description: 'The amount of space in use by the user',
          examples: [1237009912],
        }),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('active'),
            Type.Literal('inactive'),
            Type.Literal('cannot_delete_edit'),
            Type.Literal('cannot_delete_edit_upload'),
          ],
          { description: "The user's account status", examples: ['active'] },
        ),
      ),
      timezone: Type.Optional(
        Type.String({ description: "The user's timezone", examples: ['Africa/Bujumbura'] }),
      ),
    }),
  ],
  {
    ref: 'User',
    description:
      'A standard representation of a user, as returned from any\nuser API endpoints by default',
  },
)

export type User = Static<typeof UserSchema>

export const EventSourceSchema = Type.Object(
  {
    classification: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: "The classification's name", examples: ['Top Secret'] }),
          ),
        },
        {
          description:
            'The object containing classification information for the item that\ntriggered the event. This field will not appear if the item does not\nhave a classification set.',
        },
      ),
    ),
    item_id: Type.String({
      description: 'The unique identifier that represents the\nitem.\n',
      examples: ['560284318361'],
    }),
    item_name: Type.String({ description: 'The name of the item.\n', examples: ['report.pdf'] }),
    item_type: Type.Union([Type.Literal('file'), Type.Literal('folder')], {
      description: 'The type of the item that the event\nrepresents. Can be `file` or `folder`.\n',
      examples: ['file'],
    }),
    owned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who owns this item.' }),
        Type.Any(),
      ]),
    ),
    parent: Type.Optional(
      Type.Union([
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          }),
        ]),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'EventSource',
    description: 'The source file or folder that triggered an event in\nthe event stream.',
  },
)

export type EventSource = Static<typeof EventSourceSchema>

export const EventSchema = Type.Object(
  {
    additional_details: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'This object provides additional information about the event if available.\n\nThis can include how a user performed an event as well as additional\ninformation to correlate an event to external KeySafe logs. Not all events\nhave an `additional_details` object.  This object is only available in the\nEnterprise Events.',
          examples: [{ key: 'value' }],
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the event object was created',
        examples: ['2022-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({
          description:
            'The user that performed the action represented by the event.\nSome events may be performed by users not logged into Box.\nIn that case, not all attributes of the object are populated and the\nevent is attributed to a unknown user (`user_id = 2`)',
        }),
      ]),
    ),
    event_id: Type.Optional(
      Type.String({
        description: 'The ID of the event object. You can use this to detect duplicate events',
        examples: ['f82c3ba03e41f7e8a7608363cc6c0390183c3f83'],
      }),
    ),
    event_type: Type.Optional(
      Type.Intersect([
        Type.Union(
          [
            Type.Literal('ACCESS_GRANTED'),
            Type.Literal('ACCESS_REVOKED'),
            Type.Literal('ADD_DEVICE_ASSOCIATION'),
            Type.Literal('ADD_LOGIN_ACTIVITY_DEVICE'),
            Type.Literal('ADMIN_LOGIN'),
            Type.Literal('APPLICATION_CREATED'),
            Type.Literal('APPLICATION_PUBLIC_KEY_ADDED'),
            Type.Literal('APPLICATION_PUBLIC_KEY_DELETED'),
            Type.Literal('CHANGE_ADMIN_ROLE'),
            Type.Literal('CHANGE_FOLDER_PERMISSION'),
            Type.Literal('COLLABORATION_ACCEPT'),
            Type.Literal('COLLABORATION_EXPIRATION'),
            Type.Literal('COLLABORATION_INVITE'),
            Type.Literal('COLLABORATION_REMOVE'),
            Type.Literal('COLLABORATION_ROLE_CHANGE'),
            Type.Literal('COLLAB_ADD_COLLABORATOR'),
            Type.Literal('COLLAB_INVITE_COLLABORATOR'),
            Type.Literal('COLLAB_REMOVE_COLLABORATOR'),
            Type.Literal('COLLAB_ROLE_CHANGE'),
            Type.Literal('COMMENT_CREATE'),
            Type.Literal('COMMENT_DELETE'),
            Type.Literal('CONTENT_ACCESS'),
            Type.Literal('CONTENT_WORKFLOW_ABNORMAL_DOWNLOAD_ACTIVITY'),
            Type.Literal('CONTENT_WORKFLOW_AUTOMATION_ADD'),
            Type.Literal('CONTENT_WORKFLOW_AUTOMATION_DELETE'),
            Type.Literal('CONTENT_WORKFLOW_POLICY_ADD'),
            Type.Literal('CONTENT_WORKFLOW_SHARING_POLICY_VIOLATION'),
            Type.Literal('CONTENT_WORKFLOW_UPLOAD_POLICY_VIOLATION'),
            Type.Literal('COPY'),
            Type.Literal('DATA_RETENTION_CREATE_RETENTION'),
            Type.Literal('DATA_RETENTION_REMOVE_RETENTION'),
            Type.Literal('DELETE'),
            Type.Literal('DELETE_USER'),
            Type.Literal('DEVICE_TRUST_CHECK_FAILED'),
            Type.Literal('DOWNLOAD'),
            Type.Literal('EDIT'),
            Type.Literal('EDIT_USER'),
            Type.Literal('EMAIL_ALIAS_CONFIRM'),
            Type.Literal('EMAIL_ALIAS_REMOVE'),
            Type.Literal('ENABLE_TWO_FACTOR_AUTH'),
            Type.Literal('ENTERPRISE_APP_AUTHORIZATION_UPDATE'),
            Type.Literal('FAILED_LOGIN'),
            Type.Literal('FILE_MARKED_MALICIOUS'),
            Type.Literal('FILE_WATERMARKED_DOWNLOAD'),
            Type.Literal('GROUP_ADD_ITEM'),
            Type.Literal('GROUP_ADD_USER'),
            Type.Literal('GROUP_CREATION'),
            Type.Literal('GROUP_DELETION'),
            Type.Literal('GROUP_EDITED'),
            Type.Literal('GROUP_REMOVE_ITEM'),
            Type.Literal('GROUP_REMOVE_USER'),
            Type.Literal('ITEM_COPY'),
            Type.Literal('ITEM_CREATE'),
            Type.Literal('ITEM_DOWNLOAD'),
            Type.Literal('ITEM_MAKE_CURRENT_VERSION'),
            Type.Literal('ITEM_MODIFY'),
            Type.Literal('ITEM_MOVE'),
            Type.Literal('ITEM_OPEN'),
            Type.Literal('ITEM_PREVIEW'),
            Type.Literal('ITEM_RENAME'),
            Type.Literal('ITEM_SHARED'),
            Type.Literal('ITEM_SHARED_CREATE'),
            Type.Literal('ITEM_SHARED_UNSHARE'),
            Type.Literal('ITEM_SHARED_UPDATE'),
            Type.Literal('ITEM_SYNC'),
            Type.Literal('ITEM_TRASH'),
            Type.Literal('ITEM_UNDELETE_VIA_TRASH'),
            Type.Literal('ITEM_UNSYNC'),
            Type.Literal('ITEM_UPLOAD'),
            Type.Literal('LEGAL_HOLD_ASSIGNMENT_CREATE'),
            Type.Literal('LEGAL_HOLD_ASSIGNMENT_DELETE'),
            Type.Literal('LEGAL_HOLD_POLICY_CREATE'),
            Type.Literal('LEGAL_HOLD_POLICY_DELETE'),
            Type.Literal('LEGAL_HOLD_POLICY_UPDATE'),
            Type.Literal('LOCK'),
            Type.Literal('LOCK_CREATE'),
            Type.Literal('LOCK_DESTROY'),
            Type.Literal('LOGIN'),
            Type.Literal('MASTER_INVITE_ACCEPT'),
            Type.Literal('MASTER_INVITE_REJECT'),
            Type.Literal('METADATA_INSTANCE_CREATE'),
            Type.Literal('METADATA_INSTANCE_DELETE'),
            Type.Literal('METADATA_INSTANCE_UPDATE'),
            Type.Literal('METADATA_TEMPLATE_CREATE'),
            Type.Literal('METADATA_TEMPLATE_DELETE'),
            Type.Literal('METADATA_TEMPLATE_UPDATE'),
            Type.Literal('MOVE'),
            Type.Literal('NEW_USER'),
            Type.Literal('PREVIEW'),
            Type.Literal('REMOVE_DEVICE_ASSOCIATION'),
            Type.Literal('REMOVE_LOGIN_ACTIVITY_DEVICE'),
            Type.Literal('RENAME'),
            Type.Literal('RETENTION_POLICY_ASSIGNMENT_ADD'),
            Type.Literal('SHARE'),
            Type.Literal('SHARE_EXPIRATION'),
            Type.Literal('SHIELD_ALERT'),
            Type.Literal('SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED'),
            Type.Literal('SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED_MISSING_JUSTIFICATION'),
            Type.Literal('SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED'),
            Type.Literal('SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED_MISSING_JUSTIFICATION'),
            Type.Literal('SHIELD_JUSTIFICATION_APPROVAL'),
            Type.Literal('SIGN_DOCUMENT_ASSIGNED'),
            Type.Literal('SIGN_DOCUMENT_CANCELLED'),
            Type.Literal('SIGN_DOCUMENT_COMPLETED'),
            Type.Literal('SIGN_DOCUMENT_CONVERTED'),
            Type.Literal('SIGN_DOCUMENT_CREATED'),
            Type.Literal('SIGN_DOCUMENT_DECLINED'),
            Type.Literal('SIGN_DOCUMENT_EXPIRED'),
            Type.Literal('SIGN_DOCUMENT_SIGNED'),
            Type.Literal('SIGN_DOCUMENT_VIEWED_BY_SIGNED'),
            Type.Literal('SIGNER_DOWNLOADED'),
            Type.Literal('SIGNER_FORWARDED'),
            Type.Literal('STORAGE_EXPIRATION'),
            Type.Literal('TAG_ITEM_CREATE'),
            Type.Literal('TASK_ASSIGNMENT_CREATE'),
            Type.Literal('TASK_ASSIGNMENT_DELETE'),
            Type.Literal('TASK_ASSIGNMENT_UPDATE'),
            Type.Literal('TASK_CREATE'),
            Type.Literal('TASK_UPDATE'),
            Type.Literal('TERMS_OF_SERVICE_ACCEPT'),
            Type.Literal('TERMS_OF_SERVICE_REJECT'),
            Type.Literal('UNDELETE'),
            Type.Literal('UNLOCK'),
            Type.Literal('UNSHARE'),
            Type.Literal('UPDATE_COLLABORATION_EXPIRATION'),
            Type.Literal('UPDATE_SHARE_EXPIRATION'),
            Type.Literal('UPLOAD'),
            Type.Literal('USER_AUTHENTICATE_OAUTH2_ACCESS_TOKEN_CREATE'),
            Type.Literal('WATERMARK_LABEL_CREATE'),
            Type.Literal('WATERMARK_LABEL_DELETE'),
          ],
          {
            description: 'An event type that can trigger an event',
            examples: ['FILE_MARKED_MALICIOUS'],
          },
        ),
        Type.Any({ description: 'The event type that triggered this event' }),
      ]),
    ),
    recorded_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the event object was recorded in database',
        examples: ['2022-12-12T10:54:43-08:00'],
      }),
    ),
    session_id: Type.Optional(
      Type.String({
        description:
          'The session of the user that performed the action. Not all events will\npopulate this attribute.',
        examples: ['70090280850c8d2a1933c1'],
      }),
    ),
    source: Type.Optional(
      Type.Intersect([
        Type.Union([UserSchema, EventSourceSchema, FileSchema, FolderSchema]),
        Type.Any({
          description:
            'The resource that triggered this event. For more information,\ncheck out the guide on event triggers.',
        }),
      ]),
    ),
    type: Type.Optional(Type.String({ description: '`event`', examples: ['event'] })),
  },
  { ref: 'Event', description: 'The description of an event that happened within Box' },
)

export type Event = Static<typeof EventSchema>

export const EventsSchema = Type.Object(
  {
    chunk_size: Type.Optional(
      Type.Integer({
        description: 'The number of events returned in this response.',
        examples: [2],
      }),
    ),
    entries: Type.Optional(Type.Array(EventSchema)),
    next_stream_position: Type.Optional(
      Type.String({
        description: 'The stream position of the start of the next page (chunk)\nof events.',
        examples: ['1152922976252290886'],
      }),
    ),
  },
  { ref: 'Events', description: 'A list of event objects' },
)

export type Events = Static<typeof EventsSchema>

export const MetadataBaseSchema = Type.Object(
  {
    $parent: Type.Optional(
      Type.String({
        description:
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
        examples: ['folder_59449484661,'],
      }),
    ),
    $scope: Type.Optional(
      Type.String({
        description:
          'An ID for the scope in which this template\nhas been applied. This will be `enterprise_{enterprise_id}` for templates\ndefined for use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
        examples: ['enterprise_27335'],
      }),
    ),
    $template: Type.Optional(
      Type.String({ description: 'The name of the template', examples: ['marketingCollateral'] }),
    ),
    $version: Type.Optional(
      Type.Integer({
        description:
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a user-defined property is modified.',
        examples: [1],
      }),
    ),
  },
  { ref: 'Metadata--Base', description: 'The base representation of a metadata instance.' },
)

export type MetadataBase = Static<typeof MetadataBaseSchema>

export const MetadataSchema = MetadataBaseSchema

export type Metadata = Static<typeof MetadataSchema>

export const FileFullSchema = Type.Intersect(
  [
    FileSchema,
    Type.Object({
      allowed_invitee_roles: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('editor'),
            Type.Literal('viewer'),
            Type.Literal('previewer'),
            Type.Literal('uploader'),
            Type.Literal('previewer uploader'),
            Type.Literal('viewer uploader'),
            Type.Literal('co-owner'),
          ]),
          {
            description:
              'A list of the types of roles that user can be invited at\nwhen sharing this file.',
            examples: [['editor']],
          },
        ),
      ),
      classification: Type.Optional(
        Type.Union([
          Type.Intersect([
            Type.Object(
              {
                color: Type.Optional(
                  Type.String({
                    description:
                      'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                    examples: ['#FF0000'],
                  }),
                ),
                definition: Type.Optional(
                  Type.String({
                    description: 'An explanation of the meaning of this classification.',
                    examples: ['Content that should not be shared outside the company.'],
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'The name of the classification',
                    examples: ['Top Secret'],
                  }),
                ),
              },
              { description: 'The classification applied to an item' },
            ),
            Type.Any({ description: 'Details about the classification applied to this file.' }),
          ]),
          Type.Null(),
        ]),
      ),
      comment_count: Type.Optional(
        Type.Integer({ description: 'The number of comments on this file', examples: [10] }),
      ),
      disposition_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The retention expiration timestamp for the given file',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      expires_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When the file will automatically be deleted',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      expiring_embed_link: Type.Optional(
        Type.Intersect([
          Type.Intersect(
            [
              Type.Object(
                {
                  access_token: Type.Optional(
                    Type.String({
                      description: 'The requested access token.',
                      examples: [
                        'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
                      ],
                    }),
                  ),
                  expires_in: Type.Optional(
                    Type.Integer({
                      description:
                        'The time in seconds in seconds by which this token will expire.',
                      examples: [3600],
                    }),
                  ),
                  restricted_to: Type.Optional(
                    Type.Array(FileScopeSchema, {
                      description:
                        'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                    }),
                  ),
                  token_type: Type.Optional(
                    Type.Literal('bearer', {
                      description: 'The type of access token returned.',
                      examples: ['bearer'],
                    }),
                  ),
                },
                { description: 'The basics of an access token' },
              ),
              Type.Object({
                url: Type.Optional(
                  Type.String({
                    description:
                      'The actual expiring embed URL for this file, constructed\nfrom the file ID and access tokens specified in this object.',
                    examples: ['https://cloud.app.box.com/preview/expiring_embed/...'],
                  }),
                ),
              }),
            ],
            { description: 'An expiring Box Embed Link.' },
          ),
          Type.Any({
            description:
              'Requesting this field creates an expiring Box Embed URL for an\nembedded preview session in an `iframe`.\n\nThis URL will expire after 60 seconds and the session will\nexpire after 60 minutes.\n\nNot all file types are supported for these embed URLs. Box Embed\nis not optimized for mobile browsers and should not be used in web\nexperiences designed for mobile devices. Many UI elements, like\nthe **download** and **print** options might not show in mobile\nbrowsers.',
          }),
        ]),
      ),
      extension: Type.Optional(
        Type.String({
          description:
            'Indicates the (optional) file extension for this file. By default,\nthis is set to an empty string.',
          examples: ['pdf'],
        }),
      ),
      has_collaborations: Type.Optional(
        Type.Boolean({
          description: 'Specifies if this file has any other collaborators.',
          examples: [true],
        }),
      ),
      is_accessible_via_shared_link: Type.Optional(
        Type.Union([Type.Literal(true), Type.Literal(false)], {
          description:
            'Specifies if the file can be accessed\nvia the direct shared link or a shared link\nto a parent folder.',
          examples: [true],
        }),
      ),
      is_externally_owned: Type.Optional(
        Type.Boolean({
          description:
            'Specifies if this file is owned by a user outside of the\nauthenticated enterprise.',
          examples: [true],
        }),
      ),
      is_package: Type.Optional(
        Type.Boolean({
          description:
            'Indicates if the file is a package. Packages are commonly used\nby Mac Applications and can include iWork files.',
          examples: [true],
        }),
      ),
      lock: Type.Optional(
        Type.Union([
          Type.Intersect([
            Type.Object(
              {
                app_type: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal('gsuite'),
                        Type.Literal('office_wopi'),
                        Type.Literal('office_wopiplus'),
                        Type.Literal('other'),
                      ],
                      {
                        description:
                          'If the lock is managed by an application rather than a user, this\nfield identifies the type of the application that holds the lock.\nThis is an open enum and may be extended with additional values in\nthe future.',
                        examples: ['office_wopiplus'],
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                created_at: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'The time this lock was created at.',
                    examples: ['2012-12-12T10:53:43-08:00'],
                  }),
                ),
                created_by: Type.Optional(
                  Type.Intersect([
                    UserMiniSchema,
                    Type.Any({ description: 'The user who created the lock.' }),
                  ]),
                ),
                expired_at: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'The time this lock is to expire at, which might be in the past.',
                    examples: ['2012-12-12T10:53:43-08:00'],
                  }),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'The unique identifier for this lock',
                    examples: ['11446498'],
                  }),
                ),
                is_download_prevented: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not the file can be downloaded while locked.',
                    examples: [true],
                  }),
                ),
                type: Type.Optional(
                  Type.Literal('lock', { description: '`lock`', examples: ['lock'] }),
                ),
              },
              {
                description:
                  'The lock held on a file. A lock prevents a file from being moved,\nrenamed, or otherwise changed by anyone else than the user who created the\nlock.',
              },
            ),
            Type.Any({
              description:
                'The lock held on this file. If there is no lock, this can either\nbe `null` or have a timestamp in the past.',
            }),
          ]),
          Type.Null(),
        ]),
      ),
      metadata: Type.Optional(
        Type.Intersect([
          Type.Record(
            Type.String(),
            Type.Record(Type.String(), MetadataSchema, {
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
              examples: [
                {
                  marketingCollateral: {
                    $canEdit: true,
                    $id: '01234500-12f1-1234-aa12-b1d234cb567e',
                    $parent: 'folder_59449484661',
                    $scope: 'enterprise_27335',
                    $template: 'marketingCollateral',
                    $type: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
                    $typeVersion: 2,
                    $version: 1,
                  },
                },
              ],
            }),
            {
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
              examples: [
                {
                  enterprise_27335: {
                    marketingCollateral: {
                      $canEdit: true,
                      $id: '01234500-12f1-1234-aa12-b1d234cb567e',
                      $parent: 'folder_59449484661',
                      $scope: 'enterprise_27335',
                      $template: 'marketingCollateral',
                      $type: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
                      $typeVersion: 2,
                      $version: 1,
                    },
                  },
                },
              ],
            },
          ),
          Type.Any({
            description:
              'An object containing the metadata instances that have been\nattached to this file.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each file. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
          }),
        ]),
      ),
      permissions: Type.Optional(
        Type.Intersect([
          Type.Intersect(
            [
              Type.Object(
                {
                  can_delete: Type.Boolean({
                    description: 'Specifies if the current user can delete this item.',
                    examples: [true],
                  }),
                  can_download: Type.Boolean({
                    description: 'Specifies if the current user can download this item.',
                    examples: [true],
                  }),
                  can_invite_collaborator: Type.Boolean({
                    description:
                      'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                    examples: [true],
                  }),
                  can_rename: Type.Boolean({
                    description: 'Specifies if the user can rename this item.',
                    examples: [true],
                  }),
                  can_set_share_access: Type.Boolean({
                    description:
                      'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                    examples: [true],
                  }),
                  can_share: Type.Boolean({
                    description: 'Specifies if the user can create a shared link for this item.',
                    examples: [true],
                  }),
                },
                { description: 'The permissions that the authenticated user has for an item.' },
              ),
              Type.Object({
                can_annotate: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user can place annotations on this file.',
                    examples: [true],
                  }),
                ),
                can_comment: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user can place comments on this file.',
                    examples: [true],
                  }),
                ),
                can_preview: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user can preview this file.',
                    examples: [true],
                  }),
                ),
                can_upload: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user can upload a new version of this file.',
                    examples: [true],
                  }),
                ),
                can_view_annotations_all: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user view all annotations placed on this file',
                    examples: [true],
                  }),
                ),
                can_view_annotations_self: Type.Optional(
                  Type.Boolean({
                    description:
                      'Specifies if the user view annotations placed by themselves\non this file',
                    examples: [true],
                  }),
                ),
              }),
            ],
            { description: 'The permissions that the authenticated user has for a file.' },
          ),
          Type.Any({
            description: 'Describes the permissions that the current user has\nfor this file.',
          }),
          Type.Any(),
        ]),
      ),
      representations: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              entries: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      content: Type.Optional(
                        Type.Object(
                          {
                            url_template: Type.Optional(
                              Type.String({
                                description:
                                  "The download URL that can be used to fetch the representation.\nMake sure to make an authenticated API call to this endpoint.\n\nThis URL is a template and will require the `{+asset_path}` to\nbe replaced by a path. In general, for unpaged representations\nit can be replaced by an empty string.\n\nFor paged representations, replace the `{+asset_path}` with the\npage to request plus the extension for the file, for example\n`1.pdf`.\n\nWhen requesting the download URL the following additional\nquery params can be passed along.\n\n* `set_content_disposition_type` - Sets the\n`Content-Disposition` header in the API response with the\nspecified disposition type of either `inline` or `attachment`.\nIf not supplied, the `Content-Disposition` header is not\nincluded in the response.\n\n* `set_content_disposition_filename` - Allows the application to\n  define the representation's file name used in the\n  `Content-Disposition` header.  If not defined, the filename\n  is derived from the source file name in Box combined with the\n  extension of the representation.",
                                examples: [
                                  'https://dl.boxcloud.com/api/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048/content/{+asset_path}?watermark_content=4567',
                                ],
                              }),
                            ),
                          },
                          {
                            description:
                              'An object containing the URL that can be used to actually fetch\nthe representation.',
                          },
                        ),
                      ),
                      info: Type.Optional(
                        Type.Object(
                          {
                            url: Type.Optional(
                              Type.String({
                                description:
                                  'The API URL that can be used to get more info on this file\nrepresentation. Make sure to make an authenticated API call\nto this endpoint.',
                                examples: [
                                  'https://api.box.com/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048',
                                ],
                              }),
                            ),
                          },
                          {
                            description:
                              'An object containing the URL that can be used to fetch more info\non this representation.',
                          },
                        ),
                      ),
                      properties: Type.Optional(
                        Type.Object(
                          {
                            dimensions: Type.Optional(
                              Type.String({
                                description:
                                  'The width by height size of this representation in pixels.',
                                examples: ['2048x2048'],
                              }),
                            ),
                            paged: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates if the representation is build up out of multiple\npages.',
                                examples: [true],
                              }),
                            ),
                            thumb: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates if the representation can be used as a thumbnail of\nthe file.',
                                examples: [true],
                              }),
                            ),
                          },
                          {
                            description:
                              'An object containing the size and type of this presentation.',
                          },
                        ),
                      ),
                      representation: Type.Optional(
                        Type.String({
                          description: 'Indicates the file type of the returned representation.',
                          examples: ['png'],
                        }),
                      ),
                      status: Type.Optional(
                        Type.Object(
                          {
                            state: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('success'),
                                  Type.Literal('viewable'),
                                  Type.Literal('pending'),
                                  Type.Literal('none'),
                                ],
                                {
                                  description:
                                    'The status of the representation.\n\n* `success` defines the representation as ready to be viewed.\n* `viewable` defines a video to be ready for viewing.\n* `pending` defines the representation as to be generated. Retry\n  this endpoint to re-check the status.\n* `none` defines that the representation will be created when\n  requested. Request the URL defined in the `info` object to\n  trigger this generation.',
                                  examples: ['success'],
                                },
                              ),
                            ),
                          },
                          {
                            description: 'An object containing the status of this representation.',
                          },
                        ),
                      ),
                    },
                    { description: 'A file representation' },
                  ),
                  { description: 'A list of files' },
                ),
              ),
            },
            { description: 'A list of file representations' },
          ),
          Type.Any({
            description:
              'A list of representations for a file that can be used to\ndisplay a placeholder of the file in your application. By default\nthis returns all representations and we recommend using the\n`x-rep-hints` header to further customize the desired\nrepresentations.',
          }),
        ]),
      ),
      shared_link_permission_options: Type.Optional(
        Type.Union([
          Type.Array(
            Type.Union([
              Type.Literal('can_preview'),
              Type.Literal('can_download'),
              Type.Literal('can_edit'),
            ]),
            {
              description:
                'A list of the types of roles that user can be invited at\nwhen sharing this file.',
              examples: [['can_preview']],
            },
          ),
          Type.Null(),
        ]),
      ),
      tags: Type.Optional(
        Type.Intersect([
          Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 100,
            description:
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            examples: [['approved']],
          }),
          Type.Any(),
        ]),
      ),
      uploader_display_name: Type.Optional(
        Type.String({
          description:
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
          examples: ['Ellis Wiggins'],
        }),
      ),
      version_number: Type.Optional(
        Type.String({ description: 'The version number of this file', examples: ['1'] }),
      ),
      watermark_info: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              is_watermarked: Type.Optional(
                Type.Boolean({
                  description: 'Specifies if this item has a watermark applied.',
                  examples: [true],
                }),
              ),
            },
            { description: 'Details about the watermark applied to this item' },
          ),
          Type.Any({ description: 'Details about the watermark applied to this file' }),
        ]),
      ),
    }),
  ],
  {
    ref: 'File--Full',
    description:
      'A full representation of a file, as can be returned from any\nfile API endpoints by default',
  },
)

export type FileFull = Static<typeof FileFullSchema>

export const FileRequestSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the file request was created.',
      examples: ['2020-09-28T10:53:43-08:00'],
    }),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who created this file request.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The optional description of this file request. This is\nshown in the Box UI to users uploading files.\n\nThis defaults to description of the file request that was\ncopied to create this file request.',
          examples: ['Following documents are requested for your process'],
        }),
        Type.Null(),
      ]),
    ),
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this file. This can be used in combination with\nthe `If-Match` header when updating a file request. By providing that\nheader, a change will only be performed on the  file request if the `etag`\non the file request still matches the `etag` provided in the `If-Match`\nheader.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.',
        examples: ['2020-09-28T10:53:43-08:00'],
      }),
    ),
    folder: Type.Intersect([
      FolderMiniSchema,
      Type.Any({
        description:
          'The folder that this file request is associated with.\n\nFiles submitted through the file request form will be\nuploaded to this folder.',
      }),
    ]),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this file request.',
        examples: ['42037322'],
        readOnly: true,
      }),
    ),
    is_description_required: Type.Optional(
      Type.Boolean({
        description:
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
        examples: [true],
      }),
    ),
    is_email_required: Type.Optional(
      Type.Boolean({
        description:
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
        examples: [true],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description:
          'The status of the file request. This defaults\nto `active`.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis defaults to status of file request that was\ncopied to create this file request.',
        examples: ['active'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'The title of file request. This is shown\nin the Box UI to users uploading files.\n\nThis defaults to title of the file request that was\ncopied to create this file request.',
        examples: ['Please upload documents'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('file_request', {
        description: '`file_request`',
        examples: ['file_request'],
        readOnly: true,
      }),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the file request was last updated.',
      examples: ['2020-09-28T10:53:43-08:00'],
    }),
    updated_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who last modified this file request.' }),
        Type.Any(),
      ]),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The generated URL for this file request. This URL can be shared\nwith users to let them upload files to the associated folder.',
        examples: ['/f/19e57f40ace247278a8e3d336678c64a'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'FileRequest',
    description:
      'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
  },
)

export type FileRequest = Static<typeof FileRequestSchema>

export const FileRequestUpdateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
        examples: ['Please upload required documents'],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
        examples: ['2020-09-28T10:53:43-08:00'],
      }),
    ),
    is_description_required: Type.Optional(
      Type.Boolean({
        description:
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
        examples: [true],
      }),
    ),
    is_email_required: Type.Optional(
      Type.Boolean({
        description:
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
        examples: [true],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description:
          'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
        examples: ['active'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
        examples: ['Please upload required documents'],
      }),
    ),
  },
  { ref: 'FileRequestUpdateRequest', description: 'The request body to update a file request.' },
)

export type FileRequestUpdateRequest = Static<typeof FileRequestUpdateRequestSchema>

export const FileRequestCopyRequestSchema = Type.Intersect(
  [
    FileRequestUpdateRequestSchema,
    Type.Object({
      folder: Type.Optional(
        Type.Object(
          {
            id: Type.String({
              description: 'The ID of the folder to associate the new\nfile request to.',
              examples: ['42037322'],
            }),
            type: Type.Optional(
              Type.Literal('folder', { description: '`folder`', examples: ['folder'] }),
            ),
          },
          { description: 'The folder to associate the new file request to.' },
        ),
      ),
    }),
  ],
  { ref: 'FileRequestCopyRequest', description: 'The request body to copy a file request.' },
)

export type FileRequestCopyRequest = Static<typeof FileRequestCopyRequestSchema>

export const FileVersionSchema = Type.Intersect(
  [
    FileVersionMiniSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the file version object was created',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the file version object was last updated',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who last updated the file version' }),
        ]),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the file version', examples: ['tigers.jpeg'] }),
      ),
      purged_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When the file version object will be permanently deleted.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      restored_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When the file version was restored from the trash.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      restored_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who restored the file version from the trash.' }),
        ]),
      ),
      size: Type.Optional(
        Type.Integer({ description: 'Size of the file version in bytes', examples: [629644] }),
      ),
      trashed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When the file version object was trashed.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      trashed_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who trashed the file version' }),
        ]),
      ),
      uploader_display_name: Type.Optional(
        Type.String({
          description:
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
          examples: ['Ellis Wiggins'],
        }),
      ),
    }),
  ],
  { ref: 'FileVersion', description: 'A standard representation of a file version' },
)

export type FileVersion = Static<typeof FileVersionSchema>

export const FileVersionFullSchema = Type.Intersect(
  [
    FileVersionSchema,
    Type.Object({
      version_number: Type.Optional(
        Type.String({ description: 'The version number of this file version', examples: ['1'] }),
      ),
    }),
  ],
  {
    ref: 'FileVersion--Full',
    description:
      'A full representation of a file version, as can be returned from any\nfile version API endpoints by default',
  },
)

export type FileVersionFull = Static<typeof FileVersionFullSchema>

export const LegalHoldPolicyAssignmentBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this legal hold assignment',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('legal_hold_policy_assignment', {
        description: '`legal_hold_policy_assignment`',
        examples: ['legal_hold_policy_assignment'],
      }),
    ),
  },
  {
    ref: 'LegalHoldPolicyAssignment--Base',
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  },
)

export type LegalHoldPolicyAssignmentBase = Static<typeof LegalHoldPolicyAssignmentBaseSchema>

export const LegalHoldPolicyMiniSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this legal hold policy',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('legal_hold_policy', {
        description: '`legal_hold_policy`',
        examples: ['legal_hold_policy'],
      }),
    ),
  },
  { ref: 'LegalHoldPolicy--Mini', description: 'A mini legal hold policy' },
)

export type LegalHoldPolicyMini = Static<typeof LegalHoldPolicyMiniSchema>

export const LegalHoldPolicyAssignmentSchema = Type.Intersect(
  [
    LegalHoldPolicyAssignmentBaseSchema,
    Type.Object({
      assigned_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the legal hold policy assignment object was\ncreated',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      assigned_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created the legal hold policy\nassignment' }),
        ]),
      ),
      assigned_to: Type.Optional(
        Type.Intersect([
          Type.Union([FileSchema, FolderSchema, WebLinkSchema]),
          Type.Any({
            description:
              'The item that the the legal hold policy\nis assigned to. Includes type and ID.',
          }),
        ]),
      ),
      deleted_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            "When the assignment release request was sent.\n(Because it can take time for an assignment to fully\ndelete, this isn't quite the same time that the\nassignment is fully deleted). If null, Assignment\nwas not deleted.",
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      legal_hold_policy: Type.Optional(
        Type.Intersect([
          LegalHoldPolicyMiniSchema,
          Type.Any({ description: 'The policy that the legal hold policy assignment\nis part of' }),
        ]),
      ),
    }),
  ],
  {
    ref: 'LegalHoldPolicyAssignment',
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  },
)

export type LegalHoldPolicyAssignment = Static<typeof LegalHoldPolicyAssignmentSchema>

export const FileVersionLegalHoldSchema = Type.Object(
  {
    deleted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time that this File-Version-Legal-Hold was\ndeleted.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    file: Type.Optional(
      Type.Intersect([
        FileMiniSchema,
        Type.Any({
          description:
            'The file for the file version held.\nNote that there is no guarantee that the current\nversion of this file is held.',
        }),
      ]),
    ),
    file_version: Type.Optional(
      Type.Intersect([
        FileVersionMiniSchema,
        Type.Any({ description: 'The file version that is held' }),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this file version legal hold',
        examples: ['11446498'],
      }),
    ),
    legal_hold_policy_assignments: Type.Optional(
      Type.Array(LegalHoldPolicyAssignmentSchema, {
        description: 'List of assignments contributing to this Hold.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('file_version_legal_hold', {
        description: '`file_version_legal_hold`',
        examples: ['file_version_legal_hold'],
      }),
    ),
  },
  {
    ref: 'FileVersionLegalHold',
    description: 'File-Version-Legal-Hold is an entity representing all\nholds on a File Version.',
  },
)

export type FileVersionLegalHold = Static<typeof FileVersionLegalHoldSchema>

export const FileVersionLegalHoldsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(FileVersionLegalHoldSchema)) }),
  ],
  { ref: 'FileVersionLegalHolds', description: 'A list of file version legal holds.' },
)

export type FileVersionLegalHolds = Static<typeof FileVersionLegalHoldsSchema>

export const RetentionPolicyBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier that represents a retention policy.',
      examples: ['12345'],
    }),
    type: Type.Literal('retention_policy', {
      description: '`retention_policy`',
      examples: ['retention_policy'],
    }),
  },
  { ref: 'RetentionPolicy--Base', description: 'A base representation of a retention policy.' },
)

export type RetentionPolicyBase = Static<typeof RetentionPolicyBaseSchema>

export const RetentionPolicyMiniSchema = Type.Intersect(
  [
    RetentionPolicyBaseSchema,
    Type.Object({
      disposition_action: Type.Optional(
        Type.Union([Type.Literal('permanently_delete'), Type.Literal('remove_retention')], {
          description:
            'The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.',
          examples: ['permanently_delete'],
        }),
      ),
      policy_name: Type.Optional(
        Type.String({
          description: 'The name given to the retention policy.',
          examples: ['Some Policy Name'],
        }),
      ),
      retention_length: Type.Optional(
        Type.String({
          description:
            'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
          examples: ['365'],
        }),
      ),
    }),
  ],
  {
    ref: 'RetentionPolicy--Mini',
    description:
      'A mini representation of a retention policy, used when\nnested within another resource.',
  },
)

export type RetentionPolicyMini = Static<typeof RetentionPolicyMiniSchema>

export const FileVersionRetentionSchema = Type.Object(
  {
    applied_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this file version retention object was\ncreated',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    disposition_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the retention expires on this file\nversion retention',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    file: Type.Optional(
      Type.Intersect([
        FileMiniSchema,
        Type.Any({ description: 'The file this file version retention was applied to' }),
      ]),
    ),
    file_version: Type.Optional(
      Type.Intersect([
        FileVersionMiniSchema,
        Type.Any({ description: 'The file version this file version retention was\napplied to' }),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this file version retention.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('file_version_retention', {
        description: '`file_version_retention`',
        examples: ['file_version_retention'],
      }),
    ),
    winning_retention_policy: Type.Optional(
      Type.Intersect([
        RetentionPolicyMiniSchema,
        Type.Any({
          description:
            'The winning retention policy applied to this file\nversion retention. A file version can have multiple\nretention policies applied.',
        }),
      ]),
    ),
  },
  {
    ref: 'FileVersionRetention',
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key via  your application management console. For more information\nabout retention policies, please visit our help documentation',
  },
)

export type FileVersionRetention = Static<typeof FileVersionRetentionSchema>

export const FileVersionRetentionsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(FileVersionRetentionSchema)) }),
  ],
  { ref: 'FileVersionRetentions', description: 'A list of file version retentions.' },
)

export type FileVersionRetentions = Static<typeof FileVersionRetentionsSchema>

export const FileVersionsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(FileVersionSchema)) }),
  ],
  { ref: 'FileVersions', description: 'A list of file versions' },
)

export type FileVersions = Static<typeof FileVersionsSchema>

export const FilesSchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(FileSchema, { description: 'A list of files' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'The number of files.', examples: [1] }),
    ),
  },
  { ref: 'Files', description: 'A list of files' },
)

export type Files = Static<typeof FilesSchema>

export const FilesUnderRetentionSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(FileMiniSchema)) }),
  ],
  { ref: 'FilesUnderRetention', description: 'A list of files under retention.' },
)

export type FilesUnderRetention = Static<typeof FilesUnderRetentionSchema>

export const FolderFullSchema = Type.Intersect(
  [
    FolderSchema,
    Type.Object({
      allowed_invitee_roles: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('editor'),
            Type.Literal('viewer'),
            Type.Literal('previewer'),
            Type.Literal('uploader'),
            Type.Literal('previewer uploader'),
            Type.Literal('viewer uploader'),
            Type.Literal('co-owner'),
          ]),
          {
            description:
              'A list of the types of roles that user can be invited at\nwhen sharing this folder.',
            examples: [['editor']],
          },
        ),
      ),
      allowed_shared_link_access_levels: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('open'),
            Type.Literal('company'),
            Type.Literal('collaborators'),
          ]),
          {
            description:
              'A list of access levels that are available\nfor this folder.\n\nFor some folders, like the root folder, this will always\nbe an empty list as sharing is not allowed at that level.',
            examples: [['open']],
          },
        ),
      ),
      can_non_owners_invite: Type.Optional(
        Type.Intersect([
          Type.Boolean({
            description:
              'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
            examples: [true],
          }),
          Type.Any(),
        ]),
      ),
      can_non_owners_view_collaborators: Type.Optional(
        Type.Boolean({
          description:
            'Specifies if collaborators who are not owners\nof this folder are restricted from viewing other\ncollaborations on this folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.',
          examples: [true],
        }),
      ),
      classification: Type.Optional(
        Type.Union([
          Type.Intersect([
            Type.Object(
              {
                color: Type.Optional(
                  Type.String({
                    description:
                      'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                    examples: ['#FF0000'],
                  }),
                ),
                definition: Type.Optional(
                  Type.String({
                    description: 'An explanation of the meaning of this classification.',
                    examples: ['Content that should not be shared outside the company.'],
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'The name of the classification',
                    examples: ['Top Secret'],
                  }),
                ),
              },
              { description: 'The classification applied to an item' },
            ),
            Type.Any({ description: 'Details about the classification applied to this folder.' }),
          ]),
          Type.Null(),
        ]),
      ),
      has_collaborations: Type.Optional(
        Type.Boolean({
          description: 'Specifies if this folder has any other collaborators.',
          examples: [true],
        }),
      ),
      is_accessible_via_shared_link: Type.Optional(
        Type.Union([Type.Literal(true), Type.Literal(false)], {
          description:
            'Specifies if the folder can be accessed\nwith the direct shared link or a shared link\nto a parent folder.',
          examples: [true],
        }),
      ),
      is_collaboration_restricted_to_enterprise: Type.Optional(
        Type.Intersect([
          Type.Boolean({
            description:
              'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
            examples: [true],
          }),
          Type.Any(),
        ]),
      ),
      is_externally_owned: Type.Optional(
        Type.Boolean({
          description:
            'Specifies if this folder is owned by a user outside of the\nauthenticated enterprise.',
          examples: [true],
        }),
      ),
      metadata: Type.Optional(
        Type.Intersect([
          Type.Record(
            Type.String(),
            Type.Record(Type.String(), MetadataSchema, {
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
              examples: [
                {
                  marketingCollateral: {
                    $canEdit: true,
                    $id: '01234500-12f1-1234-aa12-b1d234cb567e',
                    $parent: 'folder_59449484661',
                    $scope: 'enterprise_27335',
                    $template: 'marketingCollateral',
                    $type: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
                    $typeVersion: 2,
                    $version: 1,
                  },
                },
              ],
            }),
            {
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
              examples: [
                {
                  enterprise_27335: {
                    marketingCollateral: {
                      $canEdit: true,
                      $id: '01234500-12f1-1234-aa12-b1d234cb567e',
                      $parent: 'folder_59449484661',
                      $scope: 'enterprise_27335',
                      $template: 'marketingCollateral',
                      $type: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
                      $typeVersion: 2,
                      $version: 1,
                    },
                  },
                },
              ],
            },
          ),
          Type.Any({
            description:
              'An object containing the metadata instances that have been\nattached to this folder.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each folder. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
          }),
        ]),
      ),
      permissions: Type.Optional(
        Type.Intersect([
          Type.Intersect(
            [
              Type.Object(
                {
                  can_delete: Type.Boolean({
                    description: 'Specifies if the current user can delete this item.',
                    examples: [true],
                  }),
                  can_download: Type.Boolean({
                    description: 'Specifies if the current user can download this item.',
                    examples: [true],
                  }),
                  can_invite_collaborator: Type.Boolean({
                    description:
                      'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                    examples: [true],
                  }),
                  can_rename: Type.Boolean({
                    description: 'Specifies if the user can rename this item.',
                    examples: [true],
                  }),
                  can_set_share_access: Type.Boolean({
                    description:
                      'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                    examples: [true],
                  }),
                  can_share: Type.Boolean({
                    description: 'Specifies if the user can create a shared link for this item.',
                    examples: [true],
                  }),
                },
                { description: 'The permissions that the authenticated user has for an item.' },
              ),
              Type.Object({
                can_upload: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user can upload into this folder.',
                    examples: [true],
                  }),
                ),
              }),
            ],
            { description: 'The permissions that the authenticated user has for a folder.' },
          ),
          Type.Any({
            description: 'Describes the permissions that the current user has\nfor this folder',
          }),
          Type.Any(),
        ]),
      ),
      sync_state: Type.Optional(
        Type.Union(
          [Type.Literal('synced'), Type.Literal('not_synced'), Type.Literal('partially_synced')],
          {
            description:
              "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
            examples: ['synced'],
          },
        ),
      ),
      tags: Type.Optional(
        Type.Intersect([
          Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 100,
            description:
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            examples: [['approved']],
          }),
          Type.Any(),
        ]),
      ),
      watermark_info: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              is_watermarked: Type.Optional(
                Type.Boolean({
                  description: 'Specifies if this item has a watermark applied.',
                  examples: [true],
                }),
              ),
            },
            { description: 'Details about the watermark applied to this item' },
          ),
          Type.Any({ description: 'Details about the watermark applied to this folder' }),
          Type.Any(),
        ]),
      ),
    }),
  ],
  {
    ref: 'Folder--Full',
    description:
      'A full representation of a folder, as can be returned from any\nfolder API endpoints by default',
  },
)

export type FolderFull = Static<typeof FolderFullSchema>

export const FolderLockSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the folder lock object was created.',
        examples: ['2020-09-14T23:12:53Z'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserBaseSchema,
        Type.Any({ description: 'The user or group that created the lock.' }),
      ]),
    ),
    folder: Type.Optional(
      Type.Intersect([
        FolderMiniSchema,
        Type.Any({ description: 'The folder that the lock applies to.' }),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this folder lock.',
        examples: ['12345678'],
      }),
    ),
    lock_type: Type.Optional(
      Type.String({ description: 'The lock type, always `freeze`.', examples: ['freeze'] }),
    ),
    locked_operations: Type.Optional(
      Type.Object(
        {
          delete: Type.Boolean({
            description: 'Whether deleting the folder is restricted.',
            examples: [true],
          }),
          move: Type.Boolean({
            description: 'Whether moving the folder is restricted.',
            examples: [true],
          }),
        },
        {
          description:
            'The operations that have been locked. Currently the `move`\nand `delete` operations cannot be locked separately, and both need to be\nset to `true`.\n',
        },
      ),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The object type, always `folder_lock`.',
        examples: ['folder_lock'],
      }),
    ),
  },
  {
    ref: 'FolderLock',
    description:
      'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
  },
)

export type FolderLock = Static<typeof FolderLockSchema>

export const FolderLocksSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(FolderLockSchema)) }),
  ],
  { ref: 'FolderLocks', description: 'A list of folder locks' },
)

export type FolderLocks = Static<typeof FolderLocksSchema>

export const GroupBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for this object', examples: ['11446498'] }),
    ),
    type: Type.Optional(Type.Literal('group', { description: '`group`', examples: ['group'] })),
  },
  { ref: 'Group--Base', description: 'A base representation of a group.' },
)

export type GroupBase = Static<typeof GroupBaseSchema>

export const GroupMiniSchema = Type.Intersect(
  [
    GroupBaseSchema,
    Type.Object({
      group_type: Type.Optional(
        Type.Union([Type.Literal('managed_group'), Type.Literal('all_users_group')], {
          description: 'The type of the group.',
          examples: ['managed_group'],
        }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the group', examples: ['Support'] }),
      ),
    }),
  ],
  {
    ref: 'Group--Mini',
    description: 'Mini representation of a group, including id and name of\ngroup.',
  },
)

export type GroupMini = Static<typeof GroupMiniSchema>

export const GroupSchema = Type.Intersect(
  [
    GroupMiniSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the group object was created',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the group object was last modified',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
    }),
  ],
  {
    ref: 'Group',
    description:
      'A standard representation of a group, as returned from any\ngroup API endpoints by default',
  },
)

export type Group = Static<typeof GroupSchema>

export const GroupFullSchema = Type.Intersect(
  [
    GroupSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'Human readable description of the group.',
          examples: ['Support Group - as imported from Active Directory'],
        }),
      ),
      external_sync_identifier: Type.Optional(
        Type.String({
          description:
            'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group. Example values of this field\ncould be an Active Directory Object ID or a Google\nGroup ID.  We recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
          examples: ['AD:123456'],
        }),
      ),
      invitability_level: Type.Optional(
        Type.Union(
          [
            Type.Literal('admins_only'),
            Type.Literal('admins_and_members'),
            Type.Literal('all_managed_users'),
          ],
          {
            description:
              "Specifies who can invite the group to collaborate\non items.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            examples: ['admins_only'],
          },
        ),
      ),
      member_viewability_level: Type.Optional(
        Type.Union(
          [
            Type.Literal('admins_only'),
            Type.Literal('admins_and_members'),
            Type.Literal('all_managed_users'),
          ],
          {
            description:
              "Specifies who can view the members of the group\n(Get Memberships for Group).\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
            examples: ['admins_only'],
          },
        ),
      ),
      permissions: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              can_invite_as_collaborator: Type.Optional(
                Type.Boolean({
                  description:
                    'Specifies if the user can invite the group to collaborate on any items.',
                  examples: [true],
                }),
              ),
            },
            { description: 'The permissions that the authenticated user has for a group.' },
          ),
          Type.Any({
            description: 'Describes the permissions that the current user has\nfor this group.',
          }),
        ]),
      ),
      provenance: Type.Optional(
        Type.String({
          maxLength: 255,
          description:
            'Keeps track of which external source this group is\ncoming from (e.g. "Active Directory", "Google Groups",\n"Facebook Groups").  Setting this will\nalso prevent Box users from editing the group name\nand its members directly via the Box web application.\nThis is desirable for one-way syncing of groups.',
          examples: ['Active Directory'],
        }),
      ),
    }),
  ],
  {
    ref: 'Group--Full',
    description:
      'Groups contain a set of users, and can be used in place of\nusers in some operations, such as collaborations.',
  },
)

export type GroupFull = Static<typeof GroupFullSchema>

export const GroupMembershipSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time this membership was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    group: Type.Optional(
      Type.Intersect([
        GroupMiniSchema,
        Type.Any({ description: 'The group that the membership applies to' }),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this group membership',
        examples: ['11446498'],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time this membership was last modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    role: Type.Optional(
      Type.Union([Type.Literal('member'), Type.Literal('admin')], {
        description: 'The role of the user in the group.',
        examples: ['member'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('group_membership', {
        description: '`group_membership`',
        examples: ['group_membership'],
      }),
    ),
    user: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user that the membership applies to' }),
      ]),
    ),
  },
  {
    ref: 'GroupMembership',
    description: 'Membership is used to signify that a user is part of a\ngroup.',
  },
)

export type GroupMembership = Static<typeof GroupMembershipSchema>

export const GroupMembershipsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(GroupMembershipSchema)) }),
  ],
  { ref: 'GroupMemberships', description: 'A list of group memberships.' },
)

export type GroupMemberships = Static<typeof GroupMembershipsSchema>

export const GroupsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(GroupMiniSchema)) }),
  ],
  { ref: 'Groups', description: 'A list of groups.' },
)

export type Groups = Static<typeof GroupsSchema>

export const InviteSchema = Type.Object(
  {
    actionable_by: Type.Optional(UserMiniSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the invite was created',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for this invite', examples: ['11446498'] }),
    ),
    invited_by: Type.Optional(UserMiniSchema),
    invited_to: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description: 'The unique identifier for this enterprise.',
              examples: ['11446498'],
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The name of the enterprise', examples: ['Acme Inc.'] }),
          ),
          type: Type.Optional(
            Type.Literal('enterprise', { description: '`enterprise`', examples: ['enterprise'] }),
          ),
        },
        { description: 'A representation of a Box enterprise' },
      ),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the invite was modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the invite', examples: ['pending'] }),
    ),
    type: Type.Optional(Type.Literal('invite', { description: '`invite`', examples: ['invite'] })),
  },
  { ref: 'Invite', description: 'An invite for a user to an enterprise.' },
)

export type Invite = Static<typeof InviteSchema>

export const KeywordSkillCardSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      }),
    ),
    entries: Type.Array(
      Type.Object(
        {
          text: Type.Optional(
            Type.String({ description: 'The text of the keyword.', examples: ['keyword1'] }),
          ),
        },
        { description: 'An entry in the `entries` attribute of a metadata card' },
      ),
      { description: 'An list of entries in the metadata card.' },
    ),
    invocation: Type.Object(
      {
        id: Type.String({
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          examples: ['image-recognition-service-123'],
        }),
        type: Type.Literal('skill_invocation', {
          description: '`skill_invocation`',
          examples: ['skill_invocation'],
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    skill: Type.Object(
      {
        id: Type.String({
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
          examples: ['image-recognition-service'],
        }),
        type: Type.Literal('service', { description: '`service`', examples: ['service'] }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    skill_card_title: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({
              description: 'An optional identifier for the title.',
              examples: ['labels'],
            }),
          ),
          message: Type.String({
            description: 'The actual title to show in the UI.',
            examples: ['Labels'],
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill_card_type: Type.Literal('keyword', { description: '`keyword`', examples: ['keyword'] }),
    type: Type.Literal('skill_card', { description: '`skill_card`', examples: ['skill_card'] }),
  },
  { ref: 'KeywordSkillCard', description: 'A skill card that contains a set of keywords' },
)

export type KeywordSkillCard = Static<typeof KeywordSkillCardSchema>

export const LegalHoldPolicySchema = Type.Intersect(
  [
    LegalHoldPolicyMiniSchema,
    Type.Object({
      assignment_counts: Type.Optional(
        Type.Object(
          {
            file: Type.Optional(
              Type.Integer({
                description: 'The number of files this policy is applied to',
                examples: [3],
              }),
            ),
            file_version: Type.Optional(
              Type.Integer({
                description: 'The number of file versions this policy is applied to',
                examples: [4],
              }),
            ),
            folder: Type.Optional(
              Type.Integer({
                description: 'The number of folders this policy is applied to',
                examples: [2],
              }),
            ),
            user: Type.Optional(
              Type.Integer({
                description: 'The number of users this policy is applied to',
                examples: [1],
              }),
            ),
          },
          { description: 'Counts of assignments within this a legal hold policy by item type' },
        ),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the legal hold policy object was created',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created the legal hold policy object' }),
        ]),
      ),
      deleted_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            "When the policy release request was sent. (Because\nit can take time for a policy to fully delete, this\nisn't quite the same time that the policy is fully deleted).\n\nIf `null`, the policy was not deleted.",
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      description: Type.Optional(
        Type.String({
          maxLength: 500,
          description:
            'Description of the legal hold policy. Optional\nproperty with a 500 character limit.',
          examples: ['Postman created policy'],
        }),
      ),
      filter_ended_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'User-specified, optional date filter applies to\nCustodian assignments only',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      filter_started_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'User-specified, optional date filter applies to\nCustodian assignments only',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'When the legal hold policy object was modified.\nDoes not update when assignments are added or removed.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      policy_name: Type.Optional(
        Type.String({
          maxLength: 254,
          description: 'Name of the legal hold policy.',
          examples: ['Policy 4'],
        }),
      ),
      release_notes: Type.Optional(
        Type.String({
          maxLength: 500,
          description: 'Optional notes about why the policy was created.',
          examples: ['Example'],
        }),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('active'),
            Type.Literal('applying'),
            Type.Literal('releasing'),
            Type.Literal('released'),
          ],
          {
            description:
              "* 'active' - the policy is not in a transition state\n* 'applying' - that the policy is in the process of\n  being applied\n* 'releasing' - that the process is in the process\n  of being released\n* 'released' - the policy is no longer active",
            examples: ['active'],
          },
        ),
      ),
    }),
  ],
  {
    ref: 'LegalHoldPolicy',
    description:
      'Legal Hold Policy information describes the basic\ncharacteristics of the Policy, such as name, description,\nand filter dates.',
  },
)

export type LegalHoldPolicy = Static<typeof LegalHoldPolicySchema>

export const LegalHoldPoliciesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(LegalHoldPolicySchema)) }),
  ],
  { ref: 'LegalHoldPolicies', description: 'A list of legal hold policies.' },
)

export type LegalHoldPolicies = Static<typeof LegalHoldPoliciesSchema>

export const LegalHoldPolicyAssignmentsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(LegalHoldPolicyAssignmentBaseSchema)) }),
  ],
  { ref: 'LegalHoldPolicyAssignments', description: 'A list of legal hold policies assignments.' },
)

export type LegalHoldPolicyAssignments = Static<typeof LegalHoldPolicyAssignmentsSchema>

export const MetadataFullSchema = Type.Intersect(
  [
    MetadataSchema,
    Type.Object({
      $canEdit: Type.Optional(
        Type.Boolean({
          description: 'Whether the user can edit this metadata instance.',
          examples: [true],
        }),
      ),
      $id: Type.Optional(
        Type.String({
          format: 'uuid',
          maxLength: 36,
          description: 'A UUID to identify the metadata instance.',
          examples: ['01234500-12f1-1234-aa12-b1d234cb567e'],
        }),
      ),
      $type: Type.Optional(
        Type.String({
          description:
            'A unique identifier for the "type" of this instance. This is an\ninternal system property and should not be used by a client\napplication.',
          examples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'],
        }),
      ),
      $typeVersion: Type.Optional(
        Type.Integer({
          description:
            'The last-known version of the template of the object. This is an\ninternal system property and should not be used by a client\napplication.',
          examples: [2],
        }),
      ),
    }),
    Type.Record(Type.String(), Type.Any({ examples: ['Aaron Levie'] })),
  ],
  {
    ref: 'Metadata--Full',
    description: 'An instance of a metadata template, which has been applied to a file or\nfolder.',
  },
)

export type MetadataFull = Static<typeof MetadataFullSchema>

export const MetadataCascadePolicySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the metadata cascade policy object',
        examples: ['6fd4ff89-8fc1-42cf-8b29-1890dedd26d7'],
      }),
    ),
    owner_enterprise: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description: 'The ID of the enterprise that owns the policy.',
              examples: ['690678'],
            }),
          ),
          type: Type.Optional(
            Type.Literal('enterprise', { description: '`enterprise`', examples: ['enterprise'] }),
          ),
        },
        { description: 'The enterprise that owns this policy.' },
      ),
    ),
    parent: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description: 'The ID of the folder the policy is applied to.',
              examples: ['1234567'],
            }),
          ),
          type: Type.Optional(
            Type.Literal('folder', { description: '`folder`', examples: ['folder'] }),
          ),
        },
        { description: 'Represent the folder the policy is applied to.' },
      ),
    ),
    scope: Type.Optional(
      Type.Union([Type.Literal('global'), Type.Literal('enterprise_*')], {
        description:
          "The scope of the of the template that is cascaded down to the folder's\nchildren.",
        examples: ['global'],
      }),
    ),
    templateKey: Type.Optional(
      Type.String({
        description:
          "The key of the template that is cascaded down to the folder's\nchildren.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
        examples: ['productInfo'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('metadata_cascade_policy', {
        description: '`metadata_cascade_policy`',
        examples: ['metadata_cascade_policy'],
      }),
    ),
  },
  {
    ref: 'MetadataCascadePolicy',
    description:
      'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
  },
)

export type MetadataCascadePolicy = Static<typeof MetadataCascadePolicySchema>

export const MetadataCascadePoliciesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(MetadataCascadePolicySchema)) }),
  ],
  { ref: 'MetadataCascadePolicies', description: 'A list of metadata cascade policies.' },
)

export type MetadataCascadePolicies = Static<typeof MetadataCascadePoliciesSchema>

export const MetadataFieldFilterDateRangeSchema = Type.Record(
  Type.String(),
  Type.Object(
    {
      gt: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
          examples: ['2016-08-01T00:00:00Z'],
        }),
      ),
      lt: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
          examples: ['2017-08-01T00:00:00Z'],
        }),
      ),
    },
    {
      description: 'Match a `date` metadata field to a range of values.',
      examples: [{ gt: '2016-08-01T00:00:00Z', lt: '2017-08-01T00:00:00Z' }],
    },
  ),
  {
    ref: 'MetadataFieldFilterDateRange',
    description:
      'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
    examples: [{ expirationDate: { gt: '2016-08-01T00:00:00Z', lt: '2017-08-01T00:00:00Z' } }],
  },
)

export type MetadataFieldFilterDateRange = Static<typeof MetadataFieldFilterDateRangeSchema>

export const MetadataFieldFilterFloatSchema = Type.Record(
  Type.String(),
  Type.Number({
    description:
      'A mapping between a metadata `float` field key and\nthe value to match search results on.',
    examples: [10000],
  }),
  {
    ref: 'MetadataFieldFilterFloat',
    description: 'Specifies which `float` field on the template to filter the search\nresults by.',
    examples: [{ contractValue: 10000 }],
  },
)

export type MetadataFieldFilterFloat = Static<typeof MetadataFieldFilterFloatSchema>

export const MetadataFieldFilterFloatRangeSchema = Type.Record(
  Type.String(),
  Type.Object(
    {
      gt: Type.Optional(
        Type.Number({
          description:
            'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
          examples: [100000],
        }),
      ),
      lt: Type.Optional(
        Type.Number({
          description:
            'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
          examples: [200000],
        }),
      ),
    },
    {
      description:
        'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
      examples: [{ gt: 100000, lt: 200000 }],
    },
  ),
  {
    ref: 'MetadataFieldFilterFloatRange',
    description:
      'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
    examples: [{ contractValue: { gt: 100000, lt: 200000 } }],
  },
)

export type MetadataFieldFilterFloatRange = Static<typeof MetadataFieldFilterFloatRangeSchema>

export const MetadataFieldFilterMultiSelectSchema = Type.Record(
  Type.String(),
  Type.Array(Type.String(), {
    description:
      'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
    examples: [['online', 'enterprise']],
  }),
  {
    ref: 'MetadataFieldFilterMultiSelect',
    description:
      'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
    examples: [{ category: ['online', 'enterprise'] }],
  },
)

export type MetadataFieldFilterMultiSelect = Static<typeof MetadataFieldFilterMultiSelectSchema>

export const MetadataFieldFilterStringSchema = Type.Record(
  Type.String(),
  Type.String({
    description:
      'A mapping between a metadata `string` field key and\nthe value to match search results on.',
    examples: ['online'],
  }),
  {
    ref: 'MetadataFieldFilterString',
    description: 'Specifies which text field on the template to filter the search\nresults by.',
    examples: [{ category: 'online' }],
  },
)

export type MetadataFieldFilterString = Static<typeof MetadataFieldFilterStringSchema>

export const MetadataFilterSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        Type.Union([
          MetadataFieldFilterStringSchema,
          MetadataFieldFilterFloatSchema,
          MetadataFieldFilterMultiSelectSchema,
          MetadataFieldFilterFloatRangeSchema,
          MetadataFieldFilterDateRangeSchema,
        ]),
        Type.Any({
          description:
            'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
        }),
        Type.Any({ examples: [{ category: 'online', contractValue: 1000000 }] }),
      ]),
    ),
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('global'),
          Type.Literal('enterprise'),
          Type.Literal('enterprise_{enterprise_id}'),
        ],
        {
          description:
            'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
          examples: ['enterprise'],
        },
      ),
    ),
    templateKey: Type.Optional(
      Type.String({
        description:
          "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
        examples: ['contract'],
      }),
    ),
  },
  { ref: 'MetadataFilter', description: 'A metadata template to filter the search results by.' },
)

export type MetadataFilter = Static<typeof MetadataFilterSchema>

export const MetadataQuerySchema = Type.Object(
  {
    ancestor_folder_id: Type.String({
      description:
        'The ID of the folder that you are restricting the query to. A\nvalue of zero will return results from all folders you have access\nto. A non-zero value will only return results found in the folder\ncorresponding to the ID or in any of its subfolders.',
      examples: ['0'],
    }),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'By default, this endpoint returns only the most basic info about the items for\nwhich the query matches. This attribute can be used to specify a list of\nadditional attributes to return for any item, including its metadata.\n\nThis attribute takes a list of item fields, metadata template identifiers,\nor metadata template field identifiers.\n\nFor example:\n\n* `created_by` will add the details of the user who created the item to\nthe response.\n* `metadata.<scope>.<templateKey>` will return the mini-representation\nof the metadata instance identified by the `scope` and `templateKey`.\n* `metadata.<scope>.<templateKey>.<field>` will return all the mini-representation\nof the metadata instance identified by the `scope` and `templateKey` plus\nthe field specified by the `field` name. Multiple fields for the same\n`scope` and `templateKey` can be defined.',
        examples: [
          [
            'extension',
            'created_at',
            'item_status',
            'metadata.enterprise_1234.contracts',
            'metadata.enterprise_1234.regions.location',
          ],
        ],
      }),
    ),
    from: Type.String({
      description:
        'Specifies the template used in the query. Must be in the form\n`scope.templateKey`. Not all templates can be used in this field,\nmost notably the built-in, Box-provided classification templates\ncan not be used in a query.',
      examples: ['enterprise_123456.someTemplate'],
    }),
    limit: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'A value between 0 and 100 that indicates the maximum number of results\nto return for a single request. This only specifies a maximum\nboundary and will not guarantee the minimum number of results\nreturned.',
        examples: [50],
        default: 100,
      }),
    ),
    marker: Type.Optional(
      Type.String({
        description: 'Marker to use for requesting the next page.',
        examples: [
          'AAAAAmVYB1FWec8GH6yWu2nwmanfMh07IyYInaa7DZDYjgO1H4KoLW29vPlLY173OKsci6h6xGh61gG73gnaxoS+o0BbI1/h6le6cikjlupVhASwJ2Cj0tOD9wlnrUMHHw3/ISf+uuACzrOMhN6d5fYrbidPzS6MdhJOejuYlvsg4tcBYzjauP3+VU51p77HFAIuObnJT0ff',
        ],
      }),
    ),
    order_by: Type.Optional(
      Type.Array(
        Type.Object(
          {
            direction: Type.Optional(
              Type.Union(
                [
                  Type.Literal('ASC'),
                  Type.Literal('DESC'),
                  Type.Literal('asc'),
                  Type.Literal('desc'),
                ],
                {
                  description:
                    'The direction to order by, either ascending or descending.\n\nThe `ordering` direction must be the same for each item in the\narray.',
                  examples: ['asc'],
                },
              ),
            ),
            field_key: Type.Optional(
              Type.String({
                description:
                  'The metadata template field to order by.\n\nThe `field_key` represents the `key` value of a field from the\nmetadata template being searched for.',
                examples: ['amount'],
              }),
            ),
          },
          {
            description:
              'An object representing one of the metadata template fields to sort the\nmetadata query results by.',
          },
        ),
        {
          description:
            'A list of template fields and directions to sort the metadata query\nresults by.\n\nThe ordering `direction` must be the same for each item in the array.',
        },
      ),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'The query to perform. A query is a logical expression that is very similar\nto a SQL `SELECT` statement. Values in the search query can be turned into\nparameters specified in the `query_param` arguments list to prevent having\nto manually insert search values into the query string.\n\nFor example, a value of `:amount` would represent the `amount` value in\n`query_params` object.',
        examples: ['value >= :amount'],
      }),
    ),
    query_params: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            'The value for the argument being used in the metadata search.\n\nThe type of this parameter must match the type of the corresponding\nmetadata template field.',
          examples: ['100'],
        }),
        {
          description:
            'Set of arguments corresponding to the parameters specified in the\n`query`. The type of each parameter used in the `query_params` must match\nthe type of the corresponding metadata template field.',
          examples: [{ amount: '100' }],
        },
      ),
    ),
  },
  {
    ref: 'MetadataQuery',
    description:
      'Create a search using SQL-like syntax to return items that match specific\nmetadata.',
  },
)

export type MetadataQuery = Static<typeof MetadataQuerySchema>

export const MetadataQueryIndexSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(
        Type.Object({
          key: Type.Optional(
            Type.String({
              description: 'The metadata template field key.',
              examples: ['vendor name'],
            }),
          ),
          sort_direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description: 'The sort direction of the field.',
              examples: ['asc'],
            }),
          ),
        }),
        { description: 'A list of template fields which make up the index.' },
      ),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID of the metadata query index.', examples: ['-9876'] }),
    ),
    status: Type.Union(
      [Type.Literal('building'), Type.Literal('active'), Type.Literal('disabled')],
      { description: 'The status of the metadata query index', examples: ['active'] },
    ),
    type: Type.String({
      description: 'Value is always `metadata_query_index`',
      examples: ['metadata_query_index'],
    }),
  },
  { ref: 'MetadataQueryIndex', description: 'A metadata query index' },
)

export type MetadataQueryIndex = Static<typeof MetadataQueryIndexSchema>

export const MetadataQueryIndicesSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(MetadataQueryIndexSchema, {
        description: 'A collection of metadata query indices.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description: 'The limit that was used for this request.',
        examples: [100],
        default: 100,
      }),
    ),
    next_marker: Type.Optional(
      Type.String({
        description: 'The marker for the start of the next page of results.',
        examples: [
          '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
        ],
      }),
    ),
  },
  { ref: 'MetadataQueryIndices', description: 'A collection of metadata query indices.' },
)

export type MetadataQueryIndices = Static<typeof MetadataQueryIndicesSchema>

export const MetadataQueryResultsSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(Type.Union([FileSchema, FolderSchema]), {
        description:
          'The mini representation of the files and folders that match the search\nterms.\n\nBy default, this endpoint returns only the most basic info about the\nitems. To get additional fields for each item, including any of the\nmetadata, use the `fields` attribute in the query.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        examples: [100],
        default: 100,
      }),
    ),
    next_marker: Type.Optional(
      Type.String({
        description: 'The marker for the start of the next page of results.',
        examples: [
          '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
        ],
      }),
    ),
  },
  {
    ref: 'MetadataQueryResults',
    description: 'A page of files and folders that matched the metadata query.',
  },
)

export type MetadataQueryResults = Static<typeof MetadataQueryResultsSchema>

export const MetadataTemplateSchema = Type.Object(
  {
    copyInstanceOnItemCopy: Type.Optional(
      Type.Boolean({
        description: 'Whether or not to include the metadata when a file or folder is copied.',
        examples: [true],
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        maxLength: 4096,
        description:
          'The display name of the template. This can be seen in the Box web app\nand mobile apps.',
        examples: ['Product Info'],
      }),
    ),
    fields: Type.Optional(
      Type.Array(
        Type.Intersect(
          [
            Type.Object(
              {
                description: Type.Optional(
                  Type.String({
                    maxLength: 4096,
                    description: 'A description of the field. This is not shown to the user.',
                    examples: ['The category'],
                  }),
                ),
                displayName: Type.String({
                  maxLength: 4096,
                  description:
                    'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                  examples: ['Category'],
                }),
                hidden: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                    examples: [true],
                  }),
                ),
                key: Type.String({
                  maxLength: 256,
                  description:
                    'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                  examples: ['category'],
                }),
                options: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        key: Type.String({
                          description:
                            'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                          examples: ['Category 1'],
                        }),
                      },
                      {
                        description:
                          'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                      },
                    ),
                    {
                      description:
                        'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                    },
                  ),
                ),
                type: Type.Union(
                  [
                    Type.Literal('string'),
                    Type.Literal('float'),
                    Type.Literal('date'),
                    Type.Literal('enum'),
                    Type.Literal('multiSelect'),
                  ],
                  {
                    description:
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
                    examples: ['string'],
                  },
                ),
              },
              {
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
              },
            ),
            Type.Object({
              id: Type.Optional(
                Type.String({
                  description: 'The unique ID of the metadata template field.',
                  examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
                }),
              ),
              options: Type.Optional(
                Type.Array(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          key: Type.String({
                            description:
                              'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                            examples: ['Category 1'],
                          }),
                        },
                        {
                          description:
                            'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                        },
                      ),
                      Type.Object({
                        id: Type.Optional(
                          Type.String({
                            description: 'The internal unique identifier of the the option.',
                            examples: ['45dc2849-a4a7-40a9-a751-4a699a589190'],
                          }),
                        ),
                      }),
                    ],
                    {
                      description:
                        'An option for a Metadata Template Field.\n\nOptions are only present for fields of type `enum` and\n`multiSelect`. Options represent the value(s) a user can\nselect for the field either through the UI or through the API.',
                    },
                  ),
                  {
                    description:
                      'A list of options for this field. This is used in combination\nwith the `enum` and `multiSelect` field types.',
                  },
                ),
              ),
            }),
          ],
          {
            description:
              'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
          },
        ),
        {
          description:
            'An ordered list of template fields which are part of the template. Each\nfield can be a regular text field, date field, number field, as well as a\nsingle or multi-select list.',
        },
      ),
    ),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
        examples: [true],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the metadata template.',
        examples: ['58063d82-4128-7b43-bba9-92f706befcdf'],
      }),
    ),
    scope: Type.Optional(
      Type.String({
        description:
          'The scope of the metadata template can either be `global` or\n`enterprise_*`. The `global` scope is used for templates that are\navailable to any Box enterprise. The `enterprise_*` scope represents\ntemplates that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
        examples: ['enterprise_123456'],
      }),
    ),
    templateKey: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z_][-a-zA-Z0-9_]*$',
        maxLength: 64,
        description:
          'A unique identifier for the template. This identifier is unique across\nthe `scope` of the enterprise to which the metadata template is being\napplied, yet is not necessarily unique across different enterprises.',
        examples: ['productInfo'],
      }),
    ),
    type: Type.Literal('metadata_template', {
      description: '`metadata_template`',
      examples: ['metadata_template'],
    }),
  },
  {
    ref: 'MetadataTemplate',
    description: 'A template for metadata that can be applied to files and folders',
  },
)

export type MetadataTemplate = Static<typeof MetadataTemplateSchema>

export const MetadataTemplatesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(MetadataTemplateSchema)) }),
  ],
  { ref: 'MetadataTemplates', description: 'A list of metadata templates' },
)

export type MetadataTemplates = Static<typeof MetadataTemplatesSchema>

export const MetadatasSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(MetadataSchema, {
        description: 'A list of metadata instances, as applied to this file or folder.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description: 'The limit that was used for this page of results.',
        examples: [100],
      }),
    ),
  },
  {
    ref: 'Metadatas',
    description: 'A list of metadata instances that have been applied to a file or folder.',
  },
)

export type Metadatas = Static<typeof MetadatasSchema>

export const OAuth2ErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'The type of the error returned.', examples: ['invalid_client'] }),
    ),
    error_description: Type.Optional(
      Type.String({
        description: 'The type of the error returned.',
        examples: ['The client credentials are not valid'],
      }),
    ),
  },
  { ref: 'OAuth2Error', description: 'An OAuth 2.0 error' },
)

export type OAuth2Error = Static<typeof OAuth2ErrorSchema>

export const PostOAuth2RevokeSchema = Type.Object(
  {
    client_id: Type.Optional(
      Type.String({
        description: 'The Client ID of the application requesting to revoke the\naccess token.',
        examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description: 'The client secret of the application requesting to revoke\nan access token.',
        examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
      }),
    ),
    token: Type.Optional(
      Type.String({
        description: 'The access token to revoke.',
        examples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'],
      }),
    ),
    grant_type: Type.Unknown(),
  },
  { ref: 'PostOAuth2Revoke', description: 'A request to revoke an OAuth 2.0 token' },
)

export type PostOAuth2Revoke = Static<typeof PostOAuth2RevokeSchema>

export const PostOAuth2TokenSchema = Type.Object(
  {
    actor_token: Type.Optional(
      Type.String({
        description:
          'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
    ),
    actor_token_type: Type.Optional(
      Type.Literal('urn:ietf:params:oauth:token-type:id_token', {
        description:
          'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['urn:ietf:params:oauth:token-type:id_token'],
      }),
    ),
    assertion: Type.Optional(
      Type.String({
        description:
          'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
        examples: ['xxxxx.yyyyy.zzzzz'],
      }),
    ),
    box_shared_link: Type.Optional(
      Type.String({
        description:
          'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
        examples: ['https://cloud.box.com/s/123456'],
      }),
    ),
    box_subject_id: Type.Optional(
      Type.String({
        description:
          'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
        examples: ['123456789'],
      }),
    ),
    box_subject_type: Type.Optional(
      Type.Union([Type.Literal('enterprise'), Type.Literal('user')], {
        description: 'Used in combination with `client_credentials` as the `grant_type`.',
        examples: ['enterprise'],
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
        examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description:
          'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
        examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
      }),
    ),
    code: Type.Optional(
      Type.String({
        description:
          'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
        examples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'],
      }),
    ),
    grant_type: Type.Union(
      [
        Type.Literal('authorization_code'),
        Type.Literal('refresh_token'),
        Type.Literal('client_credentials'),
        Type.Literal('urn:ietf:params:oauth:grant-type:jwt-bearer'),
        Type.Literal('urn:ietf:params:oauth:grant-type:token-exchange'),
      ],
      {
        description:
          'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
        examples: ['authorization_code'],
      },
    ),
    refresh_token: Type.Optional(
      Type.String({
        description:
          'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
    ),
    resource: Type.Optional(
      Type.String({
        description: 'Full URL for the file that the token should be generated for.',
        examples: ['https://api.box.com/2.0/files/123456'],
      }),
    ),
    scope: Type.Optional(
      Type.String({
        description:
          'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**.',
        examples: ['item_upload item_preview base_explorer'],
      }),
    ),
    subject_token: Type.Optional(
      Type.String({
        description:
          'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
    ),
    subject_token_type: Type.Optional(
      Type.Literal('urn:ietf:params:oauth:token-type:access_token', {
        description:
          'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['urn:ietf:params:oauth:token-type:access_token'],
      }),
    ),
  },
  { ref: 'PostOAuth2Token', description: 'A request for a new OAuth 2.0 token' },
)

export type PostOAuth2Token = Static<typeof PostOAuth2TokenSchema>

export const PostOAuth2TokenRefreshAccessTokenSchema = Type.Object(
  {
    client_id: Type.String({
      description: 'The client ID of the application requesting to refresh the token.',
      examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
    }),
    client_secret: Type.String({
      description: 'The client secret of the application requesting to refresh the token.',
      examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
    }),
    grant_type: Type.Literal('refresh_token', {
      description: 'The type of request being made, in this case a refresh request.',
      examples: ['refresh_token'],
    }),
    refresh_token: Type.String({
      description: 'The refresh token to refresh.',
      examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
    }),
  },
  {
    ref: 'PostOAuth2Token--RefreshAccessToken',
    description:
      'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
  },
)

export type PostOAuth2TokenRefreshAccessToken = Static<
  typeof PostOAuth2TokenRefreshAccessTokenSchema
>

export const RealtimeServerSchema = Type.Object(
  {
    max_retries: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of retries this server will\nallow before a new long poll should be started by\ngetting a [new list of server](#options-events).',
        examples: [10],
      }),
    ),
    retry_timeout: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of seconds without a response\nafter which you should retry the long poll connection.\n\nThis helps to overcome network issues where the long\npoll looks to be working but no packages are coming\nthrough.',
        examples: [610],
      }),
    ),
    ttl: Type.Optional(
      Type.Integer({
        description: 'The time in minutes for which this server is available',
        examples: [10],
      }),
    ),
    type: Type.Optional(
      Type.String({ description: '`realtime_server`', examples: ['realtime_server'] }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL for the server.',
        examples: [
          'http://2.realtime.services.box.net/subscribe?channel=cc807c9c4869ffb1c81a&stream_type=all',
        ],
      }),
    ),
  },
  {
    ref: 'RealtimeServer',
    description: 'A real-time server that can be used for\nlong polling user events',
  },
)

export type RealtimeServer = Static<typeof RealtimeServerSchema>

export const RealtimeServersSchema = Type.Object(
  {
    chunk_size: Type.Optional(
      Type.Integer({ description: 'The number of items in this response.', examples: [1] }),
    ),
    entries: Type.Optional(Type.Array(RealtimeServerSchema)),
  },
  {
    ref: 'RealtimeServers',
    description: 'A list of real-time servers that can\nbe used for long-polling.',
  },
)

export type RealtimeServers = Static<typeof RealtimeServersSchema>

export const RecentItemSchema = Type.Object(
  {
    interacted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time of the most recent interaction.',
        examples: ['2018-04-13T13:53:23-07:00'],
      }),
    ),
    interaction_shared_link: Type.Optional(
      Type.String({
        description:
          'If the item was accessed through a shared link it will appear here,\notherwise this will be null.',
        examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
      }),
    ),
    interaction_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('item_preview'),
          Type.Literal('item_upload'),
          Type.Literal('item_comment'),
          Type.Literal('item_open'),
          Type.Literal('item_modify'),
        ],
        {
          description: 'The most recent type of access the user performed on\nthe item.',
          examples: ['item_preview'],
        },
      ),
    ),
    item: Type.Optional(
      Type.Intersect([
        Type.Union([FileSchema, FolderSchema, WebLinkSchema]),
        Type.Any({ description: 'The item that was recently accessed.' }),
      ]),
    ),
    type: Type.Optional(Type.String({ description: '`recent_item`', examples: ['recent_item'] })),
  },
  { ref: 'RecentItem', description: 'A recent item accessed by a user.' },
)

export type RecentItem = Static<typeof RecentItemSchema>

export const RecentItemsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(RecentItemSchema)) }),
  ],
  { ref: 'RecentItems', description: 'A list of recent items.' },
)

export type RecentItems = Static<typeof RecentItemsSchema>

export const RetentionPoliciesSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Optional(
        Type.Array(RetentionPolicyMiniSchema, {
          description: 'A list in which each entry represents a retention policy object.',
        }),
      ),
    }),
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.String({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
  ],
  { ref: 'RetentionPolicies', description: 'A list of retention policies.' },
)

export type RetentionPolicies = Static<typeof RetentionPoliciesSchema>

export const RetentionPolicySchema = Type.Intersect(
  [
    RetentionPolicyMiniSchema,
    Type.Object({
      are_owners_notified: Type.Optional(
        Type.Boolean({
          description:
            'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
          examples: [false],
        }),
      ),
      assignment_counts: Type.Optional(
        Type.Object(
          {
            enterprise: Type.Optional(
              Type.Integer({
                description:
                  'The number of enterprise assignments this policy has. The maximum value is 1.',
                examples: [1],
              }),
            ),
            folder: Type.Optional(
              Type.Integer({
                description: 'The number of folder assignments this policy has.',
                examples: [1],
              }),
            ),
            metadata_template: Type.Optional(
              Type.Integer({
                description: 'The number of metadata template assignments this policy has.',
                examples: [1],
              }),
            ),
          },
          { description: 'Counts the retention policy assignments for each item type.' },
        ),
      ),
      can_owner_extend_retention: Type.Optional(
        Type.Boolean({
          description:
            'Determines if the owner of items under the policy\ncan extend the retention when the original\nretention duration is about to end.',
          examples: [false],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the retention policy object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({
            description:
              'A mini user object representing the user that\ncreated the retention policy.',
          }),
        ]),
      ),
      custom_notification_recipients: Type.Optional(
        Type.Array(UserMiniSchema, {
          description:
            'A list of users notified when the retention policy duration is about to end.',
        }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The additional text description of the retention policy.',
          examples: ['Policy to retain all reports for at least one month'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the retention policy object was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      policy_type: Type.Optional(
        Type.Union([Type.Literal('finite'), Type.Literal('indefinite')], {
          description:
            'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
          examples: ['finite'],
        }),
      ),
      retention_type: Type.Optional(
        Type.Union([Type.Literal('modifiable'), Type.Literal('non-modifiable')], {
          description:
            'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\n you can add or remove folders, shorten or lengthen\n the policy duration, or delete the assignment.\n Use this type if your retention policy\n is not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\n only in a limited way: add a folder, lengthen the duration,\n retire the policy, change the disposition action\n or notification settings. You cannot perform other actions,\n such as deleting the assignment or shortening the\n policy duration. Use this type to ensure\n compliance with regulatory retention policies.',
          examples: ['non-modifiable'],
        }),
      ),
      status: Type.Optional(
        Type.Union([Type.Literal('active'), Type.Literal('retired')], {
          description:
            'The status of the retention policy. The status of\na policy will be `active`, unless explicitly retired by an\nadministrator, in which case the status will be `retired`.\nOnce a policy has been retired, it cannot become\nactive again.',
          examples: ['active'],
        }),
      ),
    }),
  ],
  {
    ref: 'RetentionPolicy',
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can create retention\npolicies and then later assign them to specific folders, metadata\ntemplates, or their entire enterprise.  To use this feature, you must\nhave the manage retention policies scope enabled\nfor your API key via your application management console.',
  },
)

export type RetentionPolicy = Static<typeof RetentionPolicySchema>

export const RetentionPolicyAssignmentSchema = Type.Object(
  {
    assigned_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the retention policy assignment object was\ncreated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    assigned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({
          description:
            'A mini user object representing the user that\ncreated the retention policy assignment.',
        }),
      ]),
    ),
    assigned_to: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description:
                'The ID of the folder, enterprise, or metadata template\nthe policy is assigned to.',
              examples: ['a983f69f-e85f-4ph4-9f46-4afdf9c1af65'],
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('folder'),
                Type.Literal('enterprise'),
                Type.Literal('metadata_template'),
              ],
              {
                description: 'The type of resource the policy is assigned to.',
                examples: ['metadata_template'],
              },
            ),
          ),
        },
        {
          description:
            'The `type` and `id` of the content that is under\nretention. The `type` can either be `folder`\n`enterprise`, or `metadata_template`.',
        },
      ),
    ),
    filter_fields: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.Object({
              field: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'The metadata attribute key id.',
                    examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
                  }),
                  Type.Null(),
                ]),
              ),
              value: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                    examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
                  }),
                  Type.Null(),
                ]),
              ),
            }),
            Type.Null(),
          ]),
          {
            description:
              'An array of field objects. Values are only returned if the `assigned_to`\ntype is `metadata_template`. Otherwise, the array is blank.',
          },
        ),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for a retention policy assignment.',
        examples: ['11446498'],
      }),
    ),
    retention_policy: Type.Optional(
      Type.Intersect([
        RetentionPolicyMiniSchema,
        Type.Any({
          description:
            'A mini representation of a retention policy object\nthat has been assigned to the content.',
        }),
      ]),
    ),
    start_date_field: Type.Optional(
      Type.String({
        description: 'The date the retention policy assignment begins.',
        examples: ['upload_date'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('retention_policy_assignment', {
        description: '`retention_policy_assignment`',
        examples: ['retention_policy_assignment'],
      }),
    ),
  },
  {
    ref: 'RetentionPolicyAssignment',
    description:
      'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
  },
)

export type RetentionPolicyAssignment = Static<typeof RetentionPolicyAssignmentSchema>

export const RetentionPolicyAssignmentBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier that represents a file version.',
      examples: ['12345'],
    }),
    type: Type.Literal('retention_policy_assignment', {
      description: '`retention_policy_assignment`',
      examples: ['retention_policy_assignment'],
    }),
  },
  {
    ref: 'RetentionPolicyAssignment--Base',
    description: 'A base representation of a retention policy assignment.',
  },
)

export type RetentionPolicyAssignmentBase = Static<typeof RetentionPolicyAssignmentBaseSchema>

export const RetentionPolicyAssignmentsSchema = Type.Intersect(
  [
    Type.Object({ entries: Type.Optional(Type.Array(RetentionPolicyAssignmentBaseSchema)) }),
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.String({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
  ],
  { ref: 'RetentionPolicyAssignments', description: 'A list of retention policy assignments.' },
)

export type RetentionPolicyAssignments = Static<typeof RetentionPolicyAssignmentsSchema>

export const SearchResultWithSharedLinkSchema = Type.Object(
  {
    accessible_via_shared_link: Type.Optional(
      Type.String({
        description:
          'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
        examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
      }),
    ),
    item: Type.Optional(
      Type.Intersect([
        Type.Union([FileSchema, FolderSchema, WebLinkSchema]),
        Type.Any({ description: 'The file, folder or web link that matched the\nsearch query.' }),
      ]),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The result type. The value is always `search_result`.',
        examples: ['search_result'],
      }),
    ),
  },
  {
    ref: 'SearchResultWithSharedLink',
    description:
      'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
  },
)

export type SearchResultWithSharedLink = Static<typeof SearchResultWithSharedLinkSchema>

export const SearchResultsSchema = Type.Intersect(
  [
    Type.Object({
      limit: Type.Optional(
        Type.Integer({
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          examples: [1000],
        }),
      ),
      offset: Type.Optional(
        Type.Integer({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          examples: [2000],
        }),
      ),
      total_count: Type.Optional(
        Type.Integer({
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          examples: [5000],
        }),
      ),
    }),
    Type.Object({
      entries: Type.Optional(
        Type.Array(Type.Union([FileSchema, FolderSchema, WebLinkSchema]), {
          description: 'The search results for the query provided.',
        }),
      ),
    }),
  ],
  {
    ref: 'SearchResults',
    description: 'A list of files, folders and web links that matched the search query.',
  },
)

export type SearchResults = Static<typeof SearchResultsSchema>

export const SearchResultsWithSharedLinksSchema = Type.Intersect(
  [
    Type.Object({
      limit: Type.Optional(
        Type.Integer({
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          examples: [1000],
        }),
      ),
      offset: Type.Optional(
        Type.Integer({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          examples: [2000],
        }),
      ),
      total_count: Type.Optional(
        Type.Integer({
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          examples: [5000],
        }),
      ),
    }),
    Type.Object({
      entries: Type.Optional(
        Type.Array(SearchResultWithSharedLinkSchema, {
          description:
            'The search results for the query provided, including the\nadditional information about any shared links through\nwhich the item has been shared with the user.',
        }),
      ),
    }),
  ],
  {
    ref: 'SearchResultsWithSharedLinks',
    description:
      'A list of files, folders and web links that matched the search query,\nincluding the additional information about any shared links through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the `include_recent_shared_links`\nquery parameter has been set to `true`.',
  },
)

export type SearchResultsWithSharedLinks = Static<typeof SearchResultsWithSharedLinksSchema>

export const SessionTerminationMessageSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'The unique identifier for the termination job status',
        examples: [
          'Request is successful, please check the admin events for the status of the job',
        ],
      }),
    ),
  },
  {
    ref: 'SessionTerminationMessage',
    description: 'A message informing about the\ntermination job status',
  },
)

export type SessionTerminationMessage = Static<typeof SessionTerminationMessageSchema>

export const ShieldInformationBarrierSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'ISO date time string when this\nshield information barrier object was created.',
        examples: ['2020-06-26T18:44:45.869Z'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserBaseSchema,
        Type.Any({ description: 'The user who created this shield information barrier.' }),
      ]),
    ),
    enabled_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO date time string when this shield information barrier was enabled.',
        examples: ['2020-07-26T18:44:45.869Z'],
      }),
    ),
    enabled_by: Type.Optional(
      Type.Intersect([
        UserBaseSchema,
        Type.Any({ description: 'The user that enabled this shield information barrier.' }),
      ]),
    ),
    enterprise: Type.Optional(
      Type.Intersect([
        EnterpriseBaseSchema,
        Type.Any({ description: 'The `type` and `id` of enterprise this barrier is under.' }),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the shield information barrier',
        examples: ['11446498'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('pending'),
          Type.Literal('disabled'),
          Type.Literal('enabled'),
          Type.Literal('invalid'),
        ],
        { description: 'Status of the shield information barrier', examples: ['draft'] },
      ),
    ),
    type: Type.Optional(
      Type.Literal('shield_information_barrier', {
        description: 'The type of the shield information barrier',
        examples: ['shield_information_barrier'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO date time string when this shield information barrier was updated.',
        examples: ['2020-07-26T18:44:45.869Z'],
      }),
    ),
    updated_by: Type.Optional(
      Type.Intersect([
        UserBaseSchema,
        Type.Any({ description: 'The user that updated this shield information barrier.' }),
      ]),
    ),
  },
  {
    ref: 'ShieldInformationBarrier',
    description: 'A standard representation of a\nshield information barrier object',
  },
)

export type ShieldInformationBarrier = Static<typeof ShieldInformationBarrierSchema>

export const ShieldInformationBarrierBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the shield information barrier',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('shield_information_barrier', {
        description: 'The type of the shield information barrier',
        examples: ['shield_information_barrier'],
      }),
    ),
  },
  {
    ref: 'ShieldInformationBarrier--Base',
    description: 'A base representation of a\nshield information barrier object',
  },
)

export type ShieldInformationBarrierBase = Static<typeof ShieldInformationBarrierBaseSchema>

export const ShieldInformationBarrierReferenceSchema = Type.Object(
  { shield_information_barrier: Type.Optional(ShieldInformationBarrierBaseSchema) },
  {
    ref: 'ShieldInformationBarrierReference',
    description: 'A shield information barrier reference for requests and responses',
  },
)

export type ShieldInformationBarrierReference = Static<
  typeof ShieldInformationBarrierReferenceSchema
>

export const ShieldInformationBarrierReportBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the shield information barrier report',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('shield_information_barrier_report', {
        description: 'The type of the shield information barrier report',
        examples: ['shield_information_barrier_report'],
      }),
    ),
  },
  {
    ref: 'ShieldInformationBarrierReport--Base',
    description: 'A base representation of a\nshield information barrier report object',
  },
)

export type ShieldInformationBarrierReportBase = Static<
  typeof ShieldInformationBarrierReportBaseSchema
>

export const ShieldInformationBarrierReportDetailsSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Object({
        folder_id: Type.Optional(
          Type.String({ description: 'Folder ID for locating this report', examples: ['124235'] }),
        ),
      }),
    ),
  },
  {
    ref: 'ShieldInformationBarrierReportDetails',
    description:
      'Indicates which folder the report\nfile is located and any errors when generating the report.',
  },
)

export type ShieldInformationBarrierReportDetails = Static<
  typeof ShieldInformationBarrierReportDetailsSchema
>

export const ShieldInformationBarrierReportSchema = Type.Intersect(
  [
    ShieldInformationBarrierReportBaseSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'ISO date time string when this\nshield information barrier report object was created.',
          examples: ['2020-06-26T18:44:45.869Z'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({ description: 'The user who created this shield information barrier report.' }),
        ]),
      ),
      details: Type.Optional(ShieldInformationBarrierReportDetailsSchema),
      shield_information_barrier: Type.Optional(ShieldInformationBarrierReferenceSchema),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('pending'),
            Type.Literal('error'),
            Type.Literal('done'),
            Type.Literal('cancelled'),
          ],
          { description: 'Status of the shield information report', examples: ['pending'] },
        ),
      ),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'ISO date time string when this\nshield information barrier report was updated.',
          examples: ['2020-07-26T18:44:45.869Z'],
        }),
      ),
    }),
  ],
  {
    ref: 'ShieldInformationBarrierReport',
    description: 'A standard representation\nof a shield information barrier report object',
  },
)

export type ShieldInformationBarrierReport = Static<typeof ShieldInformationBarrierReportSchema>

export const ShieldInformationBarrierSegmentSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'ISO date time string when this shield information\nbarrier object was created.',
        examples: ['2020-06-26T18:44:45.869Z'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserBaseSchema,
        Type.Any({ description: 'The user who created this shield information barrier segment.' }),
      ]),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Description of the shield information barrier segment',
        examples: [
          "'Corporate division that engages in advisory_based financial\n transactions on behalf of individuals, corporations, and governments.'",
        ],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the shield information barrier segment',
        examples: ['11446498'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the shield information barrier segment',
        examples: ['Investment Banking'],
      }),
    ),
    shield_information_barrier: Type.Optional(ShieldInformationBarrierBaseSchema),
    type: Type.Optional(
      Type.Literal('shield_information_barrier_segment', {
        description: 'The type of the shield information barrier segment',
        examples: ['shield_information_barrier_segment'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'ISO date time string when this\nshield information barrier segment was updated.',
        examples: ['2020-07-26T18:44:45.869Z'],
      }),
    ),
    updated_by: Type.Optional(
      Type.Intersect([
        UserBaseSchema,
        Type.Any({ description: 'The user that updated this shield information barrier segment.' }),
      ]),
    ),
  },
  {
    ref: 'ShieldInformationBarrierSegment',
    description: 'A shield information barrier segment object',
  },
)

export type ShieldInformationBarrierSegment = Static<typeof ShieldInformationBarrierSegmentSchema>

export const ShieldInformationBarrierSegmentMemberBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the\nshield information barrier segment member',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('shield_information_barrier_segment_member', {
        description: 'The type of the shield information barrier segment member',
        examples: ['shield_information_barrier_segment_member'],
      }),
    ),
  },
  {
    ref: 'ShieldInformationBarrierSegmentMember--Base',
    description: 'A base representation of a\nshield information barrier segment member object',
  },
)

export type ShieldInformationBarrierSegmentMemberBase = Static<
  typeof ShieldInformationBarrierSegmentMemberBaseSchema
>

export const ShieldInformationBarrierSegmentMemberMiniSchema = Type.Intersect(
  [
    ShieldInformationBarrierSegmentMemberBaseSchema,
    Type.Object({
      user: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description:
              'The `type` and `id` of the requested shield information barrier segment member.',
          }),
        ]),
      ),
    }),
  ],
  {
    ref: 'ShieldInformationBarrierSegmentMember--Mini',
    description: 'A mini representation of a\nshield information barrier segment member object',
  },
)

export type ShieldInformationBarrierSegmentMemberMini = Static<
  typeof ShieldInformationBarrierSegmentMemberMiniSchema
>

export const ShieldInformationBarrierSegmentMemberSchema = Type.Intersect(
  [
    ShieldInformationBarrierSegmentMemberMiniSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'ISO date time string when this shield\ninformation barrier object was created.',
          examples: ['2020-06-26T18:44:45.869Z'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description: 'The user who created this shield information barrier segment member.',
          }),
        ]),
      ),
      shield_information_barrier: Type.Optional(ShieldInformationBarrierBaseSchema),
      shield_information_barrier_segment: Type.Optional(
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description:
                  'The ID reference of the requesting\nshield information barrier segment.',
                examples: ['432554'],
              }),
            ),
            type: Type.Optional(
              Type.Literal('shield_information_barrier_segment', {
                description: 'The type of the shield information barrier segment',
                examples: ['shield_information_barrier_segment'],
              }),
            ),
          },
          {
            description:
              'The `type` and `id` of the requested\nshield information barrier segment.',
          },
        ),
      ),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'ISO date time string when this\nshield information barrier segment Member was updated.',
          examples: ['2020-07-26T18:44:45.869Z'],
        }),
      ),
      updated_by: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description: 'The user that updated this shield information barrier segment Member.',
          }),
        ]),
      ),
      user: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description:
              'The `type` and `id` of the requested shield information barrier segment member.',
          }),
        ]),
      ),
    }),
  ],
  {
    ref: 'ShieldInformationBarrierSegmentMember',
    description: 'A standard representation of a\nshield information barrier segment member object',
  },
)

export type ShieldInformationBarrierSegmentMember = Static<
  typeof ShieldInformationBarrierSegmentMemberSchema
>

export const ShieldInformationBarrierSegmentRestrictionBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the\nshield information barrier segment restriction.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('shield_information_barrier_segment_restriction', {
        description: 'Shield information barrier segment restriction',
        examples: ['shield_information_barrier_segment_restriction'],
      }),
    ),
    shield_information_barrier_segment: Type.Unknown(),
    restricted_segment: Type.Unknown(),
  },
  {
    ref: 'ShieldInformationBarrierSegmentRestriction--Base',
    description:
      'A base representation of\na segment restriction object for\nthe shield information barrier',
  },
)

export type ShieldInformationBarrierSegmentRestrictionBase = Static<
  typeof ShieldInformationBarrierSegmentRestrictionBaseSchema
>

export const ShieldInformationBarrierSegmentRestrictionMiniSchema = Type.Intersect(
  [
    ShieldInformationBarrierSegmentRestrictionBaseSchema,
    Type.Object({
      restricted_segment: Type.Optional(
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description:
                  'The ID reference of the\nrestricted shield information barrier segment.',
                examples: ['1910967'],
              }),
            ),
            type: Type.Optional(
              Type.Literal('shield_information_barrier_segment', {
                description: 'The type of the shield information segment',
                examples: ['shield_information_barrier_segment'],
              }),
            ),
          },
          {
            description:
              'The `type` and `id` of the\nrestricted shield information barrier segment.',
          },
        ),
      ),
      shield_information_barrier_segment: Type.Optional(
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description:
                  'The ID reference of the\nrequesting shield information barrier segment.',
                examples: ['1910967'],
              }),
            ),
            type: Type.Optional(
              Type.Literal('shield_information_barrier_segment', {
                description: 'The type of the shield information barrier segment',
                examples: ['shield_information_barrier_segment'],
              }),
            ),
          },
          {
            description:
              'The `type` and `id` of the\nrequested shield information barrier segment.',
          },
        ),
      ),
    }),
  ],
  {
    ref: 'ShieldInformationBarrierSegmentRestriction--Mini',
    description:
      'A mini representation of\na segment restriction object for\nthe shield information barrier',
  },
)

export type ShieldInformationBarrierSegmentRestrictionMini = Static<
  typeof ShieldInformationBarrierSegmentRestrictionMiniSchema
>

export const ShieldInformationBarrierSegmentRestrictionSchema = Type.Intersect(
  [
    ShieldInformationBarrierSegmentRestrictionMiniSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'ISO date time string when this\nshield information barrier\nSegment Restriction object was created.',
          examples: ['2020-06-26T18:44:45.869Z'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description:
              'The user who created this shield information barrier segment Restriction.',
          }),
        ]),
      ),
      shield_information_barrier: Type.Optional(ShieldInformationBarrierBaseSchema),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'ISO date time string when this\nshield information barrier segment\nRestriction was updated.',
          examples: ['2020-07-26T18:44:45.869Z'],
        }),
      ),
      updated_by: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description:
              'The user that updated this shield information barrier segment Restriction.',
          }),
        ]),
      ),
    }),
  ],
  {
    ref: 'ShieldInformationBarrierSegmentRestriction',
    description:
      'A standard representation of a\nsegment restriction of a shield information barrier\nobject',
  },
)

export type ShieldInformationBarrierSegmentRestriction = Static<
  typeof ShieldInformationBarrierSegmentRestrictionSchema
>

export const SignRequestPrefillTagSchema = Type.Object(
  {
    checkbox_value: Type.Optional(
      Type.Boolean({ description: 'Checkbox prefill value', examples: [true] }),
    ),
    date_value: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date prefill value',
        examples: ['2021-04-26T08:12:13.982Z'],
      }),
    ),
    document_tag_id: Type.Optional(
      Type.String({
        description:
          'This references the ID of a specific tag contained in a file of the sign request.',
        examples: ['1234'],
      }),
    ),
    text_value: Type.Optional(
      Type.String({ description: 'Text prefill value', examples: ['text'] }),
    ),
  },
  {
    ref: 'SignRequestPrefillTag',
    description:
      'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
  },
)

export type SignRequestPrefillTag = Static<typeof SignRequestPrefillTagSchema>

export const SignRequestBaseSchema = Type.Object(
  {
    are_reminders_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Reminds signers to sign a document on day 3, 8, 13 and 18. Reminders are only sent to outstanding signers.',
        examples: [true],
      }),
    ),
    are_text_signatures_enabled: Type.Optional(
      Type.Boolean({
        description: 'Disables the usage of signatures generated by typing (text).',
        examples: [true],
        default: true,
      }),
    ),
    days_valid: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 730,
          description:
            'Number of days after which this request will automatically expire if not completed.',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    declined_redirect_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The uri that a signer will be redirected to after declining to sign a document.',
          examples: ['https://declined-redirect.com'],
        }),
        Type.Null(),
      ]),
    ),
    email_message: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Message to include in sign request email. The field is cleaned through sanitization of specific characters. However, some html tags are allowed. Links included in the message are also converted to hyperlinks in the email. The message may contain the following html tags including `a`, `abbr`, `acronym`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and `strong`. Be aware that when the text to html ratio is too high, the email may end up in spam filters. Custom styles on these tags are not allowed. If this field is not passed, a default message will be used.',
          examples: ['Hello! Please sign the document below'],
        }),
        Type.Null(),
      ]),
    ),
    email_subject: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Subject of sign request email. This is cleaned by sign request. If this field is not passed, a default subject will be used.',
          examples: ['Sign Request from Acme'],
        }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This can be used to reference an ID in an external system that the sign request is related to.',
          examples: ['123'],
        }),
        Type.Null(),
      ]),
    ),
    is_document_preparation_needed: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the sender should receive a `prepare_url` in the response to complete document preparation via UI.',
        examples: [true],
      }),
    ),
    is_phone_verification_required_to_view: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Forces signers to verify a text message prior to viewing the document. You must specify the phone number of signers to have this setting apply to them.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the sign request.', examples: ['name'] }),
    ),
    parent_folder: Type.Intersect([
      FolderMiniSchema,
      Type.Any({
        description:
          'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used.',
      }),
    ]),
    prefill_tags: Type.Optional(
      Type.Array(SignRequestPrefillTagSchema, {
        description:
          "When a document contains sign related tags in the content, you can prefill them using this `prefill_tags` by referencing the 'id' of the tag as the `external_id` field of the prefill tag.",
      }),
    ),
    redirect_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'When specified, signature request will be redirected to this url when a document is signed.',
          examples: ['https://www.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    source_files: Type.Unknown(),
  },
  { ref: 'SignRequest--Base', description: 'A request to create a sign request object' },
)

export type SignRequestBase = Static<typeof SignRequestBaseSchema>

export const SignRequestCreateSignerSchema = Type.Object(
  {
    declined_redirect_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL that a signer will be redirect\nto after declining to sign a document.\nDefining this URL overrides default or global\ndeclined redirect URL settings for a specific signer.',
          examples: ['https://declined-example.com'],
        }),
        Type.Null(),
      ]),
    ),
    email: Type.String({
      description: 'Email address of the signer',
      examples: ['example@gmail.com'],
    }),
    embed_url_external_user_id: Type.Optional(
      Type.String({
        description:
          'User ID for the signer in an external application responsible\nfor authentication when accessing the embed URL.',
        examples: ['1234'],
      }),
    ),
    is_in_person: Type.Optional(
      Type.Boolean({
        description:
          'Used in combination with an embed URL for a sender. After the\nsender signs, they are redirected to the next `in_person` signer.',
        examples: [true],
      }),
    ),
    login_required: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If set to true, signer will need to login to a Box account\nbefore signing the request. If the signer does not have\nan existing account, they will have an option to create\na free Box account.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    order: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Order of the signer', examples: [2] }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'If set, the signer is required to enter the password before they are able\nto sign a document. This field is write only.',
        examples: ['SecretPassword123'],
        writeOnly: true,
      }),
    ),
    redirect_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL that a signer will be redirected\nto after signing a document. Defining this URL\noverrides default or global redirect URL\nsettings for a specific signer.\nIf no declined redirect URL is specified,\nthis URL will be used for decline actions as well.',
          examples: ['https://example.com'],
        }),
        Type.Null(),
      ]),
    ),
    role: Type.Optional(
      Type.Union(
        [Type.Literal('signer'), Type.Literal('approver'), Type.Literal('final_copy_reader')],
        {
          description:
            'Defines the role of the signer in the sign request. A `signer`\nmust sign the document and an `approver` must approve the document. A\n`final_copy_reader` only receives the final signed document and signing\nlog.',
          examples: ['signer'],
          default: 'signer',
        },
      ),
    ),
    verification_phone_number: Type.Optional(
      Type.String({
        description:
          'If set, this phone number is be used to verify the signer\nvia two factor authentication before they are able to sign the document.',
        examples: ['6314578901'],
      }),
    ),
  },
  {
    ref: 'SignRequestCreateSigner',
    description: 'The schema for a Signer in a POST Sign Request request body',
  },
)

export type SignRequestCreateSigner = Static<typeof SignRequestCreateSignerSchema>

export const SignRequestSignerInputSchema = Type.Intersect(
  [
    SignRequestPrefillTagSchema,
    Type.Object({
      content_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('initial'),
            Type.Literal('stamp'),
            Type.Literal('signature'),
            Type.Literal('company'),
            Type.Literal('title'),
            Type.Literal('email'),
            Type.Literal('full_name'),
            Type.Literal('first_name'),
            Type.Literal('last_name'),
            Type.Literal('text'),
            Type.Literal('date'),
            Type.Literal('checkbox'),
            Type.Literal('attachment'),
          ],
          { description: 'Content type of input', examples: ['signature'] },
        ),
      ),
      page_index: Type.Optional(
        Type.Integer({ description: 'Index of page that the input is on', examples: [4] }),
      ),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('signature'),
            Type.Literal('date'),
            Type.Literal('text'),
            Type.Literal('checkbox'),
          ],
          { description: 'Type of input', examples: ['text'] },
        ),
      ),
    }),
  ],
  { ref: 'SignRequestSignerInput', description: 'Input created by a Signer on a Sign Request' },
)

export type SignRequestSignerInput = Static<typeof SignRequestSignerInputSchema>

export const SignRequestSignerSchema = Type.Intersect(
  [
    SignRequestCreateSignerSchema,
    Type.Object({
      embed_url: Type.Optional(
        Type.String({
          description: 'URL to direct a signer to for signing',
          examples: ['https://example.com'],
          readOnly: true,
        }),
      ),
      has_viewed_document: Type.Optional(
        Type.Boolean({
          description: 'Set to `true` if the signer views the document',
          examples: [true],
          readOnly: true,
        }),
      ),
      inputs: Type.Optional(Type.Array(SignRequestSignerInputSchema, { readOnly: true })),
      signer_decision: Type.Optional(
        Type.Object(
          {
            finalized_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Date and Time that the decision was made',
                examples: ['2021-04-26T08:12:13.982Z'],
              }),
            ),
            type: Type.Optional(
              Type.Union([Type.Literal('signed'), Type.Literal('declined')], {
                description: 'Type of decision made by the signer',
                examples: ['signed'],
              }),
            ),
          },
          { description: 'Final decision made by the signer' },
        ),
      ),
    }),
  ],
  {
    ref: 'SignRequestSigner',
    description: 'The schema for a Signer in a GET Sign Request request body',
  },
)

export type SignRequestSigner = Static<typeof SignRequestSignerSchema>

export const SignRequestSchema = Type.Intersect(
  [
    SignRequestBaseSchema,
    Type.Object({
      auto_expire_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'Uses `days_valid` to calculate the date and time, in GMT, the sign request will expire if unsigned.',
            examples: ['2021-04-26T08:12:13.982Z'],
          }),
          Type.Null(),
        ]),
      ),
      id: Type.Optional(Type.String({ description: 'Sign request ID', examples: ['12345'] })),
      prepare_url: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'This URL is returned if `is_document_preparation_needed` is\nset to `true` in the request. It is used to prepare the sign request\nvia UI. The sign request is not sent until preparation is complete.',
            examples: ['https://prepareurl.com'],
          }),
          Type.Null(),
        ]),
      ),
      sign_files: Type.Optional(
        Type.Object(
          {
            files: Type.Optional(Type.Array(FileMiniSchema)),
            is_ready_for_download: Type.Optional(
              Type.Boolean({
                description:
                  'Indicates whether the `sign_files` documents are processing\nand the PDFs may be out of date. A change to any document\nrequires processing on all `sign_files`. We\nrecommended waiting until processing is finished\n(and this value is true) before downloading the PDFs.',
                examples: [true],
              }),
            ),
          },
          {
            description:
              'List of files that will be signed, which are copies of the original\nsource files. A new version of these files are created as signers sign\nand can be downloaded at any point in the signing process.',
          },
        ),
      ),
      signature_color: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Force a specific color for the signature (blue, black, or red).',
            examples: ['blue'],
          }),
          Type.Null(),
        ]),
      ),
      signers: Type.Optional(
        Type.Array(SignRequestSignerSchema, {
          description: 'Array of signers for the sign request',
        }),
      ),
      signing_log: Type.Optional(
        Type.Intersect([
          FileMiniSchema,
          Type.Any({
            description:
              'Reference to a file that holds a log of all signer activity for\nthe request',
          }),
        ]),
      ),
      source_files: Type.Optional(
        Type.Array(FileMiniSchema, {
          description:
            'List of files to create a signing document from. Only the ID and type fields are required for each file. The array will be empty if the `source_files` are deleted.',
        }),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('converting'),
            Type.Literal('created'),
            Type.Literal('sent'),
            Type.Literal('viewed'),
            Type.Literal('signed'),
            Type.Literal('cancelled'),
            Type.Literal('declined'),
            Type.Literal('error_converting'),
            Type.Literal('error_sending'),
            Type.Literal('expired'),
          ],
          { description: 'Describes the status of the sign request', examples: ['converting'] },
        ),
      ),
      type: Type.Optional(
        Type.Literal('sign-request', { description: 'object type', examples: ['sign-request'] }),
      ),
    }),
  ],
  { ref: 'SignRequest', description: 'A Sign Request Object' },
)

export type SignRequest = Static<typeof SignRequestSchema>

export const SignRequestCreateRequestSchema = Type.Intersect(
  [
    SignRequestBaseSchema,
    Type.Object({
      signature_color: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('blue'), Type.Literal('black'), Type.Literal('red')], {
            description: 'Force a specific signature color (blue, black, or red).',
            examples: ['blue'],
          }),
          Type.Null(),
        ]),
      ),
      signers: Type.Optional(
        Type.Array(SignRequestCreateSignerSchema, {
          description:
            'Array of signers for the sign request. 35 is the\nmax number of signers permitted.',
        }),
      ),
      source_files: Type.Optional(
        Type.Array(FileMiniSchema, {
          description:
            'List of files to create a signing document from. This is currently\nlimited to 10 files. Only the ID and type fields are required\nfor each file. The array will be empty if the `source_files`\nare deleted.',
        }),
      ),
    }),
  ],
  { ref: 'SignRequestCreateRequest', description: 'A request to create a sign request object' },
)

export type SignRequestCreateRequest = Static<typeof SignRequestCreateRequestSchema>

export const SignRequestsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(SignRequestSchema)) }),
  ],
  {
    ref: 'SignRequests',
    description:
      'A standard representation of a sign request, as returned from any Box Sign\nAPI endpoints by default.',
  },
)

export type SignRequests = Static<typeof SignRequestsSchema>

export const SkillCardSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      }),
    ),
    duration: Type.Optional(
      Type.Integer({
        description:
          'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
        examples: [1000],
      }),
    ),
    entries: Type.Optional(
      Type.Array(
        Type.Object(
          {
            appears: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    end: Type.Optional(
                      Type.Integer({
                        description:
                          'The time in seconds when an\nentry should stop appearing on a timeline. For\na `skill_card_type` of `transcript` this value\nis ignored.',
                        examples: [20],
                      }),
                    ),
                    start: Type.Optional(
                      Type.Integer({
                        description:
                          'The time in seconds when an\nentry should start appearing on a timeline.',
                        examples: [1],
                      }),
                    ),
                  },
                  { description: 'The timestamp for an entry.' },
                ),
                {
                  description:
                    'Defines a list of timestamps for an entry. This is\nused with a `skill_card_type` of `transcript` as\nwell as `timeline` to place items on a timeline.\n\nFor a `skill_card_type` of `transcript` there can\nonly be one entry in this list for each item, and\nonly the `start` time is used to place the\ntranscript on the timeline.',
                },
              ),
            ),
            image_url: Type.Optional(
              Type.String({
                description:
                  'The image to show on a for an entry that appears\non a timeline. This image URL is required for any\n`timeline` cards. The image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
                examples: ['https://example.com/image1.jpg'],
              }),
            ),
            text: Type.Optional(
              Type.String({
                description:
                  'The text of the entry. This would be the actual\nkeyword in a `keyword` card, the line of a\ntranscript in a `transcript` card, or the display\nname for an item when using the `timeline` entry.',
                examples: ['keyword1'],
              }),
            ),
          },
          { description: 'An entry in the `entries` attribute of a metadata card' },
        ),
        {
          description:
            'An optional list of entries in the metadata card.\n\nThis field is used with a `skill_card_type` of\n`transcript`, `keyword` or `timeline`.',
        },
      ),
    ),
    invocation: Type.Object(
      {
        id: Type.String({
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          examples: ['image-recognition-service-123'],
        }),
        type: Type.Literal('skill_invocation', {
          description: '`skill_invocation`',
          examples: ['skill_invocation'],
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    skill: Type.Object(
      {
        id: Type.String({
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
          examples: ['image-recognition-service'],
        }),
        type: Type.Literal('service', { description: '`service`', examples: ['service'] }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    skill_card_title: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({
              description: 'An optional identifier for the title.',
              examples: ['my_transcripts'],
            }),
          ),
          message: Type.String({
            description: 'The actual title to show in the UI.',
            examples: ['My Transcripts'],
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill_card_type: Type.Union(
      [
        Type.Literal('transcript'),
        Type.Literal('keyword'),
        Type.Literal('timeline'),
        Type.Literal('status'),
      ],
      { description: 'The type of card to add to the file.', examples: ['status'] },
    ),
    status: Type.Optional(
      Type.Object(
        {
          code: Type.Union(
            [
              Type.Literal('invoked'),
              Type.Literal('processing'),
              Type.Literal('success'),
              Type.Literal('transient_failure'),
              Type.Literal('permanent_failure'),
            ],
            {
              description:
                'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
              examples: ['success'],
            },
          ),
          message: Type.Optional(
            Type.String({
              description:
                'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
              examples: ["We're preparing to process your file. Please hold on!"],
            }),
          ),
        },
        {
          description:
            'Used with a card of type `status` to set the status of the skill. This can be used to show a message to the user while the Skill is processing the data.',
        },
      ),
    ),
    type: Type.Literal('skill_card', { description: '`skill_card`', examples: ['skill_card'] }),
  },
  { ref: 'SkillCard', description: 'A generic Box Skill metadata card.' },
)

export type SkillCard = Static<typeof SkillCardSchema>

export const TimelineSkillCardSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      }),
    ),
    duration: Type.Optional(
      Type.Integer({
        description: 'An total duration in seconds of the timeline.',
        examples: [1000],
      }),
    ),
    entries: Type.Array(
      Type.Object(
        {
          appears: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  end: Type.Optional(
                    Type.Integer({
                      description:
                        'The time in seconds when an\nentry should stop appearing on a timeline.',
                      examples: [20],
                    }),
                  ),
                  start: Type.Optional(
                    Type.Integer({
                      description:
                        'The time in seconds when an\nentry should start appearing on a timeline.',
                      examples: [1],
                    }),
                  ),
                },
                { description: 'The timestamp for an entry.' },
              ),
              {
                description:
                  'Defines a list of timestamps for when this item should appear on the\ntimeline.',
              },
            ),
          ),
          image_url: Type.Optional(
            Type.String({
              description:
                'The image to show on a for an entry that appears\non a timeline. This image URL is required for every entry.\n\nThe image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
              examples: ['https://example.com/image1.jpg'],
            }),
          ),
          text: Type.Optional(
            Type.String({
              description:
                'The text of the entry. This would be the display\nname for an item being placed on the timeline, for example the name\nof the person who was detected in a video.',
              examples: ['John'],
            }),
          ),
        },
        { description: "An single item that's placed on multiple items on the timeline." },
      ),
      { description: 'A list of entries on the timeline.' },
    ),
    invocation: Type.Object(
      {
        id: Type.String({
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          examples: ['image-recognition-service-123'],
        }),
        type: Type.Literal('skill_invocation', {
          description: '`skill_invocation`',
          examples: ['skill_invocation'],
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    skill: Type.Object(
      {
        id: Type.String({
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
          examples: ['image-recognition-service'],
        }),
        type: Type.Literal('service', { description: '`service`', examples: ['service'] }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    skill_card_title: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({
              description: 'An optional identifier for the title.',
              examples: ['Faces'],
            }),
          ),
          message: Type.String({
            description: 'The actual title to show in the UI.',
            examples: ['Faces'],
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill_card_type: Type.Literal('timeline', {
      description: '`timeline`',
      examples: ['timeline'],
    }),
    type: Type.Literal('skill_card', { description: '`skill_card`', examples: ['skill_card'] }),
  },
  {
    ref: 'TimelineSkillCard',
    description: 'A Box Skill metadata card that places a list of images on a\ntimeline.',
  },
)

export type TimelineSkillCard = Static<typeof TimelineSkillCardSchema>

export const TranscriptSkillCardSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      }),
    ),
    duration: Type.Optional(
      Type.Integer({
        description:
          'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
        examples: [1000],
      }),
    ),
    entries: Type.Array(
      Type.Object(
        {
          appears: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  start: Type.Optional(
                    Type.Integer({
                      description:
                        'The time in seconds when an\nentry should start appearing on a timeline.',
                      examples: [1],
                    }),
                  ),
                },
                { description: 'The timestamp for an entry.' },
              ),
              {
                description:
                  'Defines when a transcribed bit of text appears. This only includes a\nstart time and no end time.',
              },
            ),
          ),
          text: Type.Optional(
            Type.String({
              description:
                'The text of the entry. This would be the transcribed text assigned\nto the entry on the timeline.',
              examples: ['Hi, and welcome to this video...'],
            }),
          ),
        },
        { description: 'An entry in the `entries` attribute of a metadata card' },
      ),
      {
        description:
          'An list of entries for the card. This represents the individual entries of\nthe transcription.',
      },
    ),
    invocation: Type.Object(
      {
        id: Type.String({
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          examples: ['transciption-service-123'],
        }),
        type: Type.Literal('skill_invocation', {
          description: '`skill_invocation`',
          examples: ['skill_invocation'],
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    skill: Type.Object(
      {
        id: Type.String({
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
          examples: ['transciption-service'],
        }),
        type: Type.Literal('service', { description: '`service`', examples: ['service'] }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    skill_card_title: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({
              description: 'An optional identifier for the title.',
              examples: ['my_transcripts'],
            }),
          ),
          message: Type.String({
            description: 'The actual title to show in the UI.',
            examples: ['My Transcripts'],
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill_card_type: Type.Literal('transcript', {
      description: '`transcript`',
      examples: ['transcript'],
    }),
    type: Type.Literal('skill_card', { description: '`skill_card`', examples: ['skill_card'] }),
  },
  {
    ref: 'TranscriptSkillCard',
    description: 'A Box Skill metadata card that adds a transcript to a file.',
  },
)

export type TranscriptSkillCard = Static<typeof TranscriptSkillCardSchema>

export const StatusSkillCardSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      }),
    ),
    invocation: Type.Object(
      {
        id: Type.String({
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          examples: ['image-recognition-service-123'],
        }),
        type: Type.Literal('skill_invocation', {
          description: '`skill_invocation`',
          examples: ['skill_invocation'],
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    skill: Type.Object(
      {
        id: Type.String({
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
          examples: ['image-recognition-service'],
        }),
        type: Type.Literal('service', { description: '`service`', examples: ['service'] }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    skill_card_title: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({
              description: 'An optional identifier for the title.',
              examples: ['status'],
            }),
          ),
          message: Type.String({
            description: 'The actual title to show in the UI.',
            examples: ['Status'],
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill_card_type: Type.Literal('status', { description: '`status`', examples: ['status'] }),
    status: Type.Object(
      {
        code: Type.Union(
          [
            Type.Literal('invoked'),
            Type.Literal('processing'),
            Type.Literal('success'),
            Type.Literal('transient_failure'),
            Type.Literal('permanent_failure'),
          ],
          {
            description:
              'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
            examples: ['success'],
          },
        ),
        message: Type.Optional(
          Type.String({
            description:
              'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
            examples: ["We're preparing to process your file. Please hold on!"],
          }),
        ),
      },
      {
        description:
          'Sets the status of the skill. This can be used to show a message to the user while the Skill is processing the data, or if it was not able to process the file.',
      },
    ),
    type: Type.Literal('skill_card', { description: '`skill_card`', examples: ['skill_card'] }),
  },
  {
    ref: 'StatusSkillCard',
    description: 'A Box Skill metadata card that puts a status message in the metadata sidebar.',
  },
)

export type StatusSkillCard = Static<typeof StatusSkillCardSchema>

export const SkillCardsMetadataSchema = Type.Object(
  {
    $canEdit: Type.Optional(
      Type.Boolean({ description: 'Whether the user can edit this metadata', examples: [true] }),
    ),
    $id: Type.Optional(
      Type.String({
        format: 'uuid',
        maxLength: 36,
        description: 'A UUID to identify the metadata object',
        examples: ['01234500-12f1-1234-aa12-b1d234cb567e'],
      }),
    ),
    $parent: Type.Optional(
      Type.String({
        description: 'An ID for the parent folder',
        examples: ['folder_59449484661,'],
      }),
    ),
    $scope: Type.Optional(
      Type.String({
        description: 'An ID for the scope in which this template\nhas been applied',
        examples: ['enterprise_27335'],
      }),
    ),
    $template: Type.Optional(
      Type.String({ description: 'The name of the template', examples: ['properties'] }),
    ),
    $type: Type.Optional(
      Type.String({
        description:
          'A unique identifier for the "type" of this instance. This is an internal\nsystem property and should not be used by a client application.',
        examples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'],
      }),
    ),
    $typeVersion: Type.Optional(
      Type.Integer({
        description:
          'The last-known version of the template of the object. This is an internal\nsystem property and should not be used by a client application.',
        examples: [2],
      }),
    ),
    $version: Type.Optional(
      Type.Integer({
        description:
          'The version of the metadata object. Starts at 0 and increases every time\na user-defined property is modified.',
        examples: [1],
      }),
    ),
    cards: Type.Optional(
      Type.Array(
        Type.Union([
          SkillCardSchema,
          KeywordSkillCardSchema,
          TimelineSkillCardSchema,
          TranscriptSkillCardSchema,
          StatusSkillCardSchema,
        ]),
        { description: 'A list of Box Skill cards that have been applied to this file.' },
      ),
    ),
  },
  { ref: 'SkillCardsMetadata', description: 'The metadata assigned to a using for Box skills.' },
)

export type SkillCardsMetadata = Static<typeof SkillCardsMetadataSchema>

export const SkillInvocationSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time this invocation was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    enterprise: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description: 'The unique identifier for this enterprise.',
                examples: ['11446498'],
              }),
            ),
            name: Type.Optional(
              Type.String({ description: 'The name of the enterprise', examples: ['Acme Inc.'] }),
            ),
            type: Type.Optional(
              Type.Literal('enterprise', { description: '`enterprise`', examples: ['enterprise'] }),
            ),
          },
          { description: 'A representation of a Box enterprise' },
        ),
        Type.Any({ description: 'The enterprise that this invocation was triggered for' }),
      ]),
    ),
    event: Type.Optional(
      Type.Intersect([
        EventSchema,
        Type.Any({ description: 'The event that triggered this invocation' }),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the invocation request.',
        examples: ['fd1d2e53-35f5-41fb-9c25-4ba326daf2f9_341016304'],
      }),
    ),
    skill: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            api_key: Type.Optional(
              Type.String({
                description: 'The client ID of the application',
                examples: ['hxel2s12wd2h9r8ne103c4gjbqefofih'],
              }),
            ),
            id: Type.Optional(
              Type.String({
                description: 'The unique identifier for this skill',
                examples: ['11446498'],
              }),
            ),
            name: Type.Optional(
              Type.String({
                description: 'The name of the skill',
                examples: ['Hello World Skill'],
              }),
            ),
            type: Type.Optional(
              Type.Literal('skill', { description: '`skill`', examples: ['skill'] }),
            ),
          },
          { description: 'An object representing a skill' },
        ),
        Type.Any({ description: 'The skill that triggered this invocation' }),
      ]),
    ),
    source: Type.Optional(
      Type.Intersect([
        Type.Union([FileSchema, FolderSchema]),
        Type.Any({ description: 'The item that caused the invocation to trigger' }),
      ]),
    ),
    status: Type.Optional(
      Type.Object(
        {
          additional_info: Type.Optional(
            Type.String({ description: 'Additional status information.', examples: ['Example'] }),
          ),
          error_code: Type.Optional(
            Type.String({
              description: 'Error code information, if error occurred.',
              examples: ['400'],
            }),
          ),
          message: Type.Optional(
            Type.String({ description: 'Status information', examples: ['Example'] }),
          ),
          state: Type.Optional(
            Type.Union(
              [
                Type.Literal('invoked'),
                Type.Literal('processing'),
                Type.Literal('success'),
                Type.Literal('transient_failure'),
                Type.Literal('permanent_failure'),
              ],
              {
                description:
                  'The state of this event.\n\n* `invoked` - Triggered the skill with event details to start\n  applying skill on the file.\n* `processing` - Currently processing.\n* `success` - Completed processing with a success.\n* `transient_failure` - Encountered an issue which can be\n  retried.\n* `permanent_failure` -  Encountered a permanent issue and\n  retry would not help.',
                examples: ['invoked'],
              },
            ),
          ),
        },
        { description: 'The details status of this event.' },
      ),
    ),
    token: Type.Optional(
      Type.Object(
        {
          read: Type.Optional(
            Type.Object(
              {
                access_token: Type.Optional(
                  Type.String({
                    description: 'The requested access token.',
                    examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
                  }),
                ),
                expires_in: Type.Optional(
                  Type.Integer({
                    description: 'The time in seconds in seconds by which this token will expire.',
                    examples: [3600],
                  }),
                ),
                restricted_to: Type.Optional(
                  Type.String({
                    description:
                      'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                    examples: [
                      '[{"scope":"gcm"}, {"scope":"item_upload","object_id":933941692081,"object_type":"file"}, {"scope":"manage_skill_invocations"}]',
                    ],
                  }),
                ),
                token_type: Type.Optional(
                  Type.Literal('bearer', {
                    description: 'The type of access token returned.',
                    examples: ['bearer'],
                  }),
                ),
              },
              { description: 'The basics of an access token' },
            ),
          ),
          write: Type.Optional(
            Type.Object(
              {
                access_token: Type.Optional(
                  Type.String({
                    description: 'The requested access token.',
                    examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
                  }),
                ),
                expires_in: Type.Optional(
                  Type.Integer({
                    description: 'The time in seconds in seconds by which this token will expire.',
                    examples: [3600],
                  }),
                ),
                restricted_to: Type.Optional(
                  Type.String({
                    description:
                      'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                    examples: [
                      '[{"scope":"gcm"}, {"scope":"item_upload","object_id":933941692081,"object_type":"file"}, {"scope":"manage_skill_invocations"}]',
                    ],
                  }),
                ),
                token_type: Type.Optional(
                  Type.Literal('bearer', {
                    description: 'The type of access token returned.',
                    examples: ['bearer'],
                  }),
                ),
              },
              { description: 'The basics of an access token' },
            ),
          ),
        },
        { description: 'The read-only and read-write access tokens for this item' },
      ),
    ),
    trigger: Type.Optional(
      Type.String({
        description: 'Action that triggered the invocation',
        examples: ['FILE_CONTENT'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('skill_invocation', {
        description: '`skill_invocation`',
        examples: ['skill_invocation'],
      }),
    ),
  },
  {
    ref: 'SkillInvocation',
    description: "The payload of a Box skill as sent to a skill's\n`invocation_url`.",
  },
)

export type SkillInvocation = Static<typeof SkillInvocationSchema>

export const StoragePolicyMiniSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this storage policy',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('storage_policy', {
        description: '`storage_policy`',
        examples: ['storage_policy'],
      }),
    ),
  },
  { ref: 'StoragePolicy--Mini', description: 'A mini description of a Storage Policy object' },
)

export type StoragePolicyMini = Static<typeof StoragePolicyMiniSchema>

export const StoragePolicySchema = Type.Intersect(
  [
    StoragePolicyMiniSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({
          description: 'A descriptive name of the region',
          examples: ['Montreal / Dublin'],
        }),
      ),
    }),
  ],
  { ref: 'StoragePolicy', description: 'The Storage Policy object describes the storage zone.' },
)

export type StoragePolicy = Static<typeof StoragePolicySchema>

export const StoragePoliciesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(StoragePolicySchema)) }),
  ],
  { ref: 'StoragePolicies', description: 'A list of storage policies.' },
)

export type StoragePolicies = Static<typeof StoragePoliciesSchema>

export const StoragePolicyAssignmentSchema = Type.Object(
  {
    assigned_to: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description: 'The unique identifier for this object',
                examples: ['11446498'],
              }),
            ),
            type: Type.Optional(
              Type.String({ description: 'The type for this object', examples: ['file'] }),
            ),
          },
          { description: 'The bare basic reference for an object' },
        ),
        Type.Any({ description: 'The enterprise or use the policy is assigned to' }),
      ]),
    ),
    storage_policy: Type.Optional(
      Type.Intersect([
        StoragePolicyMiniSchema,
        Type.Any({ description: 'The assigned storage policy' }),
      ]),
    ),
  },
  {
    ref: 'StoragePolicyAssignment',
    description: 'The assignment of a storage policy to a user or enterprise',
  },
)

export type StoragePolicyAssignment = Static<typeof StoragePolicyAssignmentSchema>

export const StoragePolicyAssignmentsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(StoragePolicyAssignmentSchema)) }),
  ],
  { ref: 'StoragePolicyAssignments', description: 'A list of storage policy assignments.' },
)

export type StoragePolicyAssignments = Static<typeof StoragePolicyAssignmentsSchema>

export const TaskAssignmentSchema = Type.Object(
  {
    assigned_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date at which this task was assigned to the user.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    assigned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who assigned this task.' }),
      ]),
    ),
    assigned_to: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user that the task has been assigned to.' }),
      ]),
    ),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date at which this task assignment was\ncompleted. This will be `null` if the task is not completed yet.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this task assignment',
        examples: ['11446498'],
      }),
    ),
    item: Type.Optional(
      Type.Intersect([
        FileMiniSchema,
        Type.Any({ description: 'The file that the task has been assigned to.' }),
      ]),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A message that will is included with the task\nassignment. This is visible to the assigned user in the web and mobile\nUI.',
        examples: ['Please review'],
      }),
    ),
    reminded_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date at which the assigned user was reminded of this task\nassignment.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    resolution_state: Type.Optional(
      Type.Union(
        [
          Type.Literal('completed'),
          Type.Literal('incomplete'),
          Type.Literal('approved'),
          Type.Literal('rejected'),
        ],
        {
          description:
            'The current state of the assignment. The available states depend on\nthe `action` value of the task object.',
          examples: ['incomplete'],
        },
      ),
    ),
    type: Type.Optional(
      Type.Literal('task_assignment', {
        description: '`task_assignment`',
        examples: ['task_assignment'],
      }),
    ),
  },
  {
    ref: 'TaskAssignment',
    description: 'A task assignment defines which task is assigned to which user to complete.',
  },
)

export type TaskAssignment = Static<typeof TaskAssignmentSchema>

export const TaskAssignmentsSchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(TaskAssignmentSchema)),
    total_count: Type.Optional(
      Type.Integer({
        description: 'The total number of items in this collection.',
        examples: [100],
      }),
    ),
  },
  { ref: 'TaskAssignments', description: 'A list of task assignments' },
)

export type TaskAssignments = Static<typeof TaskAssignmentsSchema>

export const TaskSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([Type.Literal('review'), Type.Literal('complete')], {
        description: 'The type of task the task assignee will be prompted to\nperform.',
        examples: ['review'],
      }),
    ),
    completion_rule: Type.Optional(
      Type.Union([Type.Literal('all_assignees'), Type.Literal('any_assignee')], {
        description:
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
        examples: ['all_assignees'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the task object was created',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([UserMiniSchema, Type.Any({ description: 'The user who created the task' })]),
    ),
    due_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the task is due',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for this task', examples: ['11446498'] }),
    ),
    is_completed: Type.Optional(
      Type.Boolean({ description: 'Whether the task has been completed', examples: [true] }),
    ),
    item: Type.Optional(
      Type.Intersect([
        FileMiniSchema,
        Type.Any({ description: 'The file associated with the task' }),
      ]),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A message that will be included with the task',
        examples: ['Legal review'],
      }),
    ),
    task_assignment_collection: Type.Optional(
      Type.Intersect([
        TaskAssignmentsSchema,
        Type.Any({
          description: 'A collection of task assignment objects\nassociated with the task',
        }),
      ]),
    ),
    type: Type.Optional(Type.Literal('task', { description: '`task`', examples: ['task'] })),
  },
  {
    ref: 'Task',
    description:
      'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
  },
)

export type Task = Static<typeof TaskSchema>

export const TasksSchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(TaskSchema)),
    total_count: Type.Optional(
      Type.Integer({
        description:
          'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.',
        examples: [5000],
      }),
    ),
  },
  { ref: 'Tasks', description: 'A list of tasks' },
)

export type Tasks = Static<typeof TasksSchema>

export const TermsOfServiceSchema = Type.Intersect(
  [
    TermsOfServiceBaseSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the legal item was created',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      enterprise: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description: 'The unique identifier for this enterprise.',
                  examples: ['11446498'],
                }),
              ),
              name: Type.Optional(
                Type.String({ description: 'The name of the enterprise', examples: ['Acme Inc.'] }),
              ),
              type: Type.Optional(
                Type.Literal('enterprise', {
                  description: '`enterprise`',
                  examples: ['enterprise'],
                }),
              ),
            },
            { description: 'A representation of a Box enterprise' },
          ),
          Type.Any({ description: 'The enterprise these terms apply to' }),
        ]),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the legal item was modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      status: Type.Optional(
        Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
          description: 'Whether these terms are enabled or not',
          examples: ['enabled'],
        }),
      ),
      text: Type.Optional(
        Type.String({
          description:
            'The text for your terms and conditions. This text could be\nempty if the `status` is set to `disabled`.',
          examples: ['By using this service, you agree to ...'],
        }),
      ),
      tos_type: Type.Optional(
        Type.Union([Type.Literal('managed'), Type.Literal('external')], {
          description: 'Whether to apply these terms to managed users or external users',
          examples: ['managed'],
        }),
      ),
    }),
  ],
  {
    ref: 'TermsOfService',
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  },
)

export type TermsOfService = Static<typeof TermsOfServiceSchema>

export const TermsOfServiceUserStatusSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the legal item was created',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this terms of service user status',
        examples: ['11446498'],
      }),
    ),
    is_accepted: Type.Optional(
      Type.Boolean({
        description: 'If the user has accepted the terms of services',
        examples: [true],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the legal item was modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    tos: Type.Optional(
      Type.Intersect([TermsOfServiceBaseSchema, Type.Any({ description: 'The terms of service' })]),
    ),
    type: Type.Optional(
      Type.Literal('terms_of_service_user_status', {
        description: '`terms_of_service_user_status`',
        examples: ['terms_of_service_user_status'],
      }),
    ),
    user: Type.Optional(Type.Intersect([UserMiniSchema, Type.Any({ description: 'The user' })])),
  },
  {
    ref: 'TermsOfServiceUserStatus',
    description: 'The association between a Terms of Service and a user',
  },
)

export type TermsOfServiceUserStatus = Static<typeof TermsOfServiceUserStatusSchema>

export const TermsOfServiceUserStatusesSchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(TermsOfServiceUserStatusSchema)),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of objects.', examples: [2] }),
    ),
  },
  { ref: 'TermsOfServiceUserStatuses', description: 'A list of terms of service user statuses' },
)

export type TermsOfServiceUserStatuses = Static<typeof TermsOfServiceUserStatusesSchema>

export const TermsOfServicesSchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(TermsOfServiceSchema)),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of objects.', examples: [2] }),
    ),
  },
  { ref: 'TermsOfServices', description: 'A list of terms of services' },
)

export type TermsOfServices = Static<typeof TermsOfServicesSchema>

export const TrackingCodeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the tracking code, which must be preconfigured in\nthe Admin Console',
        examples: ['department'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('tracking_code', {
        description: '`tracking_code`',
        examples: ['tracking_code'],
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value of the tracking code', examples: ['Sales'] }),
    ),
  },
  {
    ref: 'TrackingCode',
    description:
      'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
  },
)

export type TrackingCode = Static<typeof TrackingCodeSchema>

export const TrashFileSchema = Type.Object(
  {
    content_created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    content_modified_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was created on Box.',
      examples: ['2012-12-12T10:53:43-08:00'],
    }),
    created_by: Type.Optional(
      Type.Intersect([UserMiniSchema, Type.Any({ description: 'The user who created this file' })]),
    ),
    description: Type.String({
      maxLength: 256,
      description: 'The optional description of this file',
      examples: ['Contract for Q1 renewal'],
    }),
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    file_version: Type.Optional(
      Type.Intersect([
        FileVersionMiniSchema,
        Type.Any({ description: 'The information about the current version of the file.' }),
      ]),
    ),
    id: Type.String({
      description:
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
      examples: ['123456789'],
    }),
    item_status: Type.Union(
      [Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')],
      {
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['trashed'],
      },
    ),
    modified_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was last updated on Box.',
      examples: ['2012-12-12T10:53:43-08:00'],
    }),
    modified_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who last modified this file' }),
      Type.Any(),
    ]),
    name: Type.Optional(
      Type.String({ description: 'The name of the file', examples: ['Contract.pdf'] }),
    ),
    owned_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who owns this file' }),
      Type.Any(),
    ]),
    parent: Type.Optional(
      Type.Union([
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({ description: 'The folder that this file is located within.' }),
        ]),
        Type.Null(),
      ]),
    ),
    path_collection: Type.Intersect([
      Type.Object(
        {
          entries: Type.Array(
            Type.Object(
              {
                etag: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'This field is null for the Trash folder',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'The unique identifier that represent a folder.',
                    examples: ['123456789'],
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'The name of the Trash folder.',
                    examples: ['Trash'],
                  }),
                ),
                sequence_id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'This field is null for the Trash folder',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                type: Type.Optional(
                  Type.Literal('folder', { description: '`folder`', examples: ['folder'] }),
                ),
              },
              { description: 'The parent folder for this item' },
            ),
            { description: "Array of folders for this item's path collection" },
          ),
          total_count: Type.Integer({
            description: 'The number of folders in this list.',
            examples: [1],
          }),
        },
        { description: 'A list of parent folders for an item in the trash.' },
      ),
      Type.Any({
        description: 'The tree of folders that this file is contained in,\nstarting at the root.',
      }),
      Type.Any(),
    ]),
    purged_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The time at which this file is expected to be purged\nfrom the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    sequence_id: Type.Intersect([
      Type.String({
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        examples: ['3'],
      }),
      Type.Any(),
    ]),
    sha1: Type.String({
      description:
        'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
      examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
    }),
    shared_link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The shared link for this file. This will\nbe `null` if a file has been trashed, since the link will no longer\nbe active.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    size: Type.Integer({
      description:
        'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
      examples: [629644],
    }),
    trashed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The time at which this file was put in the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('file', { description: '`file`', examples: ['file'] }),
  },
  { ref: 'TrashFile', description: 'Represents a trashed file.' },
)

export type TrashFile = Static<typeof TrashFileSchema>

export const TrashFileRestoredSchema = Type.Object(
  {
    content_created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    content_modified_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was created on Box.',
      examples: ['2012-12-12T10:53:43-08:00'],
    }),
    created_by: Type.Optional(
      Type.Intersect([UserMiniSchema, Type.Any({ description: 'The user who created this file' })]),
    ),
    description: Type.String({
      maxLength: 256,
      description: 'The optional description of this file',
      examples: ['Contract for Q1 renewal'],
    }),
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    file_version: Type.Optional(
      Type.Intersect([
        FileVersionMiniSchema,
        Type.Any({ description: 'The information about the current version of the file.' }),
      ]),
    ),
    id: Type.String({
      description:
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
      examples: ['123456789'],
    }),
    item_status: Type.Union(
      [Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')],
      {
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['active'],
      },
    ),
    modified_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was last updated on Box.',
      examples: ['2012-12-12T10:53:43-08:00'],
    }),
    modified_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who last modified this file' }),
      Type.Any(),
    ]),
    name: Type.Optional(
      Type.String({ description: 'The name of the file', examples: ['Contract.pdf'] }),
    ),
    owned_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who owns this file' }),
      Type.Any(),
    ]),
    parent: Type.Optional(
      Type.Union([
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({ description: 'The folder that this file is located within.' }),
        ]),
        Type.Null(),
      ]),
    ),
    path_collection: Type.Intersect([
      Type.Object(
        {
          entries: Type.Array(FolderMiniSchema, {
            description: 'The parent folders for this item',
          }),
          total_count: Type.Integer({
            description: 'The number of folders in this list.',
            examples: [1],
          }),
        },
        { description: 'A list of parent folders for an item.' },
      ),
      Type.Any({
        description: 'The tree of folders that this file is contained in,\nstarting at the root.',
      }),
      Type.Any(),
    ]),
    purged_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time at which this file is expected to be purged\nfrom the trash  - becomes `null` after restore.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    sequence_id: Type.Intersect([
      Type.String({
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        examples: ['3'],
      }),
      Type.Any(),
    ]),
    sha1: Type.String({
      description:
        'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
      examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
    }),
    shared_link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The shared link for this file. This will\nbe `null` if a file had been trashed, even though the original shared\nlink does become active again.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    size: Type.Integer({
      description:
        'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
      examples: [629644],
    }),
    trashed_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time at which this file was put in the\ntrash - becomes `null` after restore.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('file', { description: '`file`', examples: ['file'] }),
  },
  { ref: 'TrashFileRestored', description: 'Represents a file restored from the trash.' },
)

export type TrashFileRestored = Static<typeof TrashFileRestoredSchema>

export const TrashFolderSchema = Type.Object(
  {
    content_created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time at which this folder was originally\ncreated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    content_modified_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time at which this folder was last updated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    created_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who created this folder' }),
      Type.Any(),
    ]),
    description: Type.Intersect([
      Type.String({
        maxLength: 256,
        description: 'The optional description of this folder',
        examples: ['Legal contracts for the new ACME deal'],
      }),
      Type.Any(),
    ]),
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    folder_upload_email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, since the upload will no longer\nwork.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({
      description:
        'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
      examples: ['123456789'],
    }),
    item_status: Type.Union(
      [Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')],
      {
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['trashed'],
      },
    ),
    modified_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    modified_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who last modified this folder.' }),
      Type.Any(),
    ]),
    name: Type.String({ description: 'The name of the folder.', examples: ['Contracts'] }),
    owned_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who owns this folder.' }),
      Type.Any(),
    ]),
    parent: Type.Optional(
      Type.Union([
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          }),
        ]),
        Type.Null(),
      ]),
    ),
    path_collection: Type.Intersect([
      Type.Object(
        {
          entries: Type.Array(
            Type.Object(
              {
                etag: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'This field is null for the Trash folder',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'The unique identifier that represent a folder.',
                    examples: ['123456789'],
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'The name of the Trash folder.',
                    examples: ['Trash'],
                  }),
                ),
                sequence_id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'This field is null for the Trash folder',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                type: Type.Optional(
                  Type.Literal('folder', { description: '`folder`', examples: ['folder'] }),
                ),
              },
              { description: 'The parent folder for this item' },
            ),
            { description: "Array of folders for this item's path collection" },
          ),
          total_count: Type.Integer({
            description: 'The number of folders in this list.',
            examples: [1],
          }),
        },
        { description: 'A list of parent folders for an item in the trash.' },
      ),
      Type.Any({
        description: 'The tree of folders that this file is contained in,\nstarting at the root.',
      }),
      Type.Any(),
    ]),
    purged_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The time at which this folder is expected to be purged\nfrom the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    sequence_id: Type.Optional(
      Type.Intersect([
        Type.String({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          examples: ['3'],
        }),
        Type.Any(),
      ]),
    ),
    shared_link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The shared link for this folder. This will\nbe `null` if a folder has been trashed, since the link will no longer\nbe active.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    size: Type.Integer({
      description:
        'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
      examples: [629644],
    }),
    trashed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The time at which this folder was put in the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('folder', { description: '`folder`', examples: ['folder'] }),
  },
  { ref: 'TrashFolder', description: 'Represents a trashed folder.' },
)

export type TrashFolder = Static<typeof TrashFolderSchema>

export const TrashFolderRestoredSchema = Type.Object(
  {
    content_created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time at which this folder was originally\ncreated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    content_modified_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time at which this folder was last updated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who created this folder' }),
        Type.Any(),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        Type.String({
          maxLength: 256,
          description: 'The optional description of this folder',
          examples: ['Legal contracts for the new ACME deal'],
        }),
        Type.Any(),
      ]),
    ),
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    folder_upload_email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, even though the original upload\nemail does become active again.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
        examples: ['123456789'],
      }),
    ),
    item_status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')], {
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['active'],
      }),
    ),
    modified_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    modified_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who last modified this folder.' }),
        Type.Any(),
      ]),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the folder.', examples: ['Contracts'] }),
    ),
    owned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who owns this folder.' }),
        Type.Any(),
      ]),
    ),
    parent: Type.Optional(
      Type.Union([
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          }),
        ]),
        Type.Null(),
      ]),
    ),
    path_collection: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            entries: Type.Array(FolderMiniSchema, {
              description: 'The parent folders for this item',
            }),
            total_count: Type.Integer({
              description: 'The number of folders in this list.',
              examples: [1],
            }),
          },
          { description: 'A list of parent folders for an item.' },
        ),
        Type.Any({
          description: 'The tree of folders that this file is contained in,\nstarting at the root.',
        }),
        Type.Any(),
      ]),
    ),
    purged_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time at which this folder is expected to be purged\nfrom the trash  - becomes `null` after restore.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    sequence_id: Type.Optional(
      Type.Intersect([
        Type.String({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          examples: ['3'],
        }),
        Type.Any(),
      ]),
    ),
    shared_link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The shared link for this file. This will\nbe `null` if a folder had been trashed, even though the original shared\nlink does become active again.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        examples: [629644],
      }),
    ),
    trashed_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time at which this folder was put in the\ntrash - becomes `null` after restore.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(Type.Literal('folder', { description: '`folder`', examples: ['folder'] })),
  },
  { ref: 'TrashFolderRestored', description: 'Represents a folder restored from the trash.' },
)

export type TrashFolderRestored = Static<typeof TrashFolderRestoredSchema>

export const TrashWebLinkSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this file was created on Box’s servers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who created this web link' }),
      ]),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
        examples: ['Example page'],
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
        examples: ['1'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this web link',
        examples: ['11446498'],
      }),
    ),
    item_status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')], {
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
        examples: ['trashed'],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this file was last updated on the Box\nservers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who last modified this web link' }),
      ]),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the web link', examples: ['My Bookmark'] }),
    ),
    owned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who owns this web link' }),
      ]),
    ),
    parent: Type.Optional(
      Type.Intersect([
        FolderMiniSchema,
        Type.Any({ description: 'The parent object the web link belongs to' }),
      ]),
    ),
    path_collection: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            entries: Type.Array(
              Type.Object(
                {
                  etag: Type.Optional(
                    Type.Union([
                      Type.String({
                        description: 'This field is null for the Trash folder',
                        examples: [null],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  id: Type.Optional(
                    Type.String({
                      description: 'The unique identifier that represent a folder.',
                      examples: ['123456789'],
                    }),
                  ),
                  name: Type.Optional(
                    Type.String({
                      description: 'The name of the Trash folder.',
                      examples: ['Trash'],
                    }),
                  ),
                  sequence_id: Type.Optional(
                    Type.Union([
                      Type.String({
                        description: 'This field is null for the Trash folder',
                        examples: [null],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  type: Type.Optional(
                    Type.Literal('folder', { description: '`folder`', examples: ['folder'] }),
                  ),
                },
                { description: 'The parent folder for this item' },
              ),
              { description: "Array of folders for this item's path collection" },
            ),
            total_count: Type.Integer({
              description: 'The number of folders in this list.',
              examples: [1],
            }),
          },
          { description: 'A list of parent folders for an item in the trash.' },
        ),
        Type.Any({
          description:
            'The tree of folders that this web link is contained in,\nstarting at the root.',
        }),
        Type.Any(),
      ]),
    ),
    purged_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When this file will be permanently deleted.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    sequence_id: Type.Optional(
      Type.Intersect([
        Type.String({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          examples: ['3'],
        }),
        Type.Any(),
      ]),
    ),
    shared_link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The shared link for this bookmark. This will\nbe `null` if a bookmark has been trashed, since the link will no longer\nbe active.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    trashed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When this file was last moved to the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Literal('web_link', { description: '`web_link`', examples: ['web_link'] }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL this web link points to',
        examples: ['https://www.example.com/example/1234'],
      }),
    ),
  },
  { ref: 'TrashWebLink', description: 'Represents a trashed web link.' },
)

export type TrashWebLink = Static<typeof TrashWebLinkSchema>

export const TrashWebLinkRestoredSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this file was created on Box’s servers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who created this web link' }),
      ]),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
        examples: ['Example page'],
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
        examples: ['1'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this web link',
        examples: ['11446498'],
      }),
    ),
    item_status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')], {
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
        examples: ['trashed'],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this file was last updated on the Box\nservers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who last modified this web link' }),
      ]),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the web link', examples: ['My Bookmark'] }),
    ),
    owned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who owns this web link' }),
      ]),
    ),
    parent: Type.Optional(
      Type.Intersect([
        FolderMiniSchema,
        Type.Any({ description: 'The parent object the web link belongs to' }),
      ]),
    ),
    path_collection: Type.Intersect([
      Type.Object(
        {
          entries: Type.Array(FolderMiniSchema, {
            description: 'The parent folders for this item',
          }),
          total_count: Type.Integer({
            description: 'The number of folders in this list.',
            examples: [1],
          }),
        },
        { description: 'A list of parent folders for an item.' },
      ),
      Type.Any({
        description:
          'The tree of folders that this web link is contained in,\nstarting at the root.',
      }),
      Type.Any(),
    ]),
    purged_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time at which this bookmark will be permanently\ndeleted - becomes `null` after restore.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    sequence_id: Type.Intersect([
      Type.String({
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        examples: ['3'],
      }),
      Type.Any(),
    ]),
    shared_link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The shared link for this bookmark. This will\nbe `null` if a bookmark had been trashed, even though the original shared\nlink does become active again.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    trashed_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time at which this bookmark was put in the\ntrash - becomes `null` after restore.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Literal('web_link', { description: '`web_link`', examples: ['web_link'] }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL this web link points to',
        examples: ['https://www.example.com/example/1234'],
      }),
    ),
  },
  { ref: 'TrashWebLinkRestored', description: 'Represents a web link restored from the trash.' },
)

export type TrashWebLinkRestored = Static<typeof TrashWebLinkRestoredSchema>

export const UploadPartMiniSchema = Type.Object(
  {
    offset: Type.Optional(
      Type.Integer({
        description:
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
        examples: [16777216],
      }),
    ),
    part_id: Type.Optional(
      Type.String({ description: 'The unique ID of the chunk.', examples: ['6F2D3486'] }),
    ),
    size: Type.Optional(
      Type.Integer({ description: 'The size of the chunk in bytes.', examples: [3222784] }),
    ),
  },
  { ref: 'UploadPart--Mini', description: 'The basic representation of an upload\nsession chunk.' },
)

export type UploadPartMini = Static<typeof UploadPartMiniSchema>

export const UploadPartSchema = Type.Intersect(
  [
    UploadPartMiniSchema,
    Type.Object({
      sha1: Type.Optional(
        Type.String({
          description: 'The SHA1 hash of the chunk.',
          examples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'],
        }),
      ),
    }),
  ],
  { ref: 'UploadPart', description: 'The representation of an upload\nsession chunk.' },
)

export type UploadPart = Static<typeof UploadPartSchema>

export const UploadPartsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(UploadPartSchema)) }),
  ],
  { ref: 'UploadParts', description: 'A list of uploaded chunks for an upload\nsession.' },
)

export type UploadParts = Static<typeof UploadPartsSchema>

export const UploadSessionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this session',
        examples: ['F971964745A5CD0C001BBE4E58196BFD'],
      }),
    ),
    num_parts_processed: Type.Optional(
      Type.Integer({
        description:
          'The number of parts that have been uploaded and processed\nby the server. This starts at `0`.\n\nWhen committing a file files, inspecting this property can\nprovide insight if all parts have been uploaded correctly.',
        examples: [455],
      }),
    ),
    part_size: Type.Optional(
      Type.Integer({
        description:
          'The  size in bytes that must be used for all parts of of the\nupload.\n\nOnly the last part is allowed to be of a smaller size.',
        examples: [1024],
      }),
    ),
    session_endpoints: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            abort: Type.Optional(
              Type.String({
                description: 'The URL for used to abort the session.',
                examples: [
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                ],
              }),
            ),
            commit: Type.Optional(
              Type.String({
                description: 'The URL used to commit the file',
                examples: [
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/commit',
                ],
              }),
            ),
            list_parts: Type.Optional(
              Type.String({
                description: 'The URL users to list all parts.',
                examples: [
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/parts',
                ],
              }),
            ),
            log_event: Type.Optional(
              Type.String({
                description: 'The URL used to get the upload log from.',
                examples: [
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/log',
                ],
              }),
            ),
            status: Type.Optional(
              Type.String({
                description: 'The URL used to get the status of the upload.',
                examples: [
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                ],
              }),
            ),
            upload_part: Type.Optional(
              Type.String({
                description: 'The URL to upload parts to',
                examples: [
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                ],
              }),
            ),
          },
          { description: 'A list of endpoints for a chunked upload session.' },
        ),
        Type.Any({ description: 'A list of endpoints for this session.' }),
      ]),
    ),
    session_expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this session expires.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    total_parts: Type.Optional(
      Type.Integer({
        description:
          'The total number of parts expected in this upload session,\nas determined by the file size and part size.',
        examples: [1000],
      }),
    ),
    type: Type.Optional(
      Type.Literal('upload_session', {
        description: '`upload_session`',
        examples: ['upload_session'],
      }),
    ),
  },
  { ref: 'UploadSession', description: 'An upload session for chunk uploading a file.' },
)

export type UploadSession = Static<typeof UploadSessionSchema>

export const UploadUrlSchema = Type.Object(
  {
    upload_token: Type.Optional(
      Type.String({
        description: 'An optional access token to use to upload the file',
        examples: ['Pc3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQP'],
      }),
    ),
    upload_url: Type.Optional(
      Type.String({
        description: 'A URL for an upload session that can be used to upload\nthe file.',
        examples: ['https://upload-las.app.box.com/api/2.0/files/content?upload_session_id=1234'],
      }),
    ),
  },
  { ref: 'UploadUrl', description: 'The details for the upload session for the file.' },
)

export type UploadUrl = Static<typeof UploadUrlSchema>

export const UploadedPartSchema = Type.Object(
  { part: Type.Optional(UploadPartSchema) },
  {
    ref: 'UploadedPart',
    description:
      'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
  },
)

export type UploadedPart = Static<typeof UploadedPartSchema>

export const UserFullSchema = Type.Intersect(
  [
    UserSchema,
    Type.Object({
      can_see_managed_users: Type.Optional(
        Type.Boolean({
          description: 'Whether the user can see other enterprise users in their contact list',
          examples: [true],
        }),
      ),
      enterprise: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description: 'The unique identifier for this enterprise.',
                  examples: ['11446498'],
                }),
              ),
              name: Type.Optional(
                Type.String({ description: 'The name of the enterprise', examples: ['Acme Inc.'] }),
              ),
              type: Type.Optional(
                Type.Literal('enterprise', {
                  description: '`enterprise`',
                  examples: ['enterprise'],
                }),
              ),
            },
            { description: 'A representation of a Box enterprise' },
          ),
          Type.Any({ description: 'Representation of the user’s enterprise' }),
        ]),
      ),
      external_app_user_id: Type.Optional(
        Type.String({
          description:
            'An external identifier for an app user, which can be used to look up\nthe user. This can be used to tie user IDs from external identity\nproviders to Box users.',
          examples: ['my-user-1234'],
        }),
      ),
      hostname: Type.Optional(
        Type.String({
          description:
            'The root (protocol, subdomain, domain) of any links that need to be\ngenerated for the user',
          examples: ['https://example.app.box.com/'],
        }),
      ),
      is_exempt_from_device_limits: Type.Optional(
        Type.Boolean({
          description: 'Whether to exempt the user from Enterprise device limits',
          examples: [true],
        }),
      ),
      is_exempt_from_login_verification: Type.Optional(
        Type.Boolean({
          description: 'Whether the user must use two-factor authentication',
          examples: [true],
        }),
      ),
      is_external_collab_restricted: Type.Optional(
        Type.Boolean({
          description:
            'Whether the user is allowed to collaborate with users outside their\nenterprise',
          examples: [true],
        }),
      ),
      is_platform_access_only: Type.Optional(
        Type.Boolean({ description: 'Whether the user is an App User', examples: [true] }),
      ),
      is_sync_enabled: Type.Optional(
        Type.Boolean({ description: 'Whether the user can use Box Sync', examples: [true] }),
      ),
      my_tags: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'Tags for all files and folders owned by the user. Values returned\nwill only contain tags that were set by the requester.',
          examples: [['important']],
        }),
      ),
      role: Type.Optional(
        Type.Union([Type.Literal('admin'), Type.Literal('coadmin'), Type.Literal('user')], {
          description: 'The user’s enterprise role',
          examples: ['admin'],
        }),
      ),
      tracking_codes: Type.Optional(
        Type.Array(TrackingCodeSchema, {
          description:
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise\nbefore it can be used.',
        }),
      ),
    }),
  ],
  {
    ref: 'User--Full',
    description: 'A full representation of a user, as can be returned from any\nuser API endpoint.',
  },
)

export type UserFull = Static<typeof UserFullSchema>

export const UserAvatarSchema = Type.Object(
  {
    pic_urls: Type.Optional(
      Type.Object(
        {
          large: Type.Optional(
            Type.String({
              description: 'The location of a large-sized avatar.',
              examples: [
                'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks pac3kv01!lipGQlQQOtCTCoB6zCOArUjVWLFJtLr5tn6aOZMCybhRx0NNuFQbVI36nw jtEk5YjUUz1KVdVuvU2yDhu_ftK_bvxeKP1Ffrx9vKGVvJ-UJc1z32p6n2CmFzzpc gSoX4pnPhFgydAL-u9jDspXUGElr-htDG_HPMiE9DZjqDueOxXHy8xe22wbaPAheC ao1emv8r_fmufaUgSndeMYmyZj-KqOYsLBrBNgdeiK5tZmPOQggAEUmyQPkrd8W92TQ6sSlIp0r',
              ],
            }),
          ),
          preview: Type.Optional(
            Type.String({
              description: 'The location of the avatar preview.',
              examples: [
                'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!8UcNPweOOAWj2DtHk_dCQB4wJpzyPkl7mT5nHj5ZdjY92ejYCBBZc95--403b29CW k-8hSo_uBjh5h9QG42Ihu-cOZ-816sej1kof3SOm5gjn7qjMAx89cHjUaNK-6XasRqSNboenjZ 04laZuV9vSH12BZGAYycIZvvQ5R66Go8xG5GTMARf2nBU84c4H_SL5iws-HeBS4oQJWOJh6FBl sSJDSTI74LGXqeZb3EY_As34VFC95F10uozoTOSubZmPYylPlaKXoKWk2f9wYQso1ZTN7sh-Gc 9Kp43zMLhArIWhok0Im6FlRAuWOQ03KYgL-k4L5EZp4Gw6B7uqVRwcBbsTwMIorWq1g',
              ],
            }),
          ),
          small: Type.Optional(
            Type.String({
              description: 'The location of a small-sized avatar.',
              examples: [
                'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!7B6R5cZLmurEV_xB-KkycPk8Oi7oENUX2O_qUtIuO4342CG IldyCto9hqiQP7uxqYU5V2w63Ft4ln4UVVLDtDZu903OqzkflY2O-Lq00 ubA29xU-RJ6b_KzJEWRYgUhX1zEl3dzWo12g8eWRE2rStf123DF7AYahNqM 1BmLmviL_nODc7SDQHedTXPAjxURUAra5BvtLe7B05AizbNXdPlCNp-LNh _S-eZ_RjDXcGO-MkRWd_3BOMHnvjf450t5BfKoJ15WhEfiMlfXH1tmouHXrsC 66cT6-pzF9E40Iir_zThqSlrFxzP_xcmXzHapr_k-0E2qr2TXp4iC396TSlEw',
              ],
            }),
          ),
        },
        { description: 'Represents an object with user avatar URLs.' },
      ),
    ),
  },
  {
    ref: 'UserAvatar',
    description: 'A resource holding URLs to the\navatar uploaded to a Box application.',
  },
)

export type UserAvatar = Static<typeof UserAvatarSchema>

export const UsersSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(UserSchema)) }),
  ],
  { ref: 'Users', description: 'A list of users.' },
)

export type Users = Static<typeof UsersSchema>

export const WatermarkSchema = Type.Object(
  {
    watermark: Type.Optional(
      Type.Object({
        created_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'When this watermark was created',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
        ),
        modified_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'When this task was modified',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
        ),
      }),
    ),
  },
  {
    ref: 'Watermark',
    description:
      "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content",
  },
)

export type Watermark = Static<typeof WatermarkSchema>

export const WebhookMiniSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this webhook.',
        examples: ['11446498'],
      }),
    ),
    target: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description: 'The ID of the item to trigger a webhook',
              examples: ['1231232'],
            }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('file'), Type.Literal('folder')], {
              description: 'The type of item to trigger a webhook',
              examples: ['file'],
            }),
          ),
        },
        { description: 'The item that will trigger the webhook' },
      ),
    ),
    type: Type.Optional(
      Type.Literal('webhook', { description: '`webhook`', examples: ['webhook'] }),
    ),
  },
  { ref: 'Webhook--Mini', description: 'Represents a configured webhook.' },
)

export type WebhookMini = Static<typeof WebhookMiniSchema>

export const WebhookSchema = Type.Intersect(
  [
    WebhookMiniSchema,
    Type.Object({
      address: Type.Optional(
        Type.String({
          description: 'The URL that is notified by this webhook',
          examples: ['https://example.com/webhooks'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'A timestamp identifying the time that\nthe webhook was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created the webhook' }),
        ]),
      ),
      triggers: Type.Optional(
        Type.Array(
          Type.Union(
            [
              Type.Literal('FILE.UPLOADED'),
              Type.Literal('FILE.PREVIEWED'),
              Type.Literal('FILE.DOWNLOADED'),
              Type.Literal('FILE.TRASHED'),
              Type.Literal('FILE.DELETED'),
              Type.Literal('FILE.RESTORED'),
              Type.Literal('FILE.COPIED'),
              Type.Literal('FILE.MOVED'),
              Type.Literal('FILE.LOCKED'),
              Type.Literal('FILE.UNLOCKED'),
              Type.Literal('FILE.RENAMED'),
              Type.Literal('COMMENT.CREATED'),
              Type.Literal('COMMENT.UPDATED'),
              Type.Literal('COMMENT.DELETED'),
              Type.Literal('TASK_ASSIGNMENT.CREATED'),
              Type.Literal('TASK_ASSIGNMENT.UPDATED'),
              Type.Literal('METADATA_INSTANCE.CREATED'),
              Type.Literal('METADATA_INSTANCE.UPDATED'),
              Type.Literal('METADATA_INSTANCE.DELETED'),
              Type.Literal('FOLDER.CREATED'),
              Type.Literal('FOLDER.RENAMED'),
              Type.Literal('FOLDER.DOWNLOADED'),
              Type.Literal('FOLDER.RESTORED'),
              Type.Literal('FOLDER.DELETED'),
              Type.Literal('FOLDER.COPIED'),
              Type.Literal('FOLDER.MOVED'),
              Type.Literal('FOLDER.TRASHED'),
              Type.Literal('WEBHOOK.DELETED'),
              Type.Literal('COLLABORATION.CREATED'),
              Type.Literal('COLLABORATION.ACCEPTED'),
              Type.Literal('COLLABORATION.REJECTED'),
              Type.Literal('COLLABORATION.REMOVED'),
              Type.Literal('COLLABORATION.UPDATED'),
              Type.Literal('SHARED_LINK.DELETED'),
              Type.Literal('SHARED_LINK.CREATED'),
              Type.Literal('SHARED_LINK.UPDATED'),
              Type.Literal('SIGN_REQUEST.COMPLETED'),
              Type.Literal('SIGN_REQUEST.DECLINED'),
              Type.Literal('SIGN_REQUEST.EXPIRED'),
            ],
            {
              description: 'The event name that triggered this webhook',
              examples: ['FILE.UPLOADED'],
            },
          ),
          {
            description: 'An array of event names that this webhook is\nto be triggered for',
            examples: [['FILE.UPLOADED']],
          },
        ),
      ),
    }),
  ],
  { ref: 'Webhook', description: 'Represents a configured webhook.' },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhookInvocationSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp identifying the time that\nthe webhook event was triggered.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user that triggered this event' }),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this webhook invocation',
        examples: ['11446498'],
      }),
    ),
    source: Type.Optional(
      Type.Intersect([
        Type.Union([FileSchema, FolderSchema]),
        Type.Any({ description: 'The item that caused the event to trigger' }),
      ]),
    ),
    trigger: Type.Optional(
      Type.Intersect([
        Type.Union(
          [
            Type.Literal('FILE.UPLOADED'),
            Type.Literal('FILE.PREVIEWED'),
            Type.Literal('FILE.DOWNLOADED'),
            Type.Literal('FILE.TRASHED'),
            Type.Literal('FILE.DELETED'),
            Type.Literal('FILE.RESTORED'),
            Type.Literal('FILE.COPIED'),
            Type.Literal('FILE.MOVED'),
            Type.Literal('FILE.LOCKED'),
            Type.Literal('FILE.UNLOCKED'),
            Type.Literal('FILE.RENAMED'),
            Type.Literal('COMMENT.CREATED'),
            Type.Literal('COMMENT.UPDATED'),
            Type.Literal('COMMENT.DELETED'),
            Type.Literal('TASK_ASSIGNMENT.CREATED'),
            Type.Literal('TASK_ASSIGNMENT.UPDATED'),
            Type.Literal('METADATA_INSTANCE.CREATED'),
            Type.Literal('METADATA_INSTANCE.UPDATED'),
            Type.Literal('METADATA_INSTANCE.DELETED'),
            Type.Literal('FOLDER.CREATED'),
            Type.Literal('FOLDER.RENAMED'),
            Type.Literal('FOLDER.DOWNLOADED'),
            Type.Literal('FOLDER.RESTORED'),
            Type.Literal('FOLDER.DELETED'),
            Type.Literal('FOLDER.COPIED'),
            Type.Literal('FOLDER.MOVED'),
            Type.Literal('FOLDER.TRASHED'),
            Type.Literal('WEBHOOK.DELETED'),
            Type.Literal('COLLABORATION.CREATED'),
            Type.Literal('COLLABORATION.ACCEPTED'),
            Type.Literal('COLLABORATION.REJECTED'),
            Type.Literal('COLLABORATION.REMOVED'),
            Type.Literal('COLLABORATION.UPDATED'),
            Type.Literal('SHARED_LINK.DELETED'),
            Type.Literal('SHARED_LINK.CREATED'),
            Type.Literal('SHARED_LINK.UPDATED'),
            Type.Literal('SIGN_REQUEST.COMPLETED'),
            Type.Literal('SIGN_REQUEST.DECLINED'),
            Type.Literal('SIGN_REQUEST.EXPIRED'),
          ],
          {
            description: 'The event name that triggered this webhook',
            examples: ['FILE.UPLOADED'],
          },
        ),
        Type.Any({ description: 'The event name that triggered this webhook' }),
      ]),
    ),
    type: Type.Optional(
      Type.Literal('webhook_event', {
        description: '`webhook_event`',
        examples: ['webhook_event'],
      }),
    ),
    webhook: Type.Optional(
      Type.Intersect([
        WebhookSchema,
        Type.Any({ description: 'The webhook object that triggered this event' }),
      ]),
    ),
  },
  {
    ref: 'WebhookInvocation',
    description: 'The event that is sent to a webhook address when an event happens.',
  },
)

export type WebhookInvocation = Static<typeof WebhookInvocationSchema>

export const WebhooksSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(WebhookMiniSchema)) }),
  ],
  { ref: 'Webhooks', description: 'A list of webhooks.' },
)

export type Webhooks = Static<typeof WebhooksSchema>

export const WorkflowMiniSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description for a workflow.',
        examples: ['This workflow sets off a new hire approval flow'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the workflow',
        examples: ['11446498'],
      }),
    ),
    is_enabled: Type.Optional(
      Type.Boolean({ description: 'Specifies if this workflow is enabled', examples: [true] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the workflow', examples: ['New Hire Workflow'] }),
    ),
    type: Type.Optional(
      Type.Literal('workflow', { description: '`workflow`', examples: ['workflow'] }),
    ),
  },
  {
    ref: 'Workflow--Mini',
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export type WorkflowMini = Static<typeof WorkflowMiniSchema>

export const WorkflowSchema = Type.Intersect(
  [
    WorkflowMiniSchema,
    Type.Object({
      flows: Type.Optional(
        Type.Array(
          Type.Object(
            {
              created_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'When this flow was created',
                  examples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              created_by: Type.Optional(
                Type.Intersect([
                  UserBaseSchema,
                  Type.Any({ description: 'The user who created this flow' }),
                ]),
              ),
              id: Type.Optional(
                Type.String({ description: 'The identifier of the flow', examples: ['12345'] }),
              ),
              outcomes: Type.Optional(
                Type.Intersect([
                  Type.Array(
                    Type.Object(
                      {
                        action_type: Type.Optional(
                          Type.Intersect([
                            Type.Union(
                              [
                                Type.Literal('add_metadata'),
                                Type.Literal('assign_task'),
                                Type.Literal('copy_file'),
                                Type.Literal('copy_folder'),
                                Type.Literal('create_folder'),
                                Type.Literal('delete_file'),
                                Type.Literal('delete_folder'),
                                Type.Literal('lock_file'),
                                Type.Literal('move_file'),
                                Type.Literal('move_folder'),
                                Type.Literal('remove_watermark_file'),
                                Type.Literal('rename_folder'),
                                Type.Literal('restore_folder'),
                                Type.Literal('share_file'),
                                Type.Literal('share_folder'),
                                Type.Literal('unlock_file'),
                                Type.Literal('upload_file'),
                                Type.Literal('wait_for_task'),
                                Type.Literal('watermark_file'),
                                Type.Literal('go_back_to_step'),
                                Type.Literal('apply_file_classification'),
                                Type.Literal('apply_folder_classification'),
                                Type.Literal('send_notification'),
                              ],
                              { description: 'The type of outcome', examples: ['assign_task'] },
                            ),
                            Type.Any({ description: 'The type of outcome' }),
                          ]),
                        ),
                        id: Type.Optional(
                          Type.String({
                            description: 'The identifier of the outcome',
                            examples: ['12345'],
                          }),
                        ),
                        if_rejected: Type.Optional(
                          Type.Array(
                            Type.Object({
                              action_type: Type.Optional(
                                Type.Intersect([
                                  Type.Union(
                                    [
                                      Type.Literal('add_metadata'),
                                      Type.Literal('assign_task'),
                                      Type.Literal('copy_file'),
                                      Type.Literal('copy_folder'),
                                      Type.Literal('create_folder'),
                                      Type.Literal('delete_file'),
                                      Type.Literal('delete_folder'),
                                      Type.Literal('lock_file'),
                                      Type.Literal('move_file'),
                                      Type.Literal('move_folder'),
                                      Type.Literal('remove_watermark_file'),
                                      Type.Literal('rename_folder'),
                                      Type.Literal('restore_folder'),
                                      Type.Literal('share_file'),
                                      Type.Literal('share_folder'),
                                      Type.Literal('unlock_file'),
                                      Type.Literal('upload_file'),
                                      Type.Literal('wait_for_task'),
                                      Type.Literal('watermark_file'),
                                      Type.Literal('go_back_to_step'),
                                      Type.Literal('apply_file_classification'),
                                      Type.Literal('apply_folder_classification'),
                                      Type.Literal('send_notification'),
                                    ],
                                    {
                                      description: 'The type of outcome',
                                      examples: ['assign_task'],
                                    },
                                  ),
                                  Type.Any({ description: 'The type of outcome' }),
                                ]),
                              ),
                              id: Type.Optional(
                                Type.String({
                                  description: 'The identifier of the outcome',
                                  examples: ['12345'],
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'The name of the outcome',
                                  examples: ['Approval Rejection Outcome'],
                                }),
                              ),
                              type: Type.Optional(
                                Type.Literal('outcome', {
                                  description: 'The outcomes resource type',
                                  examples: ['outcome'],
                                }),
                              ),
                            }),
                            {
                              description:
                                'If `action_type` is `assign_task` and the task is rejected, returns a\nlist of outcomes to complete',
                            },
                          ),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description: 'The name of the outcome',
                            examples: ['Task Approval Outcome'],
                          }),
                        ),
                        type: Type.Optional(
                          Type.Literal('outcome', {
                            description: 'The outcomes resource type',
                            examples: ['outcome'],
                          }),
                        ),
                      },
                      {
                        description:
                          'List of outcomes to perform once the conditions of trigger are met.',
                      },
                    ),
                  ),
                  Type.Any({
                    description: 'Actions that are completed once the flow is triggered',
                  }),
                ]),
              ),
              trigger: Type.Optional(
                Type.Intersect([
                  Type.Object({
                    scope: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            object: Type.Optional(
                              Type.Object(
                                {
                                  id: Type.Optional(
                                    Type.String({
                                      description: 'The id of the object',
                                      examples: ['12345'],
                                    }),
                                  ),
                                  type: Type.Optional(
                                    Type.Literal('folder', {
                                      description: 'The type of the object',
                                      examples: ['folder'],
                                    }),
                                  ),
                                },
                                { description: 'The object the `ref` points to' },
                              ),
                            ),
                            ref: Type.Optional(
                              Type.String({
                                description: 'Indicates the path of the condition value to check',
                                examples: ['/event/source/parameters/folder'],
                              }),
                            ),
                            type: Type.Optional(
                              Type.Literal('trigger_scope', {
                                description: "The trigger scope's resource type",
                                examples: ['trigger_scope'],
                              }),
                            ),
                          },
                          {
                            description:
                              'Object that describes where and how a Trigger condition is met',
                          },
                        ),
                        { description: 'List of trigger scopes' },
                      ),
                    ),
                    trigger_type: Type.Optional(
                      Type.Literal('WORKFLOW_MANUAL_START', {
                        description: 'The type of trigger selected for this flow',
                        examples: ['WORKFLOW_MANUAL_START'],
                      }),
                    ),
                    type: Type.Optional(
                      Type.Literal('trigger', {
                        description: "The trigger's resource type",
                        examples: ['trigger'],
                      }),
                    ),
                  }),
                  Type.Any({ description: 'Trigger that initiates flow' }),
                ]),
              ),
              type: Type.Optional(
                Type.Literal('flow', {
                  description: "The flow's resource type",
                  examples: ['flow'],
                }),
              ),
            },
            {
              description:
                'A step in a Box Relay Workflow. Each flow contains a `Trigger` and\na collection of Outcomes to perform once the conditions of a\n`Trigger` are met',
            },
          ),
          { description: 'A list of flows assigned to a workflow.' },
        ),
      ),
    }),
  ],
  {
    ref: 'Workflow',
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYour application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export type Workflow = Static<typeof WorkflowSchema>

export const WorkflowFullSchema = Type.Intersect(
  [
    WorkflowSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date and time when the workflow was created on Box',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({ description: 'The user who created this workflow' }),
        ]),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date and time when the workflow was last updated on Box',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_by: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({ description: 'The user who last modified this workflow' }),
        ]),
      ),
    }),
  ],
  {
    ref: 'Workflow--Full',
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export type WorkflowFull = Static<typeof WorkflowFullSchema>

export const WorkflowsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          }),
        ),
        prev_marker: Type.Optional(
          Type.Integer({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(WorkflowSchema)) }),
  ],
  {
    ref: 'Workflows',
    description:
      'A list of workflows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export type Workflows = Static<typeof WorkflowsSchema>

export const ZipDownloadSchema = Type.Object(
  {
    download_url: Type.Optional(
      Type.String({
        description:
          "The URL that can be used to download the `zip` archive. A `Get` request to\nthis URL will start streaming the items requested. By default, this URL\nis only valid for a few seconds, until the `expires_at` time, unless a\ndownload is started after which it is valid for the duration of the\ndownload.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
        examples: [
          'https://dl.boxcloud.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/content',
        ],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time and date when this archive will expire. After this time the\n`status_url` and `download_url` will return an error.\n\nBy default, these URLs are only valid for a few seconds, unless a download\nis started after which the `download_url` is valid for the duration of the\ndownload, and the `status_url` is valid for 12 hours from the start of the\ndownload.',
        examples: ['2019-08-29T23:59:00-07:00'],
      }),
    ),
    name_conflicts: Type.Optional(
      Type.Array(
        Type.Array(
          Type.Object(
            {
              download_name: Type.Optional(
                Type.String({
                  description:
                    'The new name of this item as it will appear in the\ndownloaded `zip` archive.',
                  examples: ['3aa6a7.pdf'],
                }),
              ),
              id: Type.Optional(
                Type.String({ description: 'The identifier of the item', examples: ['12345'] }),
              ),
              original_name: Type.Optional(
                Type.String({
                  description: 'The original name of this item',
                  examples: ['Report.pdf'],
                }),
              ),
              type: Type.Optional(
                Type.Union([Type.Literal('file'), Type.Literal('folder')], {
                  description: 'The type of this item',
                  examples: ['file'],
                }),
              ),
            },
            {
              description:
                "A file or folder for which a conflict was encountered, This object provides the type and identifier of the original item, as well as a mapping between its original name and it's new name as it will appear in the archive.",
            },
          ),
          {
            description:
              'An individual conflict that occurred when trying to create the archive.\nThis includes an array of 2 objects, each containing the original name\nand the renamed filename of a file or folder for which the names\nconflicted.',
          },
        ),
        {
          description:
            "A list of conflicts that occurred when trying to create the archive. This\nwould occur when multiple items have been requested with the\nsame name.\n\nTo solve these conflicts, the API will automatically rename an item\nand return a mapping between the original item's name and its new\nname.\n\nFor every conflict, both files will be renamed and therefore this list\nwill always be a multiple of 2.",
        },
      ),
    ),
    status_url: Type.Optional(
      Type.String({
        description:
          "The URL that can be used to get the status of the `zip` archive being\ndownloaded. A `Get` request to this URL will return the number of files\nin the archive as well as the number of items already downloaded or\nskipped. By default, this URL is only valid for a few seconds, until the\n`expires_at` time, unless a download is started after which the URL is\nvalid for 12 hours from the start of the download.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
        examples: [
          'https://api.box.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/status',
        ],
      }),
    ),
  },
  {
    ref: 'ZipDownload',
    description:
      'Represents a successful request to create a `zip` archive of a list of files\nand folders.',
    examples: [
      {
        download_url:
          'https://dl.boxcloud.com/2.0/zip_downloads/29l00nfxDyHOt7RphI9zT_w==nDnZEDjY2S8iEWWCHEEiptFxwoWojjlibZjJ6geuE5xnXENDTPxzgbks_yY=/content',
        expires_at: '2020-07-22T11:26:08Z',
        name_conflicts: [
          [
            { download_name: '3aa6a7.pdf', id: '12345', original_name: 'Report.pdf', type: 'file' },
            { download_name: '5d53f2.pdf', id: '34325', original_name: 'Report.pdf', type: 'file' },
          ],
        ],
        status_url:
          'https://api.box.com/2.0/zip_downloads/29l00nfxDyHOt7RphI9zT_w==nDnZEDjY2S8iEWWCHEEiptFxwoWojjlibZjJ6geuE5xnXENDTPxzgbks_yY=/status',
      },
    ],
  },
)

export type ZipDownload = Static<typeof ZipDownloadSchema>

export const ZipDownloadRequestSchema = Type.Object(
  {
    download_file_name: Type.Optional(
      Type.String({
        description:
          'The optional name of the `zip` archive. This name will be appended by the\n`.zip` file extension, for example `January Financials.zip`.',
        examples: ['January Financials'],
      }),
    ),
    items: Type.Array(
      Type.Object(
        {
          id: Type.String({
            description:
              'The identifier of the item to add to the archive. When this item is\na folder then this can not be the root folder with ID `0`.',
            examples: ['12345'],
          }),
          type: Type.Union([Type.Literal('file'), Type.Literal('folder.')], {
            description: 'The type of the item to add to the archive.',
            examples: ['file'],
          }),
        },
        { description: 'An item to add to the `zip` archive. This can be a file or a folder.' },
      ),
      {
        description: 'A list of items to add to the `zip` archive. These can\nbe folders or files.',
      },
    ),
  },
  { ref: 'ZipDownloadRequest', description: 'A request to create a `zip` archive to download' },
)

export type ZipDownloadRequest = Static<typeof ZipDownloadRequestSchema>

export const ZipDownloadStatusSchema = Type.Object(
  {
    downloaded_file_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of files that have already been downloaded.',
        examples: [10],
      }),
    ),
    skipped_file_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The number of files that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
        examples: [5],
      }),
    ),
    skipped_folder_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The number of folders that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
        examples: [5],
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('in_progress'), Type.Literal('failed'), Type.Literal('success')], {
        description: 'The state of the archive being downloaded.',
        examples: ['success'],
        default: 'in_progress',
      }),
    ),
    total_file_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10000,
        description: 'The total number of files in the archive.',
        examples: [20],
      }),
    ),
  },
  { ref: 'ZipDownloadStatus', description: 'The status of a `zip` archive being downloaded.' },
)

export type ZipDownloadStatus = Static<typeof ZipDownloadStatusSchema>

export const OAuth2SecuritySecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://account.box.com/api/oauth2/authorize',
      scopes: {
        manage_app_users: 'Provision and manage app users',
        manage_data_retention: 'Manage data retention polices',
        manage_enterprise_properties: 'Manage enterprise properties',
        manage_groups: "Manage an enterprise's groups",
        manage_legal_hold: 'Manage Legal Holds',
        manage_managed_users: 'Provision and manage managed users',
        manage_webhook: 'Create webhooks programmatically through the API',
        root_readonly: 'Read all files and folders stored in Box',
        root_readwrite: 'Read and write all files and folders stored in Box',
      },
      tokenUrl: 'https://api.box.com/oauth2/token',
    },
  },
  type: 'oauth2',
}
