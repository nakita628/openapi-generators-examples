import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FileBaseSchema = type({
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
  ),
  id: type('string').describe(
    'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
  ),
  type: type("'file'").describe('`file`'),
}).describe(
  'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
)

export type FileBase = typeof FileBaseSchema.infer

export const FileVersionBaseSchema = type({
  id: type('string').describe('The unique identifier that represent a file version.'),
  type: type("'file_version'").describe('`file_version`'),
}).describe(
  'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
)

export type FileVersionBase = typeof FileVersionBaseSchema.infer

export const FileVersionMiniSchema = type(FileVersionBaseSchema)
  .and(type({ 'sha1?': type('string').describe('The SHA1 hash of this version of the file.') }))
  .describe('A mini representation of a file version, used when\nnested within another resource.')

export type FileVersionMini = typeof FileVersionMiniSchema.infer

export const FileMiniSchema = type(FileBaseSchema)
  .and(
    type({
      'file_version?': type(FileVersionMiniSchema).and(
        type('unknown').describe('The information about the current version of the file.'),
      ),
      'name?': type('string').describe('The name of the file'),
      'sequence_id?': type(
        type('string').describe(
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        ),
      ).and('unknown'),
      'sha1?': type('string').describe(
        'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
      ),
    }),
  )
  .describe('A mini representation of a file, used when\nnested under another resource.')

export type FileMini = typeof FileMiniSchema.infer

export const FileScopeSchema = type({
  'object?': type(FileMiniSchema).and(
    type('unknown').describe('The file for which the file can be accessed'),
  ),
  'scope?': type(
    "'annotation_edit' | 'annotation_view_all' | 'annotation_view_self' | 'base_explorer' | 'base_picker' | 'base_preview' | 'base_upload' | 'item_delete' | 'item_download' | 'item_preview' | 'item_rename' | 'item_share'",
  ).describe('The file scopes for the file access'),
}).describe('A relation between a file and the scopes for which the file can be accessed')

export type FileScope = typeof FileScopeSchema.infer

export const AccessTokenSchema = type({
  'access_token?': type('string').describe('The requested access token.'),
  'expires_in?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time in seconds in seconds by which this token will expire.'),
  'issued_token_type?': type("'urn:ietf:params:oauth:token-type:access_token'").describe(
    'The type of downscoped access token returned. This is only\nreturned if an access token has been downscoped.',
  ),
  'refresh_token?': type('string').describe(
    'The refresh token for this access token, which can be used\nto request a new access token when the current one expires.',
  ),
  'restricted_to?': type(FileScopeSchema)
    .array()
    .describe(
      'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
    ),
  'token_type?': type("'bearer'").describe('The type of access token returned.'),
}).describe('A token that can be used to make authenticated API calls.')

export type AccessToken = typeof AccessTokenSchema.infer

export const ClassificationSchema = type({
  '$canEdit?': type('boolean').describe('Whether an end user can change the classification.'),
  '$parent?': type('string').describe(
    'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
  ),
  '$scope?': type('string').describe(
    'The scope of the enterprise that this classification has been\napplied for.\n\nThis will be in the format `enterprise_{enterprise_id}`.',
  ),
  '$template?': type("'securityClassification-6VMVochwUWo'").describe(
    '`securityClassification-6VMVochwUWo`',
  ),
  '$type?': type('string').describe(
    'The unique ID of this classification instance. This will be include\nthe name of the classification template and a unique ID.',
  ),
  '$typeVersion?': type('number').describe(
    'The version of the metadata template. This version starts at 0 and\nincreases every time the template is updated. This is mostly for internal\nuse.',
  ),
  '$version?': type('number.integer').describe(
    'The version of the metadata instance. This version starts at 0 and\nincreases every time a classification is updated.',
  ),
  'Box__Security__Classification__Key?': type('string').describe(
    'The name of the classification applied to the item.',
  ),
}).describe(
  'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
)

export type Classification = typeof ClassificationSchema.infer

export const ClassificationTemplateSchema = type({
  'copyInstanceOnItemCopy?': type('boolean').describe(
    'Classifications are always copied along when the file or folder is\ncopied.',
  ),
  'displayName?': type("'Classification'").describe(
    'The name of this template as shown in web and mobile interfaces.',
  ),
  'fields?': type(
    type(
      type({
        'displayName?': type("'Classification'").describe('`Classification`'),
        'hidden?': type('boolean').describe(
          'Classifications are always visible to web and mobile users.',
        ),
        'id?': type('string').describe('The unique ID of the field.'),
        'key?': type("'Box__Security__Classification__Key'").describe(
          '`Box__Security__Classification__Key`',
        ),
        'options?': type(
          type(
            type({
              'id?': type('string').describe('The unique ID of this classification.'),
              'key?': type('string').describe('The display name and key for this classification.'),
              'staticConfig?': type({
                'classification?': type({
                  'classificationDefinition?': type('string').describe(
                    'A longer description of the classification.',
                  ),
                  'colorID?': type('number').describe(
                    'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                  ),
                }).describe(
                  'Additional information about the classification.\n\nThis is not an exclusive list of properties, and\nmore object fields might be returned. These fields\nare used for internal Box Shield and Box Governance\npurposes and no additional value must be derived from\nthese fields.',
                ),
              }).describe('Additional information about the classification.'),
            }).describe('A single classification available in this enterprise.'),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe('A list of classifications available in this enterprise.'),
        'type?': type("'enum'").describe('`enum`'),
      }).describe('The metadata template field that represents the available\nclassifications.'),
    ).array(),
  )
    .and(type('unknown[] == 1'))
    .describe(
      'A list of fields for this classification template. This includes\nonly one field, the `Box__Security__Classification__Key`, which defines\nthe different classifications available in this enterprise.',
    ),
  'hidden?': type('boolean').describe(
    'This template is always available in web and mobile interfaces.',
  ),
  'id?': type('string').describe('The ID of the classification template.'),
  'scope?': type('string').describe(
    'The scope of the classification template. This is in the format\n`enterprise_{id}` where the `id` is the enterprise ID.',
  ),
  'templateKey?': type("'securityClassification-6VMVochwUWo'").describe(
    '`securityClassification-6VMVochwUWo`',
  ),
  type: type("'metadata_template'").describe('`metadata_template`'),
}).describe(
  'A metadata template that holds the security classifications\ndefined by an enterprise.',
)

export type ClassificationTemplate = typeof ClassificationTemplateSchema.infer

export const ClientErrorSchema = type({
  'code?': type
    .enumerated(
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
    )
    .describe('A Box-specific error code'),
  'context_info?': type({
    'message?': type('string').describe('More details on the error.'),
  }).describe(
    'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
  ),
  'help_url?': type('string').describe(
    'A URL that links to more information about why this error occurred.',
  ),
  'message?': type('string').describe('A short message describing the error.'),
  'request_id?': type('string').describe(
    'A unique identifier for this response, which can be used\nwhen contacting Box support.',
  ),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status of the response.',
  ),
  'type?': type("'error'").describe('`error`'),
}).describe('A generic error')

export type ClientError = typeof ClientErrorSchema.infer

export const TermsOfServiceBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this terms of service.'),
  'type?': type("'terms_of_service'").describe('`terms_of_service`'),
}).describe('The root-level record that is supposed to represent a\nsingle Terms of Service.')

export type TermsOfServiceBase = typeof TermsOfServiceBaseSchema.infer

export const UserBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this user'),
  type: type("'user'").describe('`user`'),
}).describe('A mini representation of a user, used when\nnested within another resource.')

export type UserBase = typeof UserBaseSchema.infer

export const UserMiniSchema = type(UserBaseSchema)
  .and(
    type({
      'login?': type('string.email').describe('The primary email address of this user'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The display name of this user'),
    }),
  )
  .describe(
    'A mini representation of a user, as can be returned when nested within other\nresources.',
  )

export type UserMini = typeof UserMiniSchema.infer

export const FolderBaseSchema = type({
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
  ),
  id: type('string').describe(
    'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
  ),
  type: type("'folder'").describe('`folder`'),
}).describe(
  'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
)

export type FolderBase = typeof FolderBaseSchema.infer

export const FolderMiniSchema = type(FolderBaseSchema)
  .and(
    type({
      'name?': type('string').describe('The name of the folder.'),
      'sequence_id?': type(
        type('string').describe(
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        ),
      ).and('unknown'),
    }),
  )
  .describe('A mini representation of a file version, used when\nnested under another resource.')

export type FolderMini = typeof FolderMiniSchema.infer

export const FileSchema = type(FileMiniSchema)
  .and(
    type({
      'content_created_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        ),
      'content_modified_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the file was created on Box.'),
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who created this file'),
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The optional description of this file'),
      'item_status?': type("'active' | 'trashed' | 'deleted'").describe(
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      ),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the file was last updated on Box.'),
      'modified_by?': type(
        type(UserMiniSchema).and(type('unknown').describe('The user who last modified this file')),
      ).and('unknown'),
      'owned_by?': type(
        type(UserMiniSchema).and(type('unknown').describe('The user who owns this file')),
      ).and('unknown'),
      'parent?': type(
        type(FolderMiniSchema).and(
          type('unknown').describe('The folder that this file is located within.'),
        ),
      ).or('null'),
      'path_collection?': type(
        type(
          type({
            entries: type(FolderMiniSchema).array().describe('The parent folders for this item'),
            total_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of folders in this list.'),
          }).describe('A list of parent folders for an item.'),
        ).and(
          type('unknown').describe(
            'The tree of folders that this file is contained in,\nstarting at the root.',
          ),
        ),
      ).and('unknown'),
      'purged_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time at which this file is expected to be purged\nfrom the trash.'),
      'shared_link?': type(
        type(
          type({
            'access?': type("'open' | 'company' | 'collaborators'").describe(
              'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
            ),
            download_count: type('number.integer').describe(
              'The number of times this item has been downloaded.',
            ),
            'download_url?': type('string.url | null').describe(
              'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
            ),
            effective_access: type("'open' | 'company' | 'collaborators'").describe(
              'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
            ),
            effective_permission: type(
              "'can_edit' | 'can_download' | 'can_preview' | 'no_access'",
            ).describe(
              'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
            ),
            is_password_enabled: type('boolean').describe(
              'Defines if the shared link requires a password to access the item.',
            ),
            'permissions?': type({
              can_download: type('boolean').describe(
                'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
              ),
              can_edit: type('boolean').describe(
                'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
              ),
              can_preview: type('boolean').describe(
                'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
              ),
            }).describe(
              'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
            ),
            preview_count: type('number.integer').describe(
              'The number of times this item has been previewed.',
            ),
            'unshared_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
              ),
            url: type('string.url').describe(
              "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
            ),
            'vanity_name?': type('string | null').describe(
              'The custom name of a shared link, as used in the `vanity_url` field.',
            ),
            'vanity_url?': type('string.url | null').describe(
              'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
            ),
            accessed: 'unknown',
          }).describe(
            'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
          ),
        ).and(
          type('unknown').describe(
            'The shared link for this file. This will be\n`null` if no shared link has been created for this\nfile.',
          ),
        ),
      ).or('null'),
      'size?': type('number.integer').describe(
        'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
      ),
      'trashed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time at which this file was put in the trash.'),
    }),
  )
  .describe(
    'A standard representation of a file, as returned from any\nfile API endpoints by default',
  )

export type File = typeof FileSchema.infer

export const WebLinkBaseSchema = type({
  'etag?': type('string').describe(
    'The entity tag of this web link. Used with `If-Match`\nheaders.',
  ),
  id: type('string').describe('The unique identifier for this web link'),
  type: type("'web_link'").describe('`web_link`'),
}).describe(
  'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
)

export type WebLinkBase = typeof WebLinkBaseSchema.infer

export const WebLinkMiniSchema = type(WebLinkBaseSchema)
  .and(
    type({
      'name?': type('string').describe('The name of the web link'),
      'sequence_id?': type(
        type('string').describe(
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        ),
      ).and('unknown'),
      'url?': type('string').describe('The URL this web link points to'),
    }),
  )
  .describe(
    'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  )

export type WebLinkMini = typeof WebLinkMiniSchema.infer

export const ItemsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending',
        ),
      }).describe('The order in which a pagination is ordered'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination'),
)
  .and(
    type({
      'entries?': type(type(type(FileMiniSchema).or(FolderMiniSchema)).or(WebLinkMiniSchema))
        .array()
        .describe('The items in this collection.'),
    }),
  )
  .describe('A list of files, folders, and web links in\ntheir mini representation.')

export type Items = typeof ItemsSchema.infer

export const FolderSchema = type(FolderMiniSchema)
  .and(
    type({
      'content_created_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time at which this folder was originally\ncreated.'),
      'content_modified_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time at which this folder was last updated.'),
      'created_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        ),
      'created_by?': type(
        type(UserMiniSchema).and(type('unknown').describe('The user who created this folder')),
      ).and('unknown'),
      'description?': type(
        type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The optional description of this folder'),
      ).and('unknown'),
      'folder_upload_email?': type(
        type({
          'access?': type("'open' | 'collaborators'").describe(
            'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
          ),
          'email?': type('string.email').describe(
            'The optional upload email address for this folder.',
          ),
        }),
      ).or('null'),
      'item_collection?': type(
        type(ItemsSchema).and(
          type('unknown').describe(
            "A page of the items that are in the folder.\n\nThis field can only be requested when querying a folder's\ninformation, not when querying a folder's items.",
          ),
        ),
      ).and('unknown'),
      'item_status?': type("'active' | 'trashed' | 'deleted'").describe(
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      ),
      'modified_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        ),
      'modified_by?': type(
        type(UserMiniSchema).and(
          type('unknown').describe('The user who last modified this folder.'),
        ),
      ).and('unknown'),
      'owned_by?': type(
        type(UserMiniSchema).and(type('unknown').describe('The user who owns this folder.')),
      ).and('unknown'),
      'parent?': type(
        type(FolderMiniSchema).and(
          type('unknown').describe(
            'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          ),
        ),
      ).or('null'),
      'path_collection?': type(
        type(
          type({
            entries: type(FolderMiniSchema).array().describe('The parent folders for this item'),
            total_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of folders in this list.'),
          }).describe('A list of parent folders for an item.'),
        ).and(
          type('unknown').describe(
            'The tree of folders that this folder is contained in,\nstarting at the root.',
          ),
        ),
      ).and('unknown'),
      'purged_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time at which this folder is expected to be purged\nfrom the trash.'),
      'shared_link?': type(
        type(
          type({
            'access?': type("'open' | 'company' | 'collaborators'").describe(
              'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
            ),
            download_count: type('number.integer').describe(
              'The number of times this item has been downloaded.',
            ),
            'download_url?': type('string.url | null').describe(
              'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
            ),
            effective_access: type("'open' | 'company' | 'collaborators'").describe(
              'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
            ),
            effective_permission: type(
              "'can_edit' | 'can_download' | 'can_preview' | 'no_access'",
            ).describe(
              'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
            ),
            is_password_enabled: type('boolean').describe(
              'Defines if the shared link requires a password to access the item.',
            ),
            'permissions?': type({
              can_download: type('boolean').describe(
                'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
              ),
              can_edit: type('boolean').describe(
                'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
              ),
              can_preview: type('boolean').describe(
                'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
              ),
            }).describe(
              'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
            ),
            preview_count: type('number.integer').describe(
              'The number of times this item has been previewed.',
            ),
            'unshared_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
              ),
            url: type('string.url').describe(
              "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
            ),
            'vanity_name?': type('string | null').describe(
              'The custom name of a shared link, as used in the `vanity_url` field.',
            ),
            'vanity_url?': type('string.url | null').describe(
              'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
            ),
            accessed: 'unknown',
          }).describe(
            'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
          ),
        ).and(
          type('unknown').describe(
            'The shared link for this folder. This will be\n`null` if no shared link has been created for this\nfolder.',
          ),
        ),
      ).or('null'),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        ),
      'trashed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time at which this folder was put in the trash.'),
    }),
  )
  .describe(
    'A standard representation of a folder, as returned from any\nfolder API endpoints by default',
  )

export type Folder = typeof FolderSchema.infer

export const WebLinkSchema = type(WebLinkMiniSchema)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When this file was created on Box’s servers.'),
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who created this web link'),
      ),
      'description?': type('string').describe(
        'The description accompanying the web link. This is\nvisible within the Box web application.',
      ),
      'item_status?': type("'active' | 'trashed' | 'deleted'").describe(
        'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
      ),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When this file was last updated on the Box\nservers.'),
      'modified_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who last modified this web link'),
      ),
      'owned_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who owns this web link'),
      ),
      'parent?': type(FolderMiniSchema).and(
        type('unknown').describe('The parent object the web link belongs to'),
      ),
      'path_collection?': type(
        type(
          type({
            entries: type(FolderMiniSchema).array().describe('The parent folders for this item'),
            total_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of folders in this list.'),
          }).describe('A list of parent folders for an item.'),
        ).and(
          type('unknown').describe(
            'The tree of folders that this web link is contained in,\nstarting at the root.',
          ),
        ),
      ).and('unknown'),
      'purged_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When this file will be permanently deleted.'),
      'shared_link?': type(
        type(
          type({
            'access?': type("'open' | 'company' | 'collaborators'").describe(
              'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
            ),
            download_count: type('number.integer').describe(
              'The number of times this item has been downloaded.',
            ),
            'download_url?': type('string.url | null').describe(
              'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
            ),
            effective_access: type("'open' | 'company' | 'collaborators'").describe(
              'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
            ),
            effective_permission: type(
              "'can_edit' | 'can_download' | 'can_preview' | 'no_access'",
            ).describe(
              'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
            ),
            is_password_enabled: type('boolean').describe(
              'Defines if the shared link requires a password to access the item.',
            ),
            'permissions?': type({
              can_download: type('boolean').describe(
                'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
              ),
              can_edit: type('boolean').describe(
                'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
              ),
              can_preview: type('boolean').describe(
                'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
              ),
            }).describe(
              'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
            ),
            preview_count: type('number.integer').describe(
              'The number of times this item has been previewed.',
            ),
            'unshared_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
              ),
            url: type('string.url').describe(
              "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
            ),
            'vanity_name?': type('string | null').describe(
              'The custom name of a shared link, as used in the `vanity_url` field.',
            ),
            'vanity_url?': type('string.url | null').describe(
              'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
            ),
            accessed: 'unknown',
          }).describe(
            'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
          ),
        ).and(
          type('unknown').describe(
            'The shared link object for this item. Will be\n`null` if no shared link has been created.',
          ),
        ),
      ).or('null'),
      'trashed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When this file was moved to the trash.'),
    }),
  )
  .describe(
    'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  )

export type WebLink = typeof WebLinkSchema.infer

export const CollaborationSchema = type({
  'acceptance_requirements_status?': type({
    'strong_password_requirement?': type({
      'enterprise_has_strong_password_required_for_external_users?': type('boolean').describe(
        'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content.',
      ),
      'user_has_strong_password?': type('boolean | null').describe(
        'Whether or not the user has a strong password set for their\naccount. The field is `null` when a strong password is not\nrequired.',
      ),
    }),
    'terms_of_service_requirement?': type({
      'is_accepted?': type('boolean | null').describe(
        'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
      ),
      'terms_of_service?': type(TermsOfServiceBaseSchema).and(
        type('unknown').describe(
          'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
        ),
      ),
    }),
    'two_factor_authentication_requirement?': type({
      'enterprise_has_two_factor_auth_enabled?': type('boolean').describe(
        'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
      ),
      'user_has_two_factor_authentication_enabled?': type('boolean | null').describe(
        'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
      ),
    }),
  }),
  'accessible_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user or group that is granted access'),
  ),
  'acknowledged_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the `status` of the collaboration object changed to\n`accepted` or `rejected`'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the collaboration object was created'),
  'created_by?': type(
    type(UserMiniSchema).and(
      type('unknown').describe('The user who created the collaboration object'),
    ),
  ).and('unknown'),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the collaboration will expire, or `null` if no expiration\ndate is set.'),
  'id?': type('string').describe('The unique identifier for this collaboration.'),
  'invite_email?': type('string | null').describe(
    'The email address used to invite an unregistered collaborator, if\nthey are not a registered user.',
  ),
  'item?': type(
    type(type(type(FileSchema).or(FolderSchema)).or(WebLinkSchema)).and(
      type('unknown').describe(
        'The file or folder to which access is granted. The field is\n`null` when the collaboration `status` is `pending`.',
      ),
    ),
  ).or('null'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the collaboration object was last modified'),
  'role?': type(
    "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner' | 'owner'",
  ).describe('The level of access granted.'),
  'status?': type("'accepted' | 'pending' | 'rejected'").describe(
    'The status of the collaboration invitation.',
  ),
  'type?': type("'collaboration'").describe('`collaboration`'),
}).describe(
  'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
)

export type Collaboration = typeof CollaborationSchema.infer

export const CollaborationAllowlistEntrySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the entry was created at'),
  'direction?': type("'inbound' | 'outbound' | 'both'").describe(
    'The direction of the collaborations to allow.',
  ),
  'domain?': type('string').describe('The whitelisted domain'),
  'enterprise?': type(
    type({
      'id?': type('string').describe('The unique identifier for this enterprise.'),
      'name?': type('string').describe('The name of the enterprise'),
      'type?': type("'enterprise'").describe('`enterprise`'),
    }).describe('A representation of a Box enterprise'),
  ).and(type('unknown').describe('The enterprise this list is applied to')),
  'id?': type('string').describe('The unique identifier for this entry'),
  'type?': type("'collaboration_whitelist_entry'").describe('`collaboration_whitelist_entry`'),
}).describe(
  'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
)

export type CollaborationAllowlistEntry = typeof CollaborationAllowlistEntrySchema.infer

export const CollaborationAllowlistEntriesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(CollaborationAllowlistEntrySchema).array() }))
  .describe('A list of allowed domains for collaboration.')

export type CollaborationAllowlistEntries = typeof CollaborationAllowlistEntriesSchema.infer

export const CollaborationAllowlistExemptTargetSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the entry was created'),
  'enterprise?': type(
    type({
      'id?': type('string').describe('The unique identifier for this enterprise.'),
      'name?': type('string').describe('The name of the enterprise'),
      'type?': type("'enterprise'").describe('`enterprise`'),
    }).describe('A representation of a Box enterprise'),
  ).and(type('unknown').describe('The enterprise this entry belongs to')),
  'id?': type('string').describe('The unique identifier for this exemption'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the entry was modified'),
  'type?': type("'collaboration_whitelist'").describe('`collaboration_whitelist`'),
  'user?': type(
    type({
      'id?': type('string').describe('The unique identifier for this enterprise.'),
      'name?': type('string').describe('The name of the enterprise'),
      'type?': type("'enterprise'").describe('`enterprise`'),
    }).describe('A representation of a Box enterprise'),
  ).and(type('unknown').describe('The user that has been exempt')),
}).describe(
  'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
)

export type CollaborationAllowlistExemptTarget =
  typeof CollaborationAllowlistExemptTargetSchema.infer

export const CollaborationAllowlistExemptTargetsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(CollaborationAllowlistExemptTargetSchema).array() }))
  .describe(
    'A list of users that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  )

export type CollaborationAllowlistExemptTargets =
  typeof CollaborationAllowlistExemptTargetsSchema.infer

export const CollaborationsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending',
        ),
      }).describe('The order in which a pagination is ordered'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination'),
)
  .and(type({ 'entries?': type(CollaborationSchema).array() }))
  .describe('A list of collaborations')

export type Collaborations = typeof CollaborationsSchema.infer

export const CollectionSchema = type({
  'collection_type?': type("'favorites'").describe(
    'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
  ),
  'id?': type('string').describe('The unique identifier for this collection.'),
  'name?': type("'Favorites'").describe('The name of the collection.'),
  'type?': type("'collection'").describe('`collection`'),
}).describe(
  'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
)

export type Collection = typeof CollectionSchema.infer

export const CollectionsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending',
        ),
      }).describe('The order in which a pagination is ordered'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination'),
)
  .and(type({ 'entries?': type(CollectionSchema).array() }))
  .describe('A list of collections')

export type Collections = typeof CollectionsSchema.infer

export const CommentBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this comment.'),
  'type?': type("'comment'").describe('`comment`'),
}).describe('Base representation of a comment.')

export type CommentBase = typeof CommentBaseSchema.infer

export const CommentSchema = type(CommentBaseSchema)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time this comment was created'),
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe('A mini user object representing the author of the\ncomment'),
      ),
      'is_reply_comment?': type('boolean').describe(
        'Whether or not this comment is a reply to another\ncomment',
      ),
      'item?': type(
        type({
          'id?': type('string').describe('The unique identifier for this object'),
          'type?': type('string').describe('The type for this object'),
        }).describe('The bare basic reference for an object'),
      ).and(type('unknown').describe('The file this comment was placed on')),
      'message?': type('string').describe('The text of the comment, as provided by the user'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time this comment was last modified'),
    }),
  )
  .describe('Standard representation of a comment.')

export type Comment = typeof CommentSchema.infer

export const CommentFullSchema = type(CommentSchema)
  .and(
    type({
      'tagged_message?': type('string').describe(
        "The string representing the comment text with\n@mentions included. @mention format is @[id:username]\nwhere `id` is user's Box ID and `username` is\ntheir display name.",
      ),
    }),
  )
  .describe(
    'Comments are messages created on files. Comments\ncan be made independently or created as responses to other\ncomments',
  )

export type CommentFull = typeof CommentFullSchema.infer

export const CommentsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending',
        ),
      }).describe('The order in which a pagination is ordered'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination'),
)
  .and(type({ 'entries?': type(CommentSchema).array() }))
  .describe('A list of comments')

export type Comments = typeof CommentsSchema.infer

export const FileConflictSchema = type(FileMiniSchema)
  .and(
    type({
      'file_version?': FileVersionMiniSchema,
      'sha1?': type('string').describe('The SHA1 hash of the file.'),
    }),
  )
  .describe('A representation of a file that is used to show')

export type FileConflict = typeof FileConflictSchema.infer

export const ConflictErrorSchema = type(ClientErrorSchema)
  .and(
    type({
      'context_info?': type({
        'conflicts?': type(FileConflictSchema)
          .array()
          .describe('A list of the file conflicts that caused this error.'),
      }),
    }),
  )
  .describe('The error that occurs when a file can not be created due\nto a conflict.')

export type ConflictError = typeof ConflictErrorSchema.infer

export const DevicePinnerSchema = type({
  'id?': type('string').describe('The unique identifier for this device pin.'),
  'owned_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user that the device pin belongs to'),
  ),
  'product_name?': type('string').describe('The type of device being pinned'),
  'type?': type("'device_pinner'").describe('`device_pinner`'),
}).describe(
  'Device pins allow enterprises to control what devices can\nuse native Box applications.',
)

export type DevicePinner = typeof DevicePinnerSchema.infer

export const DevicePinnersSchema = type({
  'entries?': type(DevicePinnerSchema).array(),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
    ),
  'next_marker?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The marker for the start of the next page of results.'),
  'order?': type(
    type({
      'by?': type("'id'").describe('The field that is ordered by'),
      'direction?': type("'asc' | 'desc'").describe(
        'The direction to order by, either ascending or descending',
      ),
    }).describe('The order in which a pagination is ordered'),
  )
    .array()
    .describe('The order by which items are returned.'),
}).describe('A list of device pins')

export type DevicePinners = typeof DevicePinnersSchema.infer

export const EmailAliasSchema = type({
  'email?': type('string').describe('The email address'),
  'id?': type('string').describe('The unique identifier for this object'),
  'is_confirmed?': type('boolean').describe('Whether the email address has been confirmed'),
  'type?': type("'email_alias'").describe('`email_alias`'),
}).describe('An email alias for a user.')

export type EmailAlias = typeof EmailAliasSchema.infer

export const EmailAliasesSchema = type({
  'entries?': type(EmailAliasSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of email aliases.'),
}).describe('A list of email aliases')

export type EmailAliases = typeof EmailAliasesSchema.infer

export const EnterpriseBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this enterprise'),
  'type?': type("'enterprise'").describe('`enterprise`'),
}).describe('A mini representation of a enterprise, used when\nnested within another resource.')

export type EnterpriseBase = typeof EnterpriseBaseSchema.infer

export const UserSchema = type(UserMiniSchema)
  .and(
    type({
      'address?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The user’s address'),
      'avatar_url?': type('string').describe('URL of the user’s avatar image'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the user object was created'),
      'job_title?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The user’s job title'),
      'language?': type('string').describe(
        'The language of the user, formatted in modified version of the\n[ISO 639-1](/guides/api-calls/language-codes) format.',
      ),
      'max_upload_size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The maximum individual file size in bytes the user can have'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the user object was last modified'),
      'notification_email?': type(
        type({
          'email?': type('string').describe('The email address to send the notifications to.'),
          'is_confirmed?': type('boolean').describe(
            'Specifies if this email address has been confirmed.',
          ),
        }),
      )
        .or('null')
        .describe(
          "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.",
        ),
      'phone?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The user’s phone number'),
      'space_amount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The user’s total available space amount in bytes'),
      'space_used?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The amount of space in use by the user'),
      'status?': type(
        "'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'",
      ).describe("The user's account status"),
      'timezone?': type('string').describe("The user's timezone"),
    }),
  )
  .describe(
    'A standard representation of a user, as returned from any\nuser API endpoints by default',
  )

export type User = typeof UserSchema.infer

export const EventSourceSchema = type({
  'classification?': type({
    'name?': type('string').describe("The classification's name"),
  }).describe(
    'The object containing classification information for the item that\ntriggered the event. This field will not appear if the item does not\nhave a classification set.',
  ),
  item_id: type('string').describe('The unique identifier that represents the\nitem.\n'),
  item_name: type('string').describe('The name of the item.\n'),
  item_type: type("'file' | 'folder'").describe(
    'The type of the item that the event\nrepresents. Can be `file` or `folder`.\n',
  ),
  'owned_by?': type(
    type(UserMiniSchema).and(type('unknown').describe('The user who owns this item.')),
  ).and('unknown'),
  'parent?': type(
    type(FolderMiniSchema).and(
      type('unknown').describe(
        'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
      ),
    ),
  ).or('null'),
}).describe('The source file or folder that triggered an event in\nthe event stream.')

export type EventSource = typeof EventSourceSchema.infer

export const EventSchema = type({
  'additional_details?': type({}).describe(
    'This object provides additional information about the event if available.\n\nThis can include how a user performed an event as well as additional\ninformation to correlate an event to external KeySafe logs. Not all events\nhave an `additional_details` object.  This object is only available in the\nEnterprise Events.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the event object was created'),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe(
      'The user that performed the action represented by the event.\nSome events may be performed by users not logged into Box.\nIn that case, not all attributes of the object are populated and the\nevent is attributed to a unknown user (`user_id = 2`)',
    ),
  ),
  'event_id?': type('string').describe(
    'The ID of the event object. You can use this to detect duplicate events',
  ),
  'event_type?': type(
    type
      .enumerated(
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
      )
      .describe('An event type that can trigger an event'),
  ).and(type('unknown').describe('The event type that triggered this event')),
  'recorded_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the event object was recorded in database'),
  'session_id?': type('string').describe(
    'The session of the user that performed the action. Not all events will\npopulate this attribute.',
  ),
  'source?': type(
    type(type(type(UserSchema).or(EventSourceSchema)).or(FileSchema)).or(FolderSchema),
  ).and(
    type('unknown').describe(
      'The resource that triggered this event. For more information,\ncheck out the guide on event triggers.',
    ),
  ),
  'type?': type('string').describe('`event`'),
}).describe('The description of an event that happened within Box')

export type Event = typeof EventSchema.infer

export const EventsSchema = type({
  'chunk_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of events returned in this response.'),
  'entries?': type(EventSchema).array(),
  'next_stream_position?': type('string').describe(
    'The stream position of the start of the next page (chunk)\nof events.',
  ),
}).describe('A list of event objects')

export type Events = typeof EventsSchema.infer

export const MetadataBaseSchema = type({
  '$parent?': type('string').describe(
    'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
  ),
  '$scope?': type('string').describe(
    'An ID for the scope in which this template\nhas been applied. This will be `enterprise_{enterprise_id}` for templates\ndefined for use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
  ),
  '$template?': type('string').describe('The name of the template'),
  '$version?': type('number.integer').describe(
    'The version of the metadata instance. This version starts at 0 and\nincreases every time a user-defined property is modified.',
  ),
}).describe('The base representation of a metadata instance.')

export type MetadataBase = typeof MetadataBaseSchema.infer

export const MetadataSchema = MetadataBaseSchema.describe(
  'An instance of a metadata template, which has been applied to a file or\nfolder.',
)

export type Metadata = typeof MetadataSchema.infer

export const FileFullSchema = type(FileSchema)
  .and(
    type({
      'allowed_invitee_roles?': type(
        "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner'",
      )
        .array()
        .describe(
          'A list of the types of roles that user can be invited at\nwhen sharing this file.',
        ),
      'classification?': type(
        type(
          type({
            'color?': type('string').describe(
              'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
            ),
            'definition?': type('string').describe(
              'An explanation of the meaning of this classification.',
            ),
            'name?': type('string').describe('The name of the classification'),
          }).describe('The classification applied to an item'),
        ).and(type('unknown').describe('Details about the classification applied to this file.')),
      ).or('null'),
      'comment_count?': type('number.integer').describe('The number of comments on this file'),
      'disposition_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The retention expiration timestamp for the given file'),
      'expires_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the file will automatically be deleted'),
      'expiring_embed_link?': type(
        type(
          type({
            'access_token?': type('string').describe('The requested access token.'),
            'expires_in?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The time in seconds in seconds by which this token will expire.'),
            'restricted_to?': type(FileScopeSchema)
              .array()
              .describe(
                'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
              ),
            'token_type?': type("'bearer'").describe('The type of access token returned.'),
          }).describe('The basics of an access token'),
        )
          .and(
            type({
              'url?': type('string.url').describe(
                'The actual expiring embed URL for this file, constructed\nfrom the file ID and access tokens specified in this object.',
              ),
            }),
          )
          .describe('An expiring Box Embed Link.'),
      ).and(
        type('unknown').describe(
          'Requesting this field creates an expiring Box Embed URL for an\nembedded preview session in an `iframe`.\n\nThis URL will expire after 60 seconds and the session will\nexpire after 60 minutes.\n\nNot all file types are supported for these embed URLs. Box Embed\nis not optimized for mobile browsers and should not be used in web\nexperiences designed for mobile devices. Many UI elements, like\nthe **download** and **print** options might not show in mobile\nbrowsers.',
        ),
      ),
      'extension?': type('string').describe(
        'Indicates the (optional) file extension for this file. By default,\nthis is set to an empty string.',
      ),
      'has_collaborations?': type('boolean').describe(
        'Specifies if this file has any other collaborators.',
      ),
      'is_accessible_via_shared_link?': type('true | false').describe(
        'Specifies if the file can be accessed\nvia the direct shared link or a shared link\nto a parent folder.',
      ),
      'is_externally_owned?': type('boolean').describe(
        'Specifies if this file is owned by a user outside of the\nauthenticated enterprise.',
      ),
      'is_package?': type('boolean').describe(
        'Indicates if the file is a package. Packages are commonly used\nby Mac Applications and can include iWork files.',
      ),
      'lock?': type(
        type(
          type({
            'app_type?': type(
              "'gsuite' | 'office_wopi' | 'office_wopiplus' | 'other' | null",
            ).describe(
              'If the lock is managed by an application rather than a user, this\nfield identifies the type of the application that holds the lock.\nThis is an open enum and may be extended with additional values in\nthe future.',
            ),
            'created_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time this lock was created at.'),
            'created_by?': type(UserMiniSchema).and(
              type('unknown').describe('The user who created the lock.'),
            ),
            'expired_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time this lock is to expire at, which might be in the past.'),
            'id?': type('string').describe('The unique identifier for this lock'),
            'is_download_prevented?': type('boolean').describe(
              'Whether or not the file can be downloaded while locked.',
            ),
            'type?': type("'lock'").describe('`lock`'),
          }).describe(
            'The lock held on a file. A lock prevents a file from being moved,\nrenamed, or otherwise changed by anyone else than the user who created the\nlock.',
          ),
        ).and(
          type('unknown').describe(
            'The lock held on this file. If there is no lock, this can either\nbe `null` or have a timestamp in the past.',
          ),
        ),
      ).or('null'),
      'metadata?': type(
        type({
          '[string]': type({ '[string]': MetadataSchema }).describe(
            'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
          ),
        }).describe(
          'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
        ),
      ).and(
        type('unknown').describe(
          'An object containing the metadata instances that have been\nattached to this file.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each file. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
        ),
      ),
      'permissions?': type(
        type(
          type(
            type({
              can_delete: type('boolean').describe(
                'Specifies if the current user can delete this item.',
              ),
              can_download: type('boolean').describe(
                'Specifies if the current user can download this item.',
              ),
              can_invite_collaborator: type('boolean').describe(
                'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
              ),
              can_rename: type('boolean').describe('Specifies if the user can rename this item.'),
              can_set_share_access: type('boolean').describe(
                'Specifies if the user can change the access level of an\nexisting shared link on this item.',
              ),
              can_share: type('boolean').describe(
                'Specifies if the user can create a shared link for this item.',
              ),
            }).describe('The permissions that the authenticated user has for an item.'),
          )
            .and(
              type({
                'can_annotate?': type('boolean').describe(
                  'Specifies if the user can place annotations on this file.',
                ),
                'can_comment?': type('boolean').describe(
                  'Specifies if the user can place comments on this file.',
                ),
                'can_preview?': type('boolean').describe(
                  'Specifies if the user can preview this file.',
                ),
                'can_upload?': type('boolean').describe(
                  'Specifies if the user can upload a new version of this file.',
                ),
                'can_view_annotations_all?': type('boolean').describe(
                  'Specifies if the user view all annotations placed on this file',
                ),
                'can_view_annotations_self?': type('boolean').describe(
                  'Specifies if the user view annotations placed by themselves\non this file',
                ),
              }),
            )
            .describe('The permissions that the authenticated user has for a file.'),
        ).and(
          type('unknown').describe(
            'Describes the permissions that the current user has\nfor this file.',
          ),
        ),
      ).and('unknown'),
      'representations?': type(
        type({
          'entries?': type(
            type({
              'content?': type({
                'url_template?': type('string').describe(
                  "The download URL that can be used to fetch the representation.\nMake sure to make an authenticated API call to this endpoint.\n\nThis URL is a template and will require the `{+asset_path}` to\nbe replaced by a path. In general, for unpaged representations\nit can be replaced by an empty string.\n\nFor paged representations, replace the `{+asset_path}` with the\npage to request plus the extension for the file, for example\n`1.pdf`.\n\nWhen requesting the download URL the following additional\nquery params can be passed along.\n\n* `set_content_disposition_type` - Sets the\n`Content-Disposition` header in the API response with the\nspecified disposition type of either `inline` or `attachment`.\nIf not supplied, the `Content-Disposition` header is not\nincluded in the response.\n\n* `set_content_disposition_filename` - Allows the application to\n  define the representation's file name used in the\n  `Content-Disposition` header.  If not defined, the filename\n  is derived from the source file name in Box combined with the\n  extension of the representation.",
                ),
              }).describe(
                'An object containing the URL that can be used to actually fetch\nthe representation.',
              ),
              'info?': type({
                'url?': type('string').describe(
                  'The API URL that can be used to get more info on this file\nrepresentation. Make sure to make an authenticated API call\nto this endpoint.',
                ),
              }).describe(
                'An object containing the URL that can be used to fetch more info\non this representation.',
              ),
              'properties?': type({
                'dimensions?': type('string').describe(
                  'The width by height size of this representation in pixels.',
                ),
                'paged?': type('boolean').describe(
                  'Indicates if the representation is build up out of multiple\npages.',
                ),
                'thumb?': type('boolean').describe(
                  'Indicates if the representation can be used as a thumbnail of\nthe file.',
                ),
              }).describe('An object containing the size and type of this presentation.'),
              'representation?': type('string').describe(
                'Indicates the file type of the returned representation.',
              ),
              'status?': type({
                'state?': type("'success' | 'viewable' | 'pending' | 'none'").describe(
                  'The status of the representation.\n\n* `success` defines the representation as ready to be viewed.\n* `viewable` defines a video to be ready for viewing.\n* `pending` defines the representation as to be generated. Retry\n  this endpoint to re-check the status.\n* `none` defines that the representation will be created when\n  requested. Request the URL defined in the `info` object to\n  trigger this generation.',
                ),
              }).describe('An object containing the status of this representation.'),
            }).describe('A file representation'),
          )
            .array()
            .describe('A list of files'),
        }).describe('A list of file representations'),
      ).and(
        type('unknown').describe(
          'A list of representations for a file that can be used to\ndisplay a placeholder of the file in your application. By default\nthis returns all representations and we recommend using the\n`x-rep-hints` header to further customize the desired\nrepresentations.',
        ),
      ),
      'shared_link_permission_options?': type(
        type("'can_preview' | 'can_download' | 'can_edit'").array(),
      )
        .or('null')
        .describe(
          'A list of the types of roles that user can be invited at\nwhen sharing this file.',
        ),
      'tags?': type(
        type('string[]')
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          ),
      ).and('unknown'),
      'uploader_display_name?': type('string').describe(
        'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
      ),
      'version_number?': type('string').describe('The version number of this file'),
      'watermark_info?': type(
        type({
          'is_watermarked?': type('boolean').describe(
            'Specifies if this item has a watermark applied.',
          ),
        }).describe('Details about the watermark applied to this item'),
      ).and(type('unknown').describe('Details about the watermark applied to this file')),
    }),
  )
  .describe(
    'A full representation of a file, as can be returned from any\nfile API endpoints by default',
  )

export type FileFull = typeof FileFullSchema.infer

export const FileRequestSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file request was created.'),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created this file request.'),
  ),
  'description?': type('string | null').describe(
    'The optional description of this file request. This is\nshown in the Box UI to users uploading files.\n\nThis defaults to description of the file request that was\ncopied to create this file request.',
  ),
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this file. This can be used in combination with\nthe `If-Match` header when updating a file request. By providing that\nheader, a change will only be performed on the  file request if the `etag`\non the file request still matches the `etag` provided in the `If-Match`\nheader.',
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.',
  ),
  folder: type(FolderMiniSchema).and(
    type('unknown').describe(
      'The folder that this file request is associated with.\n\nFiles submitted through the file request form will be\nuploaded to this folder.',
    ),
  ),
  'id?': type('string').describe('The unique identifier for this file request.'),
  'is_description_required?': type('boolean').describe(
    'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
  ),
  'is_email_required?': type('boolean').describe(
    'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
  ),
  'status?': type("'active' | 'inactive'").describe(
    'The status of the file request. This defaults\nto `active`.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis defaults to status of file request that was\ncopied to create this file request.',
  ),
  'title?': type('string').describe(
    'The title of file request. This is shown\nin the Box UI to users uploading files.\n\nThis defaults to title of the file request that was\ncopied to create this file request.',
  ),
  'type?': type("'file_request'").describe('`file_request`'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file request was last updated.'),
  'updated_by?': type(
    type(UserMiniSchema).and(
      type('unknown').describe('The user who last modified this file request.'),
    ),
  ).and('unknown'),
  'url?': type('string').describe(
    'The generated URL for this file request. This URL can be shared\nwith users to let them upload files to the associated folder.',
  ),
}).describe(
  'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
)

export type FileRequest = typeof FileRequestSchema.infer

export const FileRequestUpdateRequestSchema = type({
  'description?': type('string').describe(
    'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
  ),
  'is_description_required?': type('boolean').describe(
    'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
  ),
  'is_email_required?': type('boolean').describe(
    'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
  ),
  'status?': type("'active' | 'inactive'").describe(
    'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
  ),
  'title?': type('string').describe(
    'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
  ),
}).describe('The request body to update a file request.')

export type FileRequestUpdateRequest = typeof FileRequestUpdateRequestSchema.infer

export const FileRequestCopyRequestSchema = type(FileRequestUpdateRequestSchema)
  .and(
    type({
      'folder?': type({
        id: type('string').describe('The ID of the folder to associate the new\nfile request to.'),
        'type?': type("'folder'").describe('`folder`'),
      }).describe('The folder to associate the new file request to.'),
    }),
  )
  .describe('The request body to copy a file request.')

export type FileRequestCopyRequest = typeof FileRequestCopyRequestSchema.infer

export const FileVersionSchema = type(FileVersionMiniSchema)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the file version object was created'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the file version object was last updated'),
      'modified_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who last updated the file version'),
      ),
      'name?': type('string').describe('The name of the file version'),
      'purged_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the file version object will be permanently deleted.'),
      'restored_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the file version was restored from the trash.'),
      'restored_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who restored the file version from the trash.'),
      ),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Size of the file version in bytes'),
      'trashed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the file version object was trashed.'),
      'trashed_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who trashed the file version'),
      ),
      'uploader_display_name?': type('string').describe(
        'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
      ),
    }),
  )
  .describe('A standard representation of a file version')

export type FileVersion = typeof FileVersionSchema.infer

export const FileVersionFullSchema = type(FileVersionSchema)
  .and(
    type({ 'version_number?': type('string').describe('The version number of this file version') }),
  )
  .describe(
    'A full representation of a file version, as can be returned from any\nfile version API endpoints by default',
  )

export type FileVersionFull = typeof FileVersionFullSchema.infer

export const LegalHoldPolicyAssignmentBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this legal hold assignment'),
  'type?': type("'legal_hold_policy_assignment'").describe('`legal_hold_policy_assignment`'),
}).describe(
  "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
)

export type LegalHoldPolicyAssignmentBase = typeof LegalHoldPolicyAssignmentBaseSchema.infer

export const LegalHoldPolicyMiniSchema = type({
  'id?': type('string').describe('The unique identifier for this legal hold policy'),
  'type?': type("'legal_hold_policy'").describe('`legal_hold_policy`'),
}).describe('A mini legal hold policy')

export type LegalHoldPolicyMini = typeof LegalHoldPolicyMiniSchema.infer

export const LegalHoldPolicyAssignmentSchema = type(LegalHoldPolicyAssignmentBaseSchema)
  .and(
    type({
      'assigned_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the legal hold policy assignment object was\ncreated'),
      'assigned_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who created the legal hold policy\nassignment'),
      ),
      'assigned_to?': type(type(type(FileSchema).or(FolderSchema)).or(WebLinkSchema)).and(
        type('unknown').describe(
          'The item that the the legal hold policy\nis assigned to. Includes type and ID.',
        ),
      ),
      'deleted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "When the assignment release request was sent.\n(Because it can take time for an assignment to fully\ndelete, this isn't quite the same time that the\nassignment is fully deleted). If null, Assignment\nwas not deleted.",
      ),
      'legal_hold_policy?': type(LegalHoldPolicyMiniSchema).and(
        type('unknown').describe('The policy that the legal hold policy assignment\nis part of'),
      ),
    }),
  )
  .describe(
    "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  )

export type LegalHoldPolicyAssignment = typeof LegalHoldPolicyAssignmentSchema.infer

export const FileVersionLegalHoldSchema = type({
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time that this File-Version-Legal-Hold was\ndeleted.'),
  'file?': type(FileMiniSchema).and(
    type('unknown').describe(
      'The file for the file version held.\nNote that there is no guarantee that the current\nversion of this file is held.',
    ),
  ),
  'file_version?': type(FileVersionMiniSchema).and(
    type('unknown').describe('The file version that is held'),
  ),
  'id?': type('string').describe('The unique identifier for this file version legal hold'),
  'legal_hold_policy_assignments?': type(LegalHoldPolicyAssignmentSchema)
    .array()
    .describe('List of assignments contributing to this Hold.'),
  'type?': type("'file_version_legal_hold'").describe('`file_version_legal_hold`'),
}).describe('File-Version-Legal-Hold is an entity representing all\nholds on a File Version.')

export type FileVersionLegalHold = typeof FileVersionLegalHoldSchema.infer

export const FileVersionLegalHoldsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(FileVersionLegalHoldSchema).array() }))
  .describe('A list of file version legal holds.')

export type FileVersionLegalHolds = typeof FileVersionLegalHoldsSchema.infer

export const RetentionPolicyBaseSchema = type({
  id: type('string').describe('The unique identifier that represents a retention policy.'),
  type: type("'retention_policy'").describe('`retention_policy`'),
}).describe('A base representation of a retention policy.')

export type RetentionPolicyBase = typeof RetentionPolicyBaseSchema.infer

export const RetentionPolicyMiniSchema = type(RetentionPolicyBaseSchema)
  .and(
    type({
      'disposition_action?': type("'permanently_delete' | 'remove_retention'").describe(
        'The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.',
      ),
      'policy_name?': type('string').describe('The name given to the retention policy.'),
      'retention_length?': type('string').describe(
        'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
      ),
    }),
  )
  .describe(
    'A mini representation of a retention policy, used when\nnested within another resource.',
  )

export type RetentionPolicyMini = typeof RetentionPolicyMiniSchema.infer

export const FileVersionRetentionSchema = type({
  'applied_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this file version retention object was\ncreated'),
  'disposition_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the retention expires on this file\nversion retention'),
  'file?': type(FileMiniSchema).and(
    type('unknown').describe('The file this file version retention was applied to'),
  ),
  'file_version?': type(FileVersionMiniSchema).and(
    type('unknown').describe('The file version this file version retention was\napplied to'),
  ),
  'id?': type('string').describe('The unique identifier for this file version retention.'),
  'type?': type("'file_version_retention'").describe('`file_version_retention`'),
  'winning_retention_policy?': type(RetentionPolicyMiniSchema).and(
    type('unknown').describe(
      'The winning retention policy applied to this file\nversion retention. A file version can have multiple\nretention policies applied.',
    ),
  ),
}).describe(
  'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key via  your application management console. For more information\nabout retention policies, please visit our help documentation',
)

export type FileVersionRetention = typeof FileVersionRetentionSchema.infer

export const FileVersionRetentionsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(FileVersionRetentionSchema).array() }))
  .describe('A list of file version retentions.')

export type FileVersionRetentions = typeof FileVersionRetentionsSchema.infer

export const FileVersionsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending',
        ),
      }).describe('The order in which a pagination is ordered'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination'),
)
  .and(type({ 'entries?': type(FileVersionSchema).array() }))
  .describe('A list of file versions')

export type FileVersions = typeof FileVersionsSchema.infer

export const FilesSchema = type({
  'entries?': type(FileSchema).array().describe('A list of files'),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of files.'),
}).describe('A list of files')

export type Files = typeof FilesSchema.infer

export const FilesUnderRetentionSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(FileMiniSchema).array() }))
  .describe('A list of files under retention.')

export type FilesUnderRetention = typeof FilesUnderRetentionSchema.infer

export const FolderFullSchema = type(FolderSchema)
  .and(
    type({
      'allowed_invitee_roles?': type(
        "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner'",
      )
        .array()
        .describe(
          'A list of the types of roles that user can be invited at\nwhen sharing this folder.',
        ),
      'allowed_shared_link_access_levels?': type("'open' | 'company' | 'collaborators'")
        .array()
        .describe(
          'A list of access levels that are available\nfor this folder.\n\nFor some folders, like the root folder, this will always\nbe an empty list as sharing is not allowed at that level.',
        ),
      'can_non_owners_invite?': type(
        type('boolean').describe(
          'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
        ),
      ).and('unknown'),
      'can_non_owners_view_collaborators?': type('boolean').describe(
        'Specifies if collaborators who are not owners\nof this folder are restricted from viewing other\ncollaborations on this folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.',
      ),
      'classification?': type(
        type(
          type({
            'color?': type('string').describe(
              'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
            ),
            'definition?': type('string').describe(
              'An explanation of the meaning of this classification.',
            ),
            'name?': type('string').describe('The name of the classification'),
          }).describe('The classification applied to an item'),
        ).and(type('unknown').describe('Details about the classification applied to this folder.')),
      ).or('null'),
      'has_collaborations?': type('boolean').describe(
        'Specifies if this folder has any other collaborators.',
      ),
      'is_accessible_via_shared_link?': type('true | false').describe(
        'Specifies if the folder can be accessed\nwith the direct shared link or a shared link\nto a parent folder.',
      ),
      'is_collaboration_restricted_to_enterprise?': type(
        type('boolean').describe(
          'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
        ),
      ).and('unknown'),
      'is_externally_owned?': type('boolean').describe(
        'Specifies if this folder is owned by a user outside of the\nauthenticated enterprise.',
      ),
      'metadata?': type(
        type({
          '[string]': type({ '[string]': MetadataSchema }).describe(
            'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
          ),
        }).describe(
          'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
        ),
      ).and(
        type('unknown').describe(
          'An object containing the metadata instances that have been\nattached to this folder.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each folder. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
        ),
      ),
      'permissions?': type(
        type(
          type(
            type({
              can_delete: type('boolean').describe(
                'Specifies if the current user can delete this item.',
              ),
              can_download: type('boolean').describe(
                'Specifies if the current user can download this item.',
              ),
              can_invite_collaborator: type('boolean').describe(
                'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
              ),
              can_rename: type('boolean').describe('Specifies if the user can rename this item.'),
              can_set_share_access: type('boolean').describe(
                'Specifies if the user can change the access level of an\nexisting shared link on this item.',
              ),
              can_share: type('boolean').describe(
                'Specifies if the user can create a shared link for this item.',
              ),
            }).describe('The permissions that the authenticated user has for an item.'),
          )
            .and(
              type({
                'can_upload?': type('boolean').describe(
                  'Specifies if the user can upload into this folder.',
                ),
              }),
            )
            .describe('The permissions that the authenticated user has for a folder.'),
        ).and(
          type('unknown').describe(
            'Describes the permissions that the current user has\nfor this folder',
          ),
        ),
      ).and('unknown'),
      'sync_state?': type("'synced' | 'not_synced' | 'partially_synced'").describe(
        "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
      ),
      'tags?': type(
        type('string[]')
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          ),
      ).and('unknown'),
      'watermark_info?': type(
        type(
          type({
            'is_watermarked?': type('boolean').describe(
              'Specifies if this item has a watermark applied.',
            ),
          }).describe('Details about the watermark applied to this item'),
        ).and(type('unknown').describe('Details about the watermark applied to this folder')),
      ).and('unknown'),
    }),
  )
  .describe(
    'A full representation of a folder, as can be returned from any\nfolder API endpoints by default',
  )

export type FolderFull = typeof FolderFullSchema.infer

export const FolderLockSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the folder lock object was created.'),
  'created_by?': type(UserBaseSchema).and(
    type('unknown').describe('The user or group that created the lock.'),
  ),
  'folder?': type(FolderMiniSchema).and(
    type('unknown').describe('The folder that the lock applies to.'),
  ),
  'id?': type('string').describe('The unique identifier for this folder lock.'),
  'lock_type?': type('string').describe('The lock type, always `freeze`.'),
  'locked_operations?': type({
    delete: type('boolean').describe('Whether deleting the folder is restricted.'),
    move: type('boolean').describe('Whether moving the folder is restricted.'),
  }).describe(
    'The operations that have been locked. Currently the `move`\nand `delete` operations cannot be locked separately, and both need to be\nset to `true`.\n',
  ),
  'type?': type('string').describe('The object type, always `folder_lock`.'),
}).describe(
  'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
)

export type FolderLock = typeof FolderLockSchema.infer

export const FolderLocksSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(FolderLockSchema).array() }))
  .describe('A list of folder locks')

export type FolderLocks = typeof FolderLocksSchema.infer

export const GroupBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this object'),
  'type?': type("'group'").describe('`group`'),
}).describe('A base representation of a group.')

export type GroupBase = typeof GroupBaseSchema.infer

export const GroupMiniSchema = type(GroupBaseSchema)
  .and(
    type({
      'group_type?': type("'managed_group' | 'all_users_group'").describe('The type of the group.'),
      'name?': type('string').describe('The name of the group'),
    }),
  )
  .describe('Mini representation of a group, including id and name of\ngroup.')

export type GroupMini = typeof GroupMiniSchema.infer

export const GroupSchema = type(GroupMiniSchema)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the group object was created'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the group object was last modified'),
    }),
  )
  .describe(
    'A standard representation of a group, as returned from any\ngroup API endpoints by default',
  )

export type Group = typeof GroupSchema.infer

export const GroupFullSchema = type(GroupSchema)
  .and(
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Human readable description of the group.'),
      'external_sync_identifier?': type('string').describe(
        'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group. Example values of this field\ncould be an Active Directory Object ID or a Google\nGroup ID.  We recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
      ),
      'invitability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can invite the group to collaborate\non items.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
      ),
      'member_viewability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can view the members of the group\n(Get Memberships for Group).\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
      ),
      'permissions?': type(
        type({
          'can_invite_as_collaborator?': type('boolean').describe(
            'Specifies if the user can invite the group to collaborate on any items.',
          ),
        }).describe('The permissions that the authenticated user has for a group.'),
      ).and(
        type('unknown').describe(
          'Describes the permissions that the current user has\nfor this group.',
        ),
      ),
      'provenance?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Keeps track of which external source this group is\ncoming from (e.g. "Active Directory", "Google Groups",\n"Facebook Groups").  Setting this will\nalso prevent Box users from editing the group name\nand its members directly via the Box web application.\nThis is desirable for one-way syncing of groups.',
        ),
    }),
  )
  .describe(
    'Groups contain a set of users, and can be used in place of\nusers in some operations, such as collaborations.',
  )

export type GroupFull = typeof GroupFullSchema.infer

export const GroupMembershipSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this membership was created.'),
  'group?': type(GroupMiniSchema).and(
    type('unknown').describe('The group that the membership applies to'),
  ),
  'id?': type('string').describe('The unique identifier for this group membership'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this membership was last modified.'),
  'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
  'type?': type("'group_membership'").describe('`group_membership`'),
  'user?': type(UserMiniSchema).and(
    type('unknown').describe('The user that the membership applies to'),
  ),
}).describe('Membership is used to signify that a user is part of a\ngroup.')

export type GroupMembership = typeof GroupMembershipSchema.infer

export const GroupMembershipsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending',
        ),
      }).describe('The order in which a pagination is ordered'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination'),
)
  .and(type({ 'entries?': type(GroupMembershipSchema).array() }))
  .describe('A list of group memberships.')

export type GroupMemberships = typeof GroupMembershipsSchema.infer

export const GroupsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending',
        ),
      }).describe('The order in which a pagination is ordered'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination'),
)
  .and(type({ 'entries?': type(GroupMiniSchema).array() }))
  .describe('A list of groups.')

export type Groups = typeof GroupsSchema.infer

export const InviteSchema = type({
  'actionable_by?': UserMiniSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the invite was created'),
  'id?': type('string').describe('The unique identifier for this invite'),
  'invited_by?': UserMiniSchema,
  'invited_to?': type({
    'id?': type('string').describe('The unique identifier for this enterprise.'),
    'name?': type('string').describe('The name of the enterprise'),
    'type?': type("'enterprise'").describe('`enterprise`'),
  }).describe('A representation of a Box enterprise'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the invite was modified.'),
  'status?': type('string').describe('The status of the invite'),
  'type?': type("'invite'").describe('`invite`'),
}).describe('An invite for a user to an enterprise.')

export type Invite = typeof InviteSchema.infer

export const KeywordSkillCardSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The optional date and time this card was created at.'),
  entries: type(
    type({ 'text?': type('string').describe('The text of the keyword.') }).describe(
      'An entry in the `entries` attribute of a metadata card',
    ),
  )
    .array()
    .describe('An list of entries in the metadata card.'),
  invocation: type({
    id: type('string').describe(
      'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
    ),
    type: type("'skill_invocation'").describe('`skill_invocation`'),
  }).describe(
    'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  ),
  skill: type({
    id: type('string').describe(
      'A custom identifier that represent the service that\napplied this metadata.',
    ),
    type: type("'service'").describe('`service`'),
  }).describe('The service that applied this metadata.'),
  'skill_card_title?': type({
    'code?': type('string').describe('An optional identifier for the title.'),
    message: type('string').describe('The actual title to show in the UI.'),
  }).describe('The title of the card.'),
  skill_card_type: type("'keyword'").describe('`keyword`'),
  type: type("'skill_card'").describe('`skill_card`'),
}).describe('A skill card that contains a set of keywords')

export type KeywordSkillCard = typeof KeywordSkillCardSchema.infer

export const LegalHoldPolicySchema = type(LegalHoldPolicyMiniSchema)
  .and(
    type({
      'assignment_counts?': type({
        'file?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of files this policy is applied to'),
        'file_version?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of file versions this policy is applied to'),
        'folder?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders this policy is applied to'),
        'user?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of users this policy is applied to'),
      }).describe('Counts of assignments within this a legal hold policy by item type'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the legal hold policy object was created'),
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who created the legal hold policy object'),
      ),
      'deleted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "When the policy release request was sent. (Because\nit can take time for a policy to fully delete, this\nisn't quite the same time that the policy is fully deleted).\n\nIf `null`, the policy was not deleted.",
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'Description of the legal hold policy. Optional\nproperty with a 500 character limit.',
        ),
      'filter_ended_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('User-specified, optional date filter applies to\nCustodian assignments only'),
      'filter_started_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('User-specified, optional date filter applies to\nCustodian assignments only'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'When the legal hold policy object was modified.\nDoes not update when assignments are added or removed.',
      ),
      'policy_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
        .describe('Name of the legal hold policy.'),
      'release_notes?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('Optional notes about why the policy was created.'),
      'status?': type("'active' | 'applying' | 'releasing' | 'released'").describe(
        "* 'active' - the policy is not in a transition state\n* 'applying' - that the policy is in the process of\n  being applied\n* 'releasing' - that the process is in the process\n  of being released\n* 'released' - the policy is no longer active",
      ),
    }),
  )
  .describe(
    'Legal Hold Policy information describes the basic\ncharacteristics of the Policy, such as name, description,\nand filter dates.',
  )

export type LegalHoldPolicy = typeof LegalHoldPolicySchema.infer

export const LegalHoldPoliciesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(LegalHoldPolicySchema).array() }))
  .describe('A list of legal hold policies.')

export type LegalHoldPolicies = typeof LegalHoldPoliciesSchema.infer

export const LegalHoldPolicyAssignmentsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(LegalHoldPolicyAssignmentBaseSchema).array() }))
  .describe('A list of legal hold policies assignments.')

export type LegalHoldPolicyAssignments = typeof LegalHoldPolicyAssignmentsSchema.infer

export const MetadataFullSchema = type(
  type(MetadataSchema).and(
    type({
      '$canEdit?': type('boolean').describe('Whether the user can edit this metadata instance.'),
      '$id?': type('string.uuid')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('A UUID to identify the metadata instance.'),
      '$type?': type('string').describe(
        'A unique identifier for the "type" of this instance. This is an\ninternal system property and should not be used by a client\napplication.',
      ),
      '$typeVersion?': type('number.integer').describe(
        'The last-known version of the template of the object. This is an\ninternal system property and should not be used by a client\napplication.',
      ),
    }),
  ),
)
  .and(type({ '[string]': 'unknown' }))
  .describe('An instance of a metadata template, which has been applied to a file or\nfolder.')

export type MetadataFull = typeof MetadataFullSchema.infer

export const MetadataCascadePolicySchema = type({
  'id?': type('string').describe('The ID of the metadata cascade policy object'),
  'owner_enterprise?': type({
    'id?': type('string').describe('The ID of the enterprise that owns the policy.'),
    'type?': type("'enterprise'").describe('`enterprise`'),
  }).describe('The enterprise that owns this policy.'),
  'parent?': type({
    'id?': type('string').describe('The ID of the folder the policy is applied to.'),
    'type?': type("'folder'").describe('`folder`'),
  }).describe('Represent the folder the policy is applied to.'),
  'scope?': type("'global' | 'enterprise_*'").describe(
    "The scope of the of the template that is cascaded down to the folder's\nchildren.",
  ),
  'templateKey?': type('string').describe(
    "The key of the template that is cascaded down to the folder's\nchildren.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
  ),
  'type?': type("'metadata_cascade_policy'").describe('`metadata_cascade_policy`'),
}).describe(
  'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
)

export type MetadataCascadePolicy = typeof MetadataCascadePolicySchema.infer

export const MetadataCascadePoliciesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(MetadataCascadePolicySchema).array() }))
  .describe('A list of metadata cascade policies.')

export type MetadataCascadePolicies = typeof MetadataCascadePoliciesSchema.infer

export const MetadataFieldFilterDateRangeSchema = type({
  '[string]': type({
    'gt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
    ),
    'lt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
    ),
  }).describe('Match a `date` metadata field to a range of values.'),
}).describe(
  'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
)

export type MetadataFieldFilterDateRange = typeof MetadataFieldFilterDateRangeSchema.infer

export const MetadataFieldFilterFloatSchema = type({
  '[string]': type('number').describe(
    'A mapping between a metadata `float` field key and\nthe value to match search results on.',
  ),
}).describe('Specifies which `float` field on the template to filter the search\nresults by.')

export type MetadataFieldFilterFloat = typeof MetadataFieldFilterFloatSchema.infer

export const MetadataFieldFilterFloatRangeSchema = type({
  '[string]': type({
    'gt?': type('number').describe(
      'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
    ),
    'lt?': type('number').describe(
      'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
    ),
  }).describe(
    'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
  ),
}).describe(
  'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
)

export type MetadataFieldFilterFloatRange = typeof MetadataFieldFilterFloatRangeSchema.infer

export const MetadataFieldFilterMultiSelectSchema = type({
  '[string]': type('string[]').describe(
    'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
  ),
}).describe(
  'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
)

export type MetadataFieldFilterMultiSelect = typeof MetadataFieldFilterMultiSelectSchema.infer

export const MetadataFieldFilterStringSchema = type({
  '[string]': type('string').describe(
    'A mapping between a metadata `string` field key and\nthe value to match search results on.',
  ),
}).describe('Specifies which text field on the template to filter the search\nresults by.')

export type MetadataFieldFilterString = typeof MetadataFieldFilterStringSchema.infer

export const MetadataFilterSchema = type({
  'filters?': type(
    type(
      type(
        type(
          type(type(MetadataFieldFilterStringSchema).or(MetadataFieldFilterFloatSchema)).or(
            MetadataFieldFilterMultiSelectSchema,
          ),
        ).or(MetadataFieldFilterFloatRangeSchema),
      ).or(MetadataFieldFilterDateRangeSchema),
    ).and(
      type('unknown').describe(
        'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
      ),
    ),
  ).and('unknown'),
  'scope?': type("'global' | 'enterprise' | 'enterprise_{enterprise_id}'").describe(
    'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
  ),
  'templateKey?': type('string').describe(
    "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
  ),
}).describe('A metadata template to filter the search results by.')

export type MetadataFilter = typeof MetadataFilterSchema.infer

export const MetadataQuerySchema = type({
  ancestor_folder_id: type('string').describe(
    'The ID of the folder that you are restricting the query to. A\nvalue of zero will return results from all folders you have access\nto. A non-zero value will only return results found in the folder\ncorresponding to the ID or in any of its subfolders.',
  ),
  'fields?': type('string[]').describe(
    'By default, this endpoint returns only the most basic info about the items for\nwhich the query matches. This attribute can be used to specify a list of\nadditional attributes to return for any item, including its metadata.\n\nThis attribute takes a list of item fields, metadata template identifiers,\nor metadata template field identifiers.\n\nFor example:\n\n* `created_by` will add the details of the user who created the item to\nthe response.\n* `metadata.<scope>.<templateKey>` will return the mini-representation\nof the metadata instance identified by the `scope` and `templateKey`.\n* `metadata.<scope>.<templateKey>.<field>` will return all the mini-representation\nof the metadata instance identified by the `scope` and `templateKey` plus\nthe field specified by the `field` name. Multiple fields for the same\n`scope` and `templateKey` can be defined.',
  ),
  from: type('string').describe(
    'Specifies the template used in the query. Must be in the form\n`scope.templateKey`. Not all templates can be used in this field,\nmost notably the built-in, Box-provided classification templates\ncan not be used in a query.',
  ),
  'limit?': type('number.integer >= 0 & number.integer <= 100').describe(
    'A value between 0 and 100 that indicates the maximum number of results\nto return for a single request. This only specifies a maximum\nboundary and will not guarantee the minimum number of results\nreturned.',
  ),
  'marker?': type('string').describe('Marker to use for requesting the next page.'),
  'order_by?': type(
    type({
      'direction?': type("'ASC' | 'DESC' | 'asc' | 'desc'").describe(
        'The direction to order by, either ascending or descending.\n\nThe `ordering` direction must be the same for each item in the\narray.',
      ),
      'field_key?': type('string').describe(
        'The metadata template field to order by.\n\nThe `field_key` represents the `key` value of a field from the\nmetadata template being searched for.',
      ),
    }).describe(
      'An object representing one of the metadata template fields to sort the\nmetadata query results by.',
    ),
  )
    .array()
    .describe(
      'A list of template fields and directions to sort the metadata query\nresults by.\n\nThe ordering `direction` must be the same for each item in the array.',
    ),
  'query?': type('string').describe(
    'The query to perform. A query is a logical expression that is very similar\nto a SQL `SELECT` statement. Values in the search query can be turned into\nparameters specified in the `query_param` arguments list to prevent having\nto manually insert search values into the query string.\n\nFor example, a value of `:amount` would represent the `amount` value in\n`query_params` object.',
  ),
  'query_params?': type({
    '[string]': type('string').describe(
      'The value for the argument being used in the metadata search.\n\nThe type of this parameter must match the type of the corresponding\nmetadata template field.',
    ),
  }).describe(
    'Set of arguments corresponding to the parameters specified in the\n`query`. The type of each parameter used in the `query_params` must match\nthe type of the corresponding metadata template field.',
  ),
}).describe('Create a search using SQL-like syntax to return items that match specific\nmetadata.')

export type MetadataQuery = typeof MetadataQuerySchema.infer

export const MetadataQueryIndexSchema = type({
  'fields?': type(
    type({
      'key?': type('string').describe('The metadata template field key.'),
      'sort_direction?': type("'asc' | 'desc'").describe('The sort direction of the field.'),
    }).describe('The field which makes up the index.'),
  )
    .array()
    .describe('A list of template fields which make up the index.'),
  'id?': type('string').describe('The ID of the metadata query index.'),
  status: type("'building' | 'active' | 'disabled'").describe(
    'The status of the metadata query index',
  ),
  type: type('string').describe('Value is always `metadata_query_index`'),
}).describe('A metadata query index')

export type MetadataQueryIndex = typeof MetadataQueryIndexSchema.infer

export const MetadataQueryIndicesSchema = type({
  'entries?': type(MetadataQueryIndexSchema)
    .array()
    .describe('A collection of metadata query indices.'),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The limit that was used for this request.'),
  'next_marker?': type('string').describe('The marker for the start of the next page of results.'),
}).describe('A collection of metadata query indices.')

export type MetadataQueryIndices = typeof MetadataQueryIndicesSchema.infer

export const MetadataQueryResultsSchema = type({
  'entries?': type(type(FileSchema).or(FolderSchema))
    .array()
    .describe(
      'The mini representation of the files and folders that match the search\nterms.\n\nBy default, this endpoint returns only the most basic info about the\nitems. To get additional fields for each item, including any of the\nmetadata, use the `fields` attribute in the query.',
    ),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
    ),
  'next_marker?': type('string').describe('The marker for the start of the next page of results.'),
}).describe('A page of files and folders that matched the metadata query.')

export type MetadataQueryResults = typeof MetadataQueryResultsSchema.infer

export const MetadataTemplateSchema = type({
  'copyInstanceOnItemCopy?': type('boolean').describe(
    'Whether or not to include the metadata when a file or folder is copied.',
  ),
  'displayName?': type('string')
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe(
      'The display name of the template. This can be seen in the Box web app\nand mobile apps.',
    ),
  'fields?': type(
    type(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('A description of the field. This is not shown to the user.'),
        displayName: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe(
            'The display name of the field as it is shown to the user in the web and\nmobile apps.',
          ),
        'hidden?': type('boolean').describe(
          'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
        ),
        key: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
          ),
        'options?': type(
          type({
            key: type('string').describe(
              'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
            ),
          }).describe(
            'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
          ),
        )
          .array()
          .describe(
            'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
          ),
        type: type("'string' | 'float' | 'date' | 'enum' | 'multiSelect'").describe(
          'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
        ),
      }).describe(
        'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
      ),
    )
      .and(
        type({
          'id?': type('string').describe('The unique ID of the metadata template field.'),
          'options?': type(
            type(
              type({
                key: type('string').describe(
                  'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                ),
              }).describe(
                'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
              ),
            )
              .and(
                type({
                  'id?': type('string').describe(
                    'The internal unique identifier of the the option.',
                  ),
                }),
              )
              .describe(
                'An option for a Metadata Template Field.\n\nOptions are only present for fields of type `enum` and\n`multiSelect`. Options represent the value(s) a user can\nselect for the field either through the UI or through the API.',
              ),
          )
            .array()
            .describe(
              'A list of options for this field. This is used in combination\nwith the `enum` and `multiSelect` field types.',
            ),
        }),
      )
      .describe(
        'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
      ),
  )
    .array()
    .describe(
      'An ordered list of template fields which are part of the template. Each\nfield can be a regular text field, date field, number field, as well as a\nsingle or multi-select list.',
    ),
  'hidden?': type('boolean').describe(
    'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
  ),
  'id?': type('string').describe('The ID of the metadata template.'),
  'scope?': type('string').describe(
    'The scope of the metadata template can either be `global` or\n`enterprise_*`. The `global` scope is used for templates that are\navailable to any Box enterprise. The `enterprise_*` scope represents\ntemplates that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
  ),
  'templateKey?': type('string')
    .and(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'A unique identifier for the template. This identifier is unique across\nthe `scope` of the enterprise to which the metadata template is being\napplied, yet is not necessarily unique across different enterprises.',
    ),
  type: type("'metadata_template'").describe('`metadata_template`'),
}).describe('A template for metadata that can be applied to files and folders')

export type MetadataTemplate = typeof MetadataTemplateSchema.infer

export const MetadataTemplatesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(MetadataTemplateSchema).array() }))
  .describe('A list of metadata templates')

export type MetadataTemplates = typeof MetadataTemplatesSchema.infer

export const MetadatasSchema = type({
  'entries?': type(MetadataSchema)
    .array()
    .describe('A list of metadata instances, as applied to this file or folder.'),
  'limit?': type('number.integer').describe('The limit that was used for this page of results.'),
}).describe('A list of metadata instances that have been applied to a file or folder.')

export type Metadatas = typeof MetadatasSchema.infer

export const OAuth2ErrorSchema = type({
  'error?': type('string').describe('The type of the error returned.'),
  'error_description?': type('string').describe('The type of the error returned.'),
}).describe('An OAuth 2.0 error')

export type OAuth2Error = typeof OAuth2ErrorSchema.infer

export const PostOAuth2RevokeSchema = type({
  'client_id?': type('string').describe(
    'The Client ID of the application requesting to revoke the\naccess token.',
  ),
  'client_secret?': type('string').describe(
    'The client secret of the application requesting to revoke\nan access token.',
  ),
  'token?': type('string').describe('The access token to revoke.'),
  grant_type: 'unknown',
}).describe('A request to revoke an OAuth 2.0 token')

export type PostOAuth2Revoke = typeof PostOAuth2RevokeSchema.infer

export const PostOAuth2TokenSchema = type({
  'actor_token?': type('string').describe(
    'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
  ),
  'actor_token_type?': type("'urn:ietf:params:oauth:token-type:id_token'").describe(
    'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
  ),
  'assertion?': type('string').describe(
    'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
  ),
  'box_shared_link?': type('string.url').describe(
    'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
  ),
  'box_subject_id?': type('string').describe(
    'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
  ),
  'box_subject_type?': type("'enterprise' | 'user'").describe(
    'Used in combination with `client_credentials` as the `grant_type`.',
  ),
  'client_id?': type('string').describe(
    'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
  ),
  'client_secret?': type('string').describe(
    'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
  ),
  'code?': type('string').describe(
    'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
  ),
  grant_type: type(
    "'authorization_code' | 'refresh_token' | 'client_credentials' | 'urn:ietf:params:oauth:grant-type:jwt-bearer' | 'urn:ietf:params:oauth:grant-type:token-exchange'",
  ).describe(
    'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
  ),
  'refresh_token?': type('string').describe(
    'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
  ),
  'resource?': type('string.url').describe(
    'Full URL for the file that the token should be generated for.',
  ),
  'scope?': type('string').describe(
    'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**.',
  ),
  'subject_token?': type('string').describe(
    'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
  ),
  'subject_token_type?': type("'urn:ietf:params:oauth:token-type:access_token'").describe(
    'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
  ),
}).describe('A request for a new OAuth 2.0 token')

export type PostOAuth2Token = typeof PostOAuth2TokenSchema.infer

export const PostOAuth2TokenRefreshAccessTokenSchema = type({
  client_id: type('string').describe(
    'The client ID of the application requesting to refresh the token.',
  ),
  client_secret: type('string').describe(
    'The client secret of the application requesting to refresh the token.',
  ),
  grant_type: type("'refresh_token'").describe(
    'The type of request being made, in this case a refresh request.',
  ),
  refresh_token: type('string').describe('The refresh token to refresh.'),
}).describe(
  'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
)

export type PostOAuth2TokenRefreshAccessToken = typeof PostOAuth2TokenRefreshAccessTokenSchema.infer

export const RealtimeServerSchema = type({
  'max_retries?': type('number.integer').describe(
    'The maximum number of retries this server will\nallow before a new long poll should be started by\ngetting a [new list of server](#options-events).',
  ),
  'retry_timeout?': type('number.integer').describe(
    'The maximum number of seconds without a response\nafter which you should retry the long poll connection.\n\nThis helps to overcome network issues where the long\npoll looks to be working but no packages are coming\nthrough.',
  ),
  'ttl?': type('number.integer').describe('The time in minutes for which this server is available'),
  'type?': type('string').describe('`realtime_server`'),
  'url?': type('string').describe('The URL for the server.'),
}).describe('A real-time server that can be used for\nlong polling user events')

export type RealtimeServer = typeof RealtimeServerSchema.infer

export const RealtimeServersSchema = type({
  'chunk_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items in this response.'),
  'entries?': type(RealtimeServerSchema).array(),
}).describe('A list of real-time servers that can\nbe used for long-polling.')

export type RealtimeServers = typeof RealtimeServersSchema.infer

export const RecentItemSchema = type({
  'interacted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the most recent interaction.'),
  'interaction_shared_link?': type('string').describe(
    'If the item was accessed through a shared link it will appear here,\notherwise this will be null.',
  ),
  'interaction_type?': type(
    "'item_preview' | 'item_upload' | 'item_comment' | 'item_open' | 'item_modify'",
  ).describe('The most recent type of access the user performed on\nthe item.'),
  'item?': type(type(type(FileSchema).or(FolderSchema)).or(WebLinkSchema)).and(
    type('unknown').describe('The item that was recently accessed.'),
  ),
  'type?': type('string').describe('`recent_item`'),
}).describe('A recent item accessed by a user.')

export type RecentItem = typeof RecentItemSchema.infer

export const RecentItemsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(RecentItemSchema).array() }))
  .describe('A list of recent items.')

export type RecentItems = typeof RecentItemsSchema.infer

export const RetentionPoliciesSchema = type(
  type({
    'entries?': type(RetentionPolicyMiniSchema)
      .array()
      .describe('A list in which each entry represents a retention policy object.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination'),
  )
  .describe('A list of retention policies.')

export type RetentionPolicies = typeof RetentionPoliciesSchema.infer

export const RetentionPolicySchema = type(RetentionPolicyMiniSchema)
  .and(
    type({
      'are_owners_notified?': type('boolean').describe(
        'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
      ),
      'assignment_counts?': type({
        'enterprise?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of enterprise assignments this policy has. The maximum value is 1.',
          ),
        'folder?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folder assignments this policy has.'),
        'metadata_template?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of metadata template assignments this policy has.'),
      }).describe('Counts the retention policy assignments for each item type.'),
      'can_owner_extend_retention?': type('boolean').describe(
        'Determines if the owner of items under the policy\ncan extend the retention when the original\nretention duration is about to end.',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the retention policy object was created.'),
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe(
          'A mini user object representing the user that\ncreated the retention policy.',
        ),
      ),
      'custom_notification_recipients?': type(UserMiniSchema)
        .array()
        .describe('A list of users notified when the retention policy duration is about to end.'),
      'description?': type('string').describe(
        'The additional text description of the retention policy.',
      ),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the retention policy object was last modified.'),
      'policy_type?': type("'finite' | 'indefinite'").describe(
        'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
      ),
      'retention_type?': type("'modifiable' | 'non-modifiable'").describe(
        'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\n you can add or remove folders, shorten or lengthen\n the policy duration, or delete the assignment.\n Use this type if your retention policy\n is not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\n only in a limited way: add a folder, lengthen the duration,\n retire the policy, change the disposition action\n or notification settings. You cannot perform other actions,\n such as deleting the assignment or shortening the\n policy duration. Use this type to ensure\n compliance with regulatory retention policies.',
      ),
      'status?': type("'active' | 'retired'").describe(
        'The status of the retention policy. The status of\na policy will be `active`, unless explicitly retired by an\nadministrator, in which case the status will be `retired`.\nOnce a policy has been retired, it cannot become\nactive again.',
      ),
    }),
  )
  .describe(
    'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can create retention\npolicies and then later assign them to specific folders, metadata\ntemplates, or their entire enterprise.  To use this feature, you must\nhave the manage retention policies scope enabled\nfor your API key via your application management console.',
  )

export type RetentionPolicy = typeof RetentionPolicySchema.infer

export const RetentionPolicyAssignmentSchema = type({
  'assigned_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the retention policy assignment object was\ncreated.'),
  'assigned_by?': type(UserMiniSchema).and(
    type('unknown').describe(
      'A mini user object representing the user that\ncreated the retention policy assignment.',
    ),
  ),
  'assigned_to?': type({
    'id?': type('string').describe(
      'The ID of the folder, enterprise, or metadata template\nthe policy is assigned to.',
    ),
    'type?': type("'folder' | 'enterprise' | 'metadata_template'").describe(
      'The type of resource the policy is assigned to.',
    ),
  }).describe(
    'The `type` and `id` of the content that is under\nretention. The `type` can either be `folder`\n`enterprise`, or `metadata_template`.',
  ),
  'filter_fields?': type(
    type(
      type(
        type({
          'field?': type('string | null').describe('The metadata attribute key id.'),
          'value?': type('string | null').describe(
            'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
          ),
        }),
      ).or('null'),
    ).array(),
  )
    .or('null')
    .describe(
      'An array of field objects. Values are only returned if the `assigned_to`\ntype is `metadata_template`. Otherwise, the array is blank.',
    ),
  'id?': type('string').describe('The unique identifier for a retention policy assignment.'),
  'retention_policy?': type(RetentionPolicyMiniSchema).and(
    type('unknown').describe(
      'A mini representation of a retention policy object\nthat has been assigned to the content.',
    ),
  ),
  'start_date_field?': type('string').describe('The date the retention policy assignment begins.'),
  'type?': type("'retention_policy_assignment'").describe('`retention_policy_assignment`'),
}).describe(
  'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
)

export type RetentionPolicyAssignment = typeof RetentionPolicyAssignmentSchema.infer

export const RetentionPolicyAssignmentBaseSchema = type({
  id: type('string').describe('The unique identifier that represents a file version.'),
  type: type("'retention_policy_assignment'").describe('`retention_policy_assignment`'),
}).describe('A base representation of a retention policy assignment.')

export type RetentionPolicyAssignmentBase = typeof RetentionPolicyAssignmentBaseSchema.infer

export const RetentionPolicyAssignmentsSchema = type(
  type({ 'entries?': type(RetentionPolicyAssignmentBaseSchema).array() }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination'),
  )
  .describe('A list of retention policy assignments.')

export type RetentionPolicyAssignments = typeof RetentionPolicyAssignmentsSchema.infer

export const SearchResultWithSharedLinkSchema = type({
  'accessible_via_shared_link?': type('string.url').describe(
    'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
  ),
  'item?': type(type(type(FileSchema).or(FolderSchema)).or(WebLinkSchema)).and(
    type('unknown').describe('The file, folder or web link that matched the\nsearch query.'),
  ),
  'type?': type('string').describe('The result type. The value is always `search_result`.'),
}).describe(
  'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
)

export type SearchResultWithSharedLink = typeof SearchResultWithSharedLinkSchema.infer

export const SearchResultsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
      ),
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
      ),
  }),
)
  .and(
    type({
      'entries?': type(type(type(FileSchema).or(FolderSchema)).or(WebLinkSchema))
        .array()
        .describe('The search results for the query provided.'),
    }),
  )
  .describe('A list of files, folders and web links that matched the search query.')

export type SearchResults = typeof SearchResultsSchema.infer

export const SearchResultsWithSharedLinksSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
      ),
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
      ),
  }),
)
  .and(
    type({
      'entries?': type(SearchResultWithSharedLinkSchema)
        .array()
        .describe(
          'The search results for the query provided, including the\nadditional information about any shared links through\nwhich the item has been shared with the user.',
        ),
    }),
  )
  .describe(
    'A list of files, folders and web links that matched the search query,\nincluding the additional information about any shared links through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the `include_recent_shared_links`\nquery parameter has been set to `true`.',
  )

export type SearchResultsWithSharedLinks = typeof SearchResultsWithSharedLinksSchema.infer

export const SessionTerminationMessageSchema = type({
  'message?': type('string').describe('The unique identifier for the termination job status'),
}).describe('A message informing about the\ntermination job status')

export type SessionTerminationMessage = typeof SessionTerminationMessageSchema.infer

export const ShieldInformationBarrierSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO date time string when this\nshield information barrier object was created.'),
  'created_by?': type(UserBaseSchema).and(
    type('unknown').describe('The user who created this shield information barrier.'),
  ),
  'enabled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO date time string when this shield information barrier was enabled.'),
  'enabled_by?': type(UserBaseSchema).and(
    type('unknown').describe('The user that enabled this shield information barrier.'),
  ),
  'enterprise?': type(EnterpriseBaseSchema).and(
    type('unknown').describe('The `type` and `id` of enterprise this barrier is under.'),
  ),
  'id?': type('string').describe('The unique identifier for the shield information barrier'),
  'status?': type("'draft' | 'pending' | 'disabled' | 'enabled' | 'invalid'").describe(
    'Status of the shield information barrier',
  ),
  'type?': type("'shield_information_barrier'").describe(
    'The type of the shield information barrier',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO date time string when this shield information barrier was updated.'),
  'updated_by?': type(UserBaseSchema).and(
    type('unknown').describe('The user that updated this shield information barrier.'),
  ),
}).describe('A standard representation of a\nshield information barrier object')

export type ShieldInformationBarrier = typeof ShieldInformationBarrierSchema.infer

export const ShieldInformationBarrierBaseSchema = type({
  'id?': type('string').describe('The unique identifier for the shield information barrier'),
  'type?': type("'shield_information_barrier'").describe(
    'The type of the shield information barrier',
  ),
}).describe('A base representation of a\nshield information barrier object')

export type ShieldInformationBarrierBase = typeof ShieldInformationBarrierBaseSchema.infer

export const ShieldInformationBarrierReferenceSchema = type({
  'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
}).describe('A shield information barrier reference for requests and responses')

export type ShieldInformationBarrierReference = typeof ShieldInformationBarrierReferenceSchema.infer

export const ShieldInformationBarrierReportBaseSchema = type({
  'id?': type('string').describe('The unique identifier for the shield information barrier report'),
  'type?': type("'shield_information_barrier_report'").describe(
    'The type of the shield information barrier report',
  ),
}).describe('A base representation of a\nshield information barrier report object')

export type ShieldInformationBarrierReportBase =
  typeof ShieldInformationBarrierReportBaseSchema.infer

export const ShieldInformationBarrierReportDetailsSchema = type({
  'details?': type({ 'folder_id?': type('string').describe('Folder ID for locating this report') }),
}).describe(
  'Indicates which folder the report\nfile is located and any errors when generating the report.',
)

export type ShieldInformationBarrierReportDetails =
  typeof ShieldInformationBarrierReportDetailsSchema.infer

export const ShieldInformationBarrierReportSchema = type(ShieldInformationBarrierReportBaseSchema)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO date time string when this\nshield information barrier report object was created.',
      ),
      'created_by?': type(UserBaseSchema).and(
        type('unknown').describe('The user who created this shield information barrier report.'),
      ),
      'details?': ShieldInformationBarrierReportDetailsSchema,
      'shield_information_barrier?': ShieldInformationBarrierReferenceSchema,
      'status?': type("'pending' | 'error' | 'done' | 'cancelled'").describe(
        'Status of the shield information report',
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO date time string when this\nshield information barrier report was updated.'),
    }),
  )
  .describe('A standard representation\nof a shield information barrier report object')

export type ShieldInformationBarrierReport = typeof ShieldInformationBarrierReportSchema.infer

export const ShieldInformationBarrierSegmentSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO date time string when this shield information\nbarrier object was created.'),
  'created_by?': type(UserBaseSchema).and(
    type('unknown').describe('The user who created this shield information barrier segment.'),
  ),
  'description?': type('string').describe('Description of the shield information barrier segment'),
  'id?': type('string').describe(
    'The unique identifier for the shield information barrier segment',
  ),
  'name?': type('string').describe('Name of the shield information barrier segment'),
  'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
  'type?': type("'shield_information_barrier_segment'").describe(
    'The type of the shield information barrier segment',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO date time string when this\nshield information barrier segment was updated.'),
  'updated_by?': type(UserBaseSchema).and(
    type('unknown').describe('The user that updated this shield information barrier segment.'),
  ),
}).describe('A shield information barrier segment object')

export type ShieldInformationBarrierSegment = typeof ShieldInformationBarrierSegmentSchema.infer

export const ShieldInformationBarrierSegmentMemberBaseSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the\nshield information barrier segment member',
  ),
  'type?': type("'shield_information_barrier_segment_member'").describe(
    'The type of the shield information barrier segment member',
  ),
}).describe('A base representation of a\nshield information barrier segment member object')

export type ShieldInformationBarrierSegmentMemberBase =
  typeof ShieldInformationBarrierSegmentMemberBaseSchema.infer

export const ShieldInformationBarrierSegmentMemberMiniSchema = type(
  ShieldInformationBarrierSegmentMemberBaseSchema,
)
  .and(
    type({
      'user?': type(UserBaseSchema).and(
        type('unknown').describe(
          'The `type` and `id` of the requested shield information barrier segment member.',
        ),
      ),
    }),
  )
  .describe('A mini representation of a\nshield information barrier segment member object')

export type ShieldInformationBarrierSegmentMemberMini =
  typeof ShieldInformationBarrierSegmentMemberMiniSchema.infer

export const ShieldInformationBarrierSegmentMemberSchema = type(
  ShieldInformationBarrierSegmentMemberMiniSchema,
)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO date time string when this shield\ninformation barrier object was created.'),
      'created_by?': type(UserBaseSchema).and(
        type('unknown').describe(
          'The user who created this shield information barrier segment member.',
        ),
      ),
      'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
      'shield_information_barrier_segment?': type({
        'id?': type('string').describe(
          'The ID reference of the requesting\nshield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the shield information barrier segment',
        ),
      }).describe('The `type` and `id` of the requested\nshield information barrier segment.'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO date time string when this\nshield information barrier segment Member was updated.',
      ),
      'updated_by?': type(UserBaseSchema).and(
        type('unknown').describe(
          'The user that updated this shield information barrier segment Member.',
        ),
      ),
      'user?': type(UserBaseSchema).and(
        type('unknown').describe(
          'The `type` and `id` of the requested shield information barrier segment member.',
        ),
      ),
    }),
  )
  .describe('A standard representation of a\nshield information barrier segment member object')

export type ShieldInformationBarrierSegmentMember =
  typeof ShieldInformationBarrierSegmentMemberSchema.infer

export const ShieldInformationBarrierSegmentRestrictionBaseSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the\nshield information barrier segment restriction.',
  ),
  'type?': type("'shield_information_barrier_segment_restriction'").describe(
    'Shield information barrier segment restriction',
  ),
  shield_information_barrier_segment: 'unknown',
  restricted_segment: 'unknown',
}).describe(
  'A base representation of\na segment restriction object for\nthe shield information barrier',
)

export type ShieldInformationBarrierSegmentRestrictionBase =
  typeof ShieldInformationBarrierSegmentRestrictionBaseSchema.infer

export const ShieldInformationBarrierSegmentRestrictionMiniSchema = type(
  ShieldInformationBarrierSegmentRestrictionBaseSchema,
)
  .and(
    type({
      'restricted_segment?': type({
        'id?': type('string').describe(
          'The ID reference of the\nrestricted shield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the shield information segment',
        ),
      }).describe('The `type` and `id` of the\nrestricted shield information barrier segment.'),
      'shield_information_barrier_segment?': type({
        'id?': type('string').describe(
          'The ID reference of the\nrequesting shield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the shield information barrier segment',
        ),
      }).describe('The `type` and `id` of the\nrequested shield information barrier segment.'),
    }),
  )
  .describe(
    'A mini representation of\na segment restriction object for\nthe shield information barrier',
  )

export type ShieldInformationBarrierSegmentRestrictionMini =
  typeof ShieldInformationBarrierSegmentRestrictionMiniSchema.infer

export const ShieldInformationBarrierSegmentRestrictionSchema = type(
  ShieldInformationBarrierSegmentRestrictionMiniSchema,
)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO date time string when this\nshield information barrier\nSegment Restriction object was created.',
      ),
      'created_by?': type(UserBaseSchema).and(
        type('unknown').describe(
          'The user who created this shield information barrier segment Restriction.',
        ),
      ),
      'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO date time string when this\nshield information barrier segment\nRestriction was updated.',
      ),
      'updated_by?': type(UserBaseSchema).and(
        type('unknown').describe(
          'The user that updated this shield information barrier segment Restriction.',
        ),
      ),
    }),
  )
  .describe(
    'A standard representation of a\nsegment restriction of a shield information barrier\nobject',
  )

export type ShieldInformationBarrierSegmentRestriction =
  typeof ShieldInformationBarrierSegmentRestrictionSchema.infer

export const SignRequestPrefillTagSchema = type({
  'checkbox_value?': type('boolean').describe('Checkbox prefill value'),
  'date_value?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date prefill value'),
  'document_tag_id?': type('string').describe(
    'This references the ID of a specific tag contained in a file of the sign request.',
  ),
  'text_value?': type('string').describe('Text prefill value'),
}).describe(
  'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
)

export type SignRequestPrefillTag = typeof SignRequestPrefillTagSchema.infer

export const SignRequestBaseSchema = type({
  'are_reminders_enabled?': type('boolean').describe(
    'Reminds signers to sign a document on day 3, 8, 13 and 18. Reminders are only sent to outstanding signers.',
  ),
  'are_text_signatures_enabled?': type('boolean').describe(
    'Disables the usage of signatures generated by typing (text).',
  ),
  'days_valid?': type('number.integer >= 0 & number.integer <= 730 | null').describe(
    'Number of days after which this request will automatically expire if not completed.',
  ),
  'declined_redirect_url?': type('string | null').describe(
    'The uri that a signer will be redirected to after declining to sign a document.',
  ),
  'email_message?': type('string | null').describe(
    'Message to include in sign request email. The field is cleaned through sanitization of specific characters. However, some html tags are allowed. Links included in the message are also converted to hyperlinks in the email. The message may contain the following html tags including `a`, `abbr`, `acronym`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and `strong`. Be aware that when the text to html ratio is too high, the email may end up in spam filters. Custom styles on these tags are not allowed. If this field is not passed, a default message will be used.',
  ),
  'email_subject?': type('string | null').describe(
    'Subject of sign request email. This is cleaned by sign request. If this field is not passed, a default subject will be used.',
  ),
  'external_id?': type('string | null').describe(
    'This can be used to reference an ID in an external system that the sign request is related to.',
  ),
  'is_document_preparation_needed?': type('boolean').describe(
    'Indicates if the sender should receive a `prepare_url` in the response to complete document preparation via UI.',
  ),
  'is_phone_verification_required_to_view?': type('boolean | null').describe(
    'Forces signers to verify a text message prior to viewing the document. You must specify the phone number of signers to have this setting apply to them.',
  ),
  'name?': type('string').describe('Name of the sign request.'),
  parent_folder: type(FolderMiniSchema).and(
    type('unknown').describe(
      'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used.',
    ),
  ),
  'prefill_tags?': type(SignRequestPrefillTagSchema)
    .array()
    .describe(
      "When a document contains sign related tags in the content, you can prefill them using this `prefill_tags` by referencing the 'id' of the tag as the `external_id` field of the prefill tag.",
    ),
  'redirect_url?': type('string | null').describe(
    'When specified, signature request will be redirected to this url when a document is signed.',
  ),
  source_files: 'unknown',
}).describe('A request to create a sign request object')

export type SignRequestBase = typeof SignRequestBaseSchema.infer

export const SignRequestCreateSignerSchema = type({
  'declined_redirect_url?': type('string | null').describe(
    'The URL that a signer will be redirect\nto after declining to sign a document.\nDefining this URL overrides default or global\ndeclined redirect URL settings for a specific signer.',
  ),
  email: type('string').describe('Email address of the signer'),
  'embed_url_external_user_id?': type('string').describe(
    'User ID for the signer in an external application responsible\nfor authentication when accessing the embed URL.',
  ),
  'is_in_person?': type('boolean').describe(
    'Used in combination with an embed URL for a sender. After the\nsender signs, they are redirected to the next `in_person` signer.',
  ),
  'login_required?': type('boolean | null').describe(
    'If set to true, signer will need to login to a Box account\nbefore signing the request. If the signer does not have\nan existing account, they will have an option to create\na free Box account.',
  ),
  'order?': type('number.integer >= 0').describe('Order of the signer'),
  'password?': type('string').describe(
    'If set, the signer is required to enter the password before they are able\nto sign a document. This field is write only.',
  ),
  'redirect_url?': type('string | null').describe(
    'The URL that a signer will be redirected\nto after signing a document. Defining this URL\noverrides default or global redirect URL\nsettings for a specific signer.\nIf no declined redirect URL is specified,\nthis URL will be used for decline actions as well.',
  ),
  'role?': type("'signer' | 'approver' | 'final_copy_reader'").describe(
    'Defines the role of the signer in the sign request. A `signer`\nmust sign the document and an `approver` must approve the document. A\n`final_copy_reader` only receives the final signed document and signing\nlog.',
  ),
  'verification_phone_number?': type('string').describe(
    'If set, this phone number is be used to verify the signer\nvia two factor authentication before they are able to sign the document.',
  ),
}).describe('The schema for a Signer in a POST Sign Request request body')

export type SignRequestCreateSigner = typeof SignRequestCreateSignerSchema.infer

export const SignRequestSignerInputSchema = type(SignRequestPrefillTagSchema)
  .and(
    type({
      'content_type?': type(
        "'initial' | 'stamp' | 'signature' | 'company' | 'title' | 'email' | 'full_name' | 'first_name' | 'last_name' | 'text' | 'date' | 'checkbox' | 'attachment'",
      ).describe('Content type of input'),
      'page_index?': type('number.integer').describe('Index of page that the input is on'),
      'type?': type("'signature' | 'date' | 'text' | 'checkbox'").describe('Type of input'),
    }),
  )
  .describe('Input created by a Signer on a Sign Request')

export type SignRequestSignerInput = typeof SignRequestSignerInputSchema.infer

export const SignRequestSignerSchema = type(SignRequestCreateSignerSchema)
  .and(
    type({
      'embed_url?': type('string').describe('URL to direct a signer to for signing'),
      'has_viewed_document?': type('boolean').describe(
        'Set to `true` if the signer views the document',
      ),
      'inputs?': type(SignRequestSignerInputSchema).array(),
      'signer_decision?': type({
        'finalized_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date and Time that the decision was made'),
        'type?': type("'signed' | 'declined'").describe('Type of decision made by the signer'),
      }).describe('Final decision made by the signer'),
    }),
  )
  .describe('The schema for a Signer in a GET Sign Request request body')

export type SignRequestSigner = typeof SignRequestSignerSchema.infer

export const SignRequestSchema = type(SignRequestBaseSchema)
  .and(
    type({
      'auto_expire_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Uses `days_valid` to calculate the date and time, in GMT, the sign request will expire if unsigned.',
        ),
      'id?': type('string').describe('Sign request ID'),
      'prepare_url?': type('string | null').describe(
        'This URL is returned if `is_document_preparation_needed` is\nset to `true` in the request. It is used to prepare the sign request\nvia UI. The sign request is not sent until preparation is complete.',
      ),
      'sign_files?': type({
        'files?': type(FileMiniSchema).array(),
        'is_ready_for_download?': type('boolean').describe(
          'Indicates whether the `sign_files` documents are processing\nand the PDFs may be out of date. A change to any document\nrequires processing on all `sign_files`. We\nrecommended waiting until processing is finished\n(and this value is true) before downloading the PDFs.',
        ),
      }).describe(
        'List of files that will be signed, which are copies of the original\nsource files. A new version of these files are created as signers sign\nand can be downloaded at any point in the signing process.',
      ),
      'signature_color?': type('string | null').describe(
        'Force a specific color for the signature (blue, black, or red).',
      ),
      'signers?': type(SignRequestSignerSchema)
        .array()
        .describe('Array of signers for the sign request'),
      'signing_log?': type(FileMiniSchema).and(
        type('unknown').describe(
          'Reference to a file that holds a log of all signer activity for\nthe request',
        ),
      ),
      'source_files?': type(FileMiniSchema)
        .array()
        .describe(
          'List of files to create a signing document from. Only the ID and type fields are required for each file. The array will be empty if the `source_files` are deleted.',
        ),
      'status?': type(
        "'converting' | 'created' | 'sent' | 'viewed' | 'signed' | 'cancelled' | 'declined' | 'error_converting' | 'error_sending' | 'expired'",
      ).describe('Describes the status of the sign request'),
      'type?': type("'sign-request'").describe('object type'),
    }),
  )
  .describe('A Sign Request Object')

export type SignRequest = typeof SignRequestSchema.infer

export const SignRequestCreateRequestSchema = type(SignRequestBaseSchema)
  .and(
    type({
      'signature_color?': type("'blue' | 'black' | 'red' | null").describe(
        'Force a specific signature color (blue, black, or red).',
      ),
      'signers?': type(SignRequestCreateSignerSchema)
        .array()
        .describe(
          'Array of signers for the sign request. 35 is the\nmax number of signers permitted.',
        ),
      'source_files?': type(FileMiniSchema)
        .array()
        .describe(
          'List of files to create a signing document from. This is currently\nlimited to 10 files. Only the ID and type fields are required\nfor each file. The array will be empty if the `source_files`\nare deleted.',
        ),
    }),
  )
  .describe('A request to create a sign request object')

export type SignRequestCreateRequest = typeof SignRequestCreateRequestSchema.infer

export const SignRequestsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(SignRequestSchema).array() }))
  .describe(
    'A standard representation of a sign request, as returned from any Box Sign\nAPI endpoints by default.',
  )

export type SignRequests = typeof SignRequestsSchema.infer

export const SkillCardSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The optional date and time this card was created at.'),
  'duration?': type('number.integer').describe(
    'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
  ),
  'entries?': type(
    type({
      'appears?': type(
        type({
          'end?': type('number.integer').describe(
            'The time in seconds when an\nentry should stop appearing on a timeline. For\na `skill_card_type` of `transcript` this value\nis ignored.',
          ),
          'start?': type('number.integer').describe(
            'The time in seconds when an\nentry should start appearing on a timeline.',
          ),
        }).describe('The timestamp for an entry.'),
      )
        .array()
        .describe(
          'Defines a list of timestamps for an entry. This is\nused with a `skill_card_type` of `transcript` as\nwell as `timeline` to place items on a timeline.\n\nFor a `skill_card_type` of `transcript` there can\nonly be one entry in this list for each item, and\nonly the `start` time is used to place the\ntranscript on the timeline.',
        ),
      'image_url?': type('string').describe(
        'The image to show on a for an entry that appears\non a timeline. This image URL is required for any\n`timeline` cards. The image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
      ),
      'text?': type('string').describe(
        'The text of the entry. This would be the actual\nkeyword in a `keyword` card, the line of a\ntranscript in a `transcript` card, or the display\nname for an item when using the `timeline` entry.',
      ),
    }).describe('An entry in the `entries` attribute of a metadata card'),
  )
    .array()
    .describe(
      'An optional list of entries in the metadata card.\n\nThis field is used with a `skill_card_type` of\n`transcript`, `keyword` or `timeline`.',
    ),
  invocation: type({
    id: type('string').describe(
      'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
    ),
    type: type("'skill_invocation'").describe('`skill_invocation`'),
  }).describe(
    'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  ),
  skill: type({
    id: type('string').describe(
      'A custom identifier that represent the service that\napplied this metadata.',
    ),
    type: type("'service'").describe('`service`'),
  }).describe('The service that applied this metadata.'),
  'skill_card_title?': type({
    'code?': type('string').describe('An optional identifier for the title.'),
    message: type('string').describe('The actual title to show in the UI.'),
  }).describe('The title of the card.'),
  skill_card_type: type("'transcript' | 'keyword' | 'timeline' | 'status'").describe(
    'The type of card to add to the file.',
  ),
  'status?': type({
    code: type(
      "'invoked' | 'processing' | 'success' | 'transient_failure' | 'permanent_failure'",
    ).describe(
      'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
    ),
    'message?': type('string').describe(
      'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
    ),
  }).describe(
    'Used with a card of type `status` to set the status of the skill. This can be used to show a message to the user while the Skill is processing the data.',
  ),
  type: type("'skill_card'").describe('`skill_card`'),
}).describe('A generic Box Skill metadata card.')

export type SkillCard = typeof SkillCardSchema.infer

export const TimelineSkillCardSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The optional date and time this card was created at.'),
  'duration?': type('number.integer').describe('An total duration in seconds of the timeline.'),
  entries: type(
    type({
      'appears?': type(
        type({
          'end?': type('number.integer').describe(
            'The time in seconds when an\nentry should stop appearing on a timeline.',
          ),
          'start?': type('number.integer').describe(
            'The time in seconds when an\nentry should start appearing on a timeline.',
          ),
        }).describe('The timestamp for an entry.'),
      )
        .array()
        .describe(
          'Defines a list of timestamps for when this item should appear on the\ntimeline.',
        ),
      'image_url?': type('string').describe(
        'The image to show on a for an entry that appears\non a timeline. This image URL is required for every entry.\n\nThe image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
      ),
      'text?': type('string').describe(
        'The text of the entry. This would be the display\nname for an item being placed on the timeline, for example the name\nof the person who was detected in a video.',
      ),
    }).describe("An single item that's placed on multiple items on the timeline."),
  )
    .array()
    .describe('A list of entries on the timeline.'),
  invocation: type({
    id: type('string').describe(
      'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
    ),
    type: type("'skill_invocation'").describe('`skill_invocation`'),
  }).describe(
    'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  ),
  skill: type({
    id: type('string').describe(
      'A custom identifier that represent the service that\napplied this metadata.',
    ),
    type: type("'service'").describe('`service`'),
  }).describe('The service that applied this metadata.'),
  'skill_card_title?': type({
    'code?': type('string').describe('An optional identifier for the title.'),
    message: type('string').describe('The actual title to show in the UI.'),
  }).describe('The title of the card.'),
  skill_card_type: type("'timeline'").describe('`timeline`'),
  type: type("'skill_card'").describe('`skill_card`'),
}).describe('A Box Skill metadata card that places a list of images on a\ntimeline.')

export type TimelineSkillCard = typeof TimelineSkillCardSchema.infer

export const TranscriptSkillCardSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The optional date and time this card was created at.'),
  'duration?': type('number.integer').describe(
    'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
  ),
  entries: type(
    type({
      'appears?': type(
        type({
          'start?': type('number.integer').describe(
            'The time in seconds when an\nentry should start appearing on a timeline.',
          ),
        }).describe('The timestamp for an entry.'),
      )
        .array()
        .describe(
          'Defines when a transcribed bit of text appears. This only includes a\nstart time and no end time.',
        ),
      'text?': type('string').describe(
        'The text of the entry. This would be the transcribed text assigned\nto the entry on the timeline.',
      ),
    }).describe('An entry in the `entries` attribute of a metadata card'),
  )
    .array()
    .describe(
      'An list of entries for the card. This represents the individual entries of\nthe transcription.',
    ),
  invocation: type({
    id: type('string').describe(
      'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
    ),
    type: type("'skill_invocation'").describe('`skill_invocation`'),
  }).describe(
    'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  ),
  skill: type({
    id: type('string').describe(
      'A custom identifier that represent the service that\napplied this metadata.',
    ),
    type: type("'service'").describe('`service`'),
  }).describe('The service that applied this metadata.'),
  'skill_card_title?': type({
    'code?': type('string').describe('An optional identifier for the title.'),
    message: type('string').describe('The actual title to show in the UI.'),
  }).describe('The title of the card.'),
  skill_card_type: type("'transcript'").describe('`transcript`'),
  type: type("'skill_card'").describe('`skill_card`'),
}).describe('A Box Skill metadata card that adds a transcript to a file.')

export type TranscriptSkillCard = typeof TranscriptSkillCardSchema.infer

export const StatusSkillCardSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The optional date and time this card was created at.'),
  invocation: type({
    id: type('string').describe(
      'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
    ),
    type: type("'skill_invocation'").describe('`skill_invocation`'),
  }).describe(
    'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  ),
  skill: type({
    id: type('string').describe(
      'A custom identifier that represent the service that\napplied this metadata.',
    ),
    type: type("'service'").describe('`service`'),
  }).describe('The service that applied this metadata.'),
  'skill_card_title?': type({
    'code?': type('string').describe('An optional identifier for the title.'),
    message: type('string').describe('The actual title to show in the UI.'),
  }).describe('The title of the card.'),
  skill_card_type: type("'status'").describe('`status`'),
  status: type({
    code: type(
      "'invoked' | 'processing' | 'success' | 'transient_failure' | 'permanent_failure'",
    ).describe(
      'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
    ),
    'message?': type('string').describe(
      'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
    ),
  }).describe(
    'Sets the status of the skill. This can be used to show a message to the user while the Skill is processing the data, or if it was not able to process the file.',
  ),
  type: type("'skill_card'").describe('`skill_card`'),
}).describe('A Box Skill metadata card that puts a status message in the metadata sidebar.')

export type StatusSkillCard = typeof StatusSkillCardSchema.infer

export const SkillCardsMetadataSchema = type({
  '$canEdit?': type('boolean').describe('Whether the user can edit this metadata'),
  '$id?': type('string.uuid')
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe('A UUID to identify the metadata object'),
  '$parent?': type('string').describe('An ID for the parent folder'),
  '$scope?': type('string').describe(
    'An ID for the scope in which this template\nhas been applied',
  ),
  '$template?': type('string').describe('The name of the template'),
  '$type?': type('string').describe(
    'A unique identifier for the "type" of this instance. This is an internal\nsystem property and should not be used by a client application.',
  ),
  '$typeVersion?': type('number.integer').describe(
    'The last-known version of the template of the object. This is an internal\nsystem property and should not be used by a client application.',
  ),
  '$version?': type('number.integer').describe(
    'The version of the metadata object. Starts at 0 and increases every time\na user-defined property is modified.',
  ),
  'cards?': type(
    type(
      type(type(type(SkillCardSchema).or(KeywordSkillCardSchema)).or(TimelineSkillCardSchema)).or(
        TranscriptSkillCardSchema,
      ),
    ).or(StatusSkillCardSchema),
  )
    .array()
    .describe('A list of Box Skill cards that have been applied to this file.'),
}).describe('The metadata assigned to a using for Box skills.')

export type SkillCardsMetadata = typeof SkillCardsMetadataSchema.infer

export const SkillInvocationSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this invocation was created.'),
  'enterprise?': type(
    type({
      'id?': type('string').describe('The unique identifier for this enterprise.'),
      'name?': type('string').describe('The name of the enterprise'),
      'type?': type("'enterprise'").describe('`enterprise`'),
    }).describe('A representation of a Box enterprise'),
  ).and(type('unknown').describe('The enterprise that this invocation was triggered for')),
  'event?': type(EventSchema).and(
    type('unknown').describe('The event that triggered this invocation'),
  ),
  'id?': type('string').describe('Unique identifier for the invocation request.'),
  'skill?': type(
    type({
      'api_key?': type('string').describe('The client ID of the application'),
      'id?': type('string').describe('The unique identifier for this skill'),
      'name?': type('string').describe('The name of the skill'),
      'type?': type("'skill'").describe('`skill`'),
    }).describe('An object representing a skill'),
  ).and(type('unknown').describe('The skill that triggered this invocation')),
  'source?': type(type(FileSchema).or(FolderSchema)).and(
    type('unknown').describe('The item that caused the invocation to trigger'),
  ),
  'status?': type({
    'additional_info?': type('string').describe('Additional status information.'),
    'error_code?': type('string').describe('Error code information, if error occurred.'),
    'message?': type('string').describe('Status information'),
    'state?': type(
      "'invoked' | 'processing' | 'success' | 'transient_failure' | 'permanent_failure'",
    ).describe(
      'The state of this event.\n\n* `invoked` - Triggered the skill with event details to start\n  applying skill on the file.\n* `processing` - Currently processing.\n* `success` - Completed processing with a success.\n* `transient_failure` - Encountered an issue which can be\n  retried.\n* `permanent_failure` -  Encountered a permanent issue and\n  retry would not help.',
    ),
  }).describe('The details status of this event.'),
  'token?': type({
    'read?': type({
      'access_token?': type('string').describe('The requested access token.'),
      'expires_in?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The time in seconds in seconds by which this token will expire.'),
      'restricted_to?': type('string').describe(
        'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
      ),
      'token_type?': type("'bearer'").describe('The type of access token returned.'),
    }).describe('The basics of an access token'),
    'write?': type({
      'access_token?': type('string').describe('The requested access token.'),
      'expires_in?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The time in seconds in seconds by which this token will expire.'),
      'restricted_to?': type('string').describe(
        'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
      ),
      'token_type?': type("'bearer'").describe('The type of access token returned.'),
    }).describe('The basics of an access token'),
  }).describe('The read-only and read-write access tokens for this item'),
  'trigger?': type('string').describe('Action that triggered the invocation'),
  'type?': type("'skill_invocation'").describe('`skill_invocation`'),
}).describe("The payload of a Box skill as sent to a skill's\n`invocation_url`.")

export type SkillInvocation = typeof SkillInvocationSchema.infer

export const StoragePolicyMiniSchema = type({
  'id?': type('string').describe('The unique identifier for this storage policy'),
  'type?': type("'storage_policy'").describe('`storage_policy`'),
}).describe('A mini description of a Storage Policy object')

export type StoragePolicyMini = typeof StoragePolicyMiniSchema.infer

export const StoragePolicySchema = type(StoragePolicyMiniSchema)
  .and(type({ 'name?': type('string').describe('A descriptive name of the region') }))
  .describe('The Storage Policy object describes the storage zone.')

export type StoragePolicy = typeof StoragePolicySchema.infer

export const StoragePoliciesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(StoragePolicySchema).array() }))
  .describe('A list of storage policies.')

export type StoragePolicies = typeof StoragePoliciesSchema.infer

export const StoragePolicyAssignmentSchema = type({
  'assigned_to?': type(
    type({
      'id?': type('string').describe('The unique identifier for this object'),
      'type?': type('string').describe('The type for this object'),
    }).describe('The bare basic reference for an object'),
  ).and(type('unknown').describe('The enterprise or use the policy is assigned to')),
  'storage_policy?': type(StoragePolicyMiniSchema).and(
    type('unknown').describe('The assigned storage policy'),
  ),
}).describe('The assignment of a storage policy to a user or enterprise')

export type StoragePolicyAssignment = typeof StoragePolicyAssignmentSchema.infer

export const StoragePolicyAssignmentsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(StoragePolicyAssignmentSchema).array() }))
  .describe('A list of storage policy assignments.')

export type StoragePolicyAssignments = typeof StoragePolicyAssignmentsSchema.infer

export const TaskAssignmentSchema = type({
  'assigned_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date at which this task was assigned to the user.'),
  'assigned_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who assigned this task.'),
  ),
  'assigned_to?': type(UserMiniSchema).and(
    type('unknown').describe('The user that the task has been assigned to.'),
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date at which this task assignment was\ncompleted. This will be `null` if the task is not completed yet.',
  ),
  'id?': type('string').describe('The unique identifier for this task assignment'),
  'item?': type(FileMiniSchema).and(
    type('unknown').describe('The file that the task has been assigned to.'),
  ),
  'message?': type('string').describe(
    'A message that will is included with the task\nassignment. This is visible to the assigned user in the web and mobile\nUI.',
  ),
  'reminded_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date at which the assigned user was reminded of this task\nassignment.'),
  'resolution_state?': type("'completed' | 'incomplete' | 'approved' | 'rejected'").describe(
    'The current state of the assignment. The available states depend on\nthe `action` value of the task object.',
  ),
  'type?': type("'task_assignment'").describe('`task_assignment`'),
}).describe('A task assignment defines which task is assigned to which user to complete.')

export type TaskAssignment = typeof TaskAssignmentSchema.infer

export const TaskAssignmentsSchema = type({
  'entries?': type(TaskAssignmentSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of items in this collection.'),
}).describe('A list of task assignments')

export type TaskAssignments = typeof TaskAssignmentsSchema.infer

export const TaskSchema = type({
  'action?': type("'review' | 'complete'").describe(
    'The type of task the task assignee will be prompted to\nperform.',
  ),
  'completion_rule?': type("'all_assignees' | 'any_assignee'").describe(
    'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the task object was created'),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created the task'),
  ),
  'due_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the task is due'),
  'id?': type('string').describe('The unique identifier for this task'),
  'is_completed?': type('boolean').describe('Whether the task has been completed'),
  'item?': type(FileMiniSchema).and(type('unknown').describe('The file associated with the task')),
  'message?': type('string').describe('A message that will be included with the task'),
  'task_assignment_collection?': type(TaskAssignmentsSchema).and(
    type('unknown').describe('A collection of task assignment objects\nassociated with the task'),
  ),
  'type?': type("'task'").describe('`task`'),
}).describe(
  'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
)

export type Task = typeof TaskSchema.infer

export const TasksSchema = type({
  'entries?': type(TaskSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.',
    ),
}).describe('A list of tasks')

export type Tasks = typeof TasksSchema.infer

export const TermsOfServiceSchema = type(TermsOfServiceBaseSchema)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the legal item was created'),
      'enterprise?': type(
        type({
          'id?': type('string').describe('The unique identifier for this enterprise.'),
          'name?': type('string').describe('The name of the enterprise'),
          'type?': type("'enterprise'").describe('`enterprise`'),
        }).describe('A representation of a Box enterprise'),
      ).and(type('unknown').describe('The enterprise these terms apply to')),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the legal item was modified.'),
      'status?': type("'enabled' | 'disabled'").describe('Whether these terms are enabled or not'),
      'text?': type('string').describe(
        'The text for your terms and conditions. This text could be\nempty if the `status` is set to `disabled`.',
      ),
      'tos_type?': type("'managed' | 'external'").describe(
        'Whether to apply these terms to managed users or external users',
      ),
    }),
  )
  .describe('The root-level record that is supposed to represent a\nsingle Terms of Service.')

export type TermsOfService = typeof TermsOfServiceSchema.infer

export const TermsOfServiceUserStatusSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the legal item was created'),
  'id?': type('string').describe('The unique identifier for this terms of service user status'),
  'is_accepted?': type('boolean').describe('If the user has accepted the terms of services'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the legal item was modified.'),
  'tos?': type(TermsOfServiceBaseSchema).and(type('unknown').describe('The terms of service')),
  'type?': type("'terms_of_service_user_status'").describe('`terms_of_service_user_status`'),
  'user?': type(UserMiniSchema).and(type('unknown').describe('The user')),
}).describe('The association between a Terms of Service and a user')

export type TermsOfServiceUserStatus = typeof TermsOfServiceUserStatusSchema.infer

export const TermsOfServiceUserStatusesSchema = type({
  'entries?': type(TermsOfServiceUserStatusSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of objects.'),
}).describe('A list of terms of service user statuses')

export type TermsOfServiceUserStatuses = typeof TermsOfServiceUserStatusesSchema.infer

export const TermsOfServicesSchema = type({
  'entries?': type(TermsOfServiceSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of objects.'),
}).describe('A list of terms of services')

export type TermsOfServices = typeof TermsOfServicesSchema.infer

export const TrackingCodeSchema = type({
  'name?': type('string').describe(
    'The name of the tracking code, which must be preconfigured in\nthe Admin Console',
  ),
  'type?': type("'tracking_code'").describe('`tracking_code`'),
  'value?': type('string').describe('The value of the tracking code'),
}).describe(
  'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
)

export type TrackingCode = typeof TrackingCodeSchema.infer

export const TrashFileSchema = type({
  'content_created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
    ),
  'content_modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was created on Box.'),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created this file'),
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The optional description of this file'),
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
  ),
  'file_version?': type(FileVersionMiniSchema).and(
    type('unknown').describe('The information about the current version of the file.'),
  ),
  id: type('string').describe(
    'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
  ),
  item_status: type("'active' | 'trashed' | 'deleted'").describe(
    'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
  ),
  modified_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was last updated on Box.'),
  modified_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who last modified this file')),
  ).and('unknown'),
  'name?': type('string').describe('The name of the file'),
  owned_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who owns this file')),
  ).and('unknown'),
  'parent?': type(
    type(FolderMiniSchema).and(
      type('unknown').describe('The folder that this file is located within.'),
    ),
  ).or('null'),
  path_collection: type(
    type(
      type({
        entries: type(
          type({
            'etag?': type('string | null').describe('This field is null for the Trash folder'),
            'id?': type('string').describe('The unique identifier that represent a folder.'),
            'name?': type('string').describe('The name of the Trash folder.'),
            'sequence_id?': type('string | null').describe(
              'This field is null for the Trash folder',
            ),
            'type?': type("'folder'").describe('`folder`'),
          }).describe('The parent folder for this item'),
        )
          .array()
          .describe("Array of folders for this item's path collection"),
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders in this list.'),
      }).describe('A list of parent folders for an item in the trash.'),
    ).and(
      type('unknown').describe(
        'The tree of folders that this file is contained in,\nstarting at the root.',
      ),
    ),
  ).and('unknown'),
  'purged_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which this file is expected to be purged\nfrom the trash.'),
  sequence_id: type(
    type('string').describe(
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    ),
  ).and('unknown'),
  sha1: type('string').describe(
    'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
  ),
  'shared_link?': type('string | null').describe(
    'The shared link for this file. This will\nbe `null` if a file has been trashed, since the link will no longer\nbe active.',
  ),
  size: type('number.integer').describe(
    'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
  ),
  'trashed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which this file was put in the trash.'),
  type: type("'file'").describe('`file`'),
}).describe('Represents a trashed file.')

export type TrashFile = typeof TrashFileSchema.infer

export const TrashFileRestoredSchema = type({
  'content_created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
    ),
  'content_modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was created on Box.'),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created this file'),
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The optional description of this file'),
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
  ),
  'file_version?': type(FileVersionMiniSchema).and(
    type('unknown').describe('The information about the current version of the file.'),
  ),
  id: type('string').describe(
    'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
  ),
  item_status: type("'active' | 'trashed' | 'deleted'").describe(
    'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
  ),
  modified_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was last updated on Box.'),
  modified_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who last modified this file')),
  ).and('unknown'),
  'name?': type('string').describe('The name of the file'),
  owned_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who owns this file')),
  ).and('unknown'),
  'parent?': type(
    type(FolderMiniSchema).and(
      type('unknown').describe('The folder that this file is located within.'),
    ),
  ).or('null'),
  path_collection: type(
    type(
      type({
        entries: type(FolderMiniSchema).array().describe('The parent folders for this item'),
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders in this list.'),
      }).describe('A list of parent folders for an item.'),
    ).and(
      type('unknown').describe(
        'The tree of folders that this file is contained in,\nstarting at the root.',
      ),
    ),
  ).and('unknown'),
  'purged_at?': type('string | null').describe(
    'The time at which this file is expected to be purged\nfrom the trash  - becomes `null` after restore.',
  ),
  sequence_id: type(
    type('string').describe(
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    ),
  ).and('unknown'),
  sha1: type('string').describe(
    'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
  ),
  'shared_link?': type('string | null').describe(
    'The shared link for this file. This will\nbe `null` if a file had been trashed, even though the original shared\nlink does become active again.',
  ),
  size: type('number.integer').describe(
    'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
  ),
  'trashed_at?': type('string | null').describe(
    'The time at which this file was put in the\ntrash - becomes `null` after restore.',
  ),
  type: type("'file'").describe('`file`'),
}).describe('Represents a file restored from the trash.')

export type TrashFileRestored = typeof TrashFileRestoredSchema.infer

export const TrashFolderSchema = type({
  'content_created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time at which this folder was originally\ncreated.'),
  'content_modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time at which this folder was last updated.'),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
    ),
  created_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who created this folder')),
  ).and('unknown'),
  description: type(
    type('string')
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
      .describe('The optional description of this folder'),
  ).and('unknown'),
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
  ),
  'folder_upload_email?': type('string | null').describe(
    'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, since the upload will no longer\nwork.',
  ),
  id: type('string').describe(
    'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
  ),
  item_status: type("'active' | 'trashed' | 'deleted'").describe(
    'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
  ),
  'modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
    ),
  modified_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who last modified this folder.')),
  ).and('unknown'),
  name: type('string').describe('The name of the folder.'),
  owned_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who owns this folder.')),
  ).and('unknown'),
  'parent?': type(
    type(FolderMiniSchema).and(
      type('unknown').describe(
        'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
      ),
    ),
  ).or('null'),
  path_collection: type(
    type(
      type({
        entries: type(
          type({
            'etag?': type('string | null').describe('This field is null for the Trash folder'),
            'id?': type('string').describe('The unique identifier that represent a folder.'),
            'name?': type('string').describe('The name of the Trash folder.'),
            'sequence_id?': type('string | null').describe(
              'This field is null for the Trash folder',
            ),
            'type?': type("'folder'").describe('`folder`'),
          }).describe('The parent folder for this item'),
        )
          .array()
          .describe("Array of folders for this item's path collection"),
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders in this list.'),
      }).describe('A list of parent folders for an item in the trash.'),
    ).and(
      type('unknown').describe(
        'The tree of folders that this file is contained in,\nstarting at the root.',
      ),
    ),
  ).and('unknown'),
  'purged_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which this folder is expected to be purged\nfrom the trash.'),
  'sequence_id?': type(
    type('string').describe(
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    ),
  ).and('unknown'),
  'shared_link?': type('string | null').describe(
    'The shared link for this folder. This will\nbe `null` if a folder has been trashed, since the link will no longer\nbe active.',
  ),
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
    ),
  'trashed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which this folder was put in the trash.'),
  type: type("'folder'").describe('`folder`'),
}).describe('Represents a trashed folder.')

export type TrashFolder = typeof TrashFolderSchema.infer

export const TrashFolderRestoredSchema = type({
  'content_created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time at which this folder was originally\ncreated.'),
  'content_modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time at which this folder was last updated.'),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
    ),
  'created_by?': type(
    type(UserMiniSchema).and(type('unknown').describe('The user who created this folder')),
  ).and('unknown'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
      .describe('The optional description of this folder'),
  ).and('unknown'),
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
  ),
  'folder_upload_email?': type('string | null').describe(
    'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, even though the original upload\nemail does become active again.',
  ),
  'id?': type('string').describe(
    'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
  ),
  'item_status?': type("'active' | 'trashed' | 'deleted'").describe(
    'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
  ),
  'modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
    ),
  'modified_by?': type(
    type(UserMiniSchema).and(type('unknown').describe('The user who last modified this folder.')),
  ).and('unknown'),
  'name?': type('string').describe('The name of the folder.'),
  'owned_by?': type(
    type(UserMiniSchema).and(type('unknown').describe('The user who owns this folder.')),
  ).and('unknown'),
  'parent?': type(
    type(FolderMiniSchema).and(
      type('unknown').describe(
        'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
      ),
    ),
  ).or('null'),
  'path_collection?': type(
    type(
      type({
        entries: type(FolderMiniSchema).array().describe('The parent folders for this item'),
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders in this list.'),
      }).describe('A list of parent folders for an item.'),
    ).and(
      type('unknown').describe(
        'The tree of folders that this file is contained in,\nstarting at the root.',
      ),
    ),
  ).and('unknown'),
  'purged_at?': type('string | null').describe(
    'The time at which this folder is expected to be purged\nfrom the trash  - becomes `null` after restore.',
  ),
  'sequence_id?': type(
    type('string').describe(
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    ),
  ).and('unknown'),
  'shared_link?': type('string | null').describe(
    'The shared link for this file. This will\nbe `null` if a folder had been trashed, even though the original shared\nlink does become active again.',
  ),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
    ),
  'trashed_at?': type('string | null').describe(
    'The time at which this folder was put in the\ntrash - becomes `null` after restore.',
  ),
  'type?': type("'folder'").describe('`folder`'),
}).describe('Represents a folder restored from the trash.')

export type TrashFolderRestored = typeof TrashFolderRestoredSchema.infer

export const TrashWebLinkSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this file was created on Box’s servers.'),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created this web link'),
  ),
  'description?': type('string').describe(
    'The description accompanying the web link. This is\nvisible within the Box web application.',
  ),
  'etag?': type('string').describe(
    'The entity tag of this web link. Used with `If-Match`\nheaders.',
  ),
  'id?': type('string').describe('The unique identifier for this web link'),
  'item_status?': type("'active' | 'trashed' | 'deleted'").describe(
    'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
  ),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this file was last updated on the Box\nservers.'),
  'modified_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who last modified this web link'),
  ),
  'name?': type('string').describe('The name of the web link'),
  'owned_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who owns this web link'),
  ),
  'parent?': type(FolderMiniSchema).and(
    type('unknown').describe('The parent object the web link belongs to'),
  ),
  'path_collection?': type(
    type(
      type({
        entries: type(
          type({
            'etag?': type('string | null').describe('This field is null for the Trash folder'),
            'id?': type('string').describe('The unique identifier that represent a folder.'),
            'name?': type('string').describe('The name of the Trash folder.'),
            'sequence_id?': type('string | null').describe(
              'This field is null for the Trash folder',
            ),
            'type?': type("'folder'").describe('`folder`'),
          }).describe('The parent folder for this item'),
        )
          .array()
          .describe("Array of folders for this item's path collection"),
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders in this list.'),
      }).describe('A list of parent folders for an item in the trash.'),
    ).and(
      type('unknown').describe(
        'The tree of folders that this web link is contained in,\nstarting at the root.',
      ),
    ),
  ).and('unknown'),
  'purged_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this file will be permanently deleted.'),
  'sequence_id?': type(
    type('string').describe(
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    ),
  ).and('unknown'),
  'shared_link?': type('string | null').describe(
    'The shared link for this bookmark. This will\nbe `null` if a bookmark has been trashed, since the link will no longer\nbe active.',
  ),
  'trashed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this file was last moved to the trash.'),
  'type?': type("'web_link'").describe('`web_link`'),
  'url?': type('string').describe('The URL this web link points to'),
}).describe('Represents a trashed web link.')

export type TrashWebLink = typeof TrashWebLinkSchema.infer

export const TrashWebLinkRestoredSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this file was created on Box’s servers.'),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created this web link'),
  ),
  'description?': type('string').describe(
    'The description accompanying the web link. This is\nvisible within the Box web application.',
  ),
  'etag?': type('string').describe(
    'The entity tag of this web link. Used with `If-Match`\nheaders.',
  ),
  'id?': type('string').describe('The unique identifier for this web link'),
  'item_status?': type("'active' | 'trashed' | 'deleted'").describe(
    'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
  ),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this file was last updated on the Box\nservers.'),
  'modified_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who last modified this web link'),
  ),
  'name?': type('string').describe('The name of the web link'),
  'owned_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who owns this web link'),
  ),
  'parent?': type(FolderMiniSchema).and(
    type('unknown').describe('The parent object the web link belongs to'),
  ),
  path_collection: type(
    type(
      type({
        entries: type(FolderMiniSchema).array().describe('The parent folders for this item'),
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders in this list.'),
      }).describe('A list of parent folders for an item.'),
    ).and(
      type('unknown').describe(
        'The tree of folders that this web link is contained in,\nstarting at the root.',
      ),
    ),
  ).and('unknown'),
  'purged_at?': type('string | null').describe(
    'The time at which this bookmark will be permanently\ndeleted - becomes `null` after restore.',
  ),
  sequence_id: type(
    type('string').describe(
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    ),
  ).and('unknown'),
  'shared_link?': type('string | null').describe(
    'The shared link for this bookmark. This will\nbe `null` if a bookmark had been trashed, even though the original shared\nlink does become active again.',
  ),
  'trashed_at?': type('string | null').describe(
    'The time at which this bookmark was put in the\ntrash - becomes `null` after restore.',
  ),
  'type?': type("'web_link'").describe('`web_link`'),
  'url?': type('string').describe('The URL this web link points to'),
}).describe('Represents a web link restored from the trash.')

export type TrashWebLinkRestored = typeof TrashWebLinkRestoredSchema.infer

export const UploadPartMiniSchema = type({
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
    ),
  'part_id?': type('string').describe('The unique ID of the chunk.'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the chunk in bytes.'),
}).describe('The basic representation of an upload\nsession chunk.')

export type UploadPartMini = typeof UploadPartMiniSchema.infer

export const UploadPartSchema = type(UploadPartMiniSchema)
  .and(type({ 'sha1?': type('string').describe('The SHA1 hash of the chunk.') }))
  .describe('The representation of an upload\nsession chunk.')

export type UploadPart = typeof UploadPartSchema.infer

export const UploadPartsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending',
        ),
      }).describe('The order in which a pagination is ordered'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination'),
)
  .and(type({ 'entries?': type(UploadPartSchema).array() }))
  .describe('A list of uploaded chunks for an upload\nsession.')

export type UploadParts = typeof UploadPartsSchema.infer

export const UploadSessionSchema = type({
  'id?': type('string').describe('The unique identifier for this session'),
  'num_parts_processed?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of parts that have been uploaded and processed\nby the server. This starts at `0`.\n\nWhen committing a file files, inspecting this property can\nprovide insight if all parts have been uploaded correctly.',
  ),
  'part_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The  size in bytes that must be used for all parts of of the\nupload.\n\nOnly the last part is allowed to be of a smaller size.',
    ),
  'session_endpoints?': type(
    type({
      'abort?': type('string').describe('The URL for used to abort the session.'),
      'commit?': type('string').describe('The URL used to commit the file'),
      'list_parts?': type('string').describe('The URL users to list all parts.'),
      'log_event?': type('string').describe('The URL used to get the upload log from.'),
      'status?': type('string').describe('The URL used to get the status of the upload.'),
      'upload_part?': type('string').describe('The URL to upload parts to'),
    }).describe('A list of endpoints for a chunked upload session.'),
  ).and(type('unknown').describe('A list of endpoints for this session.')),
  'session_expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this session expires.'),
  'total_parts?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of parts expected in this upload session,\nas determined by the file size and part size.',
  ),
  'type?': type("'upload_session'").describe('`upload_session`'),
}).describe('An upload session for chunk uploading a file.')

export type UploadSession = typeof UploadSessionSchema.infer

export const UploadUrlSchema = type({
  'upload_token?': type('string').describe('An optional access token to use to upload the file'),
  'upload_url?': type('string').describe(
    'A URL for an upload session that can be used to upload\nthe file.',
  ),
}).describe('The details for the upload session for the file.')

export type UploadUrl = typeof UploadUrlSchema.infer

export const UploadedPartSchema = type({ 'part?': UploadPartSchema }).describe(
  'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
)

export type UploadedPart = typeof UploadedPartSchema.infer

export const UserFullSchema = type(UserSchema)
  .and(
    type({
      'can_see_managed_users?': type('boolean').describe(
        'Whether the user can see other enterprise users in their contact list',
      ),
      'enterprise?': type(
        type({
          'id?': type('string').describe('The unique identifier for this enterprise.'),
          'name?': type('string').describe('The name of the enterprise'),
          'type?': type("'enterprise'").describe('`enterprise`'),
        }).describe('A representation of a Box enterprise'),
      ).and(type('unknown').describe('Representation of the user’s enterprise')),
      'external_app_user_id?': type('string').describe(
        'An external identifier for an app user, which can be used to look up\nthe user. This can be used to tie user IDs from external identity\nproviders to Box users.',
      ),
      'hostname?': type('string').describe(
        'The root (protocol, subdomain, domain) of any links that need to be\ngenerated for the user',
      ),
      'is_exempt_from_device_limits?': type('boolean').describe(
        'Whether to exempt the user from Enterprise device limits',
      ),
      'is_exempt_from_login_verification?': type('boolean').describe(
        'Whether the user must use two-factor authentication',
      ),
      'is_external_collab_restricted?': type('boolean').describe(
        'Whether the user is allowed to collaborate with users outside their\nenterprise',
      ),
      'is_platform_access_only?': type('boolean').describe('Whether the user is an App User'),
      'is_sync_enabled?': type('boolean').describe('Whether the user can use Box Sync'),
      'my_tags?': type('string[]').describe(
        'Tags for all files and folders owned by the user. Values returned\nwill only contain tags that were set by the requester.',
      ),
      'role?': type("'admin' | 'coadmin' | 'user'").describe('The user’s enterprise role'),
      'tracking_codes?': type(TrackingCodeSchema)
        .array()
        .describe(
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise\nbefore it can be used.',
        ),
    }),
  )
  .describe('A full representation of a user, as can be returned from any\nuser API endpoint.')

export type UserFull = typeof UserFullSchema.infer

export const UserAvatarSchema = type({
  'pic_urls?': type({
    'large?': type('string').describe('The location of a large-sized avatar.'),
    'preview?': type('string').describe('The location of the avatar preview.'),
    'small?': type('string').describe('The location of a small-sized avatar.'),
  }).describe('Represents an object with user avatar URLs.'),
}).describe('A resource holding URLs to the\navatar uploaded to a Box application.')

export type UserAvatar = typeof UserAvatarSchema.infer

export const UsersSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending',
        ),
      }).describe('The order in which a pagination is ordered'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination'),
)
  .and(type({ 'entries?': type(UserSchema).array() }))
  .describe('A list of users.')

export type Users = typeof UsersSchema.infer

export const WatermarkSchema = type({
  'watermark?': type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When this watermark was created'),
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When this task was modified'),
  }),
}).describe(
  "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content",
)

export type Watermark = typeof WatermarkSchema.infer

export const WebhookMiniSchema = type({
  'id?': type('string').describe('The unique identifier for this webhook.'),
  'target?': type({
    'id?': type('string').describe('The ID of the item to trigger a webhook'),
    'type?': type("'file' | 'folder'").describe('The type of item to trigger a webhook'),
  }).describe('The item that will trigger the webhook'),
  'type?': type("'webhook'").describe('`webhook`'),
}).describe('Represents a configured webhook.')

export type WebhookMini = typeof WebhookMiniSchema.infer

export const WebhookSchema = type(WebhookMiniSchema)
  .and(
    type({
      'address?': type('string').describe('The URL that is notified by this webhook'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('A timestamp identifying the time that\nthe webhook was created.'),
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who created the webhook'),
      ),
      'triggers?': type(
        type
          .enumerated(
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
          )
          .describe('The event name that triggered this webhook'),
      )
        .array()
        .describe('An array of event names that this webhook is\nto be triggered for'),
    }),
  )
  .describe('Represents a configured webhook.')

export type Webhook = typeof WebhookSchema.infer

export const WebhookInvocationSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp identifying the time that\nthe webhook event was triggered.'),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user that triggered this event'),
  ),
  'id?': type('string').describe('The unique identifier for this webhook invocation'),
  'source?': type(type(FileSchema).or(FolderSchema)).and(
    type('unknown').describe('The item that caused the event to trigger'),
  ),
  'trigger?': type(
    type
      .enumerated(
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
      )
      .describe('The event name that triggered this webhook'),
  ).and(type('unknown').describe('The event name that triggered this webhook')),
  'type?': type("'webhook_event'").describe('`webhook_event`'),
  'webhook?': type(WebhookSchema).and(
    type('unknown').describe('The webhook object that triggered this event'),
  ),
}).describe('The event that is sent to a webhook address when an event happens.')

export type WebhookInvocation = typeof WebhookInvocationSchema.infer

export const WebhooksSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(WebhookMiniSchema).array() }))
  .describe('A list of webhooks.')

export type Webhooks = typeof WebhooksSchema.infer

export const WorkflowMiniSchema = type({
  'description?': type('string').describe('The description for a workflow.'),
  'id?': type('string').describe('The unique identifier for the workflow'),
  'is_enabled?': type('boolean').describe('Specifies if this workflow is enabled'),
  'name?': type('string').describe('The name of the workflow'),
  'type?': type("'workflow'").describe('`workflow`'),
}).describe(
  'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
)

export type WorkflowMini = typeof WorkflowMiniSchema.infer

export const WorkflowSchema = type(WorkflowMiniSchema)
  .and(
    type({
      'flows?': type(
        type({
          'created_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When this flow was created'),
          'created_by?': type(UserBaseSchema).and(
            type('unknown').describe('The user who created this flow'),
          ),
          'id?': type('string').describe('The identifier of the flow'),
          'outcomes?': type(
            type(
              type({
                'action_type?': type(
                  type
                    .enumerated(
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
                    )
                    .describe('The type of outcome'),
                ).and(type('unknown').describe('The type of outcome')),
                'id?': type('string').describe('The identifier of the outcome'),
                'if_rejected?': type(
                  type({
                    'action_type?': type(
                      type
                        .enumerated(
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
                        )
                        .describe('The type of outcome'),
                    ).and(type('unknown').describe('The type of outcome')),
                    'id?': type('string').describe('The identifier of the outcome'),
                    'name?': type('string').describe('The name of the outcome'),
                    'type?': type("'outcome'").describe('The outcomes resource type'),
                  }),
                )
                  .array()
                  .describe(
                    'If `action_type` is `assign_task` and the task is rejected, returns a\nlist of outcomes to complete',
                  ),
                'name?': type('string').describe('The name of the outcome'),
                'type?': type("'outcome'").describe('The outcomes resource type'),
              }).describe('List of outcomes to perform once the conditions of trigger are met.'),
            ).array(),
          ).and(type('unknown').describe('Actions that are completed once the flow is triggered')),
          'trigger?': type(
            type({
              'scope?': type(
                type({
                  'object?': type({
                    'id?': type('string').describe('The id of the object'),
                    'type?': type("'folder'").describe('The type of the object'),
                  }).describe('The object the `ref` points to'),
                  'ref?': type('string').describe(
                    'Indicates the path of the condition value to check',
                  ),
                  'type?': type("'trigger_scope'").describe("The trigger scope's resource type"),
                }).describe('Object that describes where and how a Trigger condition is met'),
              )
                .array()
                .describe('List of trigger scopes'),
              'trigger_type?': type("'WORKFLOW_MANUAL_START'").describe(
                'The type of trigger selected for this flow',
              ),
              'type?': type("'trigger'").describe("The trigger's resource type"),
            }),
          ).and(type('unknown').describe('Trigger that initiates flow')),
          'type?': type("'flow'").describe("The flow's resource type"),
        }).describe(
          'A step in a Box Relay Workflow. Each flow contains a `Trigger` and\na collection of Outcomes to perform once the conditions of a\n`Trigger` are met',
        ),
      )
        .array()
        .describe('A list of flows assigned to a workflow.'),
    }),
  )
  .describe(
    'Box Relay Workflows are objects that represent a named collection of flows.\n\nYour application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  )

export type Workflow = typeof WorkflowSchema.infer

export const WorkflowFullSchema = type(WorkflowSchema)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the workflow was created on Box'),
      'created_by?': type(UserBaseSchema).and(
        type('unknown').describe('The user who created this workflow'),
      ),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the workflow was last updated on Box'),
      'modified_by?': type(UserBaseSchema).and(
        type('unknown').describe('The user who last modified this workflow'),
      ),
    }),
  )
  .describe(
    'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  )

export type WorkflowFull = typeof WorkflowFullSchema.infer

export const WorkflowsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the next page of results.'),
    'prev_marker?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The marker for the start of the previous page of results.'),
  }).describe('The part of an API response that describes marker\nbased pagination'),
)
  .and(type({ 'entries?': type(WorkflowSchema).array() }))
  .describe(
    'A list of workflows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  )

export type Workflows = typeof WorkflowsSchema.infer

export const ZipDownloadSchema = type({
  'download_url?': type('string').describe(
    "The URL that can be used to download the `zip` archive. A `Get` request to\nthis URL will start streaming the items requested. By default, this URL\nis only valid for a few seconds, until the `expires_at` time, unless a\ndownload is started after which it is valid for the duration of the\ndownload.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time and date when this archive will expire. After this time the\n`status_url` and `download_url` will return an error.\n\nBy default, these URLs are only valid for a few seconds, unless a download\nis started after which the `download_url` is valid for the duration of the\ndownload, and the `status_url` is valid for 12 hours from the start of the\ndownload.',
  ),
  'name_conflicts?': type(
    type(
      type({
        'download_name?': type('string').describe(
          'The new name of this item as it will appear in the\ndownloaded `zip` archive.',
        ),
        'id?': type('string').describe('The identifier of the item'),
        'original_name?': type('string').describe('The original name of this item'),
        'type?': type("'file' | 'folder'").describe('The type of this item'),
      }).describe(
        "A file or folder for which a conflict was encountered, This object provides the type and identifier of the original item, as well as a mapping between its original name and it's new name as it will appear in the archive.",
      ),
    )
      .array()
      .describe(
        'An individual conflict that occurred when trying to create the archive.\nThis includes an array of 2 objects, each containing the original name\nand the renamed filename of a file or folder for which the names\nconflicted.',
      ),
  )
    .array()
    .describe(
      "A list of conflicts that occurred when trying to create the archive. This\nwould occur when multiple items have been requested with the\nsame name.\n\nTo solve these conflicts, the API will automatically rename an item\nand return a mapping between the original item's name and its new\nname.\n\nFor every conflict, both files will be renamed and therefore this list\nwill always be a multiple of 2.",
    ),
  'status_url?': type('string').describe(
    "The URL that can be used to get the status of the `zip` archive being\ndownloaded. A `Get` request to this URL will return the number of files\nin the archive as well as the number of items already downloaded or\nskipped. By default, this URL is only valid for a few seconds, until the\n`expires_at` time, unless a download is started after which the URL is\nvalid for 12 hours from the start of the download.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
  ),
}).describe(
  'Represents a successful request to create a `zip` archive of a list of files\nand folders.',
)

export type ZipDownload = typeof ZipDownloadSchema.infer

export const ZipDownloadRequestSchema = type({
  'download_file_name?': type('string').describe(
    'The optional name of the `zip` archive. This name will be appended by the\n`.zip` file extension, for example `January Financials.zip`.',
  ),
  items: type(
    type({
      id: type('string').describe(
        'The identifier of the item to add to the archive. When this item is\na folder then this can not be the root folder with ID `0`.',
      ),
      type: type("'file' | 'folder.'").describe('The type of the item to add to the archive.'),
    }).describe('An item to add to the `zip` archive. This can be a file or a folder.'),
  )
    .array()
    .describe('A list of items to add to the `zip` archive. These can\nbe folders or files.'),
}).describe('A request to create a `zip` archive to download')

export type ZipDownloadRequest = typeof ZipDownloadRequestSchema.infer

export const ZipDownloadStatusSchema = type({
  'downloaded_file_count?': type('number.integer >= 0').describe(
    'The number of files that have already been downloaded.',
  ),
  'skipped_file_count?': type('number.integer >= 0').describe(
    'The number of files that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
  ),
  'skipped_folder_count?': type('number.integer >= 0').describe(
    'The number of folders that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
  ),
  'state?': type("'in_progress' | 'failed' | 'success'").describe(
    'The state of the archive being downloaded.',
  ),
  'total_file_count?': type('number.integer >= 0 & number.integer <= 10000').describe(
    'The total number of files in the archive.',
  ),
}).describe('The status of a `zip` archive being downloaded.')

export type ZipDownloadStatus = typeof ZipDownloadStatusSchema.infer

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

export const getAuthorizeHandler = defineHandler({
  query: {
    '~standard': type({
      response_type: "'code'",
      client_id: 'string',
      'redirect_uri?': 'string.url',
      'state?': 'string',
      'scope?': 'string',
    })['~standard'],
  },
})

export const getCollaborationWhitelistEntriesHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': CollaborationAllowlistEntriesSchema['~standard'] },
})

export const postCollaborationWhitelistEntriesHandler = defineHandler({
  json: {
    '~standard': type({
      direction: type("'inbound' | 'outbound' | 'both'").describe(
        'The direction in which to allow collaborations.',
      ),
      domain: type('string').describe('The domain to add to the list of allowed domains.'),
    })['~standard'],
  },
  response: { '~standard': CollaborationAllowlistEntrySchema['~standard'] },
})

export const getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdHandler = defineHandler({
  param: { '~standard': type({ collaboration_whitelist_entry_id: 'string' })['~standard'] },
  response: { '~standard': CollaborationAllowlistEntrySchema['~standard'] },
})

export const deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdHandler =
  defineHandler({
    param: { '~standard': type({ collaboration_whitelist_entry_id: 'string' })['~standard'] },
  })

export const getCollaborationWhitelistExemptTargetsHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': CollaborationAllowlistExemptTargetsSchema['~standard'] },
})

export const postCollaborationWhitelistExemptTargetsHandler = defineHandler({
  json: {
    '~standard': type({
      user: type({ id: type('string').describe('The ID of the user to exempt.') }).describe(
        'The user to exempt.',
      ),
    })['~standard'],
  },
  response: { '~standard': CollaborationAllowlistExemptTargetSchema['~standard'] },
})

export const getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdHandler =
  defineHandler({
    param: {
      '~standard': type({ collaboration_whitelist_exempt_target_id: 'string' })['~standard'],
    },
    response: { '~standard': CollaborationAllowlistExemptTargetSchema['~standard'] },
  })

export const deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdHandler =
  defineHandler({
    param: {
      '~standard': type({ collaboration_whitelist_exempt_target_id: 'string' })['~standard'],
    },
  })

export const getCollaborationsHandler = defineHandler({
  query: {
    '~standard': type({
      status: "'pending'",
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': CollaborationsSchema['~standard'] },
})

export const postCollaborationsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      accessible_by: type({
        'id?': type('string').describe(
          'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
        ),
        'login?': type('string').describe(
          'The email address of the user to grant access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
        ),
        type: type("'user' | 'group'").describe('The type of collaborator to invite.'),
      }).describe('The user or group to give access to the item.'),
      'can_view_path?': type('boolean').describe(
        "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
      ),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Set the expiration date for the collaboration. At this date, the\ncollaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.',
      ),
      item: type({
        id: type('string').describe('The ID of the item that will be granted access to'),
        type: type("'file' | 'folder'").describe(
          'The type of the item that this collaboration will be\ngranted access to',
        ),
      }).describe('The item to attach the comment to.'),
      role: type(
        "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner'",
      ).describe('The level of access granted.'),
    })['~standard'],
  },
  response: { '~standard': CollaborationSchema['~standard'] },
})

export const getCollaborationsCollaborationIdHandler = defineHandler({
  param: { '~standard': type({ collaboration_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CollaborationSchema['~standard'] },
})

export const putCollaborationsCollaborationIdHandler = defineHandler({
  param: { '~standard': type({ collaboration_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'can_view_path?': type('boolean').describe(
        "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
      ),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Update the expiration date for the collaboration. At this date,\nthe collaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.\n\nAdditionally, a collaboration can only be given an\nexpiration if it was created after the **Automatically remove\ninvited collaborator** setting was enabled.',
      ),
      role: type(
        "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner' | 'owner'",
      ).describe('The level of access granted.'),
      'status?': type("'pending' | 'accepted' | 'rejected'").describe(
        '<!--alex ignore reject-->\nSet the status of a `pending` collaboration invitation,\neffectively accepting, or rejecting the invite.',
      ),
    })['~standard'],
  },
  response: { '~standard': CollaborationSchema['~standard'] },
})

export const deleteCollaborationsCollaborationIdHandler = defineHandler({
  param: { '~standard': type({ collaboration_id: 'string' })['~standard'] },
})

export const getCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': CollectionsSchema['~standard'] },
})

export const getCollectionsCollectionIdItemsHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': ItemsSchema['~standard'] },
})

export const postCommentsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'item?': type({
        id: type('string').describe('The ID of the item'),
        type: type("'file' | 'comment'").describe(
          'The type of the item that this comment will be placed on.',
        ),
      }).describe('The item to attach the comment to.'),
      message: type('string').describe(
        'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
      ),
      'tagged_message?': type('string').describe(
        "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
      ),
    })['~standard'],
  },
  response: { '~standard': CommentSchema['~standard'] },
})

export const getCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ comment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CommentSchema['~standard'] },
})

export const putCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ comment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'message?': type('string').describe('The text of the comment to update') })[
      '~standard'
    ],
  },
  response: { '~standard': CommentSchema['~standard'] },
})

export const deleteCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ comment_id: 'string' })['~standard'] },
})

export const getDevicePinnersDevicePinnerIdHandler = defineHandler({
  param: { '~standard': type({ device_pinner_id: 'string' })['~standard'] },
  response: { '~standard': DevicePinnerSchema['~standard'] },
})

export const deleteDevicePinnersDevicePinnerIdHandler = defineHandler({
  param: { '~standard': type({ device_pinner_id: 'string' })['~standard'] },
})

export const getEnterprisesEnterpriseIdDevicePinnersHandler = defineHandler({
  param: { '~standard': type({ enterprise_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'direction?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': DevicePinnersSchema['~standard'] },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'stream_type?': "'all' | 'changes' | 'sync' | 'admin_logs' | 'admin_logs_streaming'",
      'stream_position?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'event_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type
            .enumerated(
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
              'COMMENT_CREATE',
              'COMMENT_DELETE',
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
              'ENTERPRISE_APP_AUTHORIZATION_UPDATE',
              'EXTERNAL_COLLAB_SECURITY_SETTINGS',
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
              'ITEM_MODIFY',
              'ITEM_OPEN',
              'ITEM_SHARED_UPDATE',
              'ITEM_SYNC',
              'ITEM_UNSYNC',
              'LEGAL_HOLD_ASSIGNMENT_CREATE',
              'LEGAL_HOLD_ASSIGNMENT_DELETE',
              'LEGAL_HOLD_POLICY_CREATE',
              'LEGAL_HOLD_POLICY_DELETE',
              'LEGAL_HOLD_POLICY_UPDATE',
              'LOCK',
              'LOGIN',
              'METADATA_INSTANCE_CREATE',
              'METADATA_INSTANCE_DELETE',
              'METADATA_INSTANCE_UPDATE',
              'METADATA_TEMPLATE_CREATE',
              'METADATA_TEMPLATE_DELETE',
              'METADATA_TEMPLATE_UPDATE',
              'MOVE',
              'NEW_USER',
              'OAUTH2_ACCESS_TOKEN_REVOKE',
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
            )
            .describe('An event type that can be filtered by'),
        ).array(),
      ),
      'created_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': EventsSchema['~standard'] },
})

export const optionsEventsHandler = defineHandler({
  response: { '~standard': RealtimeServersSchema['~standard'] },
})

export const getFileRequestsFileRequestIdHandler = defineHandler({
  param: { '~standard': type({ file_request_id: 'string' })['~standard'] },
  response: { '~standard': FileRequestSchema['~standard'] },
})

export const putFileRequestsFileRequestIdHandler = defineHandler({
  param: { '~standard': type({ file_request_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
  json: { '~standard': FileRequestUpdateRequestSchema['~standard'] },
  response: { '~standard': FileRequestSchema['~standard'] },
})

export const deleteFileRequestsFileRequestIdHandler = defineHandler({
  param: { '~standard': type({ file_request_id: 'string' })['~standard'] },
})

export const postFileRequestsFileRequestIdCopyHandler = defineHandler({
  param: { '~standard': type({ file_request_id: 'string' })['~standard'] },
  json: { '~standard': FileRequestCopyRequestSchema['~standard'] },
  response: { '~standard': FileRequestSchema['~standard'] },
})

export const getFileVersionLegalHoldsHandler = defineHandler({
  query: {
    '~standard': type({
      policy_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': FileVersionLegalHoldsSchema['~standard'] },
})

export const getFileVersionLegalHoldsFileVersionLegalHoldIdHandler = defineHandler({
  param: { '~standard': type({ file_version_legal_hold_id: 'string' })['~standard'] },
  response: { '~standard': FileVersionLegalHoldSchema['~standard'] },
})

export const getFileVersionRetentionsHandler = defineHandler({
  query: {
    '~standard': type({
      'file_id?': 'string',
      'file_version_id?': 'string',
      'policy_id?': 'string',
      'disposition_action?': "'permanently_delete' | 'remove_retention'",
      'disposition_before?': 'string',
      'disposition_after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': FileVersionRetentionsSchema['~standard'] },
})

export const getFileVersionRetentionsFileVersionRetentionIdHandler = defineHandler({
  param: { '~standard': type({ file_version_retention_id: 'string' })['~standard'] },
  response: { '~standard': FileVersionRetentionSchema['~standard'] },
})

export const postFilesContentHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-md5?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      attributes: type({
        'content_created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Defines the time the file was originally created at.\n\nIf not set, the upload time will be used.',
        ),
        'content_modified_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
        ),
        name: type('string').describe('The name of the file'),
        parent: type({
          id: type('string').describe(
            "The id of the parent folder. Use\n`0` for the user's root folder.",
          ),
        }).describe('The parent folder to upload the file to'),
      }).describe(
        'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      ),
      file: type('File').describe(
        'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      ),
    })['~standard'],
  },
  response: { '~standard': FilesSchema['~standard'] },
})

export const optionsFilesContentHandler = defineHandler({
  json: {
    '~standard': type({
      'name?': type('string').describe('The name for the file'),
      'parent?': type(
        type({ 'id?': type('string').describe('The ID of parent item') }).describe(
          'The parent for this item',
        ),
      ).and(type('unknown').describe('The parent folder to upload the file to')),
      'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The size of the file in bytes',
      ),
    })['~standard'],
  },
  response: { '~standard': UploadUrlSchema['~standard'] },
})

export const postFilesUploadSessionsHandler = defineHandler({
  json: {
    '~standard': type({
      file_name: type('string').describe('The name of new file'),
      file_size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The total number of bytes of the file to be uploaded'),
      folder_id: type('string').describe('The ID of the folder to upload the new file to.'),
    })['~standard'],
  },
  response: { '~standard': UploadSessionSchema['~standard'] },
})

export const getFilesUploadSessionsUploadSessionIdHandler = defineHandler({
  param: { '~standard': type({ upload_session_id: 'string' })['~standard'] },
  response: { '~standard': UploadSessionSchema['~standard'] },
})

export const putFilesUploadSessionsUploadSessionIdHandler = defineHandler({
  param: { '~standard': type({ upload_session_id: 'string' })['~standard'] },
  header: { '~standard': type({ digest: 'string', 'content-range': 'string' })['~standard'] },
  response: { '~standard': UploadedPartSchema['~standard'] },
})

export const deleteFilesUploadSessionsUploadSessionIdHandler = defineHandler({
  param: { '~standard': type({ upload_session_id: 'string' })['~standard'] },
})

export const postFilesUploadSessionsUploadSessionIdCommitHandler = defineHandler({
  param: { '~standard': type({ upload_session_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ digest: 'string', 'if-match?': 'string', 'if-none-match?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      parts: type(UploadPartSchema).array().describe('The list details for the uploaded parts'),
    })['~standard'],
  },
  response: { '~standard': FilesSchema['~standard'] },
})

export const getFilesUploadSessionsUploadSessionIdPartsHandler = defineHandler({
  param: { '~standard': type({ upload_session_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': UploadPartsSchema['~standard'] },
})

export const getFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'if-none-match?': 'string',
      'boxapi?': 'string',
      'x-rep-hints': 'string | null',
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const putFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
        ),
      'disposition_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
      ),
      'lock?': type({
        'access?': type("'lock'").describe('The type of this object.'),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Defines the time at which the lock expires.'),
        'is_download_prevented?': type('boolean').describe(
          'Defines if the file can be downloaded while it is locked.',
        ),
        type: 'unknown',
      }).describe(
        'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
      ),
      'name?': type('string').describe(
        'An optional different name for the file. This can be used to\nrename the file.',
      ),
      'parent?': type(
        type({ 'id?': type('string').describe('The ID of parent item') }).describe(
          'The parent for this item',
        ),
      ).and(
        type('unknown').describe(
          'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
        ),
      ),
      'permissions?': type({
        'can_download?': type("'open' | 'company'").describe(
          "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
        ),
      }).describe('Defines who can download a file.'),
      'shared_link?': type(
        type({
          'access?': type("'open' | 'company' | 'collaborators'").describe(
            'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
          ),
          'password?': type('string').describe(
            'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
          ),
          'permissions?': type({
            'can_download?': type('boolean').describe(
              'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
            ),
          }),
          'unshared_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
          ),
          'vanity_name?': type('string').describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
          ),
        }).describe(
          'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
        ),
      ).and(
        type('unknown').describe(
          'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
        ),
      ),
      'tags?': type('string[]')
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
        ),
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const postFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('An optional new name for the file.'),
      'parent?': type(
        type({ 'id?': type('string').describe('The ID of parent item') }).describe(
          'The parent for this item',
        ),
      ).and(
        type('unknown').describe(
          'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
        ),
      ),
    })['~standard'],
  },
  response: { '~standard': TrashFileRestoredSchema['~standard'] },
})

export const deleteFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const putFilesFileIdAddSharedLinkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_edit?': type('boolean').describe(
            'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
        }),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
      }).describe(
        'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
      ),
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const getFilesFileIdGetSharedLinkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  response: { '~standard': FileSchema['~standard'] },
})

export const putFilesFileIdRemoveSharedLinkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type(type({}))
        .or('null')
        .describe('By setting this value to `null`, the shared link\nis removed from the file.'),
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const putFilesFileIdUpdateSharedLinkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_edit?': type('boolean').describe(
            'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
        }),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
      }).describe('The settings for the shared link to update.'),
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const getFilesFileIdCollaborationsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': CollaborationsSchema['~standard'] },
})

export const getFilesFileIdCommentsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': CommentsSchema['~standard'] },
})

export const getFilesFileIdContentHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string', 'access_token?': 'string' })['~standard'] },
  header: { '~standard': type({ 'range?': 'string', 'boxapi?': 'string' })['~standard'] },
})

export const postFilesFileIdContentHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-match?': 'string', 'content-md5?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      attributes: type({
        'content_modified_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
        ),
        name: type('string').describe(
          'An optional new name for the file. If specified, the file\nwill be renamed when the new version is uploaded.',
        ),
      }).describe(
        'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      ),
      file: type('File').describe(
        'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      ),
    })['~standard'],
  },
  response: { '~standard': FilesSchema['~standard'] },
})

export const postFilesFileIdCopyHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
        ),
      parent: type({
        id: type('string').describe('The ID of folder to copy the file to.'),
      }).describe('The destination folder to copy the file to.'),
      'version?': type('string').describe('An optional ID of the specific file version to copy.'),
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const getFilesFileIdMetadataHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  response: { '~standard': MetadatasSchema['~standard'] },
})

export const getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: { '~standard': type({ file_id: 'string' })['~standard'] },
    response: { '~standard': ClassificationSchema['~standard'] },
  })

export const putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: { '~standard': type({ file_id: 'string' })['~standard'] },
    json: {
      '~standard': type(
        type({
          'op?': type("'replace'").describe('`replace`'),
          'path?': type("'/Box__Security__Classification__Key'").describe(
            '`/Box__Security__Classification__Key`',
          ),
          'value?': type('string').describe(
            'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
          ),
        }).describe(
          'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
        ),
      )
        .array()
        .describe('A list containing the one change to make, to\nupdate the classification label.')[
        '~standard'
      ],
    },
    response: { '~standard': ClassificationSchema['~standard'] },
  })

export const postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: { '~standard': type({ file_id: 'string' })['~standard'] },
    json: {
      '~standard': type({
        'Box__Security__Classification__Key?': type('string').describe(
          'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
        ),
      })['~standard'],
    },
    response: { '~standard': ClassificationSchema['~standard'] },
  })

export const deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({ param: { '~standard': type({ file_id: 'string' })['~standard'] } })

export const getFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  response: { '~standard': SkillCardsMetadataSchema['~standard'] },
})

export const putFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        'op?': type("'replace'").describe('`replace`'),
        'path?': type('string').describe(
          'The JSON Path that represents the card to replace. In most cases\nthis will be in the format `/cards/{index}` where `index` is the\nzero-indexed position of the card in the list of cards.',
        ),
        'value?': type(
          type(
            type(
              type(type(SkillCardSchema).or(KeywordSkillCardSchema)).or(TimelineSkillCardSchema),
            ).or(TranscriptSkillCardSchema),
          ).or(StatusSkillCardSchema),
        ).and(
          type('unknown').describe(
            'The card to insert into the list of cards at the\nposition defined by `path`.',
          ),
        ),
      }).describe('An operation that replaces an existing card.'),
    )
      .array()
      .describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
      )['~standard'],
  },
  response: { '~standard': SkillCardsMetadataSchema['~standard'] },
})

export const postFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      cards: type(
        type(
          type(
            type(type(SkillCardSchema).or(KeywordSkillCardSchema)).or(TimelineSkillCardSchema),
          ).or(TranscriptSkillCardSchema),
        ).or(StatusSkillCardSchema),
      )
        .array()
        .describe('A list of Box Skill cards to apply to this file.'),
    })['~standard'],
  },
  response: { '~standard': SkillCardsMetadataSchema['~standard'] },
})

export const deleteFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
})

export const getFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
  response: { '~standard': MetadataSchema['~standard'] },
})

export const putFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        'from?': type('string').describe(
          'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
        ),
        'op?': type("'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'").describe(
          'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
        ),
        'path?': type('string').describe(
          'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
        ),
        'value?': type('string').describe(
          'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
        ),
      }).describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
      ),
    )
      .array()
      .describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
      )['~standard'],
  },
  response: { '~standard': MetadataSchema['~standard'] },
})

export const postFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      '[string]': type('string').describe(
        'A value for each of the fields that are present on the metadata\ntemplate.\n\nFor the `global.properties` template this can be an a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored on the template.',
      ),
    })['~standard'],
  },
  response: { '~standard': MetadataSchema['~standard'] },
})

export const deleteFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
})

export const getFilesFileIdTasksHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  response: { '~standard': TasksSchema['~standard'] },
})

export const getFilesFileIdThumbnailExtensionHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string', extension: "'png' | 'jpg'" })['~standard'] },
  query: {
    '~standard': type({
      'min_height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 32 & number.integer <= 320'),
      'min_width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 32 & number.integer <= 320'),
      'max_height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 32 & number.integer <= 320'),
      'max_width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 32 & number.integer <= 320'),
    })['~standard'],
  },
})

export const getFilesFileIdTrashHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': TrashFileSchema['~standard'] },
})

export const deleteFilesFileIdTrashHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
})

export const postFilesFileIdUploadSessionsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'file_name?': type('string').describe('The optional new name of new file'),
      file_size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The total number of bytes of the file to be uploaded'),
    })['~standard'],
  },
  response: { '~standard': UploadSessionSchema['~standard'] },
})

export const getFilesFileIdVersionsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': FileVersionsSchema['~standard'] },
})

export const postFilesFileIdVersionsCurrentHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'id?': type('string').describe('The file version ID'),
      'type?': type("'file_version'").describe('The type to promote'),
    }).describe('The file version to promote')['~standard'],
  },
  response: { '~standard': FileVersionSchema['~standard'] },
})

export const getFilesFileIdVersionsFileVersionIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string', file_version_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': FileVersionSchema['~standard'] },
})

export const putFilesFileIdVersionsFileVersionIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string', file_version_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'trashed_at?': type('string').describe(
        'Set this to `null` to clear\nthe date and restore the file.',
      ),
    }).describe('The file version to be\nrestored')['~standard'],
  },
  response: { '~standard': FileVersionSchema['~standard'] },
})

export const deleteFilesFileIdVersionsFileVersionIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string', file_version_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const getFilesFileIdWatermarkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  response: { '~standard': WatermarkSchema['~standard'] },
})

export const putFilesFileIdWatermarkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      watermark: type({
        imprint: type("'default'").describe(
          'The type of watermark to apply.\n\nCurrently only supports one option.',
        ),
      }).describe('The watermark to imprint on the file'),
    })['~standard'],
  },
  response: { '~standard': WatermarkSchema['~standard'] },
})

export const deleteFilesFileIdWatermarkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
})

export const getFolderLocksHandler = defineHandler({
  query: { '~standard': type({ folder_id: 'string' })['~standard'] },
  response: { '~standard': FolderLocksSchema['~standard'] },
})

export const postFolderLocksHandler = defineHandler({
  json: {
    '~standard': type({
      folder: type({
        id: type('string').describe('The ID of the folder.'),
        type: type('string').describe(
          'The content type the lock is being applied to. Only `folder`\nis supported.',
        ),
      }).describe('The folder to apply the lock to.'),
      'locked_operations?': type({
        delete: type('boolean').describe('Whether deleting the folder should be locked.'),
        move: type('boolean').describe('Whether moving the folder should be locked.'),
      }).describe(
        'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
      ),
    })['~standard'],
  },
  response: { '~standard': FolderLockSchema['~standard'] },
})

export const deleteFolderLocksFolderLockIdHandler = defineHandler({
  param: { '~standard': type({ folder_lock_id: 'string' })['~standard'] },
})

export const postFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'folder_upload_email?': type(
        type({
          'access?': type("'open' | 'collaborators'").describe(
            'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
          ),
        }).describe('The Write Folder Upload Email object'),
      ).and(
        type('unknown').describe(
          'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.',
        ),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The name for the new folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
        ),
      parent: type({ id: type('string').describe('The ID of parent folder') }).describe(
        'The parent folder to create the new folder within.',
      ),
      'sync_state?': type("'synced' | 'not_synced' | 'partially_synced'").describe(
        "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
      ),
    })['~standard'],
  },
  response: { '~standard': FolderSchema['~standard'] },
})

export const getFoldersTrashItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'usemarker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'marker?': 'string',
      'direction?': "'ASC' | 'DESC'",
      'sort?': "'id' | 'name' | 'date' | 'size'",
    })['~standard'],
  },
  response: { '~standard': ItemsSchema['~standard'] },
})

export const getFoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string', 'boxapi?': 'string' })['~standard'] },
  response: { '~standard': FolderSchema['~standard'] },
})

export const putFoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'can_non_owners_invite?': type('boolean').describe(
        'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
      ),
      'can_non_owners_view_collaborators?': type('boolean').describe(
        'Restricts collaborators who are not the owner of\nthis folder from viewing other collaborations on\nthis folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.\n\nWhen setting this field to `false`, it is required\nto also set `can_non_owners_invite_collaborators` to\n`false` if it has not already been set.',
      ),
      'collections?': type(
        type({
          'id?': type('string').describe('The unique identifier for this object'),
          'type?': type('string').describe('The type for this object'),
        }).describe('The bare basic reference for an object'),
      )
        .array()
        .describe(
          'An array of collections to make this folder\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe folder from all collections.\n\n[1]: ../advanced-files-and-folders/#get-collections',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The optional description of this folder'),
      'folder_upload_email?': type(
        type({
          'access?': type("'open' | 'collaborators'").describe(
            'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
          ),
        }).describe('The Write Folder Upload Email object'),
      ).and(
        type('unknown').describe(
          'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.\n\nSetting the value to `null` will disable the email address.',
        ),
      ),
      'is_collaboration_restricted_to_enterprise?': type('boolean').describe(
        'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
      ),
      'name?': type('string').describe('The optional new name for this folder.'),
      'parent?': type({
        'id?': type('string').describe('The ID of the new parent folder'),
      }).describe(
        'The parent folder for this folder. Use this to move\nthe folder or to restore it out of the trash.',
      ),
      'shared_link?': type(
        type({
          'access?': type("'open' | 'company' | 'collaborators'").describe(
            'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
          ),
          'password?': type('string').describe(
            'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
          ),
          'permissions?': type({
            'can_download?': type('boolean').describe(
              'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
            ),
          }),
          'unshared_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
          ),
          'vanity_name?': type('string').describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
          ),
        }).describe(
          'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
        ),
      ).and(type('unknown').describe('Enables the creation of a shared link for a folder.')),
      'sync_state?': type("'synced' | 'not_synced' | 'partially_synced'").describe(
        "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
      ),
      'tags?': type('string[]')
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
        ),
    })['~standard'],
  },
  response: { '~standard': FolderSchema['~standard'] },
})

export const postFoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('An optional new name for the folder.'),
      'parent?': type(
        type({ 'id?': type('string').describe('The ID of parent item') }).describe(
          'The parent for this item',
        ),
      ).and(
        type('unknown').describe(
          'Specifies an optional ID of a folder to restore the folder\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the folder to if the original location\nhas been deleted.',
        ),
      ),
    })['~standard'],
  },
  response: { '~standard': TrashFolderRestoredSchema['~standard'] },
})

export const deleteFoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const putFoldersFolderIdAddSharedLinkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_edit?': type('boolean').describe(
            'This value can only be `false` for items\nwith a `type` of `folder`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
        }),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
      }).describe(
        'The settings for the shared link to create on the folder.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
      ),
    })['~standard'],
  },
  response: { '~standard': FolderSchema['~standard'] },
})

export const getFoldersFolderIdGetSharedLinkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  response: { '~standard': FolderSchema['~standard'] },
})

export const putFoldersFolderIdRemoveSharedLinkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type(type({}))
        .or('null')
        .describe('By setting this value to `null`, the shared link\nis removed from the folder.'),
    })['~standard'],
  },
  response: { '~standard': FolderSchema['~standard'] },
})

export const putFoldersFolderIdUpdateSharedLinkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_edit?': type('boolean').describe(
            'This value can only be `false` for items\nwith a `type` of `folder`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
        }),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
      }).describe('The settings for the shared link to update.'),
    })['~standard'],
  },
  response: { '~standard': FolderSchema['~standard'] },
})

export const getFoldersFolderIdCollaborationsHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CollaborationsSchema['~standard'] },
})

export const postFoldersFolderIdCopyHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'An optional new name for the copied folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
        ),
      parent: type({ id: type('string').describe('The ID of parent folder') }).describe(
        'The destination folder to copy the folder to.',
      ),
    })['~standard'],
  },
  response: { '~standard': FolderSchema['~standard'] },
})

export const getFoldersFolderIdItemsHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'usemarker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'marker?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'sort?': "'id' | 'name' | 'date' | 'size'",
      'direction?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  header: { '~standard': type({ 'boxapi?': 'string' })['~standard'] },
  response: { '~standard': ItemsSchema['~standard'] },
})

export const getFoldersFolderIdMetadataHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  response: { '~standard': MetadatasSchema['~standard'] },
})

export const getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: { '~standard': type({ folder_id: 'string' })['~standard'] },
    response: { '~standard': ClassificationSchema['~standard'] },
  })

export const putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: { '~standard': type({ folder_id: 'string' })['~standard'] },
    json: {
      '~standard': type(
        type({
          'op?': type("'replace'").describe('`replace`'),
          'path?': type("'/Box__Security__Classification__Key'").describe(
            '`/Box__Security__Classification__Key`',
          ),
          'value?': type('string').describe(
            'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
          ),
        }).describe(
          'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
        ),
      )
        .array()
        .describe('A list containing the one change to make, to\nupdate the classification label.')[
        '~standard'
      ],
    },
    response: { '~standard': ClassificationSchema['~standard'] },
  })

export const postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: { '~standard': type({ folder_id: 'string' })['~standard'] },
    json: {
      '~standard': type({
        'Box__Security__Classification__Key?': type('string').describe(
          'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
        ),
      })['~standard'],
    },
    response: { '~standard': ClassificationSchema['~standard'] },
  })

export const deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({ param: { '~standard': type({ folder_id: 'string' })['~standard'] } })

export const getFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      folder_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
  response: { '~standard': MetadataSchema['~standard'] },
})

export const putFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      folder_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        'from?': type('string').describe(
          'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
        ),
        'op?': type("'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'").describe(
          'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
        ),
        'path?': type('string').describe(
          'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
        ),
        'value?': type('string').describe(
          'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
        ),
      }).describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
      ),
    )
      .array()
      .describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
      )['~standard'],
  },
  response: { '~standard': MetadataSchema['~standard'] },
})

export const postFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      folder_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      '[string]': type('string').describe(
        'A value for each of the fields that are present on the metadata\ntemplate.\n\nFor the `global.properties` template this can be an a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored on the template.',
      ),
    })['~standard'],
  },
  response: { '~standard': MetadataSchema['~standard'] },
})

export const deleteFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      folder_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
})

export const getFoldersFolderIdTrashHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': TrashFolderSchema['~standard'] },
})

export const deleteFoldersFolderIdTrashHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
})

export const getFoldersFolderIdWatermarkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  response: { '~standard': WatermarkSchema['~standard'] },
})

export const putFoldersFolderIdWatermarkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      watermark: type({
        imprint: type("'default'").describe(
          'The type of watermark to apply.\n\nCurrently only supports one option.',
        ),
      }).describe('The watermark to imprint on the folder'),
    })['~standard'],
  },
  response: { '~standard': WatermarkSchema['~standard'] },
})

export const deleteFoldersFolderIdWatermarkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
})

export const postGroupMembershipsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'configurable_permissions?': type({
        '[string]': type('boolean').describe('A key value pair of custom permissions.'),
      }).describe(
        'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
      ),
      group: type({
        id: type('string').describe('The ID of the group to add the user to'),
      }).describe('The group to add the user to.'),
      'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
      user: type({
        id: type('string').describe('The ID of the user to add to the group'),
      }).describe('The user to add to the group.'),
    })['~standard'],
  },
  response: { '~standard': GroupMembershipSchema['~standard'] },
})

export const getGroupMembershipsGroupMembershipIdHandler = defineHandler({
  param: { '~standard': type({ group_membership_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GroupMembershipSchema['~standard'] },
})

export const putGroupMembershipsGroupMembershipIdHandler = defineHandler({
  param: { '~standard': type({ group_membership_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'configurable_permissions?': type({
        '[string]': type('boolean').describe('A key value pair of custom permissions.'),
      }).describe(
        'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
      ),
      'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
    })['~standard'],
  },
  response: { '~standard': GroupMembershipSchema['~standard'] },
})

export const deleteGroupMembershipsGroupMembershipIdHandler = defineHandler({
  param: { '~standard': type({ group_membership_id: 'string' })['~standard'] },
})

export const getGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter_term?': 'string',
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GroupsSchema['~standard'] },
})

export const postGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A human readable description of the group.'),
      'external_sync_identifier?': type('string').describe(
        'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
      ),
      'invitability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
      ),
      'member_viewability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
      ),
      name: type('string').describe(
        'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
      ),
      'provenance?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
        ),
    })['~standard'],
  },
  response: { '~standard': GroupSchema['~standard'] },
})

export const postGroupsTerminateSessionsHandler = defineHandler({
  json: {
    '~standard': type({ group_ids: type('string[]').describe('A list of group IDs') })['~standard'],
  },
  response: { '~standard': SessionTerminationMessageSchema['~standard'] },
})

export const getGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GroupSchema['~standard'] },
})

export const putGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A human readable description of the group.'),
      'external_sync_identifier?': type('string').describe(
        'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
      ),
      'invitability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
      ),
      'member_viewability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
      ),
      'name?': type('string').describe(
        'The name of the new group to be created. Must be unique within the\nenterprise.',
      ),
      'provenance?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
        ),
    })['~standard'],
  },
  response: { '~standard': GroupSchema['~standard'] },
})

export const deleteGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
})

export const getGroupsGroupIdCollaborationsHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': CollaborationsSchema['~standard'] },
})

export const getGroupsGroupIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GroupMembershipsSchema['~standard'] },
})

export const postInvitesHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      actionable_by: type({
        'login?': type('string').describe('The login of the invited user'),
        id: 'unknown',
      }).describe('The user to invite'),
      enterprise: type({ id: type('string').describe('The ID of the enterprise') }).describe(
        'The enterprise to invite the user to',
      ),
    })['~standard'],
  },
  response: { '~standard': InviteSchema['~standard'] },
})

export const getInvitesInviteIdHandler = defineHandler({
  param: { '~standard': type({ invite_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': InviteSchema['~standard'] },
})

export const getLegalHoldPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'policy_name?': 'string',
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': LegalHoldPoliciesSchema['~standard'] },
})

export const postLegalHoldPoliciesHandler = defineHandler({
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('A description for the policy.'),
      'filter_ended_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
        ),
      'filter_started_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
        ),
      'is_ongoing?': type('boolean').describe(
        'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
      ),
      policy_name: type('string')
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
        .describe('The name of the policy.'),
    })['~standard'],
  },
  response: { '~standard': LegalHoldPolicySchema['~standard'] },
})

export const getLegalHoldPoliciesLegalHoldPolicyIdHandler = defineHandler({
  param: { '~standard': type({ legal_hold_policy_id: 'string' })['~standard'] },
  response: { '~standard': LegalHoldPolicySchema['~standard'] },
})

export const putLegalHoldPoliciesLegalHoldPolicyIdHandler = defineHandler({
  param: { '~standard': type({ legal_hold_policy_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('A description for the policy.'),
      'policy_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
        .describe('The name of the policy.'),
      'release_notes?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('Notes around why the policy was released.'),
    })['~standard'],
  },
  response: { '~standard': LegalHoldPolicySchema['~standard'] },
})

export const deleteLegalHoldPoliciesLegalHoldPolicyIdHandler = defineHandler({
  param: { '~standard': type({ legal_hold_policy_id: 'string' })['~standard'] },
})

export const getLegalHoldPolicyAssignmentsHandler = defineHandler({
  query: {
    '~standard': type({
      policy_id: 'string',
      'assign_to_type?': "'file' | 'file_version' | 'folder' | 'user'",
      'assign_to_id?': 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': LegalHoldPolicyAssignmentsSchema['~standard'] },
})

export const postLegalHoldPolicyAssignmentsHandler = defineHandler({
  json: {
    '~standard': type({
      assign_to: type({
        id: type('string').describe('The ID of item to assign the policy to'),
        type: type("'file' | 'file_version' | 'folder' | 'user'").describe(
          'The type of item to assign the policy to',
        ),
      }).describe('The item to assign the policy to'),
      policy_id: type('string').describe('The ID of the policy to assign.'),
    })['~standard'],
  },
  response: { '~standard': LegalHoldPolicyAssignmentSchema['~standard'] },
})

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ legal_hold_policy_assignment_id: 'string' })['~standard'] },
  response: { '~standard': LegalHoldPolicyAssignmentSchema['~standard'] },
})

export const deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ legal_hold_policy_assignment_id: 'string' })['~standard'] },
})

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldHandler =
  defineHandler({
    param: { '~standard': type({ legal_hold_policy_assignment_id: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      })['~standard'],
    },
    response: { '~standard': FileVersionLegalHoldsSchema['~standard'] },
  })

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldHandler =
  defineHandler({
    param: { '~standard': type({ legal_hold_policy_assignment_id: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      })['~standard'],
    },
    response: { '~standard': FileVersionLegalHoldsSchema['~standard'] },
  })

export const getMetadataCascadePoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      folder_id: 'string',
      'owner_enterprise_id?': 'string',
      'marker?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': MetadataCascadePoliciesSchema['~standard'] },
})

export const postMetadataCascadePoliciesHandler = defineHandler({
  json: {
    '~standard': type({
      folder_id: type('string').describe(
        'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
      ),
      scope: type("'global' | 'enterprise'").describe(
        'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
      ),
      templateKey: type('string').describe(
        "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
      ),
    })['~standard'],
  },
  response: { '~standard': MetadataCascadePolicySchema['~standard'] },
})

export const getMetadataCascadePoliciesMetadataCascadePolicyIdHandler = defineHandler({
  param: { '~standard': type({ metadata_cascade_policy_id: 'string' })['~standard'] },
  response: { '~standard': MetadataCascadePolicySchema['~standard'] },
})

export const deleteMetadataCascadePoliciesMetadataCascadePolicyIdHandler = defineHandler({
  param: { '~standard': type({ metadata_cascade_policy_id: 'string' })['~standard'] },
})

export const postMetadataCascadePoliciesMetadataCascadePolicyIdApplyHandler = defineHandler({
  param: { '~standard': type({ metadata_cascade_policy_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      conflict_resolution: type("'none' | 'overwrite'").describe(
        'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
      ),
    })['~standard'],
  },
})

export const postMetadataQueriesExecuteReadHandler = defineHandler({
  json: { '~standard': MetadataQuerySchema['~standard'] },
  response: { '~standard': MetadataQueryResultsSchema['~standard'] },
})

export const getMetadataQueryIndicesHandler = defineHandler({
  query: {
    '~standard': type({ scope: "'global' | 'enterprise'", template_key: 'string' })['~standard'],
  },
  response: { '~standard': MetadataQueryIndicesSchema['~standard'] },
})

export const getMetadataTemplatesHandler = defineHandler({
  query: { '~standard': type({ metadata_instance_id: 'string.uuid' })['~standard'] },
  response: { '~standard': MetadataTemplatesSchema['~standard'] },
})

export const getMetadataTemplatesEnterpriseHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': MetadataTemplatesSchema['~standard'] },
})

export const getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaHandler =
  defineHandler({ response: { '~standard': ClassificationTemplateSchema['~standard'] } })

export const deleteMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaHandler =
  defineHandler({})

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddHandler =
  defineHandler({
    json: {
      '~standard': type(
        type({
          data: type({
            'classification?': type({
              'classificationDefinition?': type('string').describe(
                'A longer description of the classification.',
              ),
              'colorID?': type('number').describe(
                'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
              ),
            }).describe('Additional details for the classification.'),
            key: type('string').describe(
              'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
            ),
          }).describe('The details of the classification to add.'),
          fieldKey: type('string').describe('`Box__Security__Classification__Key`'),
          op: type('string').describe('`addEnumOption`'),
        }).describe('A single classification to add to the enterprise.'),
      )
        .array()
        .describe(
          "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
        )['~standard'],
    },
    response: { '~standard': ClassificationTemplateSchema['~standard'] },
  })

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaDeleteHandler =
  defineHandler({
    json: {
      '~standard': type(
        type({
          enumOptionKey: type('string').describe('The label of the classification to remove.'),
          fieldKey: type('string').describe('`Box__Security__Classification__Key`'),
          op: type('string').describe('`removeEnumOption`'),
        }).describe('A single classification to remove.'),
      )
        .array()
        .describe('An array that contains one or more classifications to remove.')['~standard'],
    },
    response: { '~standard': ClassificationTemplateSchema['~standard'] },
  })

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateHandler =
  defineHandler({
    json: {
      '~standard': type(
        type({
          data: type({
            'classification?': type({
              'classificationDefinition?': type('string').describe(
                'A longer description of the classification.',
              ),
              'colorID?': type('number').describe(
                'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
              ),
            }).describe('Additional details for the classification.'),
            key: type('string').describe(
              'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
            ),
          }).describe('The details of the updated classification.'),
          enumOptionKey: type('string').describe(
            'The original label of the classification to change.',
          ),
          fieldKey: type('string').describe('`Box__Security__Classification__Key`'),
          op: type('string').describe('`editEnumOption`'),
        }).describe('A single classification to update.'),
      )
        .array()
        .describe('An array that contains one or more classifications to update.')['~standard'],
    },
    response: { '~standard': ClassificationTemplateSchema['~standard'] },
  })

export const getMetadataTemplatesGlobalHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': MetadataTemplatesSchema['~standard'] },
})

export const postMetadataTemplatesSchemaHandler = defineHandler({
  json: {
    '~standard': type({
      'copyInstanceOnItemCopy?': type('boolean').describe(
        'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
      ),
      displayName: type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The display name of the template.'),
      'fields?': type(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('A description of the field. This is not shown to the user.'),
          displayName: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe(
              'The display name of the field as it is shown to the user in the web and\nmobile apps.',
            ),
          'hidden?': type('boolean').describe(
            'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
          ),
          key: type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe(
              'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
            ),
          'options?': type(
            type({
              key: type('string').describe(
                'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
              ),
            }).describe(
              'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
            ),
          )
            .array()
            .describe(
              'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
            ),
          type: type("'string' | 'float' | 'date' | 'enum' | 'multiSelect'").describe(
            'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
          ),
        }).describe(
          'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
        ),
      )
        .array()
        .describe(
          'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
        ),
      'hidden?': type('boolean').describe(
        'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
      ),
      scope: type('string').describe(
        "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
      ),
      'templateKey?': type('string')
        .and(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
        ),
    })['~standard'],
  },
  response: { '~standard': MetadataTemplateSchema['~standard'] },
})

export const postMetadataTemplatesSchemaClassificationsHandler = defineHandler({
  json: {
    '~standard': type({
      'copyInstanceOnItemCopy?': type('boolean').describe('`false`'),
      displayName: type("'Classification'").describe('`Classification`'),
      'fields?': type(
        type({
          'displayName?': type("'Classification'").describe('`Classification`'),
          'hidden?': type('boolean').describe('`false`'),
          'key?': type("'Box__Security__Classification__Key'").describe(
            '`Box__Security__Classification__Key`',
          ),
          'options?': type(
            type({
              'key?': type('string').describe(
                'The display name and key this classification. This\nwill be show in the Box UI.',
              ),
              'staticConfig?': type({
                'classification?': type({
                  'classificationDefinition?': type('string').describe(
                    'A longer description of the classification.',
                  ),
                  'colorID?': type('number').describe(
                    'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                  ),
                }).describe('Additional information about the classification.'),
              }).describe('Additional information about the classification.'),
            }).describe('An individual classification.'),
          )
            .array()
            .describe('The actual list of classifications that are present on\nthis template.'),
          'type?': type("'enum'").describe('`enum`'),
        }).describe('The `enum` field which holds all the valid classification\nvalues.'),
      )
        .array()
        .describe(
          'The classification template holds one field, which holds\nall the valid classification values.',
        ),
      'hidden?': type('boolean').describe('`false`'),
      scope: type("'enterprise'").describe(
        'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
      ),
      'templateKey?': type("'securityClassification-6VMVochwUWo'").describe(
        '`securityClassification-6VMVochwUWo`',
      ),
    })['~standard'],
  },
  response: { '~standard': ClassificationTemplateSchema['~standard'] },
})

export const getMetadataTemplatesScopeTemplateKeySchemaHandler = defineHandler({
  param: {
    '~standard': type({ scope: "'global' | 'enterprise'", template_key: 'string' })['~standard'],
  },
  response: { '~standard': MetadataTemplateSchema['~standard'] },
})

export const putMetadataTemplatesScopeTemplateKeySchemaHandler = defineHandler({
  param: {
    '~standard': type({ scope: "'global' | 'enterprise'", template_key: 'string' })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        'data?': type({
          '[string]': type('string').describe('The value of a custom data entry.'),
        }).describe(
          'The data for the operation. This will vary depending on the\noperation being performed.',
        ),
        'enumOptionKey?': type('string').describe(
          'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
        ),
        'enumOptionKeys?': type('string[]').describe(
          'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
        ),
        'fieldKey?': type('string').describe(
          'For operations that affect a single field this defines the key of\nthe field that is affected.',
        ),
        'fieldKeys?': type('string[]').describe(
          'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
        ),
        'multiSelectOptionKey?': type('string').describe(
          'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
        ),
        'multiSelectOptionKeys?': type('string[]').describe(
          'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
        ),
        op: type(
          "'editTemplate' | 'addField' | 'reorderFields' | 'addEnumOption' | 'reorderEnumOptions' | 'reorderMultiSelectOptions' | 'addMultiSelectOption' | 'editField' | 'removeField' | 'editEnumOption' | 'removeEnumOption' | 'editMultiSelectOption' | 'removeMultiSelectOption'",
        ).describe(
          'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
        ),
      }).describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
      ),
    )
      .array()
      .describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
      )['~standard'],
  },
  response: { '~standard': MetadataTemplateSchema['~standard'] },
})

export const deleteMetadataTemplatesScopeTemplateKeySchemaHandler = defineHandler({
  param: {
    '~standard': type({ scope: "'global' | 'enterprise'", template_key: 'string' })['~standard'],
  },
})

export const getMetadataTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  response: { '~standard': MetadataTemplateSchema['~standard'] },
})

export const postOauth2RevokeHandler = defineHandler({
  form: { '~standard': PostOAuth2RevokeSchema['~standard'] },
})

export const postOauth2TokenHandler = defineHandler({
  form: { '~standard': PostOAuth2TokenSchema['~standard'] },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const postOauth2TokenRefreshHandler = defineHandler({
  form: { '~standard': PostOAuth2TokenRefreshAccessTokenSchema['~standard'] },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const getRecentItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': RecentItemsSchema['~standard'] },
})

export const getRetentionPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'policy_name?': 'string',
      'policy_type?': "'finite' | 'indefinite'",
      'created_by_user_id?': 'string',
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': RetentionPoliciesSchema['~standard'] },
})

export const postRetentionPoliciesHandler = defineHandler({
  json: {
    '~standard': type({
      'are_owners_notified?': type('true | false').describe(
        'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
      ),
      'can_owner_extend_retention?': type('true | false').describe(
        'Whether the owner of a file will be allowed to\nextend the retention.',
      ),
      'custom_notification_recipients?': type(UserMiniSchema)
        .array()
        .describe('A list of users notified when\nthe retention policy duration is about to end.'),
      'description?': type('string').describe(
        'The additional text description of the retention policy.',
      ),
      disposition_action: type("'permanently_delete' | 'remove_retention'").describe(
        'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
      ),
      policy_name: type('string').describe('The name for the retention policy'),
      policy_type: type("'finite' | 'indefinite'").describe(
        'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
      ),
      'retention_length?': type('string').describe(
        'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
      ),
      'retention_type?': type("'modifiable' | 'non-modifiable'").describe(
        'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
      ),
    })['~standard'],
  },
  response: { '~standard': RetentionPolicySchema['~standard'] },
})

export const getRetentionPoliciesRetentionPolicyIdHandler = defineHandler({
  param: { '~standard': type({ retention_policy_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': RetentionPolicySchema['~standard'] },
})

export const putRetentionPoliciesRetentionPolicyIdHandler = defineHandler({
  param: { '~standard': type({ retention_policy_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'are_owners_notified?': type('true | false').describe(
        'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
      ),
      'can_owner_extend_retention?': type('boolean').describe(
        'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
      ),
      'custom_notification_recipients?': type(UserMiniSchema)
        .array()
        .describe('A list of users notified when the retention duration is about to end.'),
      'description?': type('string').describe(
        'The additional text description of the retention policy.',
      ),
      'disposition_action?': type("'permanently_delete' | 'remove_retention'").describe(
        'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
      ),
      'policy_name?': type('string').describe('The name for the retention policy'),
      'retention_length?': type('string').describe(
        'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
      ),
      'retention_type?': type('string').describe(
        'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
      ),
      'status?': type('string').describe(
        'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
      ),
    })['~standard'],
  },
  response: { '~standard': RetentionPolicySchema['~standard'] },
})

export const deleteRetentionPoliciesRetentionPolicyIdHandler = defineHandler({
  param: { '~standard': type({ retention_policy_id: 'string' })['~standard'] },
})

export const getRetentionPoliciesRetentionPolicyIdAssignmentsHandler = defineHandler({
  param: { '~standard': type({ retention_policy_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': "'folder' | 'enterprise' | 'metadata_template'",
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': RetentionPolicyAssignmentsSchema['~standard'] },
})

export const postRetentionPolicyAssignmentsHandler = defineHandler({
  json: {
    '~standard': type({
      assign_to: type({
        id: type('string').describe(
          'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
        ),
        type: type("'enterprise' | 'folder' | 'metadata_template'").describe(
          'The type of item to assign the policy to.',
        ),
      }).describe('The item to assign the policy to'),
      'filter_fields?': type(
        type({
          'field?': type('string').describe('The metadata attribute key id.'),
          'value?': type('string').describe(
            'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
          ),
        }),
      )
        .array()
        .describe(
          'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
        ),
      policy_id: type('string').describe('The ID of the retention policy to assign'),
      'start_date_field?': type('string').describe(
        "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
      ),
    })['~standard'],
  },
  response: { '~standard': RetentionPolicyAssignmentSchema['~standard'] },
})

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ retention_policy_assignment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': RetentionPolicyAssignmentSchema['~standard'] },
})

export const deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ retention_policy_assignment_id: 'string' })['~standard'] },
})

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionHandler =
  defineHandler({
    param: { '~standard': type({ retention_policy_assignment_id: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      })['~standard'],
    },
    response: { '~standard': FilesUnderRetentionSchema['~standard'] },
  })

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionHandler =
  defineHandler({
    param: { '~standard': type({ retention_policy_assignment_id: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      })['~standard'],
    },
    response: { '~standard': FilesUnderRetentionSchema['~standard'] },
  })

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'scope?': "'user_content' | 'enterprise_content'",
      'file_extensions?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'created_at_range?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'updated_at_range?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'size_range?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'owner_user_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recent_updater_user_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ancestor_folder_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'content_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'name' | 'description' | 'file_content' | 'comments' | 'tag'").array(),
      ),
      'type?': "'file' | 'folder' | 'web_link'",
      'trash_content?': "'non_trashed_only' | 'trashed_only'",
      'mdfilters?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'filters?': type(
                  type(
                    type('unknown').pipe((data, ctx) => {
                      for (const branch of [
                        MetadataFieldFilterStringSchema,
                        type({
                          '[string]': type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            })
                            .describe(
                              'A mapping between a metadata `float` field key and\nthe value to match search results on.',
                            ),
                        }).describe(
                          'Specifies which `float` field on the template to filter the search\nresults by.',
                        ),
                        type({
                          '[string]': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]')
                            .describe(
                              'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                            ),
                        }).describe(
                          'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                        ),
                        type({
                          '[string]': type({
                            'gt?': type('string')
                              .pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              })
                              .describe(
                                'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
                              ),
                            'lt?': type('string')
                              .pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              })
                              .describe(
                                'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
                              ),
                          }).describe(
                            'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                          ),
                        }).describe(
                          'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                        ),
                        MetadataFieldFilterDateRangeSchema,
                      ]) {
                        const out = branch(data)
                        if (!(out instanceof type.errors)) return out
                      }
                      return ctx.error('one of the members')
                    }),
                  ).and(
                    type('unknown').describe(
                      'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
                    ),
                  ),
                ).and('unknown'),
                'scope?': type("'global' | 'enterprise' | 'enterprise_{enterprise_id}'").describe(
                  'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
                ),
                'templateKey?': type('string').describe(
                  "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
                ),
              }).describe('A metadata template to filter the search results by.'),
            ).array(),
          ).and(type('unknown[] == 1')),
        )
        .describe(
          'A list of metadata templates to filter the search results by.\n\nRequired unless `query` parameter is defined.',
        ),
      'sort?': "'modified_at' | 'relevance'",
      'direction?': "'DESC' | 'ASC'",
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 200n || ctx.mustBe('at most 200')),
      'include_recent_shared_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(SearchResultsSchema).or(SearchResultsWithSharedLinksSchema)['~standard'],
  },
})

export const getSharedItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string', boxapi: 'string' })['~standard'] },
  response: { '~standard': FileSchema['~standard'] },
})

export const getSharedItemsFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string', boxapi: 'string' })['~standard'] },
  response: { '~standard': FolderSchema['~standard'] },
})

export const getSharedItemsWebLinksHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string', boxapi: 'string' })['~standard'] },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const getShieldInformationBarrierReportsHandler = defineHandler({
  query: {
    '~standard': type({
      shield_information_barrier_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'entries?': type(ShieldInformationBarrierReportSchema)
        .array()
        .describe('A list of shield barrier reports.'),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string').describe(
        'The marker for the start of the next page of results.',
      ),
    })['~standard'],
  },
})

export const postShieldInformationBarrierReportsHandler = defineHandler({
  json: { '~standard': ShieldInformationBarrierReferenceSchema['~standard'] },
  response: { '~standard': ShieldInformationBarrierReportSchema['~standard'] },
})

export const getShieldInformationBarrierReportsShieldInformationBarrierReportIdHandler =
  defineHandler({
    param: { '~standard': type({ shield_information_barrier_report_id: 'string' })['~standard'] },
    response: { '~standard': ShieldInformationBarrierReportSchema['~standard'] },
  })

export const getShieldInformationBarrierSegmentMembersHandler = defineHandler({
  query: {
    '~standard': type({
      shield_information_barrier_segment_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'entries?': type(ShieldInformationBarrierSegmentMemberSchema).array(),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that value\nexceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string').describe(
        'The marker for the start of the next page of results.',
      ),
    })['~standard'],
  },
})

export const postShieldInformationBarrierSegmentMembersHandler = defineHandler({
  json: {
    '~standard': type({
      'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
      shield_information_barrier_segment: type({
        'id?': type('string').describe(
          'The ID reference of the\nrequesting shield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the shield barrier segment for this member.',
        ),
      }).describe('The `type` and `id` of the\nrequested shield information barrier segment.'),
      'type?': type("'shield_information_barrier_segment_member'").describe(
        '-| A type of the shield barrier segment member.',
      ),
      user: type(UserBaseSchema).and(
        type('unknown').describe(
          'The `type` and `id` of the requested shield information barrier segment Member.',
        ),
      ),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierSegmentMemberSchema['~standard'] },
})

export const getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdHandler =
  defineHandler({
    param: {
      '~standard': type({ shield_information_barrier_segment_member_id: 'string' })['~standard'],
    },
    response: { '~standard': ShieldInformationBarrierSegmentMemberSchema['~standard'] },
  })

export const deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdHandler =
  defineHandler({
    param: {
      '~standard': type({ shield_information_barrier_segment_member_id: 'string' })['~standard'],
    },
  })

export const getShieldInformationBarrierSegmentRestrictionsHandler = defineHandler({
  query: {
    '~standard': type({
      shield_information_barrier_segment_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'entries?': type(ShieldInformationBarrierSegmentRestrictionSchema).array(),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string').describe(
        'The marker for the start of the next page of results.',
      ),
    })['~standard'],
  },
})

export const postShieldInformationBarrierSegmentRestrictionsHandler = defineHandler({
  json: {
    '~standard': type({
      restricted_segment: type({
        'id?': type('string').describe(
          'The ID reference of the restricted\nshield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the restricted shield\ninformation barrier segment.',
        ),
      }).describe('The `type` and `id` of the restricted\nshield information barrier segment.'),
      'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
      shield_information_barrier_segment: type({
        'id?': type('string').describe(
          'The ID reference of the requesting\nshield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the shield barrier segment for this member.',
        ),
      }).describe('The `type` and `id` of the requested\nshield information barrier segment.'),
      type: type("'shield_information_barrier_segment_restriction'").describe(
        'The type of the shield barrier segment\nrestriction for this member.',
      ),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierSegmentRestrictionSchema['~standard'] },
})

export const getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ shield_information_barrier_segment_restriction_id: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': ShieldInformationBarrierSegmentRestrictionSchema['~standard'] },
  })

export const deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ shield_information_barrier_segment_restriction_id: 'string' })[
        '~standard'
      ],
    },
  })

export const getShieldInformationBarrierSegmentsHandler = defineHandler({
  query: {
    '~standard': type({
      shield_information_barrier_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'entries?': type(ShieldInformationBarrierSegmentSchema).array(),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string').describe(
        'The marker for the start of the next page of results.',
      ),
    })['~standard'],
  },
})

export const postShieldInformationBarrierSegmentsHandler = defineHandler({
  json: {
    '~standard': type({
      'description?': type('string').describe(
        'Description of the shield information barrier segment',
      ),
      name: type('string').describe('Name of the shield information barrier segment'),
      shield_information_barrier: ShieldInformationBarrierBaseSchema,
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierSegmentSchema['~standard'] },
})

export const getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler =
  defineHandler({
    param: { '~standard': type({ shield_information_barrier_segment_id: 'string' })['~standard'] },
    response: { '~standard': ShieldInformationBarrierSegmentSchema['~standard'] },
  })

export const putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler =
  defineHandler({
    param: { '~standard': type({ shield_information_barrier_segment_id: 'string' })['~standard'] },
    json: {
      '~standard': type({
        'description?': type('string | null').describe(
          'The updated description for\nthe shield information barrier segment.',
        ),
        'name?': type('string')
          .and(/\S+/)
          .describe('The updated name for the shield information barrier segment.'),
      }).describe(
        "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
      )['~standard'],
    },
    response: { '~standard': ShieldInformationBarrierSegmentSchema['~standard'] },
  })

export const deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler =
  defineHandler({
    param: { '~standard': type({ shield_information_barrier_segment_id: 'string' })['~standard'] },
  })

export const getShieldInformationBarriersHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'entries?': type(ShieldInformationBarrierSchema).array(),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string').describe(
        'The marker for the start of the next page of results.',
      ),
    })['~standard'],
  },
})

export const postShieldInformationBarriersHandler = defineHandler({
  json: { '~standard': ShieldInformationBarrierSchema['~standard'] },
  response: { '~standard': ShieldInformationBarrierSchema['~standard'] },
})

export const postShieldInformationBarriersChangeStatusHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe('The ID of the shield information barrier.'),
      status: type("'pending' | 'disabled'").describe(
        'The desired status for the shield information barrier.',
      ),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierSchema['~standard'] },
})

export const getShieldInformationBarriersShieldInformationBarrierIdHandler = defineHandler({
  param: { '~standard': type({ shield_information_barrier_id: 'string' })['~standard'] },
  response: { '~standard': ShieldInformationBarrierSchema['~standard'] },
})

export const getSignRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': SignRequestsSchema['~standard'] },
})

export const postSignRequestsHandler = defineHandler({
  json: { '~standard': SignRequestCreateRequestSchema['~standard'] },
  response: { '~standard': SignRequestSchema['~standard'] },
})

export const getSignRequestsSignRequestIdHandler = defineHandler({
  param: { '~standard': type({ sign_request_id: 'string' })['~standard'] },
  response: { '~standard': SignRequestSchema['~standard'] },
})

export const postSignRequestsSignRequestIdCancelHandler = defineHandler({
  param: { '~standard': type({ sign_request_id: 'string' })['~standard'] },
  response: { '~standard': SignRequestSchema['~standard'] },
})

export const postSignRequestsSignRequestIdResendHandler = defineHandler({
  param: { '~standard': type({ sign_request_id: 'string' })['~standard'] },
})

export const putSkillInvocationsSkillIdHandler = defineHandler({
  param: { '~standard': type({ skill_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      file: type({
        'id?': type('string').describe('The ID of the file'),
        'type?': type("'file'").describe('`file`'),
      }).describe('The file to assign the cards to.'),
      'file_version?': type({
        'id?': type('string').describe('The ID of the file version'),
        'type?': type("'file_version'").describe('`file_version`'),
      }).describe('The optional file version to assign the cards to.'),
      metadata: type({
        'cards?': type(
          type(
            type(
              type(type(SkillCardSchema).or(KeywordSkillCardSchema)).or(TimelineSkillCardSchema),
            ).or(TranscriptSkillCardSchema),
          ).or(StatusSkillCardSchema),
        )
          .array()
          .describe('A list of Box Skill cards to apply to this file.'),
      }).describe(
        'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
      ),
      status: type(
        "'invoked' | 'processing' | 'success' | 'transient_failure' | 'permanent_failure'",
      ).describe(
        'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
      ),
      'usage?': type({
        'unit?': type('string').describe('`file`'),
        'value?': type('number').describe('`1`'),
      }).describe(
        'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
      ),
    })['~standard'],
  },
})

export const getStoragePoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': StoragePoliciesSchema['~standard'] },
})

export const getStoragePoliciesStoragePolicyIdHandler = defineHandler({
  param: { '~standard': type({ storage_policy_id: 'string' })['~standard'] },
  response: { '~standard': StoragePolicySchema['~standard'] },
})

export const getStoragePolicyAssignmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      resolved_for_type: "'user' | 'enterprise'",
      resolved_for_id: 'string',
    })['~standard'],
  },
  response: { '~standard': StoragePolicyAssignmentsSchema['~standard'] },
})

export const postStoragePolicyAssignmentsHandler = defineHandler({
  json: {
    '~standard': type({
      assigned_to: type({
        id: type('string').describe('The ID of the user or enterprise'),
        type: type("'user' | 'enterprise'").describe('The type to assign the policy to.'),
      }).describe('The user or enterprise to assign the storage\npolicy to.'),
      storage_policy: type({
        id: type('string').describe('The ID of the storage policy to assign.'),
        type: type("'storage_policy'").describe('The type to assign.'),
      }).describe('The storage policy to assign to the user or\nenterprise'),
    })['~standard'],
  },
  response: { '~standard': StoragePolicyAssignmentSchema['~standard'] },
})

export const getStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ storage_policy_assignment_id: 'string' })['~standard'] },
  response: { '~standard': StoragePolicyAssignmentSchema['~standard'] },
})

export const putStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ storage_policy_assignment_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      storage_policy: type({
        id: type('string').describe('The ID of the storage policy to assign.'),
        type: type("'storage_policy'").describe('The type to assign.'),
      }).describe('The storage policy to assign to the user or\nenterprise'),
    })['~standard'],
  },
  response: { '~standard': StoragePolicyAssignmentSchema['~standard'] },
})

export const deleteStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ storage_policy_assignment_id: 'string' })['~standard'] },
})

export const postTaskAssignmentsHandler = defineHandler({
  json: {
    '~standard': type({
      assign_to: type({
        'id?': type('string').describe(
          'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
        ),
        'login?': type('string').describe(
          'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
        ),
      }).describe('The user to assign the task to.'),
      task: type({
        id: type('string').describe('The ID of the task'),
        type: type("'task'").describe('The type of the item to assign.'),
      }).describe('The task to assign to a user.'),
    })['~standard'],
  },
  response: { '~standard': TaskAssignmentSchema['~standard'] },
})

export const getTaskAssignmentsTaskAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ task_assignment_id: 'string' })['~standard'] },
  response: { '~standard': TaskAssignmentSchema['~standard'] },
})

export const putTaskAssignmentsTaskAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ task_assignment_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'message?': type('string').describe(
        'An optional message by the assignee that can be added to the task.',
      ),
      'resolution_state?': type("'completed' | 'incomplete' | 'approved' | 'rejected'").describe(
        'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
      ),
    })['~standard'],
  },
  response: { '~standard': TaskAssignmentSchema['~standard'] },
})

export const deleteTaskAssignmentsTaskAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ task_assignment_id: 'string' })['~standard'] },
})

export const postTasksHandler = defineHandler({
  json: {
    '~standard': type({
      'action?': type("'review' | 'complete'").describe(
        'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected\n* `complete` defines a general task which can be completed',
      ),
      'completion_rule?': type("'all_assignees' | 'any_assignee'").describe(
        'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
      ),
      'due_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Defines when the task is due. Defaults to `null` if not\nprovided.'),
      item: type({
        id: type('string').describe('The ID of the file'),
        type: type("'file'").describe('`file`'),
      }).describe('The file to attach the task to.'),
      'message?': type('string').describe('An optional message to include with the task.'),
    })['~standard'],
  },
  response: { '~standard': TaskSchema['~standard'] },
})

export const getTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ task_id: 'string' })['~standard'] },
  response: { '~standard': TaskSchema['~standard'] },
})

export const putTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ task_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'action?': type("'review' | 'complete'").describe(
        'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected\n* `complete` defines a general task which can be completed',
      ),
      'completion_rule?': type("'all_assignees' | 'any_assignee'").describe(
        'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
      ),
      'due_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the task is due at.'),
      'message?': type('string').describe('The message included with the task.'),
    })['~standard'],
  },
  response: { '~standard': TaskSchema['~standard'] },
})

export const deleteTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ task_id: 'string' })['~standard'] },
})

export const getTasksTaskIdAssignmentsHandler = defineHandler({
  param: { '~standard': type({ task_id: 'string' })['~standard'] },
  response: { '~standard': TaskAssignmentsSchema['~standard'] },
})

export const getTermsOfServiceUserStatusesHandler = defineHandler({
  query: { '~standard': type({ tos_id: 'string', 'user_id?': 'string' })['~standard'] },
  response: { '~standard': TermsOfServiceUserStatusesSchema['~standard'] },
})

export const postTermsOfServiceUserStatusesHandler = defineHandler({
  json: {
    '~standard': type({
      is_accepted: type('boolean').describe('Whether the user has accepted the terms.'),
      tos: type({
        id: type('string').describe('The ID of terms of service'),
        type: type("'terms_of_service'").describe('The type of object.'),
      }).describe('The terms of service to set the status for.'),
      user: type({
        id: type('string').describe('The ID of user'),
        type: type("'user'").describe('The type of object.'),
      }).describe('The user to set the status for.'),
    })['~standard'],
  },
  response: { '~standard': TermsOfServiceUserStatusSchema['~standard'] },
})

export const putTermsOfServiceUserStatusesTermsOfServiceUserStatusIdHandler = defineHandler({
  param: { '~standard': type({ terms_of_service_user_status_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      is_accepted: type('boolean').describe('Whether the user has accepted the terms.'),
    })['~standard'],
  },
  response: { '~standard': TermsOfServiceUserStatusSchema['~standard'] },
})

export const getTermsOfServicesHandler = defineHandler({
  query: { '~standard': type({ 'tos_type?': "'external' | 'managed'" })['~standard'] },
  response: { '~standard': TermsOfServicesSchema['~standard'] },
})

export const postTermsOfServicesHandler = defineHandler({
  json: {
    '~standard': type({
      status: type("'enabled' | 'disabled'").describe('Whether this terms of service is active.'),
      text: type('string').describe(
        'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
      ),
      'tos_type?': type("'external' | 'managed'").describe(
        'The type of user to set the terms of\nservice for.',
      ),
    })['~standard'],
  },
  response: { '~standard': TaskSchema['~standard'] },
})

export const getTermsOfServicesTermsOfServiceIdHandler = defineHandler({
  param: { '~standard': type({ terms_of_service_id: 'string' })['~standard'] },
  response: { '~standard': TermsOfServiceSchema['~standard'] },
})

export const putTermsOfServicesTermsOfServiceIdHandler = defineHandler({
  param: { '~standard': type({ terms_of_service_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      status: type("'enabled' | 'disabled'").describe('Whether this terms of service is active.'),
      text: type('string').describe(
        'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
      ),
    })['~standard'],
  },
  response: { '~standard': TermsOfServiceSchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'filter_term?': 'string',
      'user_type?': "'all' | 'managed' | 'external'",
      'external_app_user_id?': 'string',
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'usemarker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': UsersSchema['~standard'] },
})

export const postUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'address?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The user’s address'),
      'can_see_managed_users?': type('boolean').describe(
        'Whether the user can see other enterprise users in their\ncontact list',
      ),
      'external_app_user_id?': type('string').describe(
        'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
      ),
      'is_exempt_from_device_limits?': type('boolean').describe(
        'Whether to exempt the user from enterprise device limits',
      ),
      'is_exempt_from_login_verification?': type('boolean').describe(
        'Whether the user must use two-factor authentication',
      ),
      'is_external_collab_restricted?': type('boolean').describe(
        'Whether the user is allowed to collaborate with users outside\ntheir enterprise',
      ),
      'is_platform_access_only?': type('boolean').describe(
        'Specifies that the user is an app user.',
      ),
      'is_sync_enabled?': type('boolean').describe('Whether the user can use Box Sync'),
      'job_title?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The user’s job title'),
      'language?': type('string').describe(
        'The language of the user, formatted in modified version of the\n[ISO 639-1](/guides/api-calls/language-codes) format.',
      ),
      'login?': type('string').describe(
        'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the user'),
      'phone?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The user’s phone number'),
      'role?': type("'coadmin' | 'user'").describe('The user’s enterprise role'),
      'space_amount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
        ),
      'status?': type(
        "'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'",
      ).describe("The user's account status"),
      'timezone?': type('string').describe("The user's timezone"),
      'tracking_codes?': type(TrackingCodeSchema)
        .array()
        .describe(
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
        ),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersMeHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUsersTerminateSessionsHandler = defineHandler({
  json: {
    '~standard': type({
      user_ids: type('string[]').describe('A list of user IDs'),
      user_logins: type('string[]').describe('A list of user logins'),
    })['~standard'],
  },
  response: { '~standard': SessionTerminationMessageSchema['~standard'] },
})

export const getUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const putUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'address?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The user’s address'),
      'can_see_managed_users?': type('boolean').describe(
        'Whether the user can see other enterprise users in their\ncontact list',
      ),
      'enterprise?': type('string | null').describe(
        'Set this to `null` to roll the user out of the enterprise\nand make them a free user',
      ),
      'external_app_user_id?': type('string').describe(
        'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
      ),
      'is_exempt_from_device_limits?': type('boolean').describe(
        'Whether to exempt the user from enterprise device limits',
      ),
      'is_exempt_from_login_verification?': type('boolean').describe(
        'Whether the user must use two-factor authentication',
      ),
      'is_external_collab_restricted?': type('boolean').describe(
        'Whether the user is allowed to collaborate with users outside\ntheir enterprise',
      ),
      'is_password_reset_required?': type('boolean').describe(
        'Whether the user is required to reset their password',
      ),
      'is_sync_enabled?': type('boolean').describe('Whether the user can use Box Sync'),
      'job_title?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The user’s job title'),
      'language?': type('string').describe(
        'The language of the user, formatted in modified version of the\n[ISO 639-1](/guides/api-calls/language-codes) format.',
      ),
      'login?': type('string').describe(
        "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
      ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the user'),
      'notification_email?': type(
        type({
          'email?': type('string').describe('The email address to send the notifications to.'),
        }),
      )
        .or('null')
        .describe(
          "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
        ),
      'notify?': type('boolean').describe(
        'Whether the user should receive an email when they\nare rolled out of an enterprise',
      ),
      'phone?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The user’s phone number'),
      'role?': type("'coadmin' | 'user'").describe('The user’s enterprise role'),
      'space_amount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
        ),
      'status?': type(
        "'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'",
      ).describe("The user's account status"),
      'timezone?': type('string').describe("The user's timezone"),
      'tracking_codes?': type(TrackingCodeSchema)
        .array()
        .describe(
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
        ),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getUsersUserIdAvatarHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
})

export const postUsersUserIdAvatarHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      pic: type('File').describe(
        'The image file to be uploaded to Box.\nAccepted file extensions are `.jpg` or `.png`.\nThe maximum file size is 1MB.',
      ),
    })['~standard'],
  },
  response: { '~standard': UserAvatarSchema['~standard'] },
})

export const deleteUsersUserIdAvatarHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
})

export const getUsersUserIdEmailAliasesHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: { '~standard': EmailAliasesSchema['~standard'] },
})

export const postUsersUserIdEmailAliasesHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      email: type('string').describe(
        'The email address to add to the account as an alias.\n\nNote: The domain of the email alias needs to be registered\n to your enterprise.\nSee the [domain verification guide](\n  https://support.box.com/hc/en-us/articles/4408619650579-Domain-Verification\n  ) for steps to add a new domain.',
      ),
    })['~standard'],
  },
  response: { '~standard': EmailAliasSchema['~standard'] },
})

export const deleteUsersUserIdEmailAliasesEmailAliasIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', email_alias_id: 'string' })['~standard'] },
})

export const putUsersUserIdFolders0Handler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      owned_by: type({
        id: type('string').describe('The ID of the user who the folder will be\ntransferred to'),
      }).describe('The user who the folder will be transferred to'),
    })['~standard'],
  },
  response: { '~standard': FolderSchema['~standard'] },
})

export const getUsersUserIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GroupMembershipsSchema['~standard'] },
})

export const postWebLinksHandler = defineHandler({
  json: {
    '~standard': type({
      'description?': type('string').describe('Description of the web link.'),
      'name?': type('string').describe('Name of the web link. Defaults to the URL if not set.'),
      parent: type({ id: type('string').describe('The ID of parent folder') }).describe(
        'The parent folder to create the web link within.',
      ),
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
        ),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
      }).describe('The settings for the shared link to update.'),
      url: type('string').describe(
        'The URL that this web link links to. Must start with\n`"http://"` or `"https://"`.',
      ),
    })['~standard'],
  },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const getWebLinksWebLinkIdHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'boxapi?': 'string' })['~standard'] },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const putWebLinksWebLinkIdHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'description?': type('string').describe('A new description of the web link.'),
      'name?': type('string').describe(
        'A new name for the web link. Defaults to the URL if not set.',
      ),
      'parent?': type(
        type({ 'id?': type('string').describe('The ID of parent item') }).describe(
          'The parent for this item',
        ),
      ).and(
        type('unknown').describe(
          'The new parent folder to put the web link in.\nUse this to move the web link to a different folder.',
        ),
      ),
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
        ),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
      }).describe('The settings for the shared link to update.'),
      'url?': type('string').describe(
        'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
      ),
    })['~standard'],
  },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const postWebLinksWebLinkIdHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('An optional new name for the web link.'),
      'parent?': type(
        type({ 'id?': type('string').describe('The ID of parent item') }).describe(
          'The parent for this item',
        ),
      ).and(
        type('unknown').describe(
          'Specifies an optional ID of a folder to restore the web link\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the web link to if the original location\nhas been deleted.',
        ),
      ),
    })['~standard'],
  },
  response: { '~standard': TrashWebLinkRestoredSchema['~standard'] },
})

export const deleteWebLinksWebLinkIdHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
})

export const putWebLinksWebLinkIdAddSharedLinkHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_edit?': type('boolean').describe(
            'This value can only be `true` is `type` is `file`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
        }),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
      }).describe(
        'The settings for the shared link to create on the web link.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
      ),
    })['~standard'],
  },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const getWebLinksWebLinkIdGetSharedLinkHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const putWebLinksWebLinkIdRemoveSharedLinkHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type(type({}))
        .or('null')
        .describe(
          'By setting this value to `null`, the shared link\nis removed from the web link.',
        ),
    })['~standard'],
  },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const putWebLinksWebLinkIdUpdateSharedLinkHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_edit?': type('boolean').describe(
            'This value can only be `true` is `type` is `file`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
        }),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
      }).describe('The settings for the shared link to update.'),
    })['~standard'],
  },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const getWebLinksWebLinkIdTrashHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': TrashWebLinkSchema['~standard'] },
})

export const deleteWebLinksWebLinkIdTrashHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
})

export const getWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': WebhooksSchema['~standard'] },
})

export const postWebhooksHandler = defineHandler({
  json: {
    '~standard': type({
      address: type('string').describe('The URL that is notified by this webhook'),
      target: type({
        'id?': type('string').describe('The ID of the item to trigger a webhook'),
        'type?': type("'file' | 'folder'").describe('The type of item to trigger a webhook'),
      }).describe('The item that will trigger the webhook'),
      triggers: type(
        type
          .enumerated(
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
          )
          .describe('The event name that triggered this webhook'),
      )
        .array()
        .describe('An array of event names that this webhook is\nto be triggered for'),
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const putWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'address?': type('string').describe('The URL that is notified by this webhook'),
      'target?': type({
        'id?': type('string').describe('The ID of the item to trigger a webhook'),
        'type?': type("'file' | 'folder'").describe('The type of item to trigger a webhook'),
      }).describe('The item that will trigger the webhook'),
      'triggers?': type(
        type
          .enumerated(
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
          )
          .describe('The event name that triggered this webhook'),
      )
        .array()
        .describe('An array of event names that this webhook is\nto be triggered for'),
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
})

export const getWorkflowsHandler = defineHandler({
  query: {
    '~standard': type({
      folder_id: 'string',
      'trigger_type?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': WorkflowsSchema['~standard'] },
})

export const postWorkflowsWorkflowIdStartHandler = defineHandler({
  param: { '~standard': type({ workflow_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      files: type(
        type({
          'id?': type('string').describe('The id of the file'),
          'type?': type("'file'").describe('The type of the file object'),
        }).describe('A file the workflow should start for'),
      )
        .array()
        .describe(
          "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
        ),
      flow: type({
        'id?': type('string').describe('The id of the flow'),
        'type?': type('string').describe('The type of the flow object'),
      }).describe('The flow that will be triggered'),
      folder: type({
        'id?': type('string').describe('The id of the folder'),
        'type?': type("'folder'").describe('The type of the folder object'),
      }).describe('The folder object for which the workflow is configured.'),
      'outcomes?': type(
        type({
          'id?': type('string').describe('The id of the outcome'),
          'parameter?': type('string').describe(
            'This is a placeholder example for various objects that\ncan be passed in - refer to the guides section to find\nout more information.',
          ),
          'type?': type("'outcome'").describe('The type of the outcome object'),
        }).describe(
          'A configurable outcome the workflow should complete. If you\nhave a `task_completion_rule`, you may input `all_assignees` or\n`any_assignee` in the `variable_value` field. Similarly, if you\nhave a `collaborator_role`, you may input `editor`, `viewer`,\n`previewer`, `uploader`, `previewer uploader`, `viewer uploader`\n, `co-owner` in the `variable_value` field.',
        ),
      )
        .array()
        .describe('A list of outcomes required to be configured at start time.'),
      'type?': type("'workflow_parameters'").describe('The type of the parameters object'),
    })['~standard'],
  },
})

export const postZipDownloadsHandler = defineHandler({
  json: { '~standard': ZipDownloadRequestSchema['~standard'] },
  response: { '~standard': ZipDownloadSchema['~standard'] },
})

export const getZipDownloadsZipDownloadIdContentHandler = defineHandler({
  param: { '~standard': type({ zip_download_id: 'string' })['~standard'] },
})

export const getZipDownloadsZipDownloadIdStatusHandler = defineHandler({
  param: { '~standard': type({ zip_download_id: 'string' })['~standard'] },
  response: { '~standard': ZipDownloadStatusSchema['~standard'] },
})
