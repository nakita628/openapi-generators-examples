import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const FileBaseSchema = type({
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
  ),
  id: type('string').describe(
    'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
  ),
  type: type("'file'").describe('`file`'),
})
  .describe(
    'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  )
  .configure({ ref: 'File--Base' })

export type FileBase = typeof FileBaseSchema.infer

export const FileVersionBaseSchema = type({
  id: type('string').describe('The unique identifier that represent a file version.'),
  type: type("'file_version'").describe('`file_version`'),
})
  .describe(
    'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  )
  .configure({ ref: 'FileVersion--Base' })

export type FileVersionBase = typeof FileVersionBaseSchema.infer

export const FileVersionMiniSchema = type(FileVersionBaseSchema)
  .and(type({ 'sha1?': type('string').describe('The SHA1 hash of this version of the file.') }))
  .describe('A mini representation of a file version, used when\nnested within another resource.')
  .configure({ ref: 'FileVersion--Mini' })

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
  .configure({ ref: 'File--Mini' })

export type FileMini = typeof FileMiniSchema.infer

export const FileScopeSchema = type({
  'object?': type(FileMiniSchema).and(
    type('unknown').describe('The file for which the file can be accessed'),
  ),
  'scope?': type(
    "'annotation_edit' | 'annotation_view_all' | 'annotation_view_self' | 'base_explorer' | 'base_picker' | 'base_preview' | 'base_upload' | 'item_delete' | 'item_download' | 'item_preview' | 'item_rename' | 'item_share'",
  ).describe('The file scopes for the file access'),
})
  .describe('A relation between a file and the scopes for which the file can be accessed')
  .configure({ ref: 'FileScope' })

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
})
  .describe('A token that can be used to make authenticated API calls.')
  .configure({ ref: 'AccessToken' })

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
})
  .describe(
    'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
  )
  .configure({ ref: 'Classification' })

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
})
  .describe(
    'A metadata template that holds the security classifications\ndefined by an enterprise.',
  )
  .configure({ ref: 'ClassificationTemplate' })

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
})
  .describe('A generic error')
  .configure({ ref: 'ClientError' })

export type ClientError = typeof ClientErrorSchema.infer

export const TermsOfServiceBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this terms of service.'),
  'type?': type("'terms_of_service'").describe('`terms_of_service`'),
})
  .describe('The root-level record that is supposed to represent a\nsingle Terms of Service.')
  .configure({ ref: 'TermsOfService--Base' })

export type TermsOfServiceBase = typeof TermsOfServiceBaseSchema.infer

export const UserBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this user'),
  type: type("'user'").describe('`user`'),
})
  .describe('A mini representation of a user, used when\nnested within another resource.')
  .configure({ ref: 'User--Base' })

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
  .configure({ ref: 'User--Mini' })

export type UserMini = typeof UserMiniSchema.infer

export const FolderBaseSchema = type({
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
  ),
  id: type('string').describe(
    'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
  ),
  type: type("'folder'").describe('`folder`'),
})
  .describe(
    'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  )
  .configure({ ref: 'Folder--Base' })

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
  .configure({ ref: 'Folder--Mini' })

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
  .configure({ ref: 'File' })

export type File = typeof FileSchema.infer

export const WebLinkBaseSchema = type({
  'etag?': type('string').describe(
    'The entity tag of this web link. Used with `If-Match`\nheaders.',
  ),
  id: type('string').describe('The unique identifier for this web link'),
  type: type("'web_link'").describe('`web_link`'),
})
  .describe(
    'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  )
  .configure({ ref: 'WebLink--Base' })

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
  .configure({ ref: 'WebLink--Mini' })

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
  .configure({ ref: 'Items' })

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
  .configure({ ref: 'Folder' })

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
  .configure({ ref: 'WebLink' })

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
})
  .describe(
    'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
  )
  .configure({ ref: 'Collaboration' })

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
})
  .describe(
    'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
  )
  .configure({ ref: 'CollaborationAllowlistEntry' })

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
  .configure({ ref: 'CollaborationAllowlistEntries' })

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
})
  .describe(
    'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  )
  .configure({ ref: 'CollaborationAllowlistExemptTarget' })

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
  .configure({ ref: 'CollaborationAllowlistExemptTargets' })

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
  .configure({ ref: 'Collaborations' })

export type Collaborations = typeof CollaborationsSchema.infer

export const CollectionSchema = type({
  'collection_type?': type("'favorites'").describe(
    'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
  ),
  'id?': type('string').describe('The unique identifier for this collection.'),
  'name?': type("'Favorites'").describe('The name of the collection.'),
  'type?': type("'collection'").describe('`collection`'),
})
  .describe(
    'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
  )
  .configure({ ref: 'Collection' })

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
  .configure({ ref: 'Collections' })

export type Collections = typeof CollectionsSchema.infer

export const CommentBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this comment.'),
  'type?': type("'comment'").describe('`comment`'),
})
  .describe('Base representation of a comment.')
  .configure({ ref: 'Comment--Base' })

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
  .configure({ ref: 'Comment' })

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
  .configure({ ref: 'Comment--Full' })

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
  .configure({ ref: 'Comments' })

export type Comments = typeof CommentsSchema.infer

export const FileConflictSchema = type(FileMiniSchema)
  .and(
    type({
      'file_version?': FileVersionMiniSchema,
      'sha1?': type('string').describe('The SHA1 hash of the file.'),
    }),
  )
  .describe('A representation of a file that is used to show')
  .configure({ ref: 'FileConflict' })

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
  .configure({ ref: 'ConflictError' })

export type ConflictError = typeof ConflictErrorSchema.infer

export const DevicePinnerSchema = type({
  'id?': type('string').describe('The unique identifier for this device pin.'),
  'owned_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user that the device pin belongs to'),
  ),
  'product_name?': type('string').describe('The type of device being pinned'),
  'type?': type("'device_pinner'").describe('`device_pinner`'),
})
  .describe(
    'Device pins allow enterprises to control what devices can\nuse native Box applications.',
  )
  .configure({ ref: 'DevicePinner' })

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
})
  .describe('A list of device pins')
  .configure({ ref: 'DevicePinners' })

export type DevicePinners = typeof DevicePinnersSchema.infer

export const EmailAliasSchema = type({
  'email?': type('string').describe('The email address'),
  'id?': type('string').describe('The unique identifier for this object'),
  'is_confirmed?': type('boolean').describe('Whether the email address has been confirmed'),
  'type?': type("'email_alias'").describe('`email_alias`'),
})
  .describe('An email alias for a user.')
  .configure({ ref: 'EmailAlias' })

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
})
  .describe('A list of email aliases')
  .configure({ ref: 'EmailAliases' })

export type EmailAliases = typeof EmailAliasesSchema.infer

export const EnterpriseBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this enterprise'),
  'type?': type("'enterprise'").describe('`enterprise`'),
})
  .describe('A mini representation of a enterprise, used when\nnested within another resource.')
  .configure({ ref: 'Enterprise--Base' })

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
  .configure({ ref: 'User' })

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
})
  .describe('The source file or folder that triggered an event in\nthe event stream.')
  .configure({ ref: 'EventSource' })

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
})
  .describe('The description of an event that happened within Box')
  .configure({ ref: 'Event' })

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
})
  .describe('A list of event objects')
  .configure({ ref: 'Events' })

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
})
  .describe('The base representation of a metadata instance.')
  .configure({ ref: 'Metadata--Base' })

export type MetadataBase = typeof MetadataBaseSchema.infer

export const MetadataSchema = MetadataBaseSchema.describe(
  'An instance of a metadata template, which has been applied to a file or\nfolder.',
).configure({ ref: 'Metadata' })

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
  .configure({ ref: 'File--Full' })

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
})
  .describe(
    'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
  )
  .configure({ ref: 'FileRequest' })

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
})
  .describe('The request body to update a file request.')
  .configure({ ref: 'FileRequestUpdateRequest' })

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
  .configure({ ref: 'FileRequestCopyRequest' })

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
  .configure({ ref: 'FileVersion' })

export type FileVersion = typeof FileVersionSchema.infer

export const FileVersionFullSchema = type(FileVersionSchema)
  .and(
    type({ 'version_number?': type('string').describe('The version number of this file version') }),
  )
  .describe(
    'A full representation of a file version, as can be returned from any\nfile version API endpoints by default',
  )
  .configure({ ref: 'FileVersion--Full' })

export type FileVersionFull = typeof FileVersionFullSchema.infer

export const LegalHoldPolicyAssignmentBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this legal hold assignment'),
  'type?': type("'legal_hold_policy_assignment'").describe('`legal_hold_policy_assignment`'),
})
  .describe(
    "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  )
  .configure({ ref: 'LegalHoldPolicyAssignment--Base' })

export type LegalHoldPolicyAssignmentBase = typeof LegalHoldPolicyAssignmentBaseSchema.infer

export const LegalHoldPolicyMiniSchema = type({
  'id?': type('string').describe('The unique identifier for this legal hold policy'),
  'type?': type("'legal_hold_policy'").describe('`legal_hold_policy`'),
})
  .describe('A mini legal hold policy')
  .configure({ ref: 'LegalHoldPolicy--Mini' })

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
  .configure({ ref: 'LegalHoldPolicyAssignment' })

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
})
  .describe('File-Version-Legal-Hold is an entity representing all\nholds on a File Version.')
  .configure({ ref: 'FileVersionLegalHold' })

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
  .configure({ ref: 'FileVersionLegalHolds' })

export type FileVersionLegalHolds = typeof FileVersionLegalHoldsSchema.infer

export const RetentionPolicyBaseSchema = type({
  id: type('string').describe('The unique identifier that represents a retention policy.'),
  type: type("'retention_policy'").describe('`retention_policy`'),
})
  .describe('A base representation of a retention policy.')
  .configure({ ref: 'RetentionPolicy--Base' })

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
  .configure({ ref: 'RetentionPolicy--Mini' })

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
})
  .describe(
    'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key via  your application management console. For more information\nabout retention policies, please visit our help documentation',
  )
  .configure({ ref: 'FileVersionRetention' })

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
  .configure({ ref: 'FileVersionRetentions' })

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
  .configure({ ref: 'FileVersions' })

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
})
  .describe('A list of files')
  .configure({ ref: 'Files' })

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
  .configure({ ref: 'FilesUnderRetention' })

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
  .configure({ ref: 'Folder--Full' })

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
})
  .describe(
    'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
  )
  .configure({ ref: 'FolderLock' })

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
  .configure({ ref: 'FolderLocks' })

export type FolderLocks = typeof FolderLocksSchema.infer

export const GroupBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this object'),
  'type?': type("'group'").describe('`group`'),
})
  .describe('A base representation of a group.')
  .configure({ ref: 'Group--Base' })

export type GroupBase = typeof GroupBaseSchema.infer

export const GroupMiniSchema = type(GroupBaseSchema)
  .and(
    type({
      'group_type?': type("'managed_group' | 'all_users_group'").describe('The type of the group.'),
      'name?': type('string').describe('The name of the group'),
    }),
  )
  .describe('Mini representation of a group, including id and name of\ngroup.')
  .configure({ ref: 'Group--Mini' })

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
  .configure({ ref: 'Group' })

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
  .configure({ ref: 'Group--Full' })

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
})
  .describe('Membership is used to signify that a user is part of a\ngroup.')
  .configure({ ref: 'GroupMembership' })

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
  .configure({ ref: 'GroupMemberships' })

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
  .configure({ ref: 'Groups' })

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
})
  .describe('An invite for a user to an enterprise.')
  .configure({ ref: 'Invite' })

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
})
  .describe('A skill card that contains a set of keywords')
  .configure({ ref: 'KeywordSkillCard' })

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
  .configure({ ref: 'LegalHoldPolicy' })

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
  .configure({ ref: 'LegalHoldPolicies' })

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
  .configure({ ref: 'LegalHoldPolicyAssignments' })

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
  .configure({ ref: 'Metadata--Full' })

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
})
  .describe(
    'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
  )
  .configure({ ref: 'MetadataCascadePolicy' })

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
  .configure({ ref: 'MetadataCascadePolicies' })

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
})
  .describe(
    'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
  )
  .configure({ ref: 'MetadataFieldFilterDateRange' })

export type MetadataFieldFilterDateRange = typeof MetadataFieldFilterDateRangeSchema.infer

export const MetadataFieldFilterFloatSchema = type({
  '[string]': type('number').describe(
    'A mapping between a metadata `float` field key and\nthe value to match search results on.',
  ),
})
  .describe('Specifies which `float` field on the template to filter the search\nresults by.')
  .configure({ ref: 'MetadataFieldFilterFloat' })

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
})
  .describe(
    'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
  )
  .configure({ ref: 'MetadataFieldFilterFloatRange' })

export type MetadataFieldFilterFloatRange = typeof MetadataFieldFilterFloatRangeSchema.infer

export const MetadataFieldFilterMultiSelectSchema = type({
  '[string]': type('string[]').describe(
    'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
  ),
})
  .describe(
    'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
  )
  .configure({ ref: 'MetadataFieldFilterMultiSelect' })

export type MetadataFieldFilterMultiSelect = typeof MetadataFieldFilterMultiSelectSchema.infer

export const MetadataFieldFilterStringSchema = type({
  '[string]': type('string').describe(
    'A mapping between a metadata `string` field key and\nthe value to match search results on.',
  ),
})
  .describe('Specifies which text field on the template to filter the search\nresults by.')
  .configure({ ref: 'MetadataFieldFilterString' })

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
})
  .describe('A metadata template to filter the search results by.')
  .configure({ ref: 'MetadataFilter' })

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
})
  .describe('Create a search using SQL-like syntax to return items that match specific\nmetadata.')
  .configure({ ref: 'MetadataQuery' })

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
})
  .describe('A metadata query index')
  .configure({ ref: 'MetadataQueryIndex' })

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
})
  .describe('A collection of metadata query indices.')
  .configure({ ref: 'MetadataQueryIndices' })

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
})
  .describe('A page of files and folders that matched the metadata query.')
  .configure({ ref: 'MetadataQueryResults' })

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
})
  .describe('A template for metadata that can be applied to files and folders')
  .configure({ ref: 'MetadataTemplate' })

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
  .configure({ ref: 'MetadataTemplates' })

export type MetadataTemplates = typeof MetadataTemplatesSchema.infer

export const MetadatasSchema = type({
  'entries?': type(MetadataSchema)
    .array()
    .describe('A list of metadata instances, as applied to this file or folder.'),
  'limit?': type('number.integer').describe('The limit that was used for this page of results.'),
})
  .describe('A list of metadata instances that have been applied to a file or folder.')
  .configure({ ref: 'Metadatas' })

export type Metadatas = typeof MetadatasSchema.infer

export const OAuth2ErrorSchema = type({
  'error?': type('string').describe('The type of the error returned.'),
  'error_description?': type('string').describe('The type of the error returned.'),
})
  .describe('An OAuth 2.0 error')
  .configure({ ref: 'OAuth2Error' })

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
})
  .describe('A request to revoke an OAuth 2.0 token')
  .configure({ ref: 'PostOAuth2Revoke' })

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
})
  .describe('A request for a new OAuth 2.0 token')
  .configure({ ref: 'PostOAuth2Token' })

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
})
  .describe(
    'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
  )
  .configure({ ref: 'PostOAuth2Token--RefreshAccessToken' })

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
})
  .describe('A real-time server that can be used for\nlong polling user events')
  .configure({ ref: 'RealtimeServer' })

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
})
  .describe('A list of real-time servers that can\nbe used for long-polling.')
  .configure({ ref: 'RealtimeServers' })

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
})
  .describe('A recent item accessed by a user.')
  .configure({ ref: 'RecentItem' })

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
  .configure({ ref: 'RecentItems' })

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
  .configure({ ref: 'RetentionPolicies' })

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
  .configure({ ref: 'RetentionPolicy' })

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
})
  .describe(
    'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
  )
  .configure({ ref: 'RetentionPolicyAssignment' })

export type RetentionPolicyAssignment = typeof RetentionPolicyAssignmentSchema.infer

export const RetentionPolicyAssignmentBaseSchema = type({
  id: type('string').describe('The unique identifier that represents a file version.'),
  type: type("'retention_policy_assignment'").describe('`retention_policy_assignment`'),
})
  .describe('A base representation of a retention policy assignment.')
  .configure({ ref: 'RetentionPolicyAssignment--Base' })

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
  .configure({ ref: 'RetentionPolicyAssignments' })

export type RetentionPolicyAssignments = typeof RetentionPolicyAssignmentsSchema.infer

export const SearchResultWithSharedLinkSchema = type({
  'accessible_via_shared_link?': type('string.url').describe(
    'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
  ),
  'item?': type(type(type(FileSchema).or(FolderSchema)).or(WebLinkSchema)).and(
    type('unknown').describe('The file, folder or web link that matched the\nsearch query.'),
  ),
  'type?': type('string').describe('The result type. The value is always `search_result`.'),
})
  .describe(
    'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
  )
  .configure({ ref: 'SearchResultWithSharedLink' })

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
  .configure({ ref: 'SearchResults' })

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
  .configure({ ref: 'SearchResultsWithSharedLinks' })

export type SearchResultsWithSharedLinks = typeof SearchResultsWithSharedLinksSchema.infer

export const SessionTerminationMessageSchema = type({
  'message?': type('string').describe('The unique identifier for the termination job status'),
})
  .describe('A message informing about the\ntermination job status')
  .configure({ ref: 'SessionTerminationMessage' })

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
})
  .describe('A standard representation of a\nshield information barrier object')
  .configure({ ref: 'ShieldInformationBarrier' })

export type ShieldInformationBarrier = typeof ShieldInformationBarrierSchema.infer

export const ShieldInformationBarrierBaseSchema = type({
  'id?': type('string').describe('The unique identifier for the shield information barrier'),
  'type?': type("'shield_information_barrier'").describe(
    'The type of the shield information barrier',
  ),
})
  .describe('A base representation of a\nshield information barrier object')
  .configure({ ref: 'ShieldInformationBarrier--Base' })

export type ShieldInformationBarrierBase = typeof ShieldInformationBarrierBaseSchema.infer

export const ShieldInformationBarrierReferenceSchema = type({
  'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
})
  .describe('A shield information barrier reference for requests and responses')
  .configure({ ref: 'ShieldInformationBarrierReference' })

export type ShieldInformationBarrierReference = typeof ShieldInformationBarrierReferenceSchema.infer

export const ShieldInformationBarrierReportBaseSchema = type({
  'id?': type('string').describe('The unique identifier for the shield information barrier report'),
  'type?': type("'shield_information_barrier_report'").describe(
    'The type of the shield information barrier report',
  ),
})
  .describe('A base representation of a\nshield information barrier report object')
  .configure({ ref: 'ShieldInformationBarrierReport--Base' })

export type ShieldInformationBarrierReportBase =
  typeof ShieldInformationBarrierReportBaseSchema.infer

export const ShieldInformationBarrierReportDetailsSchema = type({
  'details?': type({ 'folder_id?': type('string').describe('Folder ID for locating this report') }),
})
  .describe(
    'Indicates which folder the report\nfile is located and any errors when generating the report.',
  )
  .configure({ ref: 'ShieldInformationBarrierReportDetails' })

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
  .configure({ ref: 'ShieldInformationBarrierReport' })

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
})
  .describe('A shield information barrier segment object')
  .configure({ ref: 'ShieldInformationBarrierSegment' })

export type ShieldInformationBarrierSegment = typeof ShieldInformationBarrierSegmentSchema.infer

export const ShieldInformationBarrierSegmentMemberBaseSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the\nshield information barrier segment member',
  ),
  'type?': type("'shield_information_barrier_segment_member'").describe(
    'The type of the shield information barrier segment member',
  ),
})
  .describe('A base representation of a\nshield information barrier segment member object')
  .configure({ ref: 'ShieldInformationBarrierSegmentMember--Base' })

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
  .configure({ ref: 'ShieldInformationBarrierSegmentMember--Mini' })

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
  .configure({ ref: 'ShieldInformationBarrierSegmentMember' })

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
})
  .describe(
    'A base representation of\na segment restriction object for\nthe shield information barrier',
  )
  .configure({ ref: 'ShieldInformationBarrierSegmentRestriction--Base' })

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
  .configure({ ref: 'ShieldInformationBarrierSegmentRestriction--Mini' })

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
  .configure({ ref: 'ShieldInformationBarrierSegmentRestriction' })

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
})
  .describe(
    'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
  )
  .configure({ ref: 'SignRequestPrefillTag' })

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
})
  .describe('A request to create a sign request object')
  .configure({ ref: 'SignRequest--Base' })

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
})
  .describe('The schema for a Signer in a POST Sign Request request body')
  .configure({ ref: 'SignRequestCreateSigner' })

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
  .configure({ ref: 'SignRequestSignerInput' })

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
  .configure({ ref: 'SignRequestSigner' })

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
  .configure({ ref: 'SignRequest' })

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
  .configure({ ref: 'SignRequestCreateRequest' })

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
  .configure({ ref: 'SignRequests' })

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
})
  .describe('A generic Box Skill metadata card.')
  .configure({ ref: 'SkillCard' })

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
})
  .describe('A Box Skill metadata card that places a list of images on a\ntimeline.')
  .configure({ ref: 'TimelineSkillCard' })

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
})
  .describe('A Box Skill metadata card that adds a transcript to a file.')
  .configure({ ref: 'TranscriptSkillCard' })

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
})
  .describe('A Box Skill metadata card that puts a status message in the metadata sidebar.')
  .configure({ ref: 'StatusSkillCard' })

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
})
  .describe('The metadata assigned to a using for Box skills.')
  .configure({ ref: 'SkillCardsMetadata' })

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
})
  .describe("The payload of a Box skill as sent to a skill's\n`invocation_url`.")
  .configure({ ref: 'SkillInvocation' })

export type SkillInvocation = typeof SkillInvocationSchema.infer

export const StoragePolicyMiniSchema = type({
  'id?': type('string').describe('The unique identifier for this storage policy'),
  'type?': type("'storage_policy'").describe('`storage_policy`'),
})
  .describe('A mini description of a Storage Policy object')
  .configure({ ref: 'StoragePolicy--Mini' })

export type StoragePolicyMini = typeof StoragePolicyMiniSchema.infer

export const StoragePolicySchema = type(StoragePolicyMiniSchema)
  .and(type({ 'name?': type('string').describe('A descriptive name of the region') }))
  .describe('The Storage Policy object describes the storage zone.')
  .configure({ ref: 'StoragePolicy' })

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
  .configure({ ref: 'StoragePolicies' })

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
})
  .describe('The assignment of a storage policy to a user or enterprise')
  .configure({ ref: 'StoragePolicyAssignment' })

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
  .configure({ ref: 'StoragePolicyAssignments' })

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
})
  .describe('A task assignment defines which task is assigned to which user to complete.')
  .configure({ ref: 'TaskAssignment' })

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
})
  .describe('A list of task assignments')
  .configure({ ref: 'TaskAssignments' })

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
})
  .describe(
    'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
  )
  .configure({ ref: 'Task' })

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
})
  .describe('A list of tasks')
  .configure({ ref: 'Tasks' })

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
  .configure({ ref: 'TermsOfService' })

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
})
  .describe('The association between a Terms of Service and a user')
  .configure({ ref: 'TermsOfServiceUserStatus' })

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
})
  .describe('A list of terms of service user statuses')
  .configure({ ref: 'TermsOfServiceUserStatuses' })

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
})
  .describe('A list of terms of services')
  .configure({ ref: 'TermsOfServices' })

export type TermsOfServices = typeof TermsOfServicesSchema.infer

export const TrackingCodeSchema = type({
  'name?': type('string').describe(
    'The name of the tracking code, which must be preconfigured in\nthe Admin Console',
  ),
  'type?': type("'tracking_code'").describe('`tracking_code`'),
  'value?': type('string').describe('The value of the tracking code'),
})
  .describe(
    'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
  )
  .configure({ ref: 'TrackingCode' })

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
})
  .describe('Represents a trashed file.')
  .configure({ ref: 'TrashFile' })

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
})
  .describe('Represents a file restored from the trash.')
  .configure({ ref: 'TrashFileRestored' })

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
})
  .describe('Represents a trashed folder.')
  .configure({ ref: 'TrashFolder' })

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
})
  .describe('Represents a folder restored from the trash.')
  .configure({ ref: 'TrashFolderRestored' })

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
})
  .describe('Represents a trashed web link.')
  .configure({ ref: 'TrashWebLink' })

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
})
  .describe('Represents a web link restored from the trash.')
  .configure({ ref: 'TrashWebLinkRestored' })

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
})
  .describe('The basic representation of an upload\nsession chunk.')
  .configure({ ref: 'UploadPart--Mini' })

export type UploadPartMini = typeof UploadPartMiniSchema.infer

export const UploadPartSchema = type(UploadPartMiniSchema)
  .and(type({ 'sha1?': type('string').describe('The SHA1 hash of the chunk.') }))
  .describe('The representation of an upload\nsession chunk.')
  .configure({ ref: 'UploadPart' })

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
  .configure({ ref: 'UploadParts' })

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
})
  .describe('An upload session for chunk uploading a file.')
  .configure({ ref: 'UploadSession' })

export type UploadSession = typeof UploadSessionSchema.infer

export const UploadUrlSchema = type({
  'upload_token?': type('string').describe('An optional access token to use to upload the file'),
  'upload_url?': type('string').describe(
    'A URL for an upload session that can be used to upload\nthe file.',
  ),
})
  .describe('The details for the upload session for the file.')
  .configure({ ref: 'UploadUrl' })

export type UploadUrl = typeof UploadUrlSchema.infer

export const UploadedPartSchema = type({ 'part?': UploadPartSchema })
  .describe(
    'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
  )
  .configure({ ref: 'UploadedPart' })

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
  .configure({ ref: 'User--Full' })

export type UserFull = typeof UserFullSchema.infer

export const UserAvatarSchema = type({
  'pic_urls?': type({
    'large?': type('string').describe('The location of a large-sized avatar.'),
    'preview?': type('string').describe('The location of the avatar preview.'),
    'small?': type('string').describe('The location of a small-sized avatar.'),
  }).describe('Represents an object with user avatar URLs.'),
})
  .describe('A resource holding URLs to the\navatar uploaded to a Box application.')
  .configure({ ref: 'UserAvatar' })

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
  .configure({ ref: 'Users' })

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
})
  .describe(
    "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content",
  )
  .configure({ ref: 'Watermark' })

export type Watermark = typeof WatermarkSchema.infer

export const WebhookMiniSchema = type({
  'id?': type('string').describe('The unique identifier for this webhook.'),
  'target?': type({
    'id?': type('string').describe('The ID of the item to trigger a webhook'),
    'type?': type("'file' | 'folder'").describe('The type of item to trigger a webhook'),
  }).describe('The item that will trigger the webhook'),
  'type?': type("'webhook'").describe('`webhook`'),
})
  .describe('Represents a configured webhook.')
  .configure({ ref: 'Webhook--Mini' })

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
  .configure({ ref: 'Webhook' })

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
})
  .describe('The event that is sent to a webhook address when an event happens.')
  .configure({ ref: 'WebhookInvocation' })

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
  .configure({ ref: 'Webhooks' })

export type Webhooks = typeof WebhooksSchema.infer

export const WorkflowMiniSchema = type({
  'description?': type('string').describe('The description for a workflow.'),
  'id?': type('string').describe('The unique identifier for the workflow'),
  'is_enabled?': type('boolean').describe('Specifies if this workflow is enabled'),
  'name?': type('string').describe('The name of the workflow'),
  'type?': type("'workflow'").describe('`workflow`'),
})
  .describe(
    'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  )
  .configure({ ref: 'Workflow--Mini' })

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
  .configure({ ref: 'Workflow' })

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
  .configure({ ref: 'Workflow--Full' })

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
  .configure({ ref: 'Workflows' })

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
})
  .describe(
    'Represents a successful request to create a `zip` archive of a list of files\nand folders.',
  )
  .configure({ ref: 'ZipDownload' })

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
})
  .describe('A request to create a `zip` archive to download')
  .configure({ ref: 'ZipDownloadRequest' })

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
})
  .describe('The status of a `zip` archive being downloaded.')
  .configure({ ref: 'ZipDownloadStatus' })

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
