import { t } from 'elysia'

export const FileBaseSchema = t.Object(
  {
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        }),
        t.Null(),
      ]),
    ),
    id: t.String({
      example: '12345',
      description:
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
    }),
    type: t.Literal('file', { example: 'file', description: '`file`' }),
  },
  {
    title: 'File (Base)',
    description:
      'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  },
)

export const FileVersionBaseSchema = t.Object(
  {
    id: t.String({
      example: '12345',
      description: 'The unique identifier that represent a file version.',
    }),
    type: t.Literal('file_version', { example: 'file_version', description: '`file_version`' }),
  },
  {
    title: 'File version (Base)',
    description:
      'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  },
)

export const FileVersionMiniSchema = t.Intersect(
  [
    FileVersionBaseSchema,
    t.Object({
      sha1: t.Optional(
        t.String({
          example: '134b65991ed521fcfe4724b7d814ab8ded5185dc',
          description: 'The SHA1 hash of this version of the file.',
        }),
      ),
    }),
  ],
  {
    title: 'File version (Mini)',
    description:
      'A mini representation of a file version, used when\nnested within another resource.',
  },
)

export const FileMiniSchema = t.Intersect(
  [
    FileBaseSchema,
    t.Object({
      file_version: t.Optional(t.Intersect([FileVersionMiniSchema, t.Unknown()])),
      name: t.Optional(t.String({ example: 'Contract.pdf', description: 'The name of the file' })),
      sequence_id: t.Optional(
        t.String({
          example: '3',
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        }),
      ),
      sha1: t.Optional(
        t.String({
          example: '85136C79CBF9FE36BB9D05D0639C70C265C18D37',
          description:
            'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
        }),
      ),
    }),
  ],
  {
    title: 'File (Mini)',
    description: 'A mini representation of a file, used when\nnested under another resource.',
  },
)

export const FileScopeSchema = t.Object(
  {
    object: t.Optional(t.Intersect([FileMiniSchema, t.Unknown()])),
    scope: t.Optional(
      t.UnionEnum(
        [
          'annotation_edit',
          'annotation_view_all',
          'annotation_view_self',
          'base_explorer',
          'base_picker',
          'base_preview',
          'base_upload',
          'item_delete',
          'item_download',
          'item_preview',
          'item_rename',
          'item_share',
        ],
        {
          example: 'item_download',
          description: 'The file scopes for the file access',
          default: undefined,
        },
      ),
    ),
  },
  {
    title: 'File scope',
    description: 'A relation between a file and the scopes for which the file can be accessed',
  },
)

export const AccessTokenSchema = t.Object(
  {
    access_token: t.Optional(
      t.String({
        example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
        description: 'The requested access token.',
      }),
    ),
    expires_in: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3600,
        description: 'The time in seconds in seconds by which this token will expire.',
      }),
    ),
    issued_token_type: t.Optional(
      t.Literal('urn:ietf:params:oauth:token-type:access_token', {
        example: 'urn:ietf:params:oauth:token-type:access_token',
        description:
          'The type of downscoped access token returned. This is only\nreturned if an access token has been downscoped.',
      }),
    ),
    refresh_token: t.Optional(
      t.String({
        example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
        description:
          'The refresh token for this access token, which can be used\nto request a new access token when the current one expires.',
      }),
    ),
    restricted_to: t.Optional(
      t.Array(FileScopeSchema, {
        description:
          'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
      }),
    ),
    token_type: t.Optional(
      t.Literal('bearer', { example: 'bearer', description: 'The type of access token returned.' }),
    ),
  },
  {
    title: 'Access token',
    description: 'A token that can be used to make authenticated API calls.',
  },
)

export const ClassificationSchema = t.Object(
  {
    $canEdit: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether an end user can change the classification.',
      }),
    ),
    $parent: t.Optional(
      t.String({
        example: 'folder_59449484661,',
        description:
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
      }),
    ),
    $scope: t.Optional(
      t.String({
        example: 'enterprise_27335',
        description:
          'The scope of the enterprise that this classification has been\napplied for.\n\nThis will be in the format `enterprise_{enterprise_id}`.',
      }),
    ),
    $template: t.Optional(
      t.Literal('securityClassification-6VMVochwUWo', {
        example: 'securityClassification-6VMVochwUWo',
        description: '`securityClassification-6VMVochwUWo`',
      }),
    ),
    $type: t.Optional(
      t.String({
        example: 'securityClassification-6VMVochwUWo-fd31537a-0f95-4d86-9f2b-5974a29978f8',
        description:
          'The unique ID of this classification instance. This will be include\nthe name of the classification template and a unique ID.',
      }),
    ),
    $typeVersion: t.Optional(
      t.Number({
        example: 5,
        description:
          'The version of the metadata template. This version starts at 0 and\nincreases every time the template is updated. This is mostly for internal\nuse.',
      }),
    ),
    $version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a classification is updated.',
      }),
    ),
    Box__Security__Classification__Key: t.Optional(
      t.String({
        example: 'Sensitive',
        description: 'The name of the classification applied to the item.',
      }),
    ),
  },
  {
    title: 'Classification',
    description:
      'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
  },
)

export const ClassificationTemplateSchema = t.Object(
  {
    copyInstanceOnItemCopy: t.Optional(
      t.Boolean({
        example: true,
        description: 'Classifications are always copied along when the file or folder is\ncopied.',
      }),
    ),
    displayName: t.Optional(
      t.Literal('Classification', {
        example: 'Classification',
        description: 'The name of this template as shown in web and mobile interfaces.',
      }),
    ),
    fields: t.Optional(
      t.Array(
        t.Object(
          {
            displayName: t.Optional(
              t.Literal('Classification', {
                example: 'Classification',
                description: '`Classification`',
              }),
            ),
            hidden: t.Optional(
              t.Boolean({
                example: false,
                description: 'Classifications are always visible to web and mobile users.',
              }),
            ),
            id: t.Optional(
              t.String({
                example: '822227e0-47a5-921b-88a8-494760b2e6d2',
                description: 'The unique ID of the field.',
              }),
            ),
            key: t.Optional(
              t.Literal('Box__Security__Classification__Key', {
                example: 'Box__Security__Classification__Key',
                description: '`Box__Security__Classification__Key`',
              }),
            ),
            options: t.Optional(
              t.Array(
                t.Object(
                  {
                    id: t.Optional(
                      t.String({
                        example: '46aea176-3483-4431-856c-6b5b13d1cc50',
                        description: 'The unique ID of this classification.',
                      }),
                    ),
                    key: t.Optional(
                      t.String({
                        example: 'Sensitive',
                        description: 'The display name and key for this classification.',
                      }),
                    ),
                    staticConfig: t.Optional(
                      t.Object(
                        {
                          classification: t.Optional(
                            t.Object(
                              {
                                classificationDefinition: t.Optional(
                                  t.String({
                                    example: 'Sensitive information',
                                    description: 'A longer description of the classification.',
                                  }),
                                ),
                                colorID: t.Optional(
                                  t.Number({
                                    example: 4,
                                    description:
                                      'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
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
            type: t.Optional(t.Literal('enum', { example: 'enum', description: '`enum`' })),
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
    hidden: t.Optional(
      t.Boolean({
        example: false,
        description: 'This template is always available in web and mobile interfaces.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '58063d82-4128-7b43-bba9-92f706befcdf',
        description: 'The ID of the classification template.',
      }),
    ),
    scope: t.Optional(
      t.String({
        example: 'enterprise_123456',
        description:
          'The scope of the classification template. This is in the format\n`enterprise_{id}` where the `id` is the enterprise ID.',
      }),
    ),
    templateKey: t.Optional(
      t.Literal('securityClassification-6VMVochwUWo', {
        example: 'securityClassification-6VMVochwUWo',
        description: '`securityClassification-6VMVochwUWo`',
      }),
    ),
    type: t.Literal('metadata_template', {
      example: 'metadata_template',
      description: '`metadata_template`',
    }),
  },
  {
    title: 'Classification Template',
    description:
      'A metadata template that holds the security classifications\ndefined by an enterprise.',
  },
)

export const ClientErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
          'created',
          'accepted',
          'no_content',
          'redirect',
          'not_modified',
          'bad_request',
          'unauthorized',
          'forbidden',
          'not_found',
          'method_not_allowed',
          'conflict',
          'precondition_failed',
          'too_many_requests',
          'internal_server_error',
          'unavailable',
          'item_name_invalid',
          'insufficient_scope',
        ],
        {
          example: 'item_name_invalid',
          description: 'A Box-specific error code',
          default: undefined,
        },
      ),
    ),
    context_info: t.Optional(
      t.Object(
        {
          message: t.Optional(
            t.String({
              example: 'Something went wrong.',
              description: 'More details on the error.',
            }),
          ),
        },
        {
          description:
            'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
        },
      ),
    ),
    help_url: t.Optional(
      t.String({
        example: 'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
        description: 'A URL that links to more information about why this error occurred.',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Method Not Allowed',
        description: 'A short message describing the error.',
      }),
    ),
    request_id: t.Optional(
      t.String({
        example: 'abcdef123456',
        description:
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
      }),
    ),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 400,
        description: 'The HTTP status of the response.',
      }),
    ),
    type: t.Optional(t.Literal('error', { example: 'error', description: '`error`' })),
  },
  { title: 'Client error', description: 'A generic error' },
)

export const TermsOfServiceBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this terms of service.',
      }),
    ),
    type: t.Optional(
      t.Literal('terms_of_service', {
        example: 'terms_of_service',
        description: '`terms_of_service`',
      }),
    ),
  },
  {
    title: 'Terms of service (Base)',
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  },
)

export const UserBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this user' }),
    ),
    type: t.Literal('user', { example: 'user', description: '`user`' }),
  },
  {
    title: 'User (Base)',
    description: 'A mini representation of a user, used when\nnested within another resource.',
  },
)

export const UserMiniSchema = t.Intersect(
  [
    UserBaseSchema,
    t.Object({
      login: t.Optional(
        t.String({
          format: 'email',
          example: 'ceo@example.com',
          description: 'The primary email address of this user',
        }),
      ),
      name: t.Optional(
        t.String({
          maxLength: 50,
          example: 'Aaron Levie',
          description: 'The display name of this user',
        }),
      ),
    }),
  ],
  {
    title: 'User (Mini)',
    description:
      'A mini representation of a user, as can be returned when nested within other\nresources.',
  },
)

export const FolderBaseSchema = t.Object(
  {
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        }),
        t.Null(),
      ]),
    ),
    id: t.String({
      example: '12345',
      description:
        'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
    }),
    type: t.Literal('folder', { example: 'folder', description: '`folder`' }),
  },
  {
    title: 'Folder (Base)',
    description:
      'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  },
)

export const FolderMiniSchema = t.Intersect(
  [
    FolderBaseSchema,
    t.Object({
      name: t.Optional(t.String({ example: 'Contracts', description: 'The name of the folder.' })),
      sequence_id: t.Optional(
        t.String({
          example: '3',
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        }),
      ),
    }),
  ],
  {
    title: 'Folder (Mini)',
    description:
      'A mini representation of a file version, used when\nnested under another resource.',
  },
)

export const FileSchema = t.Intersect(
  [
    FileMiniSchema,
    t.Object({
      content_created_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description:
              'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
          }),
          t.Null(),
        ]),
      ),
      content_modified_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description:
              'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
          }),
          t.Null(),
        ]),
      ),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time when the file was created on Box.',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      description: t.Optional(
        t.String({
          maxLength: 256,
          example: 'Contract for Q1 renewal',
          description: 'The optional description of this file',
        }),
      ),
      item_status: t.Optional(
        t.UnionEnum(['active', 'trashed', 'deleted'], {
          example: 'active',
          description:
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          default: undefined,
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time when the file was last updated on Box.',
        }),
      ),
      modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
      owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
      parent: t.Optional(t.Union([t.Intersect([FolderMiniSchema, t.Unknown()]), t.Null()])),
      path_collection: t.Optional(
        t.Intersect([
          t.Object(
            {
              entries: t.Array(FolderMiniSchema, {
                description: 'The parent folders for this item',
              }),
              total_count: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of folders in this list.',
              }),
            },
            { title: 'Path collection', description: 'A list of parent folders for an item.' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      purged_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The time at which this file is expected to be purged\nfrom the trash.',
          }),
          t.Null(),
        ]),
      ),
      shared_link: t.Optional(
        t.Intersect([
          t.Object(
            {
              access: t.Optional(
                t.UnionEnum(['open', 'company', 'collaborators'], {
                  example: 'open',
                  description:
                    'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                  default: undefined,
                }),
              ),
              download_count: t.Integer({
                maximum: 9007199254740991,
                example: 3,
                description: 'The number of times this item has been downloaded.',
              }),
              download_url: t.Optional(
                t.Union([
                  t.String({
                    format: 'url',
                    example: 'https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg',
                    description:
                      'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                  }),
                  t.Null(),
                ]),
              ),
              effective_access: t.UnionEnum(['open', 'company', 'collaborators'], {
                example: 'company',
                description:
                  'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                default: undefined,
              }),
              effective_permission: t.UnionEnum(
                ['can_edit', 'can_download', 'can_preview', 'no_access'],
                {
                  example: 'can_download',
                  description:
                    'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                  default: undefined,
                },
              ),
              is_password_enabled: t.Boolean({
                example: true,
                description: 'Defines if the shared link requires a password to access the item.',
              }),
              permissions: t.Optional(
                t.Object(
                  {
                    can_download: t.Boolean({
                      example: true,
                      description:
                        'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                    }),
                    can_edit: t.Boolean({
                      example: false,
                      description:
                        'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                    }),
                    can_preview: t.Boolean({
                      example: true,
                      description:
                        'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                    }),
                  },
                  {
                    description:
                      'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                  },
                ),
              ),
              preview_count: t.Integer({
                maximum: 9007199254740991,
                example: 3,
                description: 'The number of times this item has been previewed.',
              }),
              unshared_at: t.Optional(
                t.Union([
                  t.Date({
                    example: '2018-04-13T13:53:23-07:00',
                    description:
                      'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                  }),
                  t.Null(),
                ]),
              ),
              url: t.String({
                format: 'url',
                example: 'https://www.box.com/s/vspke7y05sb214wjokpk',
                description:
                  "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
              }),
              vanity_name: t.Optional(
                t.Union([
                  t.String({
                    example: 'my_url',
                    description:
                      'The custom name of a shared link, as used in the `vanity_url` field.',
                  }),
                  t.Null(),
                ]),
              ),
              vanity_url: t.Optional(
                t.Union([
                  t.String({
                    format: 'url',
                    example: 'https://acme.app.box.com/v/my_url/',
                    description:
                      'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              title: 'Shared link',
              description:
                'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
            },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 629644,
          description:
            'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
        }),
      ),
      trashed_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The time at which this file was put in the trash.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  {
    title: 'File',
    description:
      'A standard representation of a file, as returned from any\nfile API endpoints by default',
  },
)

export const WebLinkBaseSchema = t.Object(
  {
    etag: t.Optional(
      t.String({
        example: '1',
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
      }),
    ),
    id: t.String({ example: '11446498', description: 'The unique identifier for this web link' }),
    type: t.Literal('web_link', { example: 'web_link', description: '`web_link`' }),
  },
  {
    title: 'Web link (Base)',
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  },
)

export const WebLinkMiniSchema = t.Intersect(
  [
    WebLinkBaseSchema,
    t.Object({
      name: t.Optional(
        t.String({ example: 'My Bookmark', description: 'The name of the web link' }),
      ),
      sequence_id: t.Optional(
        t.String({
          example: '3',
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        }),
      ),
      url: t.Optional(
        t.String({
          example: 'https://www.example.com/example/1234',
          description: 'The URL this web link points to',
        }),
      ),
    }),
  ],
  {
    title: 'Web link (Mini)',
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  },
)

export const ItemsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(t.String({ example: 'type', description: 'The field to order by' })),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending',
                    default: undefined,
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
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(t.Union([FileMiniSchema, FolderMiniSchema, WebLinkMiniSchema]), {
          description: 'The items in this collection.',
        }),
      ),
    }),
  ],
  {
    title: 'Items',
    description: 'A list of files, folders, and web links in\ntheir mini representation.',
  },
)

export const FolderSchema = t.Intersect(
  [
    FolderMiniSchema,
    t.Object({
      content_created_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The date and time at which this folder was originally\ncreated.',
          }),
          t.Null(),
        ]),
      ),
      content_modified_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The date and time at which this folder was last updated.',
          }),
          t.Null(),
        ]),
      ),
      created_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description:
              'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          }),
          t.Null(),
        ]),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
      description: t.Optional(
        t.String({
          maxLength: 256,
          example: 'Legal contracts for the new ACME deal',
          description: 'The optional description of this folder',
        }),
      ),
      folder_upload_email: t.Optional(
        t.Union([
          t.Object({
            access: t.Optional(
              t.UnionEnum(['open', 'collaborators'], {
                example: 'open',
                description:
                  'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                default: undefined,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                example: 'upload.Contracts.asd7asd@u.box.com',
                description: 'The optional upload email address for this folder.',
              }),
            ),
          }),
          t.Null(),
        ]),
      ),
      item_collection: t.Optional(t.Intersect([ItemsSchema, t.Unknown(), t.Unknown()])),
      item_status: t.Optional(
        t.UnionEnum(['active', 'trashed', 'deleted'], {
          example: 'active',
          description:
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          default: undefined,
        }),
      ),
      modified_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description:
              'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          }),
          t.Null(),
        ]),
      ),
      modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
      owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
      parent: t.Optional(t.Union([t.Intersect([FolderMiniSchema, t.Unknown()]), t.Null()])),
      path_collection: t.Optional(
        t.Intersect([
          t.Object(
            {
              entries: t.Array(FolderMiniSchema, {
                description: 'The parent folders for this item',
              }),
              total_count: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of folders in this list.',
              }),
            },
            { title: 'Path collection', description: 'A list of parent folders for an item.' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      purged_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The time at which this folder is expected to be purged\nfrom the trash.',
          }),
          t.Null(),
        ]),
      ),
      shared_link: t.Optional(
        t.Union([
          t.Intersect([
            t.Object(
              {
                access: t.Optional(
                  t.UnionEnum(['open', 'company', 'collaborators'], {
                    example: 'open',
                    description:
                      'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                    default: undefined,
                  }),
                ),
                download_count: t.Integer({
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'The number of times this item has been downloaded.',
                }),
                download_url: t.Optional(
                  t.Union([
                    t.String({
                      format: 'url',
                      example: 'https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg',
                      description:
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                    }),
                    t.Null(),
                  ]),
                ),
                effective_access: t.UnionEnum(['open', 'company', 'collaborators'], {
                  example: 'company',
                  description:
                    'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                  default: undefined,
                }),
                effective_permission: t.UnionEnum(
                  ['can_edit', 'can_download', 'can_preview', 'no_access'],
                  {
                    example: 'can_download',
                    description:
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    default: undefined,
                  },
                ),
                is_password_enabled: t.Boolean({
                  example: true,
                  description: 'Defines if the shared link requires a password to access the item.',
                }),
                permissions: t.Optional(
                  t.Object(
                    {
                      can_download: t.Boolean({
                        example: true,
                        description:
                          'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                      }),
                      can_edit: t.Boolean({
                        example: false,
                        description:
                          'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                      }),
                      can_preview: t.Boolean({
                        example: true,
                        description:
                          'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                      }),
                    },
                    {
                      description:
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                    },
                  ),
                ),
                preview_count: t.Integer({
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'The number of times this item has been previewed.',
                }),
                unshared_at: t.Optional(
                  t.Union([
                    t.Date({
                      example: '2018-04-13T13:53:23-07:00',
                      description:
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                    }),
                    t.Null(),
                  ]),
                ),
                url: t.String({
                  format: 'url',
                  example: 'https://www.box.com/s/vspke7y05sb214wjokpk',
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                }),
                vanity_name: t.Optional(
                  t.Union([
                    t.String({
                      example: 'my_url',
                      description:
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                    }),
                    t.Null(),
                  ]),
                ),
                vanity_url: t.Optional(
                  t.Union([
                    t.String({
                      format: 'url',
                      example: 'https://acme.app.box.com/v/my_url/',
                      description:
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                    }),
                    t.Null(),
                  ]),
                ),
              },
              {
                title: 'Shared link',
                description:
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              },
            ),
            t.Unknown(),
          ]),
          t.Null(),
        ]),
      ),
      size: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 629644,
          description:
            'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        }),
      ),
      trashed_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The time at which this folder was put in the trash.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  {
    title: 'Folder',
    description:
      'A standard representation of a folder, as returned from any\nfolder API endpoints by default',
  },
)

export const WebLinkSchema = t.Intersect(
  [
    WebLinkMiniSchema,
    t.Object({
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When this file was created on Box’s servers.',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      description: t.Optional(
        t.String({
          example: 'Example page',
          description:
            'The description accompanying the web link. This is\nvisible within the Box web application.',
        }),
      ),
      item_status: t.Optional(
        t.UnionEnum(['active', 'trashed', 'deleted'], {
          example: 'active',
          description:
            'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
          default: undefined,
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When this file was last updated on the Box\nservers.',
        }),
      ),
      modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown()])),
      path_collection: t.Optional(
        t.Intersect([
          t.Object(
            {
              entries: t.Array(FolderMiniSchema, {
                description: 'The parent folders for this item',
              }),
              total_count: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of folders in this list.',
              }),
            },
            { title: 'Path collection', description: 'A list of parent folders for an item.' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      purged_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When this file will be permanently deleted.',
          }),
          t.Null(),
        ]),
      ),
      shared_link: t.Optional(
        t.Intersect([
          t.Object(
            {
              access: t.Optional(
                t.UnionEnum(['open', 'company', 'collaborators'], {
                  example: 'open',
                  description:
                    'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                  default: undefined,
                }),
              ),
              download_count: t.Integer({
                maximum: 9007199254740991,
                example: 3,
                description: 'The number of times this item has been downloaded.',
              }),
              download_url: t.Optional(
                t.Union([
                  t.String({
                    format: 'url',
                    example: 'https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg',
                    description:
                      'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                  }),
                  t.Null(),
                ]),
              ),
              effective_access: t.UnionEnum(['open', 'company', 'collaborators'], {
                example: 'company',
                description:
                  'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                default: undefined,
              }),
              effective_permission: t.UnionEnum(
                ['can_edit', 'can_download', 'can_preview', 'no_access'],
                {
                  example: 'can_download',
                  description:
                    'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                  default: undefined,
                },
              ),
              is_password_enabled: t.Boolean({
                example: true,
                description: 'Defines if the shared link requires a password to access the item.',
              }),
              permissions: t.Optional(
                t.Object(
                  {
                    can_download: t.Boolean({
                      example: true,
                      description:
                        'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                    }),
                    can_edit: t.Boolean({
                      example: false,
                      description:
                        'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                    }),
                    can_preview: t.Boolean({
                      example: true,
                      description:
                        'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                    }),
                  },
                  {
                    description:
                      'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                  },
                ),
              ),
              preview_count: t.Integer({
                maximum: 9007199254740991,
                example: 3,
                description: 'The number of times this item has been previewed.',
              }),
              unshared_at: t.Optional(
                t.Union([
                  t.Date({
                    example: '2018-04-13T13:53:23-07:00',
                    description:
                      'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                  }),
                  t.Null(),
                ]),
              ),
              url: t.String({
                format: 'url',
                example: 'https://www.box.com/s/vspke7y05sb214wjokpk',
                description:
                  "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
              }),
              vanity_name: t.Optional(
                t.Union([
                  t.String({
                    example: 'my_url',
                    description:
                      'The custom name of a shared link, as used in the `vanity_url` field.',
                  }),
                  t.Null(),
                ]),
              ),
              vanity_url: t.Optional(
                t.Union([
                  t.String({
                    format: 'url',
                    example: 'https://acme.app.box.com/v/my_url/',
                    description:
                      'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              title: 'Shared link',
              description:
                'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
            },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      trashed_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When this file was moved to the trash.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  {
    title: 'Web link',
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  },
)

export const CollaborationSchema = t.Object(
  {
    acceptance_requirements_status: t.Optional(
      t.Object({
        strong_password_requirement: t.Optional(
          t.Object({
            enterprise_has_strong_password_required_for_external_users: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content.',
              }),
            ),
            user_has_strong_password: t.Optional(
              t.Union([
                t.Boolean({
                  example: true,
                  description:
                    'Whether or not the user has a strong password set for their\naccount. The field is `null` when a strong password is not\nrequired.',
                }),
                t.Null(),
              ]),
            ),
          }),
        ),
        terms_of_service_requirement: t.Optional(
          t.Object({
            is_accepted: t.Optional(
              t.Union([
                t.Boolean({
                  example: true,
                  description:
                    'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
                }),
                t.Null(),
              ]),
            ),
            terms_of_service: t.Optional(t.Intersect([TermsOfServiceBaseSchema, t.Unknown()])),
          }),
        ),
        two_factor_authentication_requirement: t.Optional(
          t.Object({
            enterprise_has_two_factor_auth_enabled: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
              }),
            ),
            user_has_two_factor_authentication_enabled: t.Optional(
              t.Union([
                t.Boolean({
                  example: true,
                  description:
                    'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
                }),
                t.Null(),
              ]),
            ),
          }),
        ),
      }),
    ),
    accessible_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    acknowledged_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:55:20-08:00',
        description:
          'When the `status` of the collaboration object changed to\n`accepted` or `rejected`',
      }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the collaboration object was created',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
    expires_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-26T10:53:43-08:00',
          description:
            'When the collaboration will expire, or `null` if no expiration\ndate is set.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(
      t.String({
        example: '12345678',
        description: 'The unique identifier for this collaboration.',
      }),
    ),
    invite_email: t.Optional(
      t.Union([
        t.String({
          example: 'john@example.com',
          description:
            'The email address used to invite an unregistered collaborator, if\nthey are not a registered user.',
        }),
        t.Null(),
      ]),
    ),
    item: t.Optional(
      t.Union([
        t.Intersect([t.Union([FileSchema, FolderSchema, WebLinkSchema]), t.Unknown()]),
        t.Null(),
      ]),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the collaboration object was last modified',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(
        [
          'editor',
          'viewer',
          'previewer',
          'uploader',
          'previewer uploader',
          'viewer uploader',
          'co-owner',
          'owner',
        ],
        { example: 'editor', description: 'The level of access granted.', default: undefined },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['accepted', 'pending', 'rejected'], {
        example: 'accepted',
        description: 'The status of the collaboration invitation.',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.Literal('collaboration', { example: 'collaboration', description: '`collaboration`' }),
    ),
  },
  {
    title: 'Collaboration',
    description:
      'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
  },
)

export const CollaborationAllowlistEntrySchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The time the entry was created at',
      }),
    ),
    direction: t.Optional(
      t.UnionEnum(['inbound', 'outbound', 'both'], {
        example: 'both',
        description: 'The direction of the collaborations to allow.',
        default: undefined,
      }),
    ),
    domain: t.Optional(t.String({ example: 'example.com', description: 'The whitelisted domain' })),
    enterprise: t.Optional(
      t.Intersect([
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '11446498',
                description: 'The unique identifier for this enterprise.',
              }),
            ),
            name: t.Optional(
              t.String({ example: 'Acme Inc.', description: 'The name of the enterprise' }),
            ),
            type: t.Optional(
              t.Literal('enterprise', { example: 'enterprise', description: '`enterprise`' }),
            ),
          },
          { title: 'Enterprise', description: 'A representation of a Box enterprise' },
        ),
        t.Unknown(),
      ]),
    ),
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this entry' }),
    ),
    type: t.Optional(
      t.Literal('collaboration_whitelist_entry', {
        example: 'collaboration_whitelist_entry',
        description: '`collaboration_whitelist_entry`',
      }),
    ),
  },
  {
    title: 'Allowed collaboration domain',
    description:
      'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
  },
)

export const CollaborationAllowlistEntriesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(CollaborationAllowlistEntrySchema)) }),
  ],
  {
    title: 'Allowed collaboration domains',
    description: 'A list of allowed domains for collaboration.',
  },
)

export const CollaborationAllowlistExemptTargetSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The time the entry was created',
      }),
    ),
    enterprise: t.Optional(
      t.Intersect([
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '11446498',
                description: 'The unique identifier for this enterprise.',
              }),
            ),
            name: t.Optional(
              t.String({ example: 'Acme Inc.', description: 'The name of the enterprise' }),
            ),
            type: t.Optional(
              t.Literal('enterprise', { example: 'enterprise', description: '`enterprise`' }),
            ),
          },
          { title: 'Enterprise', description: 'A representation of a Box enterprise' },
        ),
        t.Unknown(),
      ]),
    ),
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this exemption' }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The time the entry was modified',
      }),
    ),
    type: t.Optional(
      t.Literal('collaboration_whitelist', {
        example: 'collaboration_whitelist',
        description: '`collaboration_whitelist`',
      }),
    ),
    user: t.Optional(
      t.Intersect([
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '11446498',
                description: 'The unique identifier for this enterprise.',
              }),
            ),
            name: t.Optional(
              t.String({ example: 'Acme Inc.', description: 'The name of the enterprise' }),
            ),
            type: t.Optional(
              t.Literal('enterprise', { example: 'enterprise', description: '`enterprise`' }),
            ),
          },
          { title: 'Enterprise', description: 'A representation of a Box enterprise' },
        ),
        t.Unknown(),
      ]),
    ),
  },
  {
    title: 'Allowed collaboration domains user exemption',
    description:
      'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  },
)

export const CollaborationAllowlistExemptTargetsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(CollaborationAllowlistExemptTargetSchema)) }),
  ],
  {
    title: 'Allowed collaboration domains user exemptions',
    description:
      'A list of users that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  },
)

export const CollaborationsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(t.String({ example: 'type', description: 'The field to order by' })),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending',
                    default: undefined,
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
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(CollaborationSchema)) }),
  ],
  { title: 'Collaborations', description: 'A list of collaborations' },
)

export const CollectionSchema = t.Object(
  {
    collection_type: t.Optional(
      t.Literal('favorites', {
        example: 'favorites',
        description:
          'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
      }),
    ),
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this collection.' }),
    ),
    name: t.Optional(
      t.Literal('Favorites', { example: 'Favorites', description: 'The name of the collection.' }),
    ),
    type: t.Optional(
      t.Literal('collection', { example: 'collection', description: '`collection`' }),
    ),
  },
  {
    title: 'Collection',
    description:
      'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
  },
)

export const CollectionsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(t.String({ example: 'type', description: 'The field to order by' })),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending',
                    default: undefined,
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
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(CollectionSchema)) }),
  ],
  { title: 'Collections', description: 'A list of collections' },
)

export const CommentBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this comment.' }),
    ),
    type: t.Optional(t.Literal('comment', { example: 'comment', description: '`comment`' })),
  },
  { title: 'Comment (Base)', description: 'Base representation of a comment.' },
)

export const CommentSchema = t.Intersect(
  [
    CommentBaseSchema,
    t.Object({
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The time this comment was created',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      is_reply_comment: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether or not this comment is a reply to another\ncomment',
        }),
      ),
      item: t.Optional(
        t.Intersect([
          t.Object(
            {
              id: t.Optional(
                t.String({
                  example: '11446498',
                  description: 'The unique identifier for this object',
                }),
              ),
              type: t.Optional(
                t.String({ example: 'file', description: 'The type for this object' }),
              ),
            },
            { title: 'Reference', description: 'The bare basic reference for an object' },
          ),
          t.Unknown(),
        ]),
      ),
      message: t.Optional(
        t.String({
          example: '@Aaron Levie these tigers are cool!',
          description: 'The text of the comment, as provided by the user',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The time this comment was last modified',
        }),
      ),
    }),
  ],
  { title: 'Comment', description: 'Standard representation of a comment.' },
)

export const CommentFullSchema = t.Intersect(
  [
    CommentSchema,
    t.Object({
      tagged_message: t.Optional(
        t.String({
          example: '@[1234567:Aaron Levie] these tigers are cool!',
          description:
            "The string representing the comment text with\n@mentions included. @mention format is @[id:username]\nwhere `id` is user's Box ID and `username` is\ntheir display name.",
        }),
      ),
    }),
  ],
  {
    title: 'Comment (Full)',
    description:
      'Comments are messages created on files. Comments\ncan be made independently or created as responses to other\ncomments',
  },
)

export const CommentsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(t.String({ example: 'type', description: 'The field to order by' })),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending',
                    default: undefined,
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
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(CommentSchema)) }),
  ],
  { title: 'Comments', description: 'A list of comments' },
)

export const FileConflictSchema = t.Intersect(
  [
    FileMiniSchema,
    t.Object({
      file_version: t.Optional(FileVersionMiniSchema),
      sha1: t.Optional(
        t.String({
          example: '85136C79CBF9FE36BB9D05D0639C70C265C18D37',
          description: 'The SHA1 hash of the file.',
        }),
      ),
    }),
  ],
  { title: 'File (Conflict)', description: 'A representation of a file that is used to show' },
)

export const ConflictErrorSchema = t.Intersect(
  [
    ClientErrorSchema,
    t.Object({
      context_info: t.Optional(
        t.Object({
          conflicts: t.Optional(
            t.Array(FileConflictSchema, {
              description: 'A list of the file conflicts that caused this error.',
            }),
          ),
        }),
      ),
    }),
  ],
  {
    title: 'Conflict error',
    description: 'The error that occurs when a file can not be created due\nto a conflict.',
  },
)

export const DevicePinnerSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this device pin.' }),
    ),
    owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    product_name: t.Optional(
      t.String({ example: 'iPad', description: 'The type of device being pinned' }),
    ),
    type: t.Optional(
      t.Literal('device_pinner', { example: 'device_pinner', description: '`device_pinner`' }),
    ),
  },
  {
    title: 'Device pinner',
    description:
      'Device pins allow enterprises to control what devices can\nuse native Box applications.',
  },
)

export const DevicePinnersSchema = t.Object(
  {
    entries: t.Optional(t.Array(DevicePinnerSchema)),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 200,
        description:
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        default: 100,
      }),
    ),
    next_marker: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3000,
        description: 'The marker for the start of the next page of results.',
      }),
    ),
    order: t.Optional(
      t.Array(
        t.Object(
          {
            by: t.Optional(
              t.Literal('id', { example: 'id', description: 'The field that is ordered by' }),
            ),
            direction: t.Optional(
              t.UnionEnum(['asc', 'desc'], {
                example: 'asc',
                description: 'The direction to order by, either ascending or descending',
                default: undefined,
              }),
            ),
          },
          { description: 'The order in which a pagination is ordered' },
        ),
        { description: 'The order by which items are returned.' },
      ),
    ),
  },
  { title: 'Device pinners', description: 'A list of device pins' },
)

export const EmailAliasSchema = t.Object(
  {
    email: t.Optional(t.String({ example: 'alias@example.com', description: 'The email address' })),
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this object' }),
    ),
    is_confirmed: t.Optional(
      t.Boolean({ example: true, description: 'Whether the email address has been confirmed' }),
    ),
    type: t.Optional(
      t.Literal('email_alias', { example: 'email_alias', description: '`email_alias`' }),
    ),
  },
  { title: 'Email alias', description: 'An email alias for a user.' },
)

export const EmailAliasesSchema = t.Object(
  {
    entries: t.Optional(t.Array(EmailAliasSchema)),
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5000,
        description: 'The number of email aliases.',
      }),
    ),
  },
  { title: 'Email aliases', description: 'A list of email aliases' },
)

export const EnterpriseBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '1910967', description: 'The unique identifier for this enterprise' }),
    ),
    type: t.Optional(
      t.Literal('enterprise', { example: 'enterprise', description: '`enterprise`' }),
    ),
  },
  {
    title: 'Enterprise (Base)',
    description:
      'A mini representation of a enterprise, used when\nnested within another resource.',
  },
)

export const UserSchema = t.Intersect(
  [
    UserMiniSchema,
    t.Object({
      address: t.Optional(
        t.String({
          maxLength: 255,
          example: '900 Jefferson Ave, Redwood City, CA 94063',
          description: 'The user’s address',
        }),
      ),
      avatar_url: t.Optional(
        t.String({
          example: 'https://www.box.com/api/avatar/large/181216415',
          description: 'URL of the user’s avatar image',
        }),
      ),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the user object was created',
        }),
      ),
      job_title: t.Optional(
        t.String({ maxLength: 100, example: 'CEO', description: 'The user’s job title' }),
      ),
      language: t.Optional(
        t.String({
          example: 'en',
          description:
            'The language of the user, formatted in modified version of the\n[ISO 639-1](/guides/api-calls/language-codes) format.',
        }),
      ),
      max_upload_size: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 2147483648,
          description: 'The maximum individual file size in bytes the user can have',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the user object was last modified',
        }),
      ),
      notification_email: t.Optional(
        t.Union([
          t.Object(
            {
              email: t.Optional(
                t.String({
                  example: 'notifications@example.com',
                  description: 'The email address to send the notifications to.',
                }),
              ),
              is_confirmed: t.Optional(
                t.Boolean({
                  example: true,
                  description: 'Specifies if this email address has been confirmed.',
                }),
              ),
            },
            {
              description:
                "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.",
            },
          ),
          t.Null(),
        ]),
      ),
      phone: t.Optional(
        t.String({ maxLength: 100, example: '6509241374', description: 'The user’s phone number' }),
      ),
      space_amount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 11345156112,
          description: 'The user’s total available space amount in bytes',
        }),
      ),
      space_used: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1237009912,
          description: 'The amount of space in use by the user',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload'], {
          example: 'active',
          description: "The user's account status",
          default: undefined,
        }),
      ),
      timezone: t.Optional(
        t.String({ example: 'Africa/Bujumbura', description: "The user's timezone" }),
      ),
    }),
  ],
  {
    title: 'User',
    description:
      'A standard representation of a user, as returned from any\nuser API endpoints by default',
  },
)

export const EventSourceSchema = t.Object(
  {
    classification: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({ example: 'Top Secret', description: "The classification's name" }),
          ),
        },
        {
          description:
            'The object containing classification information for the item that\ntriggered the event. This field will not appear if the item does not\nhave a classification set.',
        },
      ),
    ),
    item_id: t.String({
      example: '560284318361',
      description: 'The unique identifier that represents the\nitem.\n',
    }),
    item_name: t.String({ example: 'report.pdf', description: 'The name of the item.\n' }),
    item_type: t.UnionEnum(['file', 'folder'], {
      example: 'file',
      description: 'The type of the item that the event\nrepresents. Can be `file` or `folder`.\n',
      default: undefined,
    }),
    owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
    parent: t.Optional(t.Union([t.Intersect([FolderMiniSchema, t.Unknown()]), t.Null()])),
  },
  {
    title: 'Event source',
    description: 'The source file or folder that triggered an event in\nthe event stream.',
  },
)

export const EventSchema = t.Object(
  {
    additional_details: t.Optional(
      t.Object(
        {},
        {
          example: { key: 'value' },
          description:
            'This object provides additional information about the event if available.\n\nThis can include how a user performed an event as well as additional\ninformation to correlate an event to external KeySafe logs. Not all events\nhave an `additional_details` object.  This object is only available in the\nEnterprise Events.',
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2022-12-12T10:53:43-08:00',
        description: 'When the event object was created',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    event_id: t.Optional(
      t.String({
        example: 'f82c3ba03e41f7e8a7608363cc6c0390183c3f83',
        description: 'The ID of the event object. You can use this to detect duplicate events',
      }),
    ),
    event_type: t.Optional(
      t.UnionEnum(
        [
          'ACCESS_GRANTED',
          'ACCESS_REVOKED',
          'ADD_DEVICE_ASSOCIATION',
          'ADD_LOGIN_ACTIVITY_DEVICE',
          'ADMIN_LOGIN',
          'APPLICATION_CREATED',
          'APPLICATION_PUBLIC_KEY_ADDED',
          'APPLICATION_PUBLIC_KEY_DELETED',
          'CHANGE_ADMIN_ROLE',
          'CHANGE_FOLDER_PERMISSION',
          'COLLABORATION_ACCEPT',
          'COLLABORATION_EXPIRATION',
          'COLLABORATION_INVITE',
          'COLLABORATION_REMOVE',
          'COLLABORATION_ROLE_CHANGE',
          'COLLAB_ADD_COLLABORATOR',
          'COLLAB_INVITE_COLLABORATOR',
          'COLLAB_REMOVE_COLLABORATOR',
          'COLLAB_ROLE_CHANGE',
          'COMMENT_CREATE',
          'COMMENT_DELETE',
          'CONTENT_ACCESS',
          'CONTENT_WORKFLOW_ABNORMAL_DOWNLOAD_ACTIVITY',
          'CONTENT_WORKFLOW_AUTOMATION_ADD',
          'CONTENT_WORKFLOW_AUTOMATION_DELETE',
          'CONTENT_WORKFLOW_POLICY_ADD',
          'CONTENT_WORKFLOW_SHARING_POLICY_VIOLATION',
          'CONTENT_WORKFLOW_UPLOAD_POLICY_VIOLATION',
          'COPY',
          'DATA_RETENTION_CREATE_RETENTION',
          'DATA_RETENTION_REMOVE_RETENTION',
          'DELETE',
          'DELETE_USER',
          'DEVICE_TRUST_CHECK_FAILED',
          'DOWNLOAD',
          'EDIT',
          'EDIT_USER',
          'EMAIL_ALIAS_CONFIRM',
          'EMAIL_ALIAS_REMOVE',
          'ENABLE_TWO_FACTOR_AUTH',
          'ENTERPRISE_APP_AUTHORIZATION_UPDATE',
          'FAILED_LOGIN',
          'FILE_MARKED_MALICIOUS',
          'FILE_WATERMARKED_DOWNLOAD',
          'GROUP_ADD_ITEM',
          'GROUP_ADD_USER',
          'GROUP_CREATION',
          'GROUP_DELETION',
          'GROUP_EDITED',
          'GROUP_REMOVE_ITEM',
          'GROUP_REMOVE_USER',
          'ITEM_COPY',
          'ITEM_CREATE',
          'ITEM_DOWNLOAD',
          'ITEM_MAKE_CURRENT_VERSION',
          'ITEM_MODIFY',
          'ITEM_MOVE',
          'ITEM_OPEN',
          'ITEM_PREVIEW',
          'ITEM_RENAME',
          'ITEM_SHARED',
          'ITEM_SHARED_CREATE',
          'ITEM_SHARED_UNSHARE',
          'ITEM_SHARED_UPDATE',
          'ITEM_SYNC',
          'ITEM_TRASH',
          'ITEM_UNDELETE_VIA_TRASH',
          'ITEM_UNSYNC',
          'ITEM_UPLOAD',
          'LEGAL_HOLD_ASSIGNMENT_CREATE',
          'LEGAL_HOLD_ASSIGNMENT_DELETE',
          'LEGAL_HOLD_POLICY_CREATE',
          'LEGAL_HOLD_POLICY_DELETE',
          'LEGAL_HOLD_POLICY_UPDATE',
          'LOCK',
          'LOCK_CREATE',
          'LOCK_DESTROY',
          'LOGIN',
          'MASTER_INVITE_ACCEPT',
          'MASTER_INVITE_REJECT',
          'METADATA_INSTANCE_CREATE',
          'METADATA_INSTANCE_DELETE',
          'METADATA_INSTANCE_UPDATE',
          'METADATA_TEMPLATE_CREATE',
          'METADATA_TEMPLATE_DELETE',
          'METADATA_TEMPLATE_UPDATE',
          'MOVE',
          'NEW_USER',
          'PREVIEW',
          'REMOVE_DEVICE_ASSOCIATION',
          'REMOVE_LOGIN_ACTIVITY_DEVICE',
          'RENAME',
          'RETENTION_POLICY_ASSIGNMENT_ADD',
          'SHARE',
          'SHARE_EXPIRATION',
          'SHIELD_ALERT',
          'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED',
          'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED_MISSING_JUSTIFICATION',
          'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED',
          'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED_MISSING_JUSTIFICATION',
          'SHIELD_JUSTIFICATION_APPROVAL',
          'SIGN_DOCUMENT_ASSIGNED',
          'SIGN_DOCUMENT_CANCELLED',
          'SIGN_DOCUMENT_COMPLETED',
          'SIGN_DOCUMENT_CONVERTED',
          'SIGN_DOCUMENT_CREATED',
          'SIGN_DOCUMENT_DECLINED',
          'SIGN_DOCUMENT_EXPIRED',
          'SIGN_DOCUMENT_SIGNED',
          'SIGN_DOCUMENT_VIEWED_BY_SIGNED',
          'SIGNER_DOWNLOADED',
          'SIGNER_FORWARDED',
          'STORAGE_EXPIRATION',
          'TAG_ITEM_CREATE',
          'TASK_ASSIGNMENT_CREATE',
          'TASK_ASSIGNMENT_DELETE',
          'TASK_ASSIGNMENT_UPDATE',
          'TASK_CREATE',
          'TASK_UPDATE',
          'TERMS_OF_SERVICE_ACCEPT',
          'TERMS_OF_SERVICE_REJECT',
          'UNDELETE',
          'UNLOCK',
          'UNSHARE',
          'UPDATE_COLLABORATION_EXPIRATION',
          'UPDATE_SHARE_EXPIRATION',
          'UPLOAD',
          'USER_AUTHENTICATE_OAUTH2_ACCESS_TOKEN_CREATE',
          'WATERMARK_LABEL_CREATE',
          'WATERMARK_LABEL_DELETE',
        ],
        {
          example: 'FILE_MARKED_MALICIOUS',
          title: 'Event Type',
          description: 'The event type that triggered this event',
          default: undefined,
        },
      ),
    ),
    recorded_at: t.Optional(
      t.Date({
        example: '2022-12-12T10:54:43-08:00',
        description: 'When the event object was recorded in database',
      }),
    ),
    session_id: t.Optional(
      t.String({
        example: '70090280850c8d2a1933c1',
        description:
          'The session of the user that performed the action. Not all events will\npopulate this attribute.',
      }),
    ),
    source: t.Optional(
      t.Intersect([
        t.Union([UserSchema, EventSourceSchema, FileSchema, FolderSchema]),
        t.Unknown(),
      ]),
    ),
    type: t.Optional(t.String({ example: 'event', description: '`event`' })),
  },
  { title: 'Event', description: 'The description of an event that happened within Box' },
)

export const EventsSchema = t.Object(
  {
    chunk_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'The number of events returned in this response.',
      }),
    ),
    entries: t.Optional(t.Array(EventSchema)),
    next_stream_position: t.Optional(
      t.String({
        example: '1152922976252290886',
        description: 'The stream position of the start of the next page (chunk)\nof events.',
      }),
    ),
  },
  { title: 'Events', description: 'A list of event objects' },
)

export const MetadataBaseSchema = t.Object(
  {
    $parent: t.Optional(
      t.String({
        example: 'folder_59449484661,',
        description:
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
      }),
    ),
    $scope: t.Optional(
      t.String({
        example: 'enterprise_27335',
        description:
          'An ID for the scope in which this template\nhas been applied. This will be `enterprise_{enterprise_id}` for templates\ndefined for use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
      }),
    ),
    $template: t.Optional(
      t.String({ example: 'marketingCollateral', description: 'The name of the template' }),
    ),
    $version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a user-defined property is modified.',
      }),
    ),
  },
  {
    title: 'Metadata instance (Base)',
    description: 'The base representation of a metadata instance.',
  },
)

export const MetadataSchema = MetadataBaseSchema

export const FileFullSchema = t.Intersect(
  [
    FileSchema,
    t.Object({
      allowed_invitee_roles: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'editor',
              'viewer',
              'previewer',
              'uploader',
              'previewer uploader',
              'viewer uploader',
              'co-owner',
            ],
            { default: undefined },
          ),
          {
            example: ['editor'],
            description:
              'A list of the types of roles that user can be invited at\nwhen sharing this file.',
          },
        ),
      ),
      classification: t.Optional(
        t.Intersect([
          t.Object(
            {
              color: t.Optional(
                t.String({
                  example: '#FF0000',
                  description:
                    'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                }),
              ),
              definition: t.Optional(
                t.String({
                  example: 'Content that should not be shared outside the company.',
                  description: 'An explanation of the meaning of this classification.',
                }),
              ),
              name: t.Optional(
                t.String({ example: 'Top Secret', description: 'The name of the classification' }),
              ),
            },
            { description: 'The classification applied to an item' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      comment_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description: 'The number of comments on this file',
        }),
      ),
      disposition_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The retention expiration timestamp for the given file',
          }),
          t.Null(),
        ]),
      ),
      expires_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When the file will automatically be deleted',
          }),
          t.Null(),
        ]),
      ),
      expiring_embed_link: t.Optional(
        t.Intersect([
          t.Intersect(
            [
              t.Object(
                {
                  access_token: t.Optional(
                    t.String({
                      example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
                      description: 'The requested access token.',
                    }),
                  ),
                  expires_in: t.Optional(
                    t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      example: 3600,
                      description:
                        'The time in seconds in seconds by which this token will expire.',
                    }),
                  ),
                  restricted_to: t.Optional(
                    t.Array(FileScopeSchema, {
                      description:
                        'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                    }),
                  ),
                  token_type: t.Optional(
                    t.Literal('bearer', {
                      example: 'bearer',
                      description: 'The type of access token returned.',
                    }),
                  ),
                },
                { description: 'The basics of an access token' },
              ),
              t.Object({
                url: t.Optional(
                  t.String({
                    format: 'url',
                    example: 'https://cloud.app.box.com/preview/expiring_embed/...',
                    description:
                      'The actual expiring embed URL for this file, constructed\nfrom the file ID and access tokens specified in this object.',
                  }),
                ),
              }),
            ],
            { title: 'Expiring embed link', description: 'An expiring Box Embed Link.' },
          ),
          t.Unknown(),
        ]),
      ),
      extension: t.Optional(
        t.String({
          example: 'pdf',
          description:
            'Indicates the (optional) file extension for this file. By default,\nthis is set to an empty string.',
        }),
      ),
      has_collaborations: t.Optional(
        t.Boolean({
          example: true,
          description: 'Specifies if this file has any other collaborators.',
        }),
      ),
      is_accessible_via_shared_link: t.Optional(
        t.Union([t.Literal(true), t.Literal(false)], {
          example: true,
          description:
            'Specifies if the file can be accessed\nvia the direct shared link or a shared link\nto a parent folder.',
        }),
      ),
      is_externally_owned: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Specifies if this file is owned by a user outside of the\nauthenticated enterprise.',
        }),
      ),
      is_package: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Indicates if the file is a package. Packages are commonly used\nby Mac Applications and can include iWork files.',
        }),
      ),
      lock: t.Optional(
        t.Union([
          t.Intersect([
            t.Object(
              {
                app_type: t.Optional(
                  t.Union([
                    t.UnionEnum(['gsuite', 'office_wopi', 'office_wopiplus', 'other'], {
                      example: 'office_wopiplus',
                      description:
                        'If the lock is managed by an application rather than a user, this\nfield identifies the type of the application that holds the lock.\nThis is an open enum and may be extended with additional values in\nthe future.',
                      default: undefined,
                    }),
                    t.Null(),
                  ]),
                ),
                created_at: t.Optional(
                  t.Date({
                    example: '2012-12-12T10:53:43-08:00',
                    description: 'The time this lock was created at.',
                  }),
                ),
                created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
                expired_at: t.Optional(
                  t.Date({
                    example: '2012-12-12T10:53:43-08:00',
                    description: 'The time this lock is to expire at, which might be in the past.',
                  }),
                ),
                id: t.Optional(
                  t.String({
                    example: '11446498',
                    description: 'The unique identifier for this lock',
                  }),
                ),
                is_download_prevented: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Whether or not the file can be downloaded while locked.',
                  }),
                ),
                type: t.Optional(t.Literal('lock', { example: 'lock', description: '`lock`' })),
              },
              {
                title: 'Lock',
                description:
                  'The lock held on a file. A lock prevents a file from being moved,\nrenamed, or otherwise changed by anyone else than the user who created the\nlock.',
              },
            ),
            t.Unknown(),
          ]),
          t.Null(),
        ]),
      ),
      metadata: t.Optional(
        t.Intersect([
          t.Record(
            t.String(),
            t.Record(t.String(), MetadataSchema, {
              example: {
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
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
            }),
            {
              example: {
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
              title: 'Item metadata instances',
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
            },
          ),
          t.Unknown(),
        ]),
      ),
      permissions: t.Optional(
        t.Intersect([
          t.Intersect(
            [
              t.Object(
                {
                  can_delete: t.Boolean({
                    example: true,
                    description: 'Specifies if the current user can delete this item.',
                  }),
                  can_download: t.Boolean({
                    example: true,
                    description: 'Specifies if the current user can download this item.',
                  }),
                  can_invite_collaborator: t.Boolean({
                    example: true,
                    description:
                      'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                  }),
                  can_rename: t.Boolean({
                    example: true,
                    description: 'Specifies if the user can rename this item.',
                  }),
                  can_set_share_access: t.Boolean({
                    example: true,
                    description:
                      'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                  }),
                  can_share: t.Boolean({
                    example: true,
                    description: 'Specifies if the user can create a shared link for this item.',
                  }),
                },
                { description: 'The permissions that the authenticated user has for an item.' },
              ),
              t.Object({
                can_annotate: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user can place annotations on this file.',
                  }),
                ),
                can_comment: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user can place comments on this file.',
                  }),
                ),
                can_preview: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user can preview this file.',
                  }),
                ),
                can_upload: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user can upload a new version of this file.',
                  }),
                ),
                can_view_annotations_all: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user view all annotations placed on this file',
                  }),
                ),
                can_view_annotations_self: t.Optional(
                  t.Boolean({
                    example: true,
                    description:
                      'Specifies if the user view annotations placed by themselves\non this file',
                  }),
                ),
              }),
            ],
            { description: 'The permissions that the authenticated user has for a file.' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      representations: t.Optional(
        t.Intersect([
          t.Object(
            {
              entries: t.Optional(
                t.Array(
                  t.Object(
                    {
                      content: t.Optional(
                        t.Object(
                          {
                            url_template: t.Optional(
                              t.String({
                                example:
                                  'https://dl.boxcloud.com/api/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048/content/{+asset_path}?watermark_content=4567',
                                description:
                                  "The download URL that can be used to fetch the representation.\nMake sure to make an authenticated API call to this endpoint.\n\nThis URL is a template and will require the `{+asset_path}` to\nbe replaced by a path. In general, for unpaged representations\nit can be replaced by an empty string.\n\nFor paged representations, replace the `{+asset_path}` with the\npage to request plus the extension for the file, for example\n`1.pdf`.\n\nWhen requesting the download URL the following additional\nquery params can be passed along.\n\n* `set_content_disposition_type` - Sets the\n`Content-Disposition` header in the API response with the\nspecified disposition type of either `inline` or `attachment`.\nIf not supplied, the `Content-Disposition` header is not\nincluded in the response.\n\n* `set_content_disposition_filename` - Allows the application to\n  define the representation's file name used in the\n  `Content-Disposition` header.  If not defined, the filename\n  is derived from the source file name in Box combined with the\n  extension of the representation.",
                              }),
                            ),
                          },
                          {
                            description:
                              'An object containing the URL that can be used to actually fetch\nthe representation.',
                          },
                        ),
                      ),
                      info: t.Optional(
                        t.Object(
                          {
                            url: t.Optional(
                              t.String({
                                example:
                                  'https://api.box.com/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048',
                                description:
                                  'The API URL that can be used to get more info on this file\nrepresentation. Make sure to make an authenticated API call\nto this endpoint.',
                              }),
                            ),
                          },
                          {
                            description:
                              'An object containing the URL that can be used to fetch more info\non this representation.',
                          },
                        ),
                      ),
                      properties: t.Optional(
                        t.Object(
                          {
                            dimensions: t.Optional(
                              t.String({
                                example: '2048x2048',
                                description:
                                  'The width by height size of this representation in pixels.',
                              }),
                            ),
                            paged: t.Optional(
                              t.Boolean({
                                example: true,
                                description:
                                  'Indicates if the representation is build up out of multiple\npages.',
                              }),
                            ),
                            thumb: t.Optional(
                              t.Boolean({
                                example: true,
                                description:
                                  'Indicates if the representation can be used as a thumbnail of\nthe file.',
                              }),
                            ),
                          },
                          {
                            description:
                              'An object containing the size and type of this presentation.',
                          },
                        ),
                      ),
                      representation: t.Optional(
                        t.String({
                          example: 'png',
                          description: 'Indicates the file type of the returned representation.',
                        }),
                      ),
                      status: t.Optional(
                        t.Object(
                          {
                            state: t.Optional(
                              t.UnionEnum(['success', 'viewable', 'pending', 'none'], {
                                example: 'success',
                                description:
                                  'The status of the representation.\n\n* `success` defines the representation as ready to be viewed.\n* `viewable` defines a video to be ready for viewing.\n* `pending` defines the representation as to be generated. Retry\n  this endpoint to re-check the status.\n* `none` defines that the representation will be created when\n  requested. Request the URL defined in the `info` object to\n  trigger this generation.',
                                default: undefined,
                              }),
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
            { title: 'Representations', description: 'A list of file representations' },
          ),
          t.Unknown(),
        ]),
      ),
      shared_link_permission_options: t.Optional(
        t.Union([
          t.Array(
            t.UnionEnum(['can_preview', 'can_download', 'can_edit'], { default: undefined }),
            {
              example: ['can_preview'],
              description:
                'A list of the types of roles that user can be invited at\nwhen sharing this file.',
            },
          ),
          t.Null(),
        ]),
      ),
      tags: t.Optional(
        t.Intersect([
          t.Array(t.String(), {
            minItems: 1,
            maxItems: 100,
            example: ['approved'],
            description:
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          }),
          t.Unknown(),
        ]),
      ),
      uploader_display_name: t.Optional(
        t.String({
          example: 'Ellis Wiggins',
          title: 'Uploader display name',
          description:
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
        }),
      ),
      version_number: t.Optional(
        t.String({ example: '1', description: 'The version number of this file' }),
      ),
      watermark_info: t.Optional(
        t.Intersect([
          t.Object(
            {
              is_watermarked: t.Optional(
                t.Boolean({
                  example: true,
                  description: 'Specifies if this item has a watermark applied.',
                }),
              ),
            },
            { description: 'Details about the watermark applied to this item' },
          ),
          t.Unknown(),
        ]),
      ),
    }),
  ],
  {
    title: 'File (Full)',
    description:
      'A full representation of a file, as can be returned from any\nfile API endpoints by default',
  },
)

export const FileRequestSchema = t.Object(
  {
    created_at: t.Date({
      example: '2020-09-28T10:53:43-08:00',
      description: 'The date and time when the file request was created.',
    }),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Following documents are requested for your process',
          description:
            'The optional description of this file request. This is\nshown in the Box UI to users uploading files.\n\nThis defaults to description of the file request that was\ncopied to create this file request.',
        }),
        t.Null(),
      ]),
    ),
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this file. This can be used in combination with\nthe `If-Match` header when updating a file request. By providing that\nheader, a change will only be performed on the  file request if the `etag`\non the file request still matches the `etag` provided in the `If-Match`\nheader.',
        }),
        t.Null(),
      ]),
    ),
    expires_at: t.Optional(
      t.Date({
        example: '2020-09-28T10:53:43-08:00',
        description:
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.',
      }),
    ),
    folder: t.Intersect([FolderMiniSchema, t.Unknown()]),
    id: t.ReadonlyOptional(
      t.String({
        example: '42037322',
        description: 'The unique identifier for this file request.',
        readOnly: true,
      }),
    ),
    is_description_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
      }),
    ),
    is_email_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        example: 'active',
        description:
          'The status of the file request. This defaults\nto `active`.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis defaults to status of file request that was\ncopied to create this file request.',
        default: undefined,
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Please upload documents',
        description:
          'The title of file request. This is shown\nin the Box UI to users uploading files.\n\nThis defaults to title of the file request that was\ncopied to create this file request.',
      }),
    ),
    type: t.ReadonlyOptional(
      t.Literal('file_request', {
        example: 'file_request',
        description: '`file_request`',
        readOnly: true,
      }),
    ),
    updated_at: t.Date({
      example: '2020-09-28T10:53:43-08:00',
      description: 'The date and time when the file request was last updated.',
    }),
    updated_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
    url: t.ReadonlyOptional(
      t.String({
        example: '/f/19e57f40ace247278a8e3d336678c64a',
        description:
          'The generated URL for this file request. This URL can be shared\nwith users to let them upload files to the associated folder.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'File Request',
    description:
      'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
  },
)

export const FileRequestUpdateRequestSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'Please upload required documents',
        description:
          'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
      }),
    ),
    expires_at: t.Optional(
      t.Date({
        example: '2020-09-28T10:53:43-08:00',
        description:
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
      }),
    ),
    is_description_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
      }),
    ),
    is_email_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        example: 'active',
        description:
          'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
        default: undefined,
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Please upload required documents',
        description:
          'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
      }),
    ),
  },
  { title: 'File Request (Update)', description: 'The request body to update a file request.' },
)

export const FileRequestCopyRequestSchema = t.Intersect(
  [
    FileRequestUpdateRequestSchema,
    t.Object({
      folder: t.Optional(
        t.Object(
          {
            id: t.String({
              example: '42037322',
              description: 'The ID of the folder to associate the new\nfile request to.',
            }),
            type: t.Optional(t.Literal('folder', { example: 'folder', description: '`folder`' })),
          },
          { description: 'The folder to associate the new file request to.' },
        ),
      ),
    }),
  ],
  { title: 'File Request (Copy)', description: 'The request body to copy a file request.' },
)

export const FileVersionSchema = t.Intersect(
  [
    FileVersionMiniSchema,
    t.Object({
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the file version object was created',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the file version object was last updated',
        }),
      ),
      modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      name: t.Optional(
        t.String({ example: 'tigers.jpeg', description: 'The name of the file version' }),
      ),
      purged_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When the file version object will be permanently deleted.',
          }),
          t.Null(),
        ]),
      ),
      restored_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When the file version was restored from the trash.',
          }),
          t.Null(),
        ]),
      ),
      restored_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      size: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 629644,
          description: 'Size of the file version in bytes',
        }),
      ),
      trashed_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When the file version object was trashed.',
          }),
          t.Null(),
        ]),
      ),
      trashed_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      uploader_display_name: t.Optional(
        t.String({
          example: 'Ellis Wiggins',
          title: 'Uploader display name',
          description:
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
        }),
      ),
    }),
  ],
  { title: 'File version', description: 'A standard representation of a file version' },
)

export const FileVersionFullSchema = t.Intersect(
  [
    FileVersionSchema,
    t.Object({
      version_number: t.Optional(
        t.String({ example: '1', description: 'The version number of this file version' }),
      ),
    }),
  ],
  {
    title: 'File version (Full)',
    description:
      'A full representation of a file version, as can be returned from any\nfile version API endpoints by default',
  },
)

export const LegalHoldPolicyAssignmentBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this legal hold assignment',
      }),
    ),
    type: t.Optional(
      t.Literal('legal_hold_policy_assignment', {
        example: 'legal_hold_policy_assignment',
        description: '`legal_hold_policy_assignment`',
      }),
    ),
  },
  {
    title: 'Legal hold policy assignment (Base)',
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  },
)

export const LegalHoldPolicyMiniSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this legal hold policy',
      }),
    ),
    type: t.Optional(
      t.Literal('legal_hold_policy', {
        example: 'legal_hold_policy',
        description: '`legal_hold_policy`',
      }),
    ),
  },
  { title: 'Legal hold policy (Mini)', description: 'A mini legal hold policy' },
)

export const LegalHoldPolicyAssignmentSchema = t.Intersect(
  [
    LegalHoldPolicyAssignmentBaseSchema,
    t.Object({
      assigned_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the legal hold policy assignment object was\ncreated',
        }),
      ),
      assigned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      assigned_to: t.Optional(
        t.Intersect([t.Union([FileSchema, FolderSchema, WebLinkSchema]), t.Unknown()]),
      ),
      deleted_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            "When the assignment release request was sent.\n(Because it can take time for an assignment to fully\ndelete, this isn't quite the same time that the\nassignment is fully deleted). If null, Assignment\nwas not deleted.",
        }),
      ),
      legal_hold_policy: t.Optional(t.Intersect([LegalHoldPolicyMiniSchema, t.Unknown()])),
    }),
  ],
  {
    title: 'Legal hold policy assignment',
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  },
)

export const FileVersionLegalHoldSchema = t.Object(
  {
    deleted_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'Time that this File-Version-Legal-Hold was\ndeleted.',
      }),
    ),
    file: t.Optional(t.Intersect([FileMiniSchema, t.Unknown()])),
    file_version: t.Optional(t.Intersect([FileVersionMiniSchema, t.Unknown()])),
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this file version legal hold',
      }),
    ),
    legal_hold_policy_assignments: t.Optional(
      t.Array(LegalHoldPolicyAssignmentSchema, {
        description: 'List of assignments contributing to this Hold.',
      }),
    ),
    type: t.Optional(
      t.Literal('file_version_legal_hold', {
        example: 'file_version_legal_hold',
        description: '`file_version_legal_hold`',
      }),
    ),
  },
  {
    title: 'File version legal hold',
    description: 'File-Version-Legal-Hold is an entity representing all\nholds on a File Version.',
  },
)

export const FileVersionLegalHoldsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(FileVersionLegalHoldSchema)) }),
  ],
  { title: 'File version legal holds', description: 'A list of file version legal holds.' },
)

export const RetentionPolicyBaseSchema = t.Object(
  {
    id: t.String({
      example: '12345',
      description: 'The unique identifier that represents a retention policy.',
    }),
    type: t.Literal('retention_policy', {
      example: 'retention_policy',
      description: '`retention_policy`',
    }),
  },
  { title: 'Retention policy (Base)', description: 'A base representation of a retention policy.' },
)

export const RetentionPolicyMiniSchema = t.Intersect(
  [
    RetentionPolicyBaseSchema,
    t.Object({
      disposition_action: t.Optional(
        t.UnionEnum(['permanently_delete', 'remove_retention'], {
          example: 'permanently_delete',
          description:
            'The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.',
          default: undefined,
        }),
      ),
      policy_name: t.Optional(
        t.String({
          example: 'Some Policy Name',
          description: 'The name given to the retention policy.',
        }),
      ),
      retention_length: t.Optional(
        t.String({
          example: '365',
          description:
            'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
        }),
      ),
    }),
  ],
  {
    title: 'Retention policy (Mini)',
    description:
      'A mini representation of a retention policy, used when\nnested within another resource.',
  },
)

export const FileVersionRetentionSchema = t.Object(
  {
    applied_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When this file version retention object was\ncreated',
      }),
    ),
    disposition_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the retention expires on this file\nversion retention',
      }),
    ),
    file: t.Optional(t.Intersect([FileMiniSchema, t.Unknown()])),
    file_version: t.Optional(t.Intersect([FileVersionMiniSchema, t.Unknown()])),
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this file version retention.',
      }),
    ),
    type: t.Optional(
      t.Literal('file_version_retention', {
        example: 'file_version_retention',
        description: '`file_version_retention`',
      }),
    ),
    winning_retention_policy: t.Optional(t.Intersect([RetentionPolicyMiniSchema, t.Unknown()])),
  },
  {
    title: 'File version retention',
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key via  your application management console. For more information\nabout retention policies, please visit our help documentation',
  },
)

export const FileVersionRetentionsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(FileVersionRetentionSchema)) }),
  ],
  { title: 'File version retentions', description: 'A list of file version retentions.' },
)

export const FileVersionsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(t.String({ example: 'type', description: 'The field to order by' })),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending',
                    default: undefined,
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
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(FileVersionSchema)) }),
  ],
  { title: 'File versions', description: 'A list of file versions' },
)

export const FilesSchema = t.Object(
  {
    entries: t.Optional(t.Array(FileSchema, { description: 'A list of files' })),
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of files.',
      }),
    ),
  },
  { title: 'Files', description: 'A list of files' },
)

export const FilesUnderRetentionSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(FileMiniSchema)) }),
  ],
  { title: 'Files under retention', description: 'A list of files under retention.' },
)

export const FolderFullSchema = t.Intersect(
  [
    FolderSchema,
    t.Object({
      allowed_invitee_roles: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'editor',
              'viewer',
              'previewer',
              'uploader',
              'previewer uploader',
              'viewer uploader',
              'co-owner',
            ],
            { default: undefined },
          ),
          {
            example: ['editor'],
            description:
              'A list of the types of roles that user can be invited at\nwhen sharing this folder.',
          },
        ),
      ),
      allowed_shared_link_access_levels: t.Optional(
        t.Array(t.UnionEnum(['open', 'company', 'collaborators'], { default: undefined }), {
          example: ['open'],
          description:
            'A list of access levels that are available\nfor this folder.\n\nFor some folders, like the root folder, this will always\nbe an empty list as sharing is not allowed at that level.',
        }),
      ),
      can_non_owners_invite: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
        }),
      ),
      can_non_owners_view_collaborators: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Specifies if collaborators who are not owners\nof this folder are restricted from viewing other\ncollaborations on this folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.',
        }),
      ),
      classification: t.Optional(
        t.Intersect([
          t.Object(
            {
              color: t.Optional(
                t.String({
                  example: '#FF0000',
                  description:
                    'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                }),
              ),
              definition: t.Optional(
                t.String({
                  example: 'Content that should not be shared outside the company.',
                  description: 'An explanation of the meaning of this classification.',
                }),
              ),
              name: t.Optional(
                t.String({ example: 'Top Secret', description: 'The name of the classification' }),
              ),
            },
            { description: 'The classification applied to an item' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      has_collaborations: t.Optional(
        t.Boolean({
          example: true,
          description: 'Specifies if this folder has any other collaborators.',
        }),
      ),
      is_accessible_via_shared_link: t.Optional(
        t.Union([t.Literal(true), t.Literal(false)], {
          example: true,
          description:
            'Specifies if the folder can be accessed\nwith the direct shared link or a shared link\nto a parent folder.',
        }),
      ),
      is_collaboration_restricted_to_enterprise: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
        }),
      ),
      is_externally_owned: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Specifies if this folder is owned by a user outside of the\nauthenticated enterprise.',
        }),
      ),
      metadata: t.Optional(
        t.Intersect([
          t.Record(
            t.String(),
            t.Record(t.String(), MetadataSchema, {
              example: {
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
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
            }),
            {
              example: {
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
              title: 'Item metadata instances',
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
            },
          ),
          t.Unknown(),
        ]),
      ),
      permissions: t.Optional(
        t.Intersect([
          t.Intersect(
            [
              t.Object(
                {
                  can_delete: t.Boolean({
                    example: true,
                    description: 'Specifies if the current user can delete this item.',
                  }),
                  can_download: t.Boolean({
                    example: true,
                    description: 'Specifies if the current user can download this item.',
                  }),
                  can_invite_collaborator: t.Boolean({
                    example: true,
                    description:
                      'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                  }),
                  can_rename: t.Boolean({
                    example: true,
                    description: 'Specifies if the user can rename this item.',
                  }),
                  can_set_share_access: t.Boolean({
                    example: true,
                    description:
                      'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                  }),
                  can_share: t.Boolean({
                    example: true,
                    description: 'Specifies if the user can create a shared link for this item.',
                  }),
                },
                { description: 'The permissions that the authenticated user has for an item.' },
              ),
              t.Object({
                can_upload: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user can upload into this folder.',
                  }),
                ),
              }),
            ],
            { description: 'The permissions that the authenticated user has for a folder.' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      sync_state: t.Optional(
        t.UnionEnum(['synced', 'not_synced', 'partially_synced'], {
          example: 'synced',
          description:
            "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
          default: undefined,
        }),
      ),
      tags: t.Optional(
        t.Intersect([
          t.Array(t.String(), {
            minItems: 1,
            maxItems: 100,
            example: ['approved'],
            description:
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          }),
          t.Unknown(),
        ]),
      ),
      watermark_info: t.Optional(
        t.Intersect([
          t.Object(
            {
              is_watermarked: t.Optional(
                t.Boolean({
                  example: true,
                  description: 'Specifies if this item has a watermark applied.',
                }),
              ),
            },
            { description: 'Details about the watermark applied to this item' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
    }),
  ],
  {
    title: 'Folder (Full)',
    description:
      'A full representation of a folder, as can be returned from any\nfolder API endpoints by default',
  },
)

export const FolderLockSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2020-09-14T23:12:53Z',
        description: 'When the folder lock object was created.',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
    folder: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown()])),
    id: t.Optional(
      t.String({ example: '12345678', description: 'The unique identifier for this folder lock.' }),
    ),
    lock_type: t.Optional(
      t.String({ example: 'freeze', description: 'The lock type, always `freeze`.' }),
    ),
    locked_operations: t.Optional(
      t.Object(
        {
          delete: t.Boolean({
            example: true,
            description: 'Whether deleting the folder is restricted.',
          }),
          move: t.Boolean({
            example: true,
            description: 'Whether moving the folder is restricted.',
          }),
        },
        {
          description:
            'The operations that have been locked. Currently the `move`\nand `delete` operations cannot be locked separately, and both need to be\nset to `true`.\n',
        },
      ),
    ),
    type: t.Optional(
      t.String({ example: 'folder_lock', description: 'The object type, always `folder_lock`.' }),
    ),
  },
  {
    title: 'Folder Lock',
    description:
      'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
  },
)

export const FolderLocksSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(FolderLockSchema)) }),
  ],
  { title: 'Folder Locks', description: 'A list of folder locks' },
)

export const GroupBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this object' }),
    ),
    type: t.Optional(t.Literal('group', { example: 'group', description: '`group`' })),
  },
  { title: 'Group (Base)', description: 'A base representation of a group.' },
)

export const GroupMiniSchema = t.Intersect(
  [
    GroupBaseSchema,
    t.Object({
      group_type: t.Optional(
        t.UnionEnum(['managed_group', 'all_users_group'], {
          example: 'managed_group',
          description: 'The type of the group.',
          default: undefined,
        }),
      ),
      name: t.Optional(t.String({ example: 'Support', description: 'The name of the group' })),
    }),
  ],
  {
    title: 'Group (Mini)',
    description: 'Mini representation of a group, including id and name of\ngroup.',
  },
)

export const GroupSchema = t.Intersect(
  [
    GroupMiniSchema,
    t.Object({
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the group object was created',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the group object was last modified',
        }),
      ),
    }),
  ],
  {
    title: 'Group',
    description:
      'A standard representation of a group, as returned from any\ngroup API endpoints by default',
  },
)

export const GroupFullSchema = t.Intersect(
  [
    GroupSchema,
    t.Object({
      description: t.Optional(
        t.String({
          maxLength: 255,
          example: 'Support Group - as imported from Active Directory',
          description: 'Human readable description of the group.',
        }),
      ),
      external_sync_identifier: t.Optional(
        t.String({
          example: 'AD:123456',
          description:
            'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group. Example values of this field\ncould be an Active Directory Object ID or a Google\nGroup ID.  We recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
        }),
      ),
      invitability_level: t.Optional(
        t.UnionEnum(['admins_only', 'admins_and_members', 'all_managed_users'], {
          example: 'admins_only',
          description:
            "Specifies who can invite the group to collaborate\non items.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
          default: undefined,
        }),
      ),
      member_viewability_level: t.Optional(
        t.UnionEnum(['admins_only', 'admins_and_members', 'all_managed_users'], {
          example: 'admins_only',
          description:
            "Specifies who can view the members of the group\n(Get Memberships for Group).\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
          default: undefined,
        }),
      ),
      permissions: t.Optional(
        t.Intersect([
          t.Object(
            {
              can_invite_as_collaborator: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'Specifies if the user can invite the group to collaborate on any items.',
                }),
              ),
            },
            { description: 'The permissions that the authenticated user has for a group.' },
          ),
          t.Unknown(),
        ]),
      ),
      provenance: t.Optional(
        t.String({
          maxLength: 255,
          example: 'Active Directory',
          description:
            'Keeps track of which external source this group is\ncoming from (e.g. "Active Directory", "Google Groups",\n"Facebook Groups").  Setting this will\nalso prevent Box users from editing the group name\nand its members directly via the Box web application.\nThis is desirable for one-way syncing of groups.',
        }),
      ),
    }),
  ],
  {
    title: 'Group (Full)',
    description:
      'Groups contain a set of users, and can be used in place of\nusers in some operations, such as collaborations.',
  },
)

export const GroupMembershipSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The time this membership was created.',
      }),
    ),
    group: t.Optional(t.Intersect([GroupMiniSchema, t.Unknown()])),
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this group membership',
      }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The time this membership was last modified.',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['member', 'admin'], {
        example: 'member',
        description: 'The role of the user in the group.',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.Literal('group_membership', {
        example: 'group_membership',
        description: '`group_membership`',
      }),
    ),
    user: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
  },
  {
    title: 'Group membership',
    description: 'Membership is used to signify that a user is part of a\ngroup.',
  },
)

export const GroupMembershipsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(t.String({ example: 'type', description: 'The field to order by' })),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending',
                    default: undefined,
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
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(GroupMembershipSchema)) }),
  ],
  { title: 'Group memberships', description: 'A list of group memberships.' },
)

export const GroupsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(t.String({ example: 'type', description: 'The field to order by' })),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending',
                    default: undefined,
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
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(GroupMiniSchema)) }),
  ],
  { title: 'Groups', description: 'A list of groups.' },
)

export const InviteSchema = t.Object(
  {
    actionable_by: t.Optional(UserMiniSchema),
    created_at: t.Optional(
      t.Date({ example: '2012-12-12T10:53:43-08:00', description: 'When the invite was created' }),
    ),
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this invite' }),
    ),
    invited_by: t.Optional(UserMiniSchema),
    invited_to: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: '11446498',
              description: 'The unique identifier for this enterprise.',
            }),
          ),
          name: t.Optional(
            t.String({ example: 'Acme Inc.', description: 'The name of the enterprise' }),
          ),
          type: t.Optional(
            t.Literal('enterprise', { example: 'enterprise', description: '`enterprise`' }),
          ),
        },
        { title: 'Enterprise', description: 'A representation of a Box enterprise' },
      ),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the invite was modified.',
      }),
    ),
    status: t.Optional(t.String({ example: 'pending', description: 'The status of the invite' })),
    type: t.Optional(t.Literal('invite', { example: 'invite', description: '`invite`' })),
  },
  { title: 'Invite', description: 'An invite for a user to an enterprise.' },
)

export const KeywordSkillCardSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2018-04-13T13:53:23-07:00',
        description: 'The optional date and time this card was created at.',
      }),
    ),
    entries: t.Array(
      t.Object(
        {
          text: t.Optional(
            t.String({ example: 'keyword1', description: 'The text of the keyword.' }),
          ),
        },
        { description: 'An entry in the `entries` attribute of a metadata card' },
      ),
      { description: 'An list of entries in the metadata card.' },
    ),
    invocation: t.Object(
      {
        id: t.String({
          example: 'image-recognition-service-123',
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
        }),
        type: t.Literal('skill_invocation', {
          example: 'skill_invocation',
          description: '`skill_invocation`',
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    skill: t.Object(
      {
        id: t.String({
          example: 'image-recognition-service',
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
        }),
        type: t.Literal('service', { example: 'service', description: '`service`' }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    skill_card_title: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({ example: 'labels', description: 'An optional identifier for the title.' }),
          ),
          message: t.String({
            example: 'Labels',
            description: 'The actual title to show in the UI.',
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill_card_type: t.Literal('keyword', { example: 'keyword', description: '`keyword`' }),
    type: t.Literal('skill_card', { example: 'skill_card', description: '`skill_card`' }),
  },
  { title: 'Keyword Skill Card', description: 'A skill card that contains a set of keywords' },
)

export const LegalHoldPolicySchema = t.Intersect(
  [
    LegalHoldPolicyMiniSchema,
    t.Object({
      assignment_counts: t.Optional(
        t.Object(
          {
            file: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 3,
                description: 'The number of files this policy is applied to',
              }),
            ),
            file_version: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 4,
                description: 'The number of file versions this policy is applied to',
              }),
            ),
            folder: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 2,
                description: 'The number of folders this policy is applied to',
              }),
            ),
            user: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of users this policy is applied to',
              }),
            ),
          },
          { description: 'Counts of assignments within this a legal hold policy by item type' },
        ),
      ),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the legal hold policy object was created',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      deleted_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            "When the policy release request was sent. (Because\nit can take time for a policy to fully delete, this\nisn't quite the same time that the policy is fully deleted).\n\nIf `null`, the policy was not deleted.",
        }),
      ),
      description: t.Optional(
        t.String({
          maxLength: 500,
          example: 'Postman created policy',
          description:
            'Description of the legal hold policy. Optional\nproperty with a 500 character limit.',
        }),
      ),
      filter_ended_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'User-specified, optional date filter applies to\nCustodian assignments only',
        }),
      ),
      filter_started_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'User-specified, optional date filter applies to\nCustodian assignments only',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'When the legal hold policy object was modified.\nDoes not update when assignments are added or removed.',
        }),
      ),
      policy_name: t.Optional(
        t.String({
          maxLength: 254,
          example: 'Policy 4',
          description: 'Name of the legal hold policy.',
        }),
      ),
      release_notes: t.Optional(
        t.String({
          maxLength: 500,
          example: 'Example',
          description: 'Optional notes about why the policy was created.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'applying', 'releasing', 'released'], {
          example: 'active',
          description:
            "* 'active' - the policy is not in a transition state\n* 'applying' - that the policy is in the process of\n  being applied\n* 'releasing' - that the process is in the process\n  of being released\n* 'released' - the policy is no longer active",
          default: undefined,
        }),
      ),
    }),
  ],
  {
    title: 'Legal hold policy',
    description:
      'Legal Hold Policy information describes the basic\ncharacteristics of the Policy, such as name, description,\nand filter dates.',
  },
)

export const LegalHoldPoliciesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(LegalHoldPolicySchema)) }),
  ],
  { title: 'Legal hold policies', description: 'A list of legal hold policies.' },
)

export const LegalHoldPolicyAssignmentsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(LegalHoldPolicyAssignmentBaseSchema)) }),
  ],
  {
    title: 'Legal hold policy assignments',
    description: 'A list of legal hold policies assignments.',
  },
)

export const MetadataFullSchema = t.Intersect(
  [
    MetadataSchema,
    t.Object({
      $canEdit: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the user can edit this metadata instance.',
        }),
      ),
      $id: t.Optional(
        t.String({
          format: 'uuid',
          maxLength: 36,
          example: '01234500-12f1-1234-aa12-b1d234cb567e',
          description: 'A UUID to identify the metadata instance.',
        }),
      ),
      $type: t.Optional(
        t.String({
          example: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
          description:
            'A unique identifier for the "type" of this instance. This is an\ninternal system property and should not be used by a client\napplication.',
        }),
      ),
      $typeVersion: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description:
            'The last-known version of the template of the object. This is an\ninternal system property and should not be used by a client\napplication.',
        }),
      ),
    }),
    t.Record(t.String(), t.Unknown()),
  ],
  {
    title: 'Metadata instance (Full)',
    description: 'An instance of a metadata template, which has been applied to a file or\nfolder.',
  },
)

export const MetadataCascadePolicySchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '6fd4ff89-8fc1-42cf-8b29-1890dedd26d7',
        description: 'The ID of the metadata cascade policy object',
      }),
    ),
    owner_enterprise: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: '690678',
              description: 'The ID of the enterprise that owns the policy.',
            }),
          ),
          type: t.Optional(
            t.Literal('enterprise', { example: 'enterprise', description: '`enterprise`' }),
          ),
        },
        { description: 'The enterprise that owns this policy.' },
      ),
    ),
    parent: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: '1234567',
              description: 'The ID of the folder the policy is applied to.',
            }),
          ),
          type: t.Optional(t.Literal('folder', { example: 'folder', description: '`folder`' })),
        },
        { description: 'Represent the folder the policy is applied to.' },
      ),
    ),
    scope: t.Optional(
      t.UnionEnum(['global', 'enterprise_*'], {
        example: 'global',
        description:
          "The scope of the of the template that is cascaded down to the folder's\nchildren.",
        default: undefined,
      }),
    ),
    templateKey: t.Optional(
      t.String({
        example: 'productInfo',
        description:
          "The key of the template that is cascaded down to the folder's\nchildren.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
      }),
    ),
    type: t.Optional(
      t.Literal('metadata_cascade_policy', {
        example: 'metadata_cascade_policy',
        description: '`metadata_cascade_policy`',
      }),
    ),
  },
  {
    title: 'Metadata cascade policy',
    description:
      'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
  },
)

export const MetadataCascadePoliciesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(MetadataCascadePolicySchema)) }),
  ],
  { title: 'Metadata cascade policies', description: 'A list of metadata cascade policies.' },
)

export const MetadataFieldFilterDateRangeSchema = t.Record(
  t.String(),
  t.Object(
    {
      gt: t.Optional(
        t.Date({
          example: '2016-08-01T00:00:00Z',
          description:
            'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
        }),
      ),
      lt: t.Optional(
        t.Date({
          example: '2017-08-01T00:00:00Z',
          description:
            'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
        }),
      ),
    },
    {
      example: { gt: '2016-08-01T00:00:00Z', lt: '2017-08-01T00:00:00Z' },
      description: 'Match a `date` metadata field to a range of values.',
    },
  ),
  {
    example: { expirationDate: { gt: '2016-08-01T00:00:00Z', lt: '2017-08-01T00:00:00Z' } },
    title: 'Metadata field filter (date range)',
    description:
      'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
  },
)

export const MetadataFieldFilterFloatSchema = t.Record(
  t.String(),
  t.Number({
    example: 10000,
    description:
      'A mapping between a metadata `float` field key and\nthe value to match search results on.',
  }),
  {
    example: { contractValue: 10000 },
    title: 'Metadata field filter (float)',
    description: 'Specifies which `float` field on the template to filter the search\nresults by.',
  },
)

export const MetadataFieldFilterFloatRangeSchema = t.Record(
  t.String(),
  t.Object(
    {
      gt: t.Optional(
        t.Number({
          example: 100000,
          description:
            'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
        }),
      ),
      lt: t.Optional(
        t.Number({
          example: 200000,
          description:
            'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
        }),
      ),
    },
    {
      example: { gt: 100000, lt: 200000 },
      description:
        'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
    },
  ),
  {
    example: { contractValue: { gt: 100000, lt: 200000 } },
    title: 'Metadata field filter (float range)',
    description:
      'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
  },
)

export const MetadataFieldFilterMultiSelectSchema = t.Record(
  t.String(),
  t.Array(t.String(), {
    example: ['online', 'enterprise'],
    description:
      'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
  }),
  {
    example: { category: ['online', 'enterprise'] },
    title: 'Metadata field filter (multi-select)',
    description:
      'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
  },
)

export const MetadataFieldFilterStringSchema = t.Record(
  t.String(),
  t.String({
    example: 'online',
    description:
      'A mapping between a metadata `string` field key and\nthe value to match search results on.',
  }),
  {
    example: { category: 'online' },
    title: 'Metadata field filter (string)',
    description: 'Specifies which text field on the template to filter the search\nresults by.',
  },
)

export const MetadataFilterSchema = t.Object(
  {
    filters: t.Optional(
      t.Intersect([
        t.Union([
          MetadataFieldFilterStringSchema,
          MetadataFieldFilterFloatSchema,
          MetadataFieldFilterMultiSelectSchema,
          MetadataFieldFilterFloatRangeSchema,
          MetadataFieldFilterDateRangeSchema,
        ]),
        t.Unknown(),
        t.Unknown(),
      ]),
    ),
    scope: t.Optional(
      t.UnionEnum(['global', 'enterprise', 'enterprise_{enterprise_id}'], {
        example: 'enterprise',
        description:
          'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
        default: undefined,
      }),
    ),
    templateKey: t.Optional(
      t.String({
        example: 'contract',
        description:
          "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
      }),
    ),
  },
  { title: 'Metadata filter', description: 'A metadata template to filter the search results by.' },
)

export const MetadataQuerySchema = t.Object(
  {
    ancestor_folder_id: t.String({
      example: '0',
      description:
        'The ID of the folder that you are restricting the query to. A\nvalue of zero will return results from all folders you have access\nto. A non-zero value will only return results found in the folder\ncorresponding to the ID or in any of its subfolders.',
    }),
    fields: t.Optional(
      t.Array(t.String(), {
        example: [
          'extension',
          'created_at',
          'item_status',
          'metadata.enterprise_1234.contracts',
          'metadata.enterprise_1234.regions.location',
        ],
        description:
          'By default, this endpoint returns only the most basic info about the items for\nwhich the query matches. This attribute can be used to specify a list of\nadditional attributes to return for any item, including its metadata.\n\nThis attribute takes a list of item fields, metadata template identifiers,\nor metadata template field identifiers.\n\nFor example:\n\n* `created_by` will add the details of the user who created the item to\nthe response.\n* `metadata.<scope>.<templateKey>` will return the mini-representation\nof the metadata instance identified by the `scope` and `templateKey`.\n* `metadata.<scope>.<templateKey>.<field>` will return all the mini-representation\nof the metadata instance identified by the `scope` and `templateKey` plus\nthe field specified by the `field` name. Multiple fields for the same\n`scope` and `templateKey` can be defined.',
      }),
    ),
    from: t.String({
      example: 'enterprise_123456.someTemplate',
      description:
        'Specifies the template used in the query. Must be in the form\n`scope.templateKey`. Not all templates can be used in this field,\nmost notably the built-in, Box-provided classification templates\ncan not be used in a query.',
    }),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        example: 50,
        description:
          'A value between 0 and 100 that indicates the maximum number of results\nto return for a single request. This only specifies a maximum\nboundary and will not guarantee the minimum number of results\nreturned.',
        default: 100,
      }),
    ),
    marker: t.Optional(
      t.String({
        example:
          'AAAAAmVYB1FWec8GH6yWu2nwmanfMh07IyYInaa7DZDYjgO1H4KoLW29vPlLY173OKsci6h6xGh61gG73gnaxoS+o0BbI1/h6le6cikjlupVhASwJ2Cj0tOD9wlnrUMHHw3/ISf+uuACzrOMhN6d5fYrbidPzS6MdhJOejuYlvsg4tcBYzjauP3+VU51p77HFAIuObnJT0ff',
        description: 'Marker to use for requesting the next page.',
      }),
    ),
    order_by: t.Optional(
      t.Array(
        t.Object(
          {
            direction: t.Optional(
              t.UnionEnum(['ASC', 'DESC', 'asc', 'desc'], {
                example: 'asc',
                description:
                  'The direction to order by, either ascending or descending.\n\nThe `ordering` direction must be the same for each item in the\narray.',
                default: undefined,
              }),
            ),
            field_key: t.Optional(
              t.String({
                example: 'amount',
                description:
                  'The metadata template field to order by.\n\nThe `field_key` represents the `key` value of a field from the\nmetadata template being searched for.',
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
    query: t.Optional(
      t.String({
        example: 'value >= :amount',
        description:
          'The query to perform. A query is a logical expression that is very similar\nto a SQL `SELECT` statement. Values in the search query can be turned into\nparameters specified in the `query_param` arguments list to prevent having\nto manually insert search values into the query string.\n\nFor example, a value of `:amount` would represent the `amount` value in\n`query_params` object.',
      }),
    ),
    query_params: t.Optional(
      t.Record(
        t.String(),
        t.String({
          example: '100',
          description:
            'The value for the argument being used in the metadata search.\n\nThe type of this parameter must match the type of the corresponding\nmetadata template field.',
        }),
        {
          example: { amount: '100' },
          description:
            'Set of arguments corresponding to the parameters specified in the\n`query`. The type of each parameter used in the `query_params` must match\nthe type of the corresponding metadata template field.',
        },
      ),
    ),
  },
  {
    title: 'Metadata query search request',
    description:
      'Create a search using SQL-like syntax to return items that match specific\nmetadata.',
  },
)

export const MetadataQueryIndexSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(
            t.String({ example: 'vendor name', description: 'The metadata template field key.' }),
          ),
          sort_direction: t.Optional(
            t.UnionEnum(['asc', 'desc'], {
              example: 'asc',
              description: 'The sort direction of the field.',
              default: undefined,
            }),
          ),
        }),
        { description: 'A list of template fields which make up the index.' },
      ),
    ),
    id: t.Optional(
      t.String({ example: '-9876', description: 'The ID of the metadata query index.' }),
    ),
    status: t.UnionEnum(['building', 'active', 'disabled'], {
      example: 'active',
      description: 'The status of the metadata query index',
      default: undefined,
    }),
    type: t.String({
      example: 'metadata_query_index',
      description: 'Value is always `metadata_query_index`',
    }),
  },
  { title: 'Metadata query index', description: 'A metadata query index' },
)

export const MetadataQueryIndicesSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(MetadataQueryIndexSchema, { description: 'A collection of metadata query indices.' }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description: 'The limit that was used for this request.',
        default: 100,
      }),
    ),
    next_marker: t.Optional(
      t.String({
        example:
          '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
        description: 'The marker for the start of the next page of results.',
      }),
    ),
  },
  { title: 'Metadata query indices', description: 'A collection of metadata query indices.' },
)

export const MetadataQueryResultsSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(t.Union([FileSchema, FolderSchema]), {
        description:
          'The mini representation of the files and folders that match the search\nterms.\n\nBy default, this endpoint returns only the most basic info about the\nitems. To get additional fields for each item, including any of the\nmetadata, use the `fields` attribute in the query.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description:
          'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        default: 100,
      }),
    ),
    next_marker: t.Optional(
      t.String({
        example:
          '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
        description: 'The marker for the start of the next page of results.',
      }),
    ),
  },
  {
    title: 'Metadata query search results',
    description: 'A page of files and folders that matched the metadata query.',
  },
)

export const MetadataTemplateSchema = t.Object(
  {
    copyInstanceOnItemCopy: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether or not to include the metadata when a file or folder is copied.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        maxLength: 4096,
        example: 'Product Info',
        description:
          'The display name of the template. This can be seen in the Box web app\nand mobile apps.',
      }),
    ),
    fields: t.Optional(
      t.Array(
        t.Intersect(
          [
            t.Object(
              {
                description: t.Optional(
                  t.String({
                    maxLength: 4096,
                    example: 'The category',
                    description: 'A description of the field. This is not shown to the user.',
                  }),
                ),
                displayName: t.String({
                  maxLength: 4096,
                  example: 'Category',
                  description:
                    'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                }),
                hidden: t.Optional(
                  t.Boolean({
                    example: true,
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                  }),
                ),
                key: t.String({
                  maxLength: 256,
                  example: 'category',
                  description:
                    'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                }),
                options: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        key: t.String({
                          example: 'Category 1',
                          description:
                            'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                        }),
                      },
                      {
                        title: 'Metadata Option (Write)',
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
                type: t.UnionEnum(['string', 'float', 'date', 'enum', 'multiSelect'], {
                  example: 'string',
                  description:
                    'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
                  default: undefined,
                }),
              },
              {
                title: 'Metadata Field (Write)',
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
              },
            ),
            t.Object({
              id: t.Optional(
                t.String({
                  example: '822227e0-47a5-921b-88a8-494760b2e6d2',
                  description: 'The unique ID of the metadata template field.',
                }),
              ),
              options: t.Optional(
                t.Array(
                  t.Intersect(
                    [
                      t.Object(
                        {
                          key: t.String({
                            example: 'Category 1',
                            description:
                              'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                          }),
                        },
                        {
                          title: 'Metadata Option (Write)',
                          description:
                            'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                        },
                      ),
                      t.Object({
                        id: t.Optional(
                          t.String({
                            example: '45dc2849-a4a7-40a9-a751-4a699a589190',
                            description: 'The internal unique identifier of the the option.',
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
    hidden: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '58063d82-4128-7b43-bba9-92f706befcdf',
        description: 'The ID of the metadata template.',
      }),
    ),
    scope: t.Optional(
      t.String({
        example: 'enterprise_123456',
        description:
          'The scope of the metadata template can either be `global` or\n`enterprise_*`. The `global` scope is used for templates that are\navailable to any Box enterprise. The `enterprise_*` scope represents\ntemplates that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
      }),
    ),
    templateKey: t.Optional(
      t.String({
        pattern: '^[a-zA-Z_][-a-zA-Z0-9_]*$',
        maxLength: 64,
        example: 'productInfo',
        description:
          'A unique identifier for the template. This identifier is unique across\nthe `scope` of the enterprise to which the metadata template is being\napplied, yet is not necessarily unique across different enterprises.',
      }),
    ),
    type: t.Literal('metadata_template', {
      example: 'metadata_template',
      description: '`metadata_template`',
    }),
  },
  {
    title: 'Metadata template',
    description: 'A template for metadata that can be applied to files and folders',
  },
)

export const MetadataTemplatesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(MetadataTemplateSchema)) }),
  ],
  { title: 'Metadata templates', description: 'A list of metadata templates' },
)

export const MetadatasSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(MetadataSchema, {
        description: 'A list of metadata instances, as applied to this file or folder.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The limit that was used for this page of results.',
      }),
    ),
  },
  {
    title: 'Metadata instances',
    description: 'A list of metadata instances that have been applied to a file or folder.',
  },
)

export const OAuth2ErrorSchema = t.Object(
  {
    error: t.Optional(
      t.String({ example: 'invalid_client', description: 'The type of the error returned.' }),
    ),
    error_description: t.Optional(
      t.String({
        example: 'The client credentials are not valid',
        description: 'The type of the error returned.',
      }),
    ),
  },
  { title: 'OAuth 2.0 error', description: 'An OAuth 2.0 error' },
)

export const PostOAuth2RevokeSchema = t.Object(
  {
    client_id: t.Optional(
      t.String({
        example: 'ly1nj6n11vionaie65emwzk575hnnmrk',
        description: 'The Client ID of the application requesting to revoke the\naccess token.',
      }),
    ),
    client_secret: t.Optional(
      t.String({
        example: 'hOzsTeFlT6ko0dme22uGbQal04SBPYc1',
        description: 'The client secret of the application requesting to revoke\nan access token.',
      }),
    ),
    token: t.Optional(
      t.String({
        example: 'n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW',
        description: 'The access token to revoke.',
      }),
    ),
  },
  { title: 'Token revocation request', description: 'A request to revoke an OAuth 2.0 token' },
)

export const PostOAuth2TokenSchema = t.Object(
  {
    actor_token: t.Optional(
      t.String({
        example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
        description:
          'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      }),
    ),
    actor_token_type: t.Optional(
      t.Literal('urn:ietf:params:oauth:token-type:id_token', {
        example: 'urn:ietf:params:oauth:token-type:id_token',
        description:
          'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      }),
    ),
    assertion: t.Optional(
      t.String({
        example: 'xxxxx.yyyyy.zzzzz',
        description:
          'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
      }),
    ),
    box_shared_link: t.Optional(
      t.String({
        format: 'url',
        example: 'https://cloud.box.com/s/123456',
        description:
          'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
      }),
    ),
    box_subject_id: t.Optional(
      t.String({
        example: '123456789',
        description:
          'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
      }),
    ),
    box_subject_type: t.Optional(
      t.UnionEnum(['enterprise', 'user'], {
        example: 'enterprise',
        description: 'Used in combination with `client_credentials` as the `grant_type`.',
        default: undefined,
      }),
    ),
    client_id: t.Optional(
      t.String({
        example: 'ly1nj6n11vionaie65emwzk575hnnmrk',
        description:
          'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
      }),
    ),
    client_secret: t.Optional(
      t.String({
        example: 'hOzsTeFlT6ko0dme22uGbQal04SBPYc1',
        description:
          'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
      }),
    ),
    code: t.Optional(
      t.String({
        example: 'n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW',
        description:
          'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
      }),
    ),
    grant_type: t.UnionEnum(
      [
        'authorization_code',
        'refresh_token',
        'client_credentials',
        'urn:ietf:params:oauth:grant-type:jwt-bearer',
        'urn:ietf:params:oauth:grant-type:token-exchange',
      ],
      {
        example: 'authorization_code',
        description:
          'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
        default: undefined,
      },
    ),
    refresh_token: t.Optional(
      t.String({
        example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
        description:
          'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
      }),
    ),
    resource: t.Optional(
      t.String({
        format: 'url',
        example: 'https://api.box.com/2.0/files/123456',
        description: 'Full URL for the file that the token should be generated for.',
      }),
    ),
    scope: t.Optional(
      t.String({
        example: 'item_upload item_preview base_explorer',
        description:
          'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**.',
      }),
    ),
    subject_token: t.Optional(
      t.String({
        example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
        description:
          'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      }),
    ),
    subject_token_type: t.Optional(
      t.Literal('urn:ietf:params:oauth:token-type:access_token', {
        example: 'urn:ietf:params:oauth:token-type:access_token',
        description:
          'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      }),
    ),
  },
  { title: 'Token request', description: 'A request for a new OAuth 2.0 token' },
)

export const PostOAuth2TokenRefreshAccessTokenSchema = t.Object(
  {
    client_id: t.String({
      example: 'ly1nj6n11vionaie65emwzk575hnnmrk',
      description: 'The client ID of the application requesting to refresh the token.',
    }),
    client_secret: t.String({
      example: 'hOzsTeFlT6ko0dme22uGbQal04SBPYc1',
      description: 'The client secret of the application requesting to refresh the token.',
    }),
    grant_type: t.Literal('refresh_token', {
      example: 'refresh_token',
      description: 'The type of request being made, in this case a refresh request.',
    }),
    refresh_token: t.String({
      example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
      description: 'The refresh token to refresh.',
    }),
  },
  {
    title: 'Refresh access token',
    description:
      'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
  },
)

export const RealtimeServerSchema = t.Object(
  {
    max_retries: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description:
          'The maximum number of retries this server will\nallow before a new long poll should be started by\ngetting a [new list of server](#options-events).',
      }),
    ),
    retry_timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 610,
        description:
          'The maximum number of seconds without a response\nafter which you should retry the long poll connection.\n\nThis helps to overcome network issues where the long\npoll looks to be working but no packages are coming\nthrough.',
      }),
    ),
    ttl: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'The time in minutes for which this server is available',
      }),
    ),
    type: t.Optional(t.String({ example: 'realtime_server', description: '`realtime_server`' })),
    url: t.Optional(
      t.String({
        example:
          'http://2.realtime.services.box.net/subscribe?channel=cc807c9c4869ffb1c81a&stream_type=all',
        description: 'The URL for the server.',
      }),
    ),
  },
  {
    title: 'Real-time server',
    description: 'A real-time server that can be used for\nlong polling user events',
  },
)

export const RealtimeServersSchema = t.Object(
  {
    chunk_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of items in this response.',
      }),
    ),
    entries: t.Optional(t.Array(RealtimeServerSchema)),
  },
  {
    title: 'Real-time servers',
    description: 'A list of real-time servers that can\nbe used for long-polling.',
  },
)

export const RecentItemSchema = t.Object(
  {
    interacted_at: t.Optional(
      t.Date({
        example: '2018-04-13T13:53:23-07:00',
        description: 'The time of the most recent interaction.',
      }),
    ),
    interaction_shared_link: t.Optional(
      t.String({
        example: 'https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg',
        description:
          'If the item was accessed through a shared link it will appear here,\notherwise this will be null.',
      }),
    ),
    interaction_type: t.Optional(
      t.UnionEnum(['item_preview', 'item_upload', 'item_comment', 'item_open', 'item_modify'], {
        example: 'item_preview',
        description: 'The most recent type of access the user performed on\nthe item.',
        default: undefined,
      }),
    ),
    item: t.Optional(
      t.Intersect([t.Union([FileSchema, FolderSchema, WebLinkSchema]), t.Unknown()]),
    ),
    type: t.Optional(t.String({ example: 'recent_item', description: '`recent_item`' })),
  },
  { title: 'Recent item', description: 'A recent item accessed by a user.' },
)

export const RecentItemsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(RecentItemSchema)) }),
  ],
  { title: 'Recent items', description: 'A list of recent items.' },
)

export const RetentionPoliciesSchema = t.Intersect(
  [
    t.Object({
      entries: t.Optional(
        t.Array(RetentionPolicyMiniSchema, {
          description: 'A list in which each entry represents a retention policy object.',
        }),
      ),
    }),
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.String({
            example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
            description: 'The marker for the start of the next page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
  ],
  { title: 'Retention policies', description: 'A list of retention policies.' },
)

export const RetentionPolicySchema = t.Intersect(
  [
    RetentionPolicyMiniSchema,
    t.Object({
      are_owners_notified: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
        }),
      ),
      assignment_counts: t.Optional(
        t.Object(
          {
            enterprise: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description:
                  'The number of enterprise assignments this policy has. The maximum value is 1.',
              }),
            ),
            folder: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of folder assignments this policy has.',
              }),
            ),
            metadata_template: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of metadata template assignments this policy has.',
              }),
            ),
          },
          { description: 'Counts the retention policy assignments for each item type.' },
        ),
      ),
      can_owner_extend_retention: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Determines if the owner of items under the policy\ncan extend the retention when the original\nretention duration is about to end.',
        }),
      ),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the retention policy object was created.',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      custom_notification_recipients: t.Optional(
        t.Array(UserMiniSchema, {
          description:
            'A list of users notified when the retention policy duration is about to end.',
        }),
      ),
      description: t.Optional(
        t.String({
          example: 'Policy to retain all reports for at least one month',
          description: 'The additional text description of the retention policy.',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the retention policy object was last modified.',
        }),
      ),
      policy_type: t.Optional(
        t.UnionEnum(['finite', 'indefinite'], {
          example: 'finite',
          description:
            'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
          default: undefined,
        }),
      ),
      retention_type: t.Optional(
        t.UnionEnum(['modifiable', 'non-modifiable'], {
          example: 'non-modifiable',
          description:
            'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\n you can add or remove folders, shorten or lengthen\n the policy duration, or delete the assignment.\n Use this type if your retention policy\n is not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\n only in a limited way: add a folder, lengthen the duration,\n retire the policy, change the disposition action\n or notification settings. You cannot perform other actions,\n such as deleting the assignment or shortening the\n policy duration. Use this type to ensure\n compliance with regulatory retention policies.',
          default: undefined,
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'retired'], {
          example: 'active',
          description:
            'The status of the retention policy. The status of\na policy will be `active`, unless explicitly retired by an\nadministrator, in which case the status will be `retired`.\nOnce a policy has been retired, it cannot become\nactive again.',
          default: undefined,
        }),
      ),
    }),
  ],
  {
    title: 'Retention policy',
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can create retention\npolicies and then later assign them to specific folders, metadata\ntemplates, or their entire enterprise.  To use this feature, you must\nhave the manage retention policies scope enabled\nfor your API key via your application management console.',
  },
)

export const RetentionPolicyAssignmentSchema = t.Object(
  {
    assigned_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the retention policy assignment object was\ncreated.',
      }),
    ),
    assigned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    assigned_to: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: 'a983f69f-e85f-4ph4-9f46-4afdf9c1af65',
              description:
                'The ID of the folder, enterprise, or metadata template\nthe policy is assigned to.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(['folder', 'enterprise', 'metadata_template'], {
              example: 'metadata_template',
              description: 'The type of resource the policy is assigned to.',
              default: undefined,
            }),
          ),
        },
        {
          description:
            'The `type` and `id` of the content that is under\nretention. The `type` can either be `folder`\n`enterprise`, or `metadata_template`.',
        },
      ),
    ),
    filter_fields: t.Optional(
      t.Union([
        t.Array(
          t.Union([
            t.Object({
              field: t.Optional(
                t.Union([
                  t.String({
                    example: 'a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4',
                    description: 'The metadata attribute key id.',
                  }),
                  t.Null(),
                ]),
              ),
              value: t.Optional(
                t.Union([
                  t.String({
                    example: '0c27b756-0p87-4fe0-a43a-59fb661ccc4e',
                    description:
                      'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                  }),
                  t.Null(),
                ]),
              ),
            }),
            t.Null(),
          ]),
          {
            description:
              'An array of field objects. Values are only returned if the `assigned_to`\ntype is `metadata_template`. Otherwise, the array is blank.',
          },
        ),
        t.Null(),
      ]),
    ),
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for a retention policy assignment.',
      }),
    ),
    retention_policy: t.Optional(t.Intersect([RetentionPolicyMiniSchema, t.Unknown()])),
    start_date_field: t.Optional(
      t.String({
        example: 'upload_date',
        description: 'The date the retention policy assignment begins.',
      }),
    ),
    type: t.Optional(
      t.Literal('retention_policy_assignment', {
        example: 'retention_policy_assignment',
        description: '`retention_policy_assignment`',
      }),
    ),
  },
  {
    title: 'Retention policy assignment',
    description:
      'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
  },
)

export const RetentionPolicyAssignmentBaseSchema = t.Object(
  {
    id: t.String({
      example: '12345',
      description: 'The unique identifier that represents a file version.',
    }),
    type: t.Literal('retention_policy_assignment', {
      example: 'retention_policy_assignment',
      description: '`retention_policy_assignment`',
    }),
  },
  {
    title: 'Retention policy assignment (Base)',
    description: 'A base representation of a retention policy assignment.',
  },
)

export const RetentionPolicyAssignmentsSchema = t.Intersect(
  [
    t.Object({ entries: t.Optional(t.Array(RetentionPolicyAssignmentBaseSchema)) }),
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.String({
            example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
            description: 'The marker for the start of the next page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
  ],
  { title: 'Retention policy assignments', description: 'A list of retention policy assignments.' },
)

export const SearchResultWithSharedLinkSchema = t.Object(
  {
    accessible_via_shared_link: t.Optional(
      t.String({
        format: 'url',
        example: 'https://www.box.com/s/vspke7y05sb214wjokpk',
        description:
          'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
      }),
    ),
    item: t.Optional(
      t.Intersect([t.Union([FileSchema, FolderSchema, WebLinkSchema]), t.Unknown()]),
    ),
    type: t.Optional(
      t.String({
        example: 'search_result',
        description: 'The result type. The value is always `search_result`.',
      }),
    ),
  },
  {
    title: 'Search Result (including Shared Link)',
    description:
      'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
  },
)

export const SearchResultsSchema = t.Intersect(
  [
    t.Object({
      limit: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        }),
      ),
      offset: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 2000,
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
        }),
      ),
      total_count: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 5000,
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
        }),
      ),
    }),
    t.Object({
      entries: t.Optional(
        t.Array(t.Union([FileSchema, FolderSchema, WebLinkSchema]), {
          description: 'The search results for the query provided.',
        }),
      ),
    }),
  ],
  {
    title: 'Search Results',
    description: 'A list of files, folders and web links that matched the search query.',
  },
)

export const SearchResultsWithSharedLinksSchema = t.Intersect(
  [
    t.Object({
      limit: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        }),
      ),
      offset: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 2000,
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
        }),
      ),
      total_count: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 5000,
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
        }),
      ),
    }),
    t.Object({
      entries: t.Optional(
        t.Array(SearchResultWithSharedLinkSchema, {
          description:
            'The search results for the query provided, including the\nadditional information about any shared links through\nwhich the item has been shared with the user.',
        }),
      ),
    }),
  ],
  {
    title: 'Search Results (including Shared Links)',
    description:
      'A list of files, folders and web links that matched the search query,\nincluding the additional information about any shared links through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the `include_recent_shared_links`\nquery parameter has been set to `true`.',
  },
)

export const SessionTerminationMessageSchema = t.Object(
  {
    message: t.Optional(
      t.String({
        example: 'Request is successful, please check the admin events for the status of the job',
        description: 'The unique identifier for the termination job status',
      }),
    ),
  },
  {
    title: 'Session termination message',
    description: 'A message informing about the\ntermination job status',
  },
)

export const ShieldInformationBarrierSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2020-06-26T18:44:45.869Z',
        description:
          'ISO date time string when this\nshield information barrier object was created.',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
    enabled_at: t.Optional(
      t.Date({
        example: '2020-07-26T18:44:45.869Z',
        description: 'ISO date time string when this shield information barrier was enabled.',
      }),
    ),
    enabled_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
    enterprise: t.Optional(t.Intersect([EnterpriseBaseSchema, t.Unknown()])),
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for the shield information barrier',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['draft', 'pending', 'disabled', 'enabled', 'invalid'], {
        example: 'draft',
        description: 'Status of the shield information barrier',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.Literal('shield_information_barrier', {
        example: 'shield_information_barrier',
        description: 'The type of the shield information barrier',
      }),
    ),
    updated_at: t.Optional(
      t.Date({
        example: '2020-07-26T18:44:45.869Z',
        description: 'ISO date time string when this shield information barrier was updated.',
      }),
    ),
    updated_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
  },
  {
    title: 'Shield information barrier',
    description: 'A standard representation of a\nshield information barrier object',
  },
)

export const ShieldInformationBarrierBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for the shield information barrier',
      }),
    ),
    type: t.Optional(
      t.Literal('shield_information_barrier', {
        example: 'shield_information_barrier',
        description: 'The type of the shield information barrier',
      }),
    ),
  },
  {
    title: 'Shield information barrier (Base)',
    description: 'A base representation of a\nshield information barrier object',
  },
)

export const ShieldInformationBarrierReferenceSchema = t.Object(
  { shield_information_barrier: t.Optional(ShieldInformationBarrierBaseSchema) },
  {
    title: 'Shield information barrier reference',
    description: 'A shield information barrier reference for requests and responses',
  },
)

export const ShieldInformationBarrierReportBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for the shield information barrier report',
      }),
    ),
    type: t.Optional(
      t.Literal('shield_information_barrier_report', {
        example: 'shield_information_barrier_report',
        description: 'The type of the shield information barrier report',
      }),
    ),
  },
  {
    title: 'Shield information barrier report (Base)',
    description: 'A base representation of a\nshield information barrier report object',
  },
)

export const ShieldInformationBarrierReportDetailsSchema = t.Object(
  {
    details: t.Optional(
      t.Object({
        folder_id: t.Optional(
          t.String({ example: '124235', description: 'Folder ID for locating this report' }),
        ),
      }),
    ),
  },
  {
    title: 'Shield information barrier report details',
    description:
      'Indicates which folder the report\nfile is located and any errors when generating the report.',
  },
)

export const ShieldInformationBarrierReportSchema = t.Intersect(
  [
    ShieldInformationBarrierReportBaseSchema,
    t.Object({
      created_at: t.Optional(
        t.Date({
          example: '2020-06-26T18:44:45.869Z',
          description:
            'ISO date time string when this\nshield information barrier report object was created.',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
      details: t.Optional(ShieldInformationBarrierReportDetailsSchema),
      shield_information_barrier: t.Optional(ShieldInformationBarrierReferenceSchema),
      status: t.Optional(
        t.UnionEnum(['pending', 'error', 'done', 'cancelled'], {
          example: 'pending',
          description: 'Status of the shield information report',
          default: undefined,
        }),
      ),
      updated_at: t.Optional(
        t.Date({
          example: '2020-07-26T18:44:45.869Z',
          description:
            'ISO date time string when this\nshield information barrier report was updated.',
        }),
      ),
    }),
  ],
  {
    title: 'Shield information barrier report',
    description: 'A standard representation\nof a shield information barrier report object',
  },
)

export const ShieldInformationBarrierSegmentSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2020-06-26T18:44:45.869Z',
        description:
          'ISO date time string when this shield information\nbarrier object was created.',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
    description: t.Optional(
      t.String({
        example:
          "'Corporate division that engages in advisory_based financial\n transactions on behalf of individuals, corporations, and governments.'",
        description: 'Description of the shield information barrier segment',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for the shield information barrier segment',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Investment Banking',
        description: 'Name of the shield information barrier segment',
      }),
    ),
    shield_information_barrier: t.Optional(ShieldInformationBarrierBaseSchema),
    type: t.Optional(
      t.Literal('shield_information_barrier_segment', {
        example: 'shield_information_barrier_segment',
        description: 'The type of the shield information barrier segment',
      }),
    ),
    updated_at: t.Optional(
      t.Date({
        example: '2020-07-26T18:44:45.869Z',
        description:
          'ISO date time string when this\nshield information barrier segment was updated.',
      }),
    ),
    updated_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
  },
  {
    title: 'Shield information barrier segment',
    description: 'A shield information barrier segment object',
  },
)

export const ShieldInformationBarrierSegmentMemberBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for the\nshield information barrier segment member',
      }),
    ),
    type: t.Optional(
      t.Literal('shield_information_barrier_segment_member', {
        example: 'shield_information_barrier_segment_member',
        description: 'The type of the shield information barrier segment member',
      }),
    ),
  },
  {
    title: 'Shield information barrier segment member (Base)',
    description: 'A base representation of a\nshield information barrier segment member object',
  },
)

export const ShieldInformationBarrierSegmentMemberMiniSchema = t.Intersect(
  [
    ShieldInformationBarrierSegmentMemberBaseSchema,
    t.Object({ user: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])) }),
  ],
  {
    title: 'Shield information barrier segment member (Mini)',
    description: 'A mini representation of a\nshield information barrier segment member object',
  },
)

export const ShieldInformationBarrierSegmentMemberSchema = t.Intersect(
  [
    ShieldInformationBarrierSegmentMemberMiniSchema,
    t.Object({
      created_at: t.Optional(
        t.Date({
          example: '2020-06-26T18:44:45.869Z',
          description:
            'ISO date time string when this shield\ninformation barrier object was created.',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
      shield_information_barrier: t.Optional(ShieldInformationBarrierBaseSchema),
      shield_information_barrier_segment: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '432554',
                description:
                  'The ID reference of the requesting\nshield information barrier segment.',
              }),
            ),
            type: t.Optional(
              t.Literal('shield_information_barrier_segment', {
                example: 'shield_information_barrier_segment',
                description: 'The type of the shield information barrier segment',
              }),
            ),
          },
          {
            description:
              'The `type` and `id` of the requested\nshield information barrier segment.',
          },
        ),
      ),
      updated_at: t.Optional(
        t.Date({
          example: '2020-07-26T18:44:45.869Z',
          description:
            'ISO date time string when this\nshield information barrier segment Member was updated.',
        }),
      ),
      updated_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
      user: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
    }),
  ],
  {
    title: 'Shield information barrier segment member',
    description: 'A standard representation of a\nshield information barrier segment member object',
  },
)

export const ShieldInformationBarrierSegmentRestrictionBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description:
          'The unique identifier for the\nshield information barrier segment restriction.',
      }),
    ),
    type: t.Optional(
      t.Literal('shield_information_barrier_segment_restriction', {
        example: 'shield_information_barrier_segment_restriction',
        description: 'Shield information barrier segment restriction',
      }),
    ),
  },
  {
    title: 'Shield information barrier segment restriction (Base)',
    description:
      'A base representation of\na segment restriction object for\nthe shield information barrier',
  },
)

export const ShieldInformationBarrierSegmentRestrictionMiniSchema = t.Intersect(
  [
    ShieldInformationBarrierSegmentRestrictionBaseSchema,
    t.Object({
      restricted_segment: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '1910967',
                description:
                  'The ID reference of the\nrestricted shield information barrier segment.',
              }),
            ),
            type: t.Optional(
              t.Literal('shield_information_barrier_segment', {
                example: 'shield_information_barrier_segment',
                description: 'The type of the shield information segment',
              }),
            ),
          },
          {
            description:
              'The `type` and `id` of the\nrestricted shield information barrier segment.',
          },
        ),
      ),
      shield_information_barrier_segment: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '1910967',
                description:
                  'The ID reference of the\nrequesting shield information barrier segment.',
              }),
            ),
            type: t.Optional(
              t.Literal('shield_information_barrier_segment', {
                example: 'shield_information_barrier_segment',
                description: 'The type of the shield information barrier segment',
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
    title: 'Shield information barrier segment restriction (Mini)',
    description:
      'A mini representation of\na segment restriction object for\nthe shield information barrier',
  },
)

export const ShieldInformationBarrierSegmentRestrictionSchema = t.Intersect(
  [
    ShieldInformationBarrierSegmentRestrictionMiniSchema,
    t.Object({
      created_at: t.Optional(
        t.Date({
          example: '2020-06-26T18:44:45.869Z',
          description:
            'ISO date time string when this\nshield information barrier\nSegment Restriction object was created.',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
      shield_information_barrier: t.Optional(ShieldInformationBarrierBaseSchema),
      updated_at: t.Optional(
        t.Date({
          example: '2020-07-26T18:44:45.869Z',
          description:
            'ISO date time string when this\nshield information barrier segment\nRestriction was updated.',
        }),
      ),
      updated_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
    }),
  ],
  {
    title: 'Shield information barrier segment restriction',
    description:
      'A standard representation of a\nsegment restriction of a shield information barrier\nobject',
  },
)

export const SignRequestPrefillTagSchema = t.Object(
  {
    checkbox_value: t.Optional(t.Boolean({ example: true, description: 'Checkbox prefill value' })),
    date_value: t.Optional(
      t.Date({ example: '2021-04-26T08:12:13.982Z', description: 'Date prefill value' }),
    ),
    document_tag_id: t.Optional(
      t.String({
        example: '1234',
        description:
          'This references the ID of a specific tag contained in a file of the sign request.',
      }),
    ),
    text_value: t.Optional(t.String({ example: 'text', description: 'Text prefill value' })),
  },
  {
    title: 'Sign Request Prefill Tag',
    description:
      'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
  },
)

export const SignRequestBaseSchema = t.Object(
  {
    are_reminders_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Reminds signers to sign a document on day 3, 8, 13 and 18. Reminders are only sent to outstanding signers.',
      }),
    ),
    are_text_signatures_enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Disables the usage of signatures generated by typing (text).',
        default: true,
      }),
    ),
    days_valid: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 730,
          example: 2,
          description:
            'Number of days after which this request will automatically expire if not completed.',
        }),
        t.Null(),
      ]),
    ),
    declined_redirect_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://declined-redirect.com',
          description:
            'The uri that a signer will be redirected to after declining to sign a document.',
        }),
        t.Null(),
      ]),
    ),
    email_message: t.Optional(
      t.Union([
        t.String({
          example: 'Hello! Please sign the document below',
          description:
            'Message to include in sign request email. The field is cleaned through sanitization of specific characters. However, some html tags are allowed. Links included in the message are also converted to hyperlinks in the email. The message may contain the following html tags including `a`, `abbr`, `acronym`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and `strong`. Be aware that when the text to html ratio is too high, the email may end up in spam filters. Custom styles on these tags are not allowed. If this field is not passed, a default message will be used.',
        }),
        t.Null(),
      ]),
    ),
    email_subject: t.Optional(
      t.Union([
        t.String({
          example: 'Sign Request from Acme',
          description:
            'Subject of sign request email. This is cleaned by sign request. If this field is not passed, a default subject will be used.',
        }),
        t.Null(),
      ]),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({
          example: '123',
          description:
            'This can be used to reference an ID in an external system that the sign request is related to.',
        }),
        t.Null(),
      ]),
    ),
    is_document_preparation_needed: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates if the sender should receive a `prepare_url` in the response to complete document preparation via UI.',
      }),
    ),
    is_phone_verification_required_to_view: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'Forces signers to verify a text message prior to viewing the document. You must specify the phone number of signers to have this setting apply to them.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ example: 'name', description: 'Name of the sign request.' })),
    parent_folder: t.Intersect([FolderMiniSchema, t.Unknown()]),
    prefill_tags: t.Optional(
      t.Array(SignRequestPrefillTagSchema, {
        description:
          "When a document contains sign related tags in the content, you can prefill them using this `prefill_tags` by referencing the 'id' of the tag as the `external_id` field of the prefill tag.",
      }),
    ),
    redirect_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://www.example.com',
          description:
            'When specified, signature request will be redirected to this url when a document is signed.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Create a sign request', description: 'A request to create a sign request object' },
)

export const SignRequestCreateSignerSchema = t.Object(
  {
    declined_redirect_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://declined-example.com',
          description:
            'The URL that a signer will be redirect\nto after declining to sign a document.\nDefining this URL overrides default or global\ndeclined redirect URL settings for a specific signer.',
        }),
        t.Null(),
      ]),
    ),
    email: t.String({ example: 'example@gmail.com', description: 'Email address of the signer' }),
    embed_url_external_user_id: t.Optional(
      t.String({
        example: '1234',
        description:
          'User ID for the signer in an external application responsible\nfor authentication when accessing the embed URL.',
      }),
    ),
    is_in_person: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Used in combination with an embed URL for a sender. After the\nsender signs, they are redirected to the next `in_person` signer.',
      }),
    ),
    login_required: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'If set to true, signer will need to login to a Box account\nbefore signing the request. If the signer does not have\nan existing account, they will have an option to create\na free Box account.',
        }),
        t.Null(),
      ]),
    ),
    order: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 2,
        description: 'Order of the signer',
      }),
    ),
    password: t.Optional(
      t.String({
        example: 'SecretPassword123',
        description:
          'If set, the signer is required to enter the password before they are able\nto sign a document. This field is write only.',
        writeOnly: true,
      }),
    ),
    redirect_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://example.com',
          description:
            'The URL that a signer will be redirected\nto after signing a document. Defining this URL\noverrides default or global redirect URL\nsettings for a specific signer.\nIf no declined redirect URL is specified,\nthis URL will be used for decline actions as well.',
        }),
        t.Null(),
      ]),
    ),
    role: t.Optional(
      t.UnionEnum(['signer', 'approver', 'final_copy_reader'], {
        example: 'signer',
        description:
          'Defines the role of the signer in the sign request. A `signer`\nmust sign the document and an `approver` must approve the document. A\n`final_copy_reader` only receives the final signed document and signing\nlog.',
        default: 'signer',
      }),
    ),
    verification_phone_number: t.Optional(
      t.String({
        example: '6314578901',
        description:
          'If set, this phone number is be used to verify the signer\nvia two factor authentication before they are able to sign the document.',
      }),
    ),
  },
  {
    title: 'Signer fields for Create Sign Request',
    description: 'The schema for a Signer in a POST Sign Request request body',
  },
)

export const SignRequestSignerInputSchema = t.Intersect(
  [
    SignRequestPrefillTagSchema,
    t.Object({
      content_type: t.Optional(
        t.UnionEnum(
          [
            'initial',
            'stamp',
            'signature',
            'company',
            'title',
            'email',
            'full_name',
            'first_name',
            'last_name',
            'text',
            'date',
            'checkbox',
            'attachment',
          ],
          { example: 'signature', description: 'Content type of input', default: undefined },
        ),
      ),
      page_index: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 4,
          description: 'Index of page that the input is on',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(['signature', 'date', 'text', 'checkbox'], {
          example: 'text',
          description: 'Type of input',
          default: undefined,
        }),
      ),
    }),
  ],
  {
    title: 'Sign Request Signer Input',
    description: 'Input created by a Signer on a Sign Request',
  },
)

export const SignRequestSignerSchema = t.Intersect(
  [
    SignRequestCreateSignerSchema,
    t.Object({
      embed_url: t.ReadonlyOptional(
        t.String({
          example: 'https://example.com',
          description: 'URL to direct a signer to for signing',
          readOnly: true,
        }),
      ),
      has_viewed_document: t.ReadonlyOptional(
        t.Boolean({
          example: true,
          description: 'Set to `true` if the signer views the document',
          readOnly: true,
        }),
      ),
      inputs: t.ReadonlyOptional(t.Array(SignRequestSignerInputSchema, { readOnly: true })),
      signer_decision: t.Optional(
        t.Object(
          {
            finalized_at: t.Optional(
              t.Date({
                example: '2021-04-26T08:12:13.982Z',
                description: 'Date and Time that the decision was made',
              }),
            ),
            type: t.Optional(
              t.UnionEnum(['signed', 'declined'], {
                example: 'signed',
                description: 'Type of decision made by the signer',
                default: undefined,
              }),
            ),
          },
          { description: 'Final decision made by the signer' },
        ),
      ),
    }),
  ],
  {
    title: 'Signer fields for GET Sign Request response',
    description: 'The schema for a Signer in a GET Sign Request request body',
  },
)

export const SignRequestSchema = t.Intersect(
  [
    SignRequestBaseSchema,
    t.Object({
      auto_expire_at: t.Optional(
        t.Union([
          t.Date({
            example: '2021-04-26T08:12:13.982Z',
            description:
              'Uses `days_valid` to calculate the date and time, in GMT, the sign request will expire if unsigned.',
          }),
          t.Null(),
        ]),
      ),
      id: t.Optional(t.String({ example: '12345', description: 'Sign request ID' })),
      prepare_url: t.Optional(
        t.Union([
          t.String({
            example: 'https://prepareurl.com',
            description:
              'This URL is returned if `is_document_preparation_needed` is\nset to `true` in the request. It is used to prepare the sign request\nvia UI. The sign request is not sent until preparation is complete.',
          }),
          t.Null(),
        ]),
      ),
      sign_files: t.Optional(
        t.Object(
          {
            files: t.Optional(t.Array(FileMiniSchema)),
            is_ready_for_download: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'Indicates whether the `sign_files` documents are processing\nand the PDFs may be out of date. A change to any document\nrequires processing on all `sign_files`. We\nrecommended waiting until processing is finished\n(and this value is true) before downloading the PDFs.',
              }),
            ),
          },
          {
            description:
              'List of files that will be signed, which are copies of the original\nsource files. A new version of these files are created as signers sign\nand can be downloaded at any point in the signing process.',
          },
        ),
      ),
      signature_color: t.Optional(
        t.Union([
          t.String({
            example: 'blue',
            description: 'Force a specific color for the signature (blue, black, or red).',
          }),
          t.Null(),
        ]),
      ),
      signers: t.Optional(
        t.Array(SignRequestSignerSchema, { description: 'Array of signers for the sign request' }),
      ),
      signing_log: t.Optional(t.Intersect([FileMiniSchema, t.Unknown()])),
      source_files: t.Optional(
        t.Array(FileMiniSchema, {
          description:
            'List of files to create a signing document from. Only the ID and type fields are required for each file. The array will be empty if the `source_files` are deleted.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(
          [
            'converting',
            'created',
            'sent',
            'viewed',
            'signed',
            'cancelled',
            'declined',
            'error_converting',
            'error_sending',
            'expired',
          ],
          {
            example: 'converting',
            description: 'Describes the status of the sign request',
            default: undefined,
          },
        ),
      ),
      type: t.Optional(
        t.Literal('sign-request', { example: 'sign-request', description: 'object type' }),
      ),
    }),
  ],
  { title: 'Sign Request', description: 'A Sign Request Object' },
)

export const SignRequestCreateRequestSchema = t.Intersect(
  [
    SignRequestBaseSchema,
    t.Object({
      signature_color: t.Optional(
        t.Union([
          t.UnionEnum(['blue', 'black', 'red'], {
            example: 'blue',
            description: 'Force a specific signature color (blue, black, or red).',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      signers: t.Optional(
        t.Array(SignRequestCreateSignerSchema, {
          description:
            'Array of signers for the sign request. 35 is the\nmax number of signers permitted.',
        }),
      ),
      source_files: t.Optional(
        t.Array(FileMiniSchema, {
          description:
            'List of files to create a signing document from. This is currently\nlimited to 10 files. Only the ID and type fields are required\nfor each file. The array will be empty if the `source_files`\nare deleted.',
        }),
      ),
    }),
  ],
  { title: 'Create a sign request', description: 'A request to create a sign request object' },
)

export const SignRequestsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(SignRequestSchema)) }),
  ],
  {
    title: 'Sign Requests',
    description:
      'A standard representation of a sign request, as returned from any Box Sign\nAPI endpoints by default.',
  },
)

export const SkillCardSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2018-04-13T13:53:23-07:00',
        description: 'The optional date and time this card was created at.',
      }),
    ),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description:
          'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
      }),
    ),
    entries: t.Optional(
      t.Array(
        t.Object(
          {
            appears: t.Optional(
              t.Array(
                t.Object(
                  {
                    end: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        example: 20,
                        description:
                          'The time in seconds when an\nentry should stop appearing on a timeline. For\na `skill_card_type` of `transcript` this value\nis ignored.',
                      }),
                    ),
                    start: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        example: 1,
                        description:
                          'The time in seconds when an\nentry should start appearing on a timeline.',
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
            image_url: t.Optional(
              t.String({
                example: 'https://example.com/image1.jpg',
                description:
                  'The image to show on a for an entry that appears\non a timeline. This image URL is required for any\n`timeline` cards. The image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
              }),
            ),
            text: t.Optional(
              t.String({
                example: 'keyword1',
                description:
                  'The text of the entry. This would be the actual\nkeyword in a `keyword` card, the line of a\ntranscript in a `transcript` card, or the display\nname for an item when using the `timeline` entry.',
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
    invocation: t.Object(
      {
        id: t.String({
          example: 'image-recognition-service-123',
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
        }),
        type: t.Literal('skill_invocation', {
          example: 'skill_invocation',
          description: '`skill_invocation`',
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    skill: t.Object(
      {
        id: t.String({
          example: 'image-recognition-service',
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
        }),
        type: t.Literal('service', { example: 'service', description: '`service`' }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    skill_card_title: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({
              example: 'my_transcripts',
              description: 'An optional identifier for the title.',
            }),
          ),
          message: t.String({
            example: 'My Transcripts',
            description: 'The actual title to show in the UI.',
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill_card_type: t.UnionEnum(['transcript', 'keyword', 'timeline', 'status'], {
      example: 'status',
      description: 'The type of card to add to the file.',
      default: undefined,
    }),
    status: t.Optional(
      t.Object(
        {
          code: t.UnionEnum(
            ['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure'],
            {
              example: 'success',
              description:
                'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
              default: undefined,
            },
          ),
          message: t.Optional(
            t.String({
              example: "We're preparing to process your file. Please hold on!",
              description:
                'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
            }),
          ),
        },
        {
          description:
            'Used with a card of type `status` to set the status of the skill. This can be used to show a message to the user while the Skill is processing the data.',
        },
      ),
    ),
    type: t.Literal('skill_card', { example: 'skill_card', description: '`skill_card`' }),
  },
  { title: 'Skill Card', description: 'A generic Box Skill metadata card.' },
)

export const TimelineSkillCardSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2018-04-13T13:53:23-07:00',
        description: 'The optional date and time this card was created at.',
      }),
    ),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description: 'An total duration in seconds of the timeline.',
      }),
    ),
    entries: t.Array(
      t.Object(
        {
          appears: t.Optional(
            t.Array(
              t.Object(
                {
                  end: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 20,
                      description:
                        'The time in seconds when an\nentry should stop appearing on a timeline.',
                    }),
                  ),
                  start: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        'The time in seconds when an\nentry should start appearing on a timeline.',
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
          image_url: t.Optional(
            t.String({
              example: 'https://example.com/image1.jpg',
              description:
                'The image to show on a for an entry that appears\non a timeline. This image URL is required for every entry.\n\nThe image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
            }),
          ),
          text: t.Optional(
            t.String({
              example: 'John',
              description:
                'The text of the entry. This would be the display\nname for an item being placed on the timeline, for example the name\nof the person who was detected in a video.',
            }),
          ),
        },
        { description: "An single item that's placed on multiple items on the timeline." },
      ),
      { description: 'A list of entries on the timeline.' },
    ),
    invocation: t.Object(
      {
        id: t.String({
          example: 'image-recognition-service-123',
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
        }),
        type: t.Literal('skill_invocation', {
          example: 'skill_invocation',
          description: '`skill_invocation`',
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    skill: t.Object(
      {
        id: t.String({
          example: 'image-recognition-service',
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
        }),
        type: t.Literal('service', { example: 'service', description: '`service`' }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    skill_card_title: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({ example: 'Faces', description: 'An optional identifier for the title.' }),
          ),
          message: t.String({
            example: 'Faces',
            description: 'The actual title to show in the UI.',
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill_card_type: t.Literal('timeline', { example: 'timeline', description: '`timeline`' }),
    type: t.Literal('skill_card', { example: 'skill_card', description: '`skill_card`' }),
  },
  {
    title: 'Timeline Skill Card',
    description: 'A Box Skill metadata card that places a list of images on a\ntimeline.',
  },
)

export const TranscriptSkillCardSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2018-04-13T13:53:23-07:00',
        description: 'The optional date and time this card was created at.',
      }),
    ),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description:
          'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
      }),
    ),
    entries: t.Array(
      t.Object(
        {
          appears: t.Optional(
            t.Array(
              t.Object(
                {
                  start: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        'The time in seconds when an\nentry should start appearing on a timeline.',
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
          text: t.Optional(
            t.String({
              example: 'Hi, and welcome to this video...',
              description:
                'The text of the entry. This would be the transcribed text assigned\nto the entry on the timeline.',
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
    invocation: t.Object(
      {
        id: t.String({
          example: 'transciption-service-123',
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
        }),
        type: t.Literal('skill_invocation', {
          example: 'skill_invocation',
          description: '`skill_invocation`',
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    skill: t.Object(
      {
        id: t.String({
          example: 'transciption-service',
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
        }),
        type: t.Literal('service', { example: 'service', description: '`service`' }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    skill_card_title: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({
              example: 'my_transcripts',
              description: 'An optional identifier for the title.',
            }),
          ),
          message: t.String({
            example: 'My Transcripts',
            description: 'The actual title to show in the UI.',
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill_card_type: t.Literal('transcript', {
      example: 'transcript',
      description: '`transcript`',
    }),
    type: t.Literal('skill_card', { example: 'skill_card', description: '`skill_card`' }),
  },
  {
    title: 'Transcript Skill Card',
    description: 'A Box Skill metadata card that adds a transcript to a file.',
  },
)

export const StatusSkillCardSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2018-04-13T13:53:23-07:00',
        description: 'The optional date and time this card was created at.',
      }),
    ),
    invocation: t.Object(
      {
        id: t.String({
          example: 'image-recognition-service-123',
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
        }),
        type: t.Literal('skill_invocation', {
          example: 'skill_invocation',
          description: '`skill_invocation`',
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    skill: t.Object(
      {
        id: t.String({
          example: 'image-recognition-service',
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
        }),
        type: t.Literal('service', { example: 'service', description: '`service`' }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    skill_card_title: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({ example: 'status', description: 'An optional identifier for the title.' }),
          ),
          message: t.String({
            example: 'Status',
            description: 'The actual title to show in the UI.',
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill_card_type: t.Literal('status', { example: 'status', description: '`status`' }),
    status: t.Object(
      {
        code: t.UnionEnum(
          ['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure'],
          {
            example: 'success',
            description:
              'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
            default: undefined,
          },
        ),
        message: t.Optional(
          t.String({
            example: "We're preparing to process your file. Please hold on!",
            description:
              'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
          }),
        ),
      },
      {
        description:
          'Sets the status of the skill. This can be used to show a message to the user while the Skill is processing the data, or if it was not able to process the file.',
      },
    ),
    type: t.Literal('skill_card', { example: 'skill_card', description: '`skill_card`' }),
  },
  {
    title: 'Status Skill Card',
    description: 'A Box Skill metadata card that puts a status message in the metadata sidebar.',
  },
)

export const SkillCardsMetadataSchema = t.Object(
  {
    $canEdit: t.Optional(
      t.Boolean({ example: true, description: 'Whether the user can edit this metadata' }),
    ),
    $id: t.Optional(
      t.String({
        format: 'uuid',
        maxLength: 36,
        example: '01234500-12f1-1234-aa12-b1d234cb567e',
        description: 'A UUID to identify the metadata object',
      }),
    ),
    $parent: t.Optional(
      t.String({ example: 'folder_59449484661,', description: 'An ID for the parent folder' }),
    ),
    $scope: t.Optional(
      t.String({
        example: 'enterprise_27335',
        description: 'An ID for the scope in which this template\nhas been applied',
      }),
    ),
    $template: t.Optional(
      t.String({ example: 'properties', description: 'The name of the template' }),
    ),
    $type: t.Optional(
      t.String({
        example: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
        description:
          'A unique identifier for the "type" of this instance. This is an internal\nsystem property and should not be used by a client application.',
      }),
    ),
    $typeVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description:
          'The last-known version of the template of the object. This is an internal\nsystem property and should not be used by a client application.',
      }),
    ),
    $version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The version of the metadata object. Starts at 0 and increases every time\na user-defined property is modified.',
      }),
    ),
    cards: t.Optional(
      t.Array(
        t.Union([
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
  {
    title: 'Skills metadata instance',
    description: 'The metadata assigned to a using for Box skills.',
  },
)

export const SkillInvocationSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The time this invocation was created.',
      }),
    ),
    enterprise: t.Optional(
      t.Intersect([
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '11446498',
                description: 'The unique identifier for this enterprise.',
              }),
            ),
            name: t.Optional(
              t.String({ example: 'Acme Inc.', description: 'The name of the enterprise' }),
            ),
            type: t.Optional(
              t.Literal('enterprise', { example: 'enterprise', description: '`enterprise`' }),
            ),
          },
          { title: 'Enterprise', description: 'A representation of a Box enterprise' },
        ),
        t.Unknown(),
      ]),
    ),
    event: t.Optional(t.Intersect([EventSchema, t.Unknown()])),
    id: t.Optional(
      t.String({
        example: 'fd1d2e53-35f5-41fb-9c25-4ba326daf2f9_341016304',
        description: 'Unique identifier for the invocation request.',
      }),
    ),
    skill: t.Optional(
      t.Intersect([
        t.Object(
          {
            api_key: t.Optional(
              t.String({
                example: 'hxel2s12wd2h9r8ne103c4gjbqefofih',
                description: 'The client ID of the application',
              }),
            ),
            id: t.Optional(
              t.String({
                example: '11446498',
                description: 'The unique identifier for this skill',
              }),
            ),
            name: t.Optional(
              t.String({ example: 'Hello World Skill', description: 'The name of the skill' }),
            ),
            type: t.Optional(t.Literal('skill', { example: 'skill', description: '`skill`' })),
          },
          { title: 'Skill', description: 'An object representing a skill' },
        ),
        t.Unknown(),
      ]),
    ),
    source: t.Optional(t.Intersect([t.Union([FileSchema, FolderSchema]), t.Unknown()])),
    status: t.Optional(
      t.Object(
        {
          additional_info: t.Optional(
            t.String({ example: 'Example', description: 'Additional status information.' }),
          ),
          error_code: t.Optional(
            t.String({ example: '400', description: 'Error code information, if error occurred.' }),
          ),
          message: t.Optional(t.String({ example: 'Example', description: 'Status information' })),
          state: t.Optional(
            t.UnionEnum(
              ['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure'],
              {
                example: 'invoked',
                description:
                  'The state of this event.\n\n* `invoked` - Triggered the skill with event details to start\n  applying skill on the file.\n* `processing` - Currently processing.\n* `success` - Completed processing with a success.\n* `transient_failure` - Encountered an issue which can be\n  retried.\n* `permanent_failure` -  Encountered a permanent issue and\n  retry would not help.',
                default: undefined,
              },
            ),
          ),
        },
        { description: 'The details status of this event.' },
      ),
    ),
    token: t.Optional(
      t.Object(
        {
          read: t.Optional(
            t.Object(
              {
                access_token: t.Optional(
                  t.String({
                    example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
                    description: 'The requested access token.',
                  }),
                ),
                expires_in: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    example: 3600,
                    description: 'The time in seconds in seconds by which this token will expire.',
                  }),
                ),
                restricted_to: t.Optional(
                  t.String({
                    example:
                      '[{"scope":"gcm"}, {"scope":"item_upload","object_id":933941692081,"object_type":"file"}, {"scope":"manage_skill_invocations"}]',
                    description:
                      'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                  }),
                ),
                token_type: t.Optional(
                  t.Literal('bearer', {
                    example: 'bearer',
                    description: 'The type of access token returned.',
                  }),
                ),
              },
              { description: 'The basics of an access token' },
            ),
          ),
          write: t.Optional(
            t.Object(
              {
                access_token: t.Optional(
                  t.String({
                    example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
                    description: 'The requested access token.',
                  }),
                ),
                expires_in: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    example: 3600,
                    description: 'The time in seconds in seconds by which this token will expire.',
                  }),
                ),
                restricted_to: t.Optional(
                  t.String({
                    example:
                      '[{"scope":"gcm"}, {"scope":"item_upload","object_id":933941692081,"object_type":"file"}, {"scope":"manage_skill_invocations"}]',
                    description:
                      'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                  }),
                ),
                token_type: t.Optional(
                  t.Literal('bearer', {
                    example: 'bearer',
                    description: 'The type of access token returned.',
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
    trigger: t.Optional(
      t.String({ example: 'FILE_CONTENT', description: 'Action that triggered the invocation' }),
    ),
    type: t.Optional(
      t.Literal('skill_invocation', {
        example: 'skill_invocation',
        description: '`skill_invocation`',
      }),
    ),
  },
  {
    title: 'Skill webhook payload',
    description: "The payload of a Box skill as sent to a skill's\n`invocation_url`.",
  },
)

export const StoragePolicyMiniSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this storage policy',
      }),
    ),
    type: t.Optional(
      t.Literal('storage_policy', { example: 'storage_policy', description: '`storage_policy`' }),
    ),
  },
  { title: 'Storage policy (Mini)', description: 'A mini description of a Storage Policy object' },
)

export const StoragePolicySchema = t.Intersect(
  [
    StoragePolicyMiniSchema,
    t.Object({
      name: t.Optional(
        t.String({ example: 'Montreal / Dublin', description: 'A descriptive name of the region' }),
      ),
    }),
  ],
  { title: 'Storage policy', description: 'The Storage Policy object describes the storage zone.' },
)

export const StoragePoliciesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(StoragePolicySchema)) }),
  ],
  { title: 'Storage policies', description: 'A list of storage policies.' },
)

export const StoragePolicyAssignmentSchema = t.Object(
  {
    assigned_to: t.Optional(
      t.Intersect([
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '11446498',
                description: 'The unique identifier for this object',
              }),
            ),
            type: t.Optional(
              t.String({ example: 'file', description: 'The type for this object' }),
            ),
          },
          { title: 'Reference', description: 'The bare basic reference for an object' },
        ),
        t.Unknown(),
      ]),
    ),
    storage_policy: t.Optional(t.Intersect([StoragePolicyMiniSchema, t.Unknown()])),
  },
  {
    title: 'Storage policy assignment',
    description: 'The assignment of a storage policy to a user or enterprise',
  },
)

export const StoragePolicyAssignmentsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(StoragePolicyAssignmentSchema)) }),
  ],
  { title: 'Storage policy assignments', description: 'A list of storage policy assignments.' },
)

export const TaskAssignmentSchema = t.Object(
  {
    assigned_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The date at which this task was assigned to the user.',
      }),
    ),
    assigned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    assigned_to: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    completed_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description:
          'The date at which this task assignment was\ncompleted. This will be `null` if the task is not completed yet.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this task assignment',
      }),
    ),
    item: t.Optional(t.Intersect([FileMiniSchema, t.Unknown()])),
    message: t.Optional(
      t.String({
        example: 'Please review',
        description:
          'A message that will is included with the task\nassignment. This is visible to the assigned user in the web and mobile\nUI.',
      }),
    ),
    reminded_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The date at which the assigned user was reminded of this task\nassignment.',
      }),
    ),
    resolution_state: t.Optional(
      t.UnionEnum(['completed', 'incomplete', 'approved', 'rejected'], {
        example: 'incomplete',
        description:
          'The current state of the assignment. The available states depend on\nthe `action` value of the task object.',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.Literal('task_assignment', {
        example: 'task_assignment',
        description: '`task_assignment`',
      }),
    ),
  },
  {
    title: 'Task assignment',
    description: 'A task assignment defines which task is assigned to which user to complete.',
  },
)

export const TaskAssignmentsSchema = t.Object(
  {
    entries: t.Optional(t.Array(TaskAssignmentSchema)),
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description: 'The total number of items in this collection.',
      }),
    ),
  },
  { title: 'Task assignments', description: 'A list of task assignments' },
)

export const TaskSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['review', 'complete'], {
        example: 'review',
        description: 'The type of task the task assignee will be prompted to\nperform.',
        default: undefined,
      }),
    ),
    completion_rule: t.Optional(
      t.UnionEnum(['all_assignees', 'any_assignee'], {
        example: 'all_assignees',
        description:
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the task object was created',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    due_at: t.Optional(
      t.Date({ example: '2012-12-12T10:53:43-08:00', description: 'When the task is due' }),
    ),
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this task' }),
    ),
    is_completed: t.Optional(
      t.Boolean({ example: true, description: 'Whether the task has been completed' }),
    ),
    item: t.Optional(t.Intersect([FileMiniSchema, t.Unknown()])),
    message: t.Optional(
      t.String({
        example: 'Legal review',
        description: 'A message that will be included with the task',
      }),
    ),
    task_assignment_collection: t.Optional(t.Intersect([TaskAssignmentsSchema, t.Unknown()])),
    type: t.Optional(t.Literal('task', { example: 'task', description: '`task`' })),
  },
  {
    title: 'Task',
    description:
      'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
  },
)

export const TasksSchema = t.Object(
  {
    entries: t.Optional(t.Array(TaskSchema)),
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5000,
        description:
          'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.',
      }),
    ),
  },
  { title: 'Tasks', description: 'A list of tasks' },
)

export const TermsOfServiceSchema = t.Intersect(
  [
    TermsOfServiceBaseSchema,
    t.Object({
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the legal item was created',
        }),
      ),
      enterprise: t.Optional(
        t.Intersect([
          t.Object(
            {
              id: t.Optional(
                t.String({
                  example: '11446498',
                  description: 'The unique identifier for this enterprise.',
                }),
              ),
              name: t.Optional(
                t.String({ example: 'Acme Inc.', description: 'The name of the enterprise' }),
              ),
              type: t.Optional(
                t.Literal('enterprise', { example: 'enterprise', description: '`enterprise`' }),
              ),
            },
            { title: 'Enterprise', description: 'A representation of a Box enterprise' },
          ),
          t.Unknown(),
        ]),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the legal item was modified.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['enabled', 'disabled'], {
          example: 'enabled',
          description: 'Whether these terms are enabled or not',
          default: undefined,
        }),
      ),
      text: t.Optional(
        t.String({
          example: 'By using this service, you agree to ...',
          description:
            'The text for your terms and conditions. This text could be\nempty if the `status` is set to `disabled`.',
        }),
      ),
      tos_type: t.Optional(
        t.UnionEnum(['managed', 'external'], {
          example: 'managed',
          description: 'Whether to apply these terms to managed users or external users',
          default: undefined,
        }),
      ),
    }),
  ],
  {
    title: 'Terms of service',
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  },
)

export const TermsOfServiceUserStatusSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the legal item was created',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this terms of service user status',
      }),
    ),
    is_accepted: t.Optional(
      t.Boolean({ example: true, description: 'If the user has accepted the terms of services' }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the legal item was modified.',
      }),
    ),
    tos: t.Optional(t.Intersect([TermsOfServiceBaseSchema, t.Unknown()])),
    type: t.Optional(
      t.Literal('terms_of_service_user_status', {
        example: 'terms_of_service_user_status',
        description: '`terms_of_service_user_status`',
      }),
    ),
    user: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
  },
  {
    title: 'Terms of service user status',
    description: 'The association between a Terms of Service and a user',
  },
)

export const TermsOfServiceUserStatusesSchema = t.Object(
  {
    entries: t.Optional(t.Array(TermsOfServiceUserStatusSchema)),
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'The total number of objects.',
      }),
    ),
  },
  {
    title: 'Terms of service user statuses',
    description: 'A list of terms of service user statuses',
  },
)

export const TermsOfServicesSchema = t.Object(
  {
    entries: t.Optional(t.Array(TermsOfServiceSchema)),
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'The total number of objects.',
      }),
    ),
  },
  { title: 'Terms of services', description: 'A list of terms of services' },
)

export const TrackingCodeSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'department',
        description:
          'The name of the tracking code, which must be preconfigured in\nthe Admin Console',
      }),
    ),
    type: t.Optional(
      t.Literal('tracking_code', { example: 'tracking_code', description: '`tracking_code`' }),
    ),
    value: t.Optional(
      t.String({ example: 'Sales', description: 'The value of the tracking code' }),
    ),
  },
  {
    title: 'Tracking code',
    description:
      'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
  },
)

export const TrashFileSchema = t.Object(
  {
    content_created_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        }),
        t.Null(),
      ]),
    ),
    content_modified_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Date({
      example: '2012-12-12T10:53:43-08:00',
      description: 'The date and time when the file was created on Box.',
    }),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    description: t.String({
      maxLength: 256,
      example: 'Contract for Q1 renewal',
      description: 'The optional description of this file',
    }),
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        }),
        t.Null(),
      ]),
    ),
    file_version: t.Optional(t.Intersect([FileVersionMiniSchema, t.Unknown()])),
    id: t.String({
      example: '123456789',
      description:
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
    }),
    item_status: t.UnionEnum(['active', 'trashed', 'deleted'], {
      example: 'trashed',
      description:
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      default: undefined,
    }),
    modified_at: t.Date({
      example: '2012-12-12T10:53:43-08:00',
      description: 'The date and time when the file was last updated on Box.',
    }),
    modified_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    name: t.Optional(t.String({ example: 'Contract.pdf', description: 'The name of the file' })),
    owned_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown(), t.Unknown()])),
    path_collection: t.Intersect([
      t.Object(
        {
          entries: t.Array(
            t.Object(
              {
                etag: t.Optional(
                  t.Union([
                    t.String({
                      example: null,
                      description: 'This field is null for the Trash folder',
                    }),
                    t.Null(),
                  ]),
                ),
                id: t.Optional(
                  t.String({
                    example: '123456789',
                    description: 'The unique identifier that represent a folder.',
                  }),
                ),
                name: t.Optional(
                  t.String({ example: 'Trash', description: 'The name of the Trash folder.' }),
                ),
                sequence_id: t.Optional(
                  t.Union([
                    t.String({
                      example: null,
                      description: 'This field is null for the Trash folder',
                    }),
                    t.Null(),
                  ]),
                ),
                type: t.Optional(
                  t.Literal('folder', { example: 'folder', description: '`folder`' }),
                ),
              },
              { description: 'The parent folder for this item' },
            ),
            { description: "Array of folders for this item's path collection" },
          ),
          total_count: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: 'The number of folders in this list.',
          }),
        },
        {
          title: 'Path collection (Trash)',
          description: 'A list of parent folders for an item in the trash.',
        },
      ),
      t.Unknown(),
      t.Unknown(),
    ]),
    purged_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The time at which this file is expected to be purged\nfrom the trash.',
        }),
        t.Null(),
      ]),
    ),
    sequence_id: t.String({
      example: '3',
      description:
        'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    }),
    sha1: t.String({
      example: '85136C79CBF9FE36BB9D05D0639C70C265C18D37',
      description:
        'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
    }),
    shared_link: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The shared link for this file. This will\nbe `null` if a file has been trashed, since the link will no longer\nbe active.',
        }),
        t.Null(),
      ]),
    ),
    size: t.Integer({
      maximum: 9007199254740991,
      example: 629644,
      description:
        'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
    }),
    trashed_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The time at which this file was put in the trash.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Literal('file', { example: 'file', description: '`file`' }),
  },
  { title: 'Trashed File', description: 'Represents a trashed file.' },
)

export const TrashFileRestoredSchema = t.Object(
  {
    content_created_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        }),
        t.Null(),
      ]),
    ),
    content_modified_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Date({
      example: '2012-12-12T10:53:43-08:00',
      description: 'The date and time when the file was created on Box.',
    }),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    description: t.String({
      maxLength: 256,
      example: 'Contract for Q1 renewal',
      description: 'The optional description of this file',
    }),
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        }),
        t.Null(),
      ]),
    ),
    file_version: t.Optional(t.Intersect([FileVersionMiniSchema, t.Unknown()])),
    id: t.String({
      example: '123456789',
      description:
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
    }),
    item_status: t.UnionEnum(['active', 'trashed', 'deleted'], {
      example: 'active',
      description:
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      default: undefined,
    }),
    modified_at: t.Date({
      example: '2012-12-12T10:53:43-08:00',
      description: 'The date and time when the file was last updated on Box.',
    }),
    modified_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    name: t.Optional(t.String({ example: 'Contract.pdf', description: 'The name of the file' })),
    owned_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown(), t.Unknown()])),
    path_collection: t.Intersect([
      t.Object(
        {
          entries: t.Array(FolderMiniSchema, { description: 'The parent folders for this item' }),
          total_count: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: 'The number of folders in this list.',
          }),
        },
        { title: 'Path collection', description: 'A list of parent folders for an item.' },
      ),
      t.Unknown(),
      t.Unknown(),
    ]),
    purged_at: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The time at which this file is expected to be purged\nfrom the trash  - becomes `null` after restore.',
        }),
        t.Null(),
      ]),
    ),
    sequence_id: t.String({
      example: '3',
      description:
        'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    }),
    sha1: t.String({
      example: '85136C79CBF9FE36BB9D05D0639C70C265C18D37',
      description:
        'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
    }),
    shared_link: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The shared link for this file. This will\nbe `null` if a file had been trashed, even though the original shared\nlink does become active again.',
        }),
        t.Null(),
      ]),
    ),
    size: t.Integer({
      maximum: 9007199254740991,
      example: 629644,
      description:
        'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
    }),
    trashed_at: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The time at which this file was put in the\ntrash - becomes `null` after restore.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Literal('file', { example: 'file', description: '`file`' }),
  },
  { title: 'Trashed File (Restored)', description: 'Represents a file restored from the trash.' },
)

export const TrashFolderSchema = t.Object(
  {
    content_created_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time at which this folder was originally\ncreated.',
        }),
        t.Null(),
      ]),
    ),
    content_modified_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time at which this folder was last updated.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        }),
        t.Null(),
      ]),
    ),
    created_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    description: t.String({
      maxLength: 256,
      example: 'Legal contracts for the new ACME deal',
      description: 'The optional description of this folder',
    }),
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        }),
        t.Null(),
      ]),
    ),
    folder_upload_email: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, since the upload will no longer\nwork.',
        }),
        t.Null(),
      ]),
    ),
    id: t.String({
      example: '123456789',
      description:
        'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
    }),
    item_status: t.UnionEnum(['active', 'trashed', 'deleted'], {
      example: 'trashed',
      description:
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      default: undefined,
    }),
    modified_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        }),
        t.Null(),
      ]),
    ),
    modified_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    name: t.String({ example: 'Contracts', description: 'The name of the folder.' }),
    owned_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown(), t.Unknown()])),
    path_collection: t.Intersect([
      t.Object(
        {
          entries: t.Array(
            t.Object(
              {
                etag: t.Optional(
                  t.Union([
                    t.String({
                      example: null,
                      description: 'This field is null for the Trash folder',
                    }),
                    t.Null(),
                  ]),
                ),
                id: t.Optional(
                  t.String({
                    example: '123456789',
                    description: 'The unique identifier that represent a folder.',
                  }),
                ),
                name: t.Optional(
                  t.String({ example: 'Trash', description: 'The name of the Trash folder.' }),
                ),
                sequence_id: t.Optional(
                  t.Union([
                    t.String({
                      example: null,
                      description: 'This field is null for the Trash folder',
                    }),
                    t.Null(),
                  ]),
                ),
                type: t.Optional(
                  t.Literal('folder', { example: 'folder', description: '`folder`' }),
                ),
              },
              { description: 'The parent folder for this item' },
            ),
            { description: "Array of folders for this item's path collection" },
          ),
          total_count: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: 'The number of folders in this list.',
          }),
        },
        {
          title: 'Path collection (Trash)',
          description: 'A list of parent folders for an item in the trash.',
        },
      ),
      t.Unknown(),
      t.Unknown(),
    ]),
    purged_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The time at which this folder is expected to be purged\nfrom the trash.',
        }),
        t.Null(),
      ]),
    ),
    sequence_id: t.Optional(
      t.String({
        example: '3',
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
      }),
    ),
    shared_link: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The shared link for this folder. This will\nbe `null` if a folder has been trashed, since the link will no longer\nbe active.',
        }),
        t.Null(),
      ]),
    ),
    size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 629644,
      description:
        'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
    }),
    trashed_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The time at which this folder was put in the trash.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Literal('folder', { example: 'folder', description: '`folder`' }),
  },
  { title: 'Trashed Folder', description: 'Represents a trashed folder.' },
)

export const TrashFolderRestoredSchema = t.Object(
  {
    content_created_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time at which this folder was originally\ncreated.',
        }),
        t.Null(),
      ]),
    ),
    content_modified_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time at which this folder was last updated.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        }),
        t.Null(),
      ]),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
    description: t.Optional(
      t.String({
        maxLength: 256,
        example: 'Legal contracts for the new ACME deal',
        description: 'The optional description of this folder',
      }),
    ),
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        }),
        t.Null(),
      ]),
    ),
    folder_upload_email: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, even though the original upload\nemail does become active again.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(
      t.String({
        example: '123456789',
        description:
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
      }),
    ),
    item_status: t.Optional(
      t.UnionEnum(['active', 'trashed', 'deleted'], {
        example: 'active',
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        default: undefined,
      }),
    ),
    modified_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        }),
        t.Null(),
      ]),
    ),
    modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
    name: t.Optional(t.String({ example: 'Contracts', description: 'The name of the folder.' })),
    owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
    parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown(), t.Unknown()])),
    path_collection: t.Optional(
      t.Intersect([
        t.Object(
          {
            entries: t.Array(FolderMiniSchema, { description: 'The parent folders for this item' }),
            total_count: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of folders in this list.',
            }),
          },
          { title: 'Path collection', description: 'A list of parent folders for an item.' },
        ),
        t.Unknown(),
        t.Unknown(),
      ]),
    ),
    purged_at: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The time at which this folder is expected to be purged\nfrom the trash  - becomes `null` after restore.',
        }),
        t.Null(),
      ]),
    ),
    sequence_id: t.Optional(
      t.String({
        example: '3',
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
      }),
    ),
    shared_link: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The shared link for this file. This will\nbe `null` if a folder had been trashed, even though the original shared\nlink does become active again.',
        }),
        t.Null(),
      ]),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 629644,
        description:
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
      }),
    ),
    trashed_at: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The time at which this folder was put in the\ntrash - becomes `null` after restore.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(t.Literal('folder', { example: 'folder', description: '`folder`' })),
  },
  {
    title: 'Trashed Folder (Restored)',
    description: 'Represents a folder restored from the trash.',
  },
)

export const TrashWebLinkSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When this file was created on Box’s servers.',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    description: t.Optional(
      t.String({
        example: 'Example page',
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
      }),
    ),
    etag: t.Optional(
      t.String({
        example: '1',
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
      }),
    ),
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this web link' }),
    ),
    item_status: t.Optional(
      t.UnionEnum(['active', 'trashed', 'deleted'], {
        example: 'trashed',
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
        default: undefined,
      }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When this file was last updated on the Box\nservers.',
      }),
    ),
    modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    name: t.Optional(t.String({ example: 'My Bookmark', description: 'The name of the web link' })),
    owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown()])),
    path_collection: t.Optional(
      t.Intersect([
        t.Object(
          {
            entries: t.Array(
              t.Object(
                {
                  etag: t.Optional(
                    t.Union([
                      t.String({
                        example: null,
                        description: 'This field is null for the Trash folder',
                      }),
                      t.Null(),
                    ]),
                  ),
                  id: t.Optional(
                    t.String({
                      example: '123456789',
                      description: 'The unique identifier that represent a folder.',
                    }),
                  ),
                  name: t.Optional(
                    t.String({ example: 'Trash', description: 'The name of the Trash folder.' }),
                  ),
                  sequence_id: t.Optional(
                    t.Union([
                      t.String({
                        example: null,
                        description: 'This field is null for the Trash folder',
                      }),
                      t.Null(),
                    ]),
                  ),
                  type: t.Optional(
                    t.Literal('folder', { example: 'folder', description: '`folder`' }),
                  ),
                },
                { description: 'The parent folder for this item' },
              ),
              { description: "Array of folders for this item's path collection" },
            ),
            total_count: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of folders in this list.',
            }),
          },
          {
            title: 'Path collection (Trash)',
            description: 'A list of parent folders for an item in the trash.',
          },
        ),
        t.Unknown(),
        t.Unknown(),
      ]),
    ),
    purged_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When this file will be permanently deleted.',
        }),
        t.Null(),
      ]),
    ),
    sequence_id: t.Optional(
      t.String({
        example: '3',
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
      }),
    ),
    shared_link: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The shared link for this bookmark. This will\nbe `null` if a bookmark has been trashed, since the link will no longer\nbe active.',
        }),
        t.Null(),
      ]),
    ),
    trashed_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When this file was last moved to the trash.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(t.Literal('web_link', { example: 'web_link', description: '`web_link`' })),
    url: t.Optional(
      t.String({
        example: 'https://www.example.com/example/1234',
        description: 'The URL this web link points to',
      }),
    ),
  },
  { title: 'Trashed Web Link', description: 'Represents a trashed web link.' },
)

export const TrashWebLinkRestoredSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When this file was created on Box’s servers.',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    description: t.Optional(
      t.String({
        example: 'Example page',
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
      }),
    ),
    etag: t.Optional(
      t.String({
        example: '1',
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
      }),
    ),
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this web link' }),
    ),
    item_status: t.Optional(
      t.UnionEnum(['active', 'trashed', 'deleted'], {
        example: 'trashed',
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
        default: undefined,
      }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When this file was last updated on the Box\nservers.',
      }),
    ),
    modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    name: t.Optional(t.String({ example: 'My Bookmark', description: 'The name of the web link' })),
    owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown()])),
    path_collection: t.Intersect([
      t.Object(
        {
          entries: t.Array(FolderMiniSchema, { description: 'The parent folders for this item' }),
          total_count: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: 'The number of folders in this list.',
          }),
        },
        { title: 'Path collection', description: 'A list of parent folders for an item.' },
      ),
      t.Unknown(),
      t.Unknown(),
    ]),
    purged_at: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The time at which this bookmark will be permanently\ndeleted - becomes `null` after restore.',
        }),
        t.Null(),
      ]),
    ),
    sequence_id: t.String({
      example: '3',
      description:
        'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    }),
    shared_link: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The shared link for this bookmark. This will\nbe `null` if a bookmark had been trashed, even though the original shared\nlink does become active again.',
        }),
        t.Null(),
      ]),
    ),
    trashed_at: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The time at which this bookmark was put in the\ntrash - becomes `null` after restore.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(t.Literal('web_link', { example: 'web_link', description: '`web_link`' })),
    url: t.Optional(
      t.String({
        example: 'https://www.example.com/example/1234',
        description: 'The URL this web link points to',
      }),
    ),
  },
  {
    title: 'Trashed Web Link (Restored)',
    description: 'Represents a web link restored from the trash.',
  },
)

export const UploadPartMiniSchema = t.Object(
  {
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 16777216,
        description:
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
      }),
    ),
    part_id: t.Optional(
      t.String({ example: '6F2D3486', description: 'The unique ID of the chunk.' }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3222784,
        description: 'The size of the chunk in bytes.',
      }),
    ),
  },
  {
    title: 'Upload part (Mini)',
    description: 'The basic representation of an upload\nsession chunk.',
  },
)

export const UploadPartSchema = t.Intersect(
  [
    UploadPartMiniSchema,
    t.Object({
      sha1: t.Optional(
        t.String({
          example: '134b65991ed521fcfe4724b7d814ab8ded5185dc',
          description: 'The SHA1 hash of the chunk.',
        }),
      ),
    }),
  ],
  { title: 'Upload part', description: 'The representation of an upload\nsession chunk.' },
)

export const UploadPartsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(t.String({ example: 'type', description: 'The field to order by' })),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending',
                    default: undefined,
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
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(UploadPartSchema)) }),
  ],
  { title: 'Upload parts', description: 'A list of uploaded chunks for an upload\nsession.' },
)

export const UploadSessionSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: 'F971964745A5CD0C001BBE4E58196BFD',
        description: 'The unique identifier for this session',
      }),
    ),
    num_parts_processed: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 455,
        description:
          'The number of parts that have been uploaded and processed\nby the server. This starts at `0`.\n\nWhen committing a file files, inspecting this property can\nprovide insight if all parts have been uploaded correctly.',
      }),
    ),
    part_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1024,
        description:
          'The  size in bytes that must be used for all parts of of the\nupload.\n\nOnly the last part is allowed to be of a smaller size.',
      }),
    ),
    session_endpoints: t.Optional(
      t.Intersect([
        t.Object(
          {
            abort: t.Optional(
              t.String({
                example:
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                description: 'The URL for used to abort the session.',
              }),
            ),
            commit: t.Optional(
              t.String({
                example:
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/commit',
                description: 'The URL used to commit the file',
              }),
            ),
            list_parts: t.Optional(
              t.String({
                example:
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/parts',
                description: 'The URL users to list all parts.',
              }),
            ),
            log_event: t.Optional(
              t.String({
                example:
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/log',
                description: 'The URL used to get the upload log from.',
              }),
            ),
            status: t.Optional(
              t.String({
                example:
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                description: 'The URL used to get the status of the upload.',
              }),
            ),
            upload_part: t.Optional(
              t.String({
                example:
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                description: 'The URL to upload parts to',
              }),
            ),
          },
          {
            title: 'Session endpoints',
            description: 'A list of endpoints for a chunked upload session.',
          },
        ),
        t.Unknown(),
      ]),
    ),
    session_expires_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The date and time when this session expires.',
      }),
    ),
    total_parts: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1000,
        description:
          'The total number of parts expected in this upload session,\nas determined by the file size and part size.',
      }),
    ),
    type: t.Optional(
      t.Literal('upload_session', { example: 'upload_session', description: '`upload_session`' }),
    ),
  },
  { title: 'Upload session', description: 'An upload session for chunk uploading a file.' },
)

export const UploadUrlSchema = t.Object(
  {
    upload_token: t.Optional(
      t.String({
        example: 'Pc3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQP',
        description: 'An optional access token to use to upload the file',
      }),
    ),
    upload_url: t.Optional(
      t.String({
        example: 'https://upload-las.app.box.com/api/2.0/files/content?upload_session_id=1234',
        description: 'A URL for an upload session that can be used to upload\nthe file.',
      }),
    ),
  },
  { title: 'Upload URL', description: 'The details for the upload session for the file.' },
)

export const UploadedPartSchema = t.Object(
  { part: t.Optional(UploadPartSchema) },
  {
    title: 'Uploaded part',
    description:
      'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
  },
)

export const UserFullSchema = t.Intersect(
  [
    UserSchema,
    t.Object({
      can_see_managed_users: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the user can see other enterprise users in their contact list',
        }),
      ),
      enterprise: t.Optional(
        t.Intersect([
          t.Object(
            {
              id: t.Optional(
                t.String({
                  example: '11446498',
                  description: 'The unique identifier for this enterprise.',
                }),
              ),
              name: t.Optional(
                t.String({ example: 'Acme Inc.', description: 'The name of the enterprise' }),
              ),
              type: t.Optional(
                t.Literal('enterprise', { example: 'enterprise', description: '`enterprise`' }),
              ),
            },
            { title: 'Enterprise', description: 'A representation of a Box enterprise' },
          ),
          t.Unknown(),
        ]),
      ),
      external_app_user_id: t.Optional(
        t.String({
          example: 'my-user-1234',
          description:
            'An external identifier for an app user, which can be used to look up\nthe user. This can be used to tie user IDs from external identity\nproviders to Box users.',
        }),
      ),
      hostname: t.Optional(
        t.String({
          example: 'https://example.app.box.com/',
          description:
            'The root (protocol, subdomain, domain) of any links that need to be\ngenerated for the user',
        }),
      ),
      is_exempt_from_device_limits: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether to exempt the user from Enterprise device limits',
        }),
      ),
      is_exempt_from_login_verification: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the user must use two-factor authentication',
        }),
      ),
      is_external_collab_restricted: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Whether the user is allowed to collaborate with users outside their\nenterprise',
        }),
      ),
      is_platform_access_only: t.Optional(
        t.Boolean({ example: true, description: 'Whether the user is an App User' }),
      ),
      is_sync_enabled: t.Optional(
        t.Boolean({ example: true, description: 'Whether the user can use Box Sync' }),
      ),
      my_tags: t.Optional(
        t.Array(t.String(), {
          example: ['important'],
          description:
            'Tags for all files and folders owned by the user. Values returned\nwill only contain tags that were set by the requester.',
        }),
      ),
      role: t.Optional(
        t.UnionEnum(['admin', 'coadmin', 'user'], {
          example: 'admin',
          description: 'The user’s enterprise role',
          default: undefined,
        }),
      ),
      tracking_codes: t.Optional(
        t.Array(TrackingCodeSchema, {
          description:
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise\nbefore it can be used.',
        }),
      ),
    }),
  ],
  {
    title: 'User (Full)',
    description: 'A full representation of a user, as can be returned from any\nuser API endpoint.',
  },
)

export const UserAvatarSchema = t.Object(
  {
    pic_urls: t.Optional(
      t.Object(
        {
          large: t.Optional(
            t.String({
              example:
                'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks pac3kv01!lipGQlQQOtCTCoB6zCOArUjVWLFJtLr5tn6aOZMCybhRx0NNuFQbVI36nw jtEk5YjUUz1KVdVuvU2yDhu_ftK_bvxeKP1Ffrx9vKGVvJ-UJc1z32p6n2CmFzzpc gSoX4pnPhFgydAL-u9jDspXUGElr-htDG_HPMiE9DZjqDueOxXHy8xe22wbaPAheC ao1emv8r_fmufaUgSndeMYmyZj-KqOYsLBrBNgdeiK5tZmPOQggAEUmyQPkrd8W92TQ6sSlIp0r',
              description: 'The location of a large-sized avatar.',
            }),
          ),
          preview: t.Optional(
            t.String({
              example:
                'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!8UcNPweOOAWj2DtHk_dCQB4wJpzyPkl7mT5nHj5ZdjY92ejYCBBZc95--403b29CW k-8hSo_uBjh5h9QG42Ihu-cOZ-816sej1kof3SOm5gjn7qjMAx89cHjUaNK-6XasRqSNboenjZ 04laZuV9vSH12BZGAYycIZvvQ5R66Go8xG5GTMARf2nBU84c4H_SL5iws-HeBS4oQJWOJh6FBl sSJDSTI74LGXqeZb3EY_As34VFC95F10uozoTOSubZmPYylPlaKXoKWk2f9wYQso1ZTN7sh-Gc 9Kp43zMLhArIWhok0Im6FlRAuWOQ03KYgL-k4L5EZp4Gw6B7uqVRwcBbsTwMIorWq1g',
              description: 'The location of the avatar preview.',
            }),
          ),
          small: t.Optional(
            t.String({
              example:
                'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!7B6R5cZLmurEV_xB-KkycPk8Oi7oENUX2O_qUtIuO4342CG IldyCto9hqiQP7uxqYU5V2w63Ft4ln4UVVLDtDZu903OqzkflY2O-Lq00 ubA29xU-RJ6b_KzJEWRYgUhX1zEl3dzWo12g8eWRE2rStf123DF7AYahNqM 1BmLmviL_nODc7SDQHedTXPAjxURUAra5BvtLe7B05AizbNXdPlCNp-LNh _S-eZ_RjDXcGO-MkRWd_3BOMHnvjf450t5BfKoJ15WhEfiMlfXH1tmouHXrsC 66cT6-pzF9E40Iir_zThqSlrFxzP_xcmXzHapr_k-0E2qr2TXp4iC396TSlEw',
              description: 'The location of a small-sized avatar.',
            }),
          ),
        },
        { description: 'Represents an object with user avatar URLs.' },
      ),
    ),
  },
  {
    title: 'User avatar',
    description: 'A resource holding URLs to the\navatar uploaded to a Box application.',
  },
)

export const UsersSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(t.String({ example: 'type', description: 'The field to order by' })),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending',
                    default: undefined,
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
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(UserSchema)) }),
  ],
  { title: 'Users', description: 'A list of users.' },
)

export const WatermarkSchema = t.Object(
  {
    watermark: t.Optional(
      t.Object({
        created_at: t.Optional(
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When this watermark was created',
          }),
        ),
        modified_at: t.Optional(
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When this task was modified',
          }),
        ),
      }),
    ),
  },
  {
    title: 'Watermark',
    description:
      "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content",
  },
)

export const WebhookMiniSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this webhook.' }),
    ),
    target: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: '1231232',
              description: 'The ID of the item to trigger a webhook',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(['file', 'folder'], {
              example: 'file',
              description: 'The type of item to trigger a webhook',
              default: undefined,
            }),
          ),
        },
        { description: 'The item that will trigger the webhook' },
      ),
    ),
    type: t.Optional(t.Literal('webhook', { example: 'webhook', description: '`webhook`' })),
  },
  { title: 'Webhook (Mini)', description: 'Represents a configured webhook.' },
)

export const WebhookSchema = t.Intersect(
  [
    WebhookMiniSchema,
    t.Object({
      address: t.Optional(
        t.String({
          example: 'https://example.com/webhooks',
          description: 'The URL that is notified by this webhook',
        }),
      ),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'A timestamp identifying the time that\nthe webhook was created.',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      triggers: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'FILE.UPLOADED',
              'FILE.PREVIEWED',
              'FILE.DOWNLOADED',
              'FILE.TRASHED',
              'FILE.DELETED',
              'FILE.RESTORED',
              'FILE.COPIED',
              'FILE.MOVED',
              'FILE.LOCKED',
              'FILE.UNLOCKED',
              'FILE.RENAMED',
              'COMMENT.CREATED',
              'COMMENT.UPDATED',
              'COMMENT.DELETED',
              'TASK_ASSIGNMENT.CREATED',
              'TASK_ASSIGNMENT.UPDATED',
              'METADATA_INSTANCE.CREATED',
              'METADATA_INSTANCE.UPDATED',
              'METADATA_INSTANCE.DELETED',
              'FOLDER.CREATED',
              'FOLDER.RENAMED',
              'FOLDER.DOWNLOADED',
              'FOLDER.RESTORED',
              'FOLDER.DELETED',
              'FOLDER.COPIED',
              'FOLDER.MOVED',
              'FOLDER.TRASHED',
              'WEBHOOK.DELETED',
              'COLLABORATION.CREATED',
              'COLLABORATION.ACCEPTED',
              'COLLABORATION.REJECTED',
              'COLLABORATION.REMOVED',
              'COLLABORATION.UPDATED',
              'SHARED_LINK.DELETED',
              'SHARED_LINK.CREATED',
              'SHARED_LINK.UPDATED',
              'SIGN_REQUEST.COMPLETED',
              'SIGN_REQUEST.DECLINED',
              'SIGN_REQUEST.EXPIRED',
            ],
            {
              example: 'FILE.UPLOADED',
              title: 'Webhook Trigger',
              description: 'The event name that triggered this webhook',
              default: undefined,
            },
          ),
          {
            example: ['FILE.UPLOADED'],
            description: 'An array of event names that this webhook is\nto be triggered for',
          },
        ),
      ),
    }),
  ],
  { title: 'Webhook', description: 'Represents a configured webhook.' },
)

export const WebhookInvocationSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'A timestamp identifying the time that\nthe webhook event was triggered.',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this webhook invocation',
      }),
    ),
    source: t.Optional(t.Intersect([t.Union([FileSchema, FolderSchema]), t.Unknown()])),
    trigger: t.Optional(
      t.UnionEnum(
        [
          'FILE.UPLOADED',
          'FILE.PREVIEWED',
          'FILE.DOWNLOADED',
          'FILE.TRASHED',
          'FILE.DELETED',
          'FILE.RESTORED',
          'FILE.COPIED',
          'FILE.MOVED',
          'FILE.LOCKED',
          'FILE.UNLOCKED',
          'FILE.RENAMED',
          'COMMENT.CREATED',
          'COMMENT.UPDATED',
          'COMMENT.DELETED',
          'TASK_ASSIGNMENT.CREATED',
          'TASK_ASSIGNMENT.UPDATED',
          'METADATA_INSTANCE.CREATED',
          'METADATA_INSTANCE.UPDATED',
          'METADATA_INSTANCE.DELETED',
          'FOLDER.CREATED',
          'FOLDER.RENAMED',
          'FOLDER.DOWNLOADED',
          'FOLDER.RESTORED',
          'FOLDER.DELETED',
          'FOLDER.COPIED',
          'FOLDER.MOVED',
          'FOLDER.TRASHED',
          'WEBHOOK.DELETED',
          'COLLABORATION.CREATED',
          'COLLABORATION.ACCEPTED',
          'COLLABORATION.REJECTED',
          'COLLABORATION.REMOVED',
          'COLLABORATION.UPDATED',
          'SHARED_LINK.DELETED',
          'SHARED_LINK.CREATED',
          'SHARED_LINK.UPDATED',
          'SIGN_REQUEST.COMPLETED',
          'SIGN_REQUEST.DECLINED',
          'SIGN_REQUEST.EXPIRED',
        ],
        {
          example: 'FILE.UPLOADED',
          title: 'Webhook Trigger',
          description: 'The event name that triggered this webhook',
          default: undefined,
        },
      ),
    ),
    type: t.Optional(
      t.Literal('webhook_event', { example: 'webhook_event', description: '`webhook_event`' }),
    ),
    webhook: t.Optional(t.Intersect([WebhookSchema, t.Unknown()])),
  },
  {
    title: 'Webhook (V2) payload',
    description: 'The event that is sent to a webhook address when an event happens.',
  },
)

export const WebhooksSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(WebhookMiniSchema)) }),
  ],
  { title: 'Webhooks', description: 'A list of webhooks.' },
)

export const WorkflowMiniSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'This workflow sets off a new hire approval flow',
        description: 'The description for a workflow.',
      }),
    ),
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for the workflow' }),
    ),
    is_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Specifies if this workflow is enabled' }),
    ),
    name: t.Optional(
      t.String({ example: 'New Hire Workflow', description: 'The name of the workflow' }),
    ),
    type: t.Optional(t.Literal('workflow', { example: 'workflow', description: '`workflow`' })),
  },
  {
    title: 'Workflow (Mini)',
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export const WorkflowSchema = t.Intersect(
  [
    WorkflowMiniSchema,
    t.Object({
      flows: t.Optional(
        t.Array(
          t.Object(
            {
              created_at: t.Optional(
                t.Date({
                  example: '2012-12-12T10:53:43-08:00',
                  description: 'When this flow was created',
                }),
              ),
              created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
              id: t.Optional(
                t.String({ example: '12345', description: 'The identifier of the flow' }),
              ),
              outcomes: t.Optional(
                t.Intersect([
                  t.Array(
                    t.Object(
                      {
                        action_type: t.Optional(
                          t.UnionEnum(
                            [
                              'add_metadata',
                              'assign_task',
                              'copy_file',
                              'copy_folder',
                              'create_folder',
                              'delete_file',
                              'delete_folder',
                              'lock_file',
                              'move_file',
                              'move_folder',
                              'remove_watermark_file',
                              'rename_folder',
                              'restore_folder',
                              'share_file',
                              'share_folder',
                              'unlock_file',
                              'upload_file',
                              'wait_for_task',
                              'watermark_file',
                              'go_back_to_step',
                              'apply_file_classification',
                              'apply_folder_classification',
                              'send_notification',
                            ],
                            {
                              example: 'assign_task',
                              title: 'Action Type',
                              description: 'The type of outcome',
                              default: undefined,
                            },
                          ),
                        ),
                        id: t.Optional(
                          t.String({
                            example: '12345',
                            description: 'The identifier of the outcome',
                          }),
                        ),
                        if_rejected: t.Optional(
                          t.Array(
                            t.Object({
                              action_type: t.Optional(
                                t.UnionEnum(
                                  [
                                    'add_metadata',
                                    'assign_task',
                                    'copy_file',
                                    'copy_folder',
                                    'create_folder',
                                    'delete_file',
                                    'delete_folder',
                                    'lock_file',
                                    'move_file',
                                    'move_folder',
                                    'remove_watermark_file',
                                    'rename_folder',
                                    'restore_folder',
                                    'share_file',
                                    'share_folder',
                                    'unlock_file',
                                    'upload_file',
                                    'wait_for_task',
                                    'watermark_file',
                                    'go_back_to_step',
                                    'apply_file_classification',
                                    'apply_folder_classification',
                                    'send_notification',
                                  ],
                                  {
                                    example: 'assign_task',
                                    title: 'Action Type',
                                    description: 'The type of outcome',
                                    default: undefined,
                                  },
                                ),
                              ),
                              id: t.Optional(
                                t.String({
                                  example: '12345',
                                  description: 'The identifier of the outcome',
                                }),
                              ),
                              name: t.Optional(
                                t.String({
                                  example: 'Approval Rejection Outcome',
                                  description: 'The name of the outcome',
                                }),
                              ),
                              type: t.Optional(
                                t.Literal('outcome', {
                                  example: 'outcome',
                                  description: 'The outcomes resource type',
                                }),
                              ),
                            }),
                            {
                              description:
                                'If `action_type` is `assign_task` and the task is rejected, returns a\nlist of outcomes to complete',
                            },
                          ),
                        ),
                        name: t.Optional(
                          t.String({
                            example: 'Task Approval Outcome',
                            description: 'The name of the outcome',
                          }),
                        ),
                        type: t.Optional(
                          t.Literal('outcome', {
                            example: 'outcome',
                            description: 'The outcomes resource type',
                          }),
                        ),
                      },
                      {
                        description:
                          'List of outcomes to perform once the conditions of trigger are met.',
                      },
                    ),
                  ),
                  t.Unknown(),
                ]),
              ),
              trigger: t.Optional(
                t.Intersect([
                  t.Object({
                    scope: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            object: t.Optional(
                              t.Object(
                                {
                                  id: t.Optional(
                                    t.String({
                                      example: '12345',
                                      description: 'The id of the object',
                                    }),
                                  ),
                                  type: t.Optional(
                                    t.Literal('folder', {
                                      example: 'folder',
                                      description: 'The type of the object',
                                    }),
                                  ),
                                },
                                { description: 'The object the `ref` points to' },
                              ),
                            ),
                            ref: t.Optional(
                              t.String({
                                example: '/event/source/parameters/folder',
                                description: 'Indicates the path of the condition value to check',
                              }),
                            ),
                            type: t.Optional(
                              t.Literal('trigger_scope', {
                                example: 'trigger_scope',
                                description: "The trigger scope's resource type",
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
                    trigger_type: t.Optional(
                      t.Literal('WORKFLOW_MANUAL_START', {
                        example: 'WORKFLOW_MANUAL_START',
                        description: 'The type of trigger selected for this flow',
                      }),
                    ),
                    type: t.Optional(
                      t.Literal('trigger', {
                        example: 'trigger',
                        description: "The trigger's resource type",
                      }),
                    ),
                  }),
                  t.Unknown(),
                ]),
              ),
              type: t.Optional(
                t.Literal('flow', { example: 'flow', description: "The flow's resource type" }),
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
    title: 'Workflow',
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYour application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export const WorkflowFullSchema = t.Intersect(
  [
    WorkflowSchema,
    t.Object({
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time when the workflow was created on Box',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time when the workflow was last updated on Box',
        }),
      ),
      modified_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
    }),
  ],
  {
    title: 'Workflow (Full)',
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export const WorkflowsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3000,
            description: 'The marker for the start of the next page of results.',
          }),
        ),
        prev_marker: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description: 'The marker for the start of the previous page of results.',
          }),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination' },
    ),
    t.Object({ entries: t.Optional(t.Array(WorkflowSchema)) }),
  ],
  {
    title: 'Workflows',
    description:
      'A list of workflows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export const ZipDownloadSchema = t.Object(
  {
    download_url: t.Optional(
      t.String({
        example:
          'https://dl.boxcloud.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/content',
        description:
          "The URL that can be used to download the `zip` archive. A `Get` request to\nthis URL will start streaming the items requested. By default, this URL\nis only valid for a few seconds, until the `expires_at` time, unless a\ndownload is started after which it is valid for the duration of the\ndownload.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
      }),
    ),
    expires_at: t.Optional(
      t.Date({
        example: '2019-08-29T23:59:00-07:00',
        description:
          'The time and date when this archive will expire. After this time the\n`status_url` and `download_url` will return an error.\n\nBy default, these URLs are only valid for a few seconds, unless a download\nis started after which the `download_url` is valid for the duration of the\ndownload, and the `status_url` is valid for 12 hours from the start of the\ndownload.',
      }),
    ),
    name_conflicts: t.Optional(
      t.Array(
        t.Array(
          t.Object(
            {
              download_name: t.Optional(
                t.String({
                  example: '3aa6a7.pdf',
                  description:
                    'The new name of this item as it will appear in the\ndownloaded `zip` archive.',
                }),
              ),
              id: t.Optional(
                t.String({ example: '12345', description: 'The identifier of the item' }),
              ),
              original_name: t.Optional(
                t.String({ example: 'Report.pdf', description: 'The original name of this item' }),
              ),
              type: t.Optional(
                t.UnionEnum(['file', 'folder'], {
                  example: 'file',
                  description: 'The type of this item',
                  default: undefined,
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
    status_url: t.Optional(
      t.String({
        example:
          'https://api.box.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/status',
        description:
          "The URL that can be used to get the status of the `zip` archive being\ndownloaded. A `Get` request to this URL will return the number of files\nin the archive as well as the number of items already downloaded or\nskipped. By default, this URL is only valid for a few seconds, until the\n`expires_at` time, unless a download is started after which the URL is\nvalid for 12 hours from the start of the download.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
      }),
    ),
  },
  {
    example: {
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
    title: 'Zip download',
    description:
      'Represents a successful request to create a `zip` archive of a list of files\nand folders.',
  },
)

export const ZipDownloadRequestSchema = t.Object(
  {
    download_file_name: t.Optional(
      t.String({
        example: 'January Financials',
        description:
          'The optional name of the `zip` archive. This name will be appended by the\n`.zip` file extension, for example `January Financials.zip`.',
      }),
    ),
    items: t.Array(
      t.Object(
        {
          id: t.String({
            example: '12345',
            description:
              'The identifier of the item to add to the archive. When this item is\na folder then this can not be the root folder with ID `0`.',
          }),
          type: t.UnionEnum(['file', 'folder.'], {
            example: 'file',
            description: 'The type of the item to add to the archive.',
            default: undefined,
          }),
        },
        { description: 'An item to add to the `zip` archive. This can be a file or a folder.' },
      ),
      {
        description: 'A list of items to add to the `zip` archive. These can\nbe folders or files.',
      },
    ),
  },
  {
    title: 'Create a `zip` archive',
    description: 'A request to create a `zip` archive to download',
  },
)

export const ZipDownloadStatusSchema = t.Object(
  {
    downloaded_file_count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 10,
        description: 'The number of files that have already been downloaded.',
      }),
    ),
    skipped_file_count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 5,
        description:
          'The number of files that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
      }),
    ),
    skipped_folder_count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 5,
        description:
          'The number of folders that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['in_progress', 'failed', 'success'], {
        example: 'success',
        description: 'The state of the archive being downloaded.',
        default: 'in_progress',
      }),
    ),
    total_file_count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10000,
        example: 20,
        description: 'The total number of files in the archive.',
      }),
    ),
  },
  { title: 'Zip download status', description: 'The status of a `zip` archive being downloaded.' },
)
