import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FileBaseSchema = z
  .object({
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        examples: ['1'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
        examples: ['12345'],
      }),
    type: z.literal('file').meta({ description: '`file`', examples: ['file'] }),
  })
  .meta({
    description:
      'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })

export type FileBase = z.infer<typeof FileBaseSchema>

export const FileVersionBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier that represent a file version.',
        examples: ['12345'],
      }),
    type: z
      .literal('file_version')
      .meta({ description: '`file_version`', examples: ['file_version'] }),
  })
  .meta({
    description:
      'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })

export type FileVersionBase = z.infer<typeof FileVersionBaseSchema>

export const FileVersionMiniSchema = z
  .intersection(
    FileVersionBaseSchema,
    z.object({
      sha1: z
        .string()
        .meta({
          description: 'The SHA1 hash of this version of the file.',
          examples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of a file version, used when\nnested within another resource.',
  })

export type FileVersionMini = z.infer<typeof FileVersionMiniSchema>

export const FileMiniSchema = z
  .intersection(
    FileBaseSchema,
    z.object({
      file_version: z
        .intersection(
          FileVersionMiniSchema,
          z.any().meta({ description: 'The information about the current version of the file.' }),
        )
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the file', examples: ['Contract.pdf'] })
        .exactOptional(),
      sequence_id: z
        .intersection(
          z
            .string()
            .meta({
              description:
                'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
              examples: ['3'],
            }),
          z.any(),
        )
        .exactOptional(),
      sha1: z
        .string()
        .meta({
          description:
            'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
          examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'A mini representation of a file, used when\nnested under another resource.',
  })

export type FileMini = z.infer<typeof FileMiniSchema>

export const FileScopeSchema = z
  .object({
    object: z
      .intersection(
        FileMiniSchema,
        z.any().meta({ description: 'The file for which the file can be accessed' }),
      )
      .exactOptional(),
    scope: z
      .enum([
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
      ])
      .meta({ description: 'The file scopes for the file access', examples: ['item_download'] })
      .exactOptional(),
  })
  .meta({
    description: 'A relation between a file and the scopes for which the file can be accessed',
  })

export type FileScope = z.infer<typeof FileScopeSchema>

export const AccessTokenSchema = z
  .object({
    access_token: z
      .string()
      .meta({
        description: 'The requested access token.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      })
      .exactOptional(),
    expires_in: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time in seconds in seconds by which this token will expire.',
        examples: [3600],
      })
      .exactOptional(),
    issued_token_type: z
      .literal('urn:ietf:params:oauth:token-type:access_token')
      .meta({
        description:
          'The type of downscoped access token returned. This is only\nreturned if an access token has been downscoped.',
        examples: ['urn:ietf:params:oauth:token-type:access_token'],
      })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description:
          'The refresh token for this access token, which can be used\nto request a new access token when the current one expires.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      })
      .exactOptional(),
    restricted_to: z
      .array(FileScopeSchema)
      .meta({
        description:
          'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
      })
      .exactOptional(),
    token_type: z
      .literal('bearer')
      .meta({ description: 'The type of access token returned.', examples: ['bearer'] })
      .exactOptional(),
  })
  .meta({ description: 'A token that can be used to make authenticated API calls.' })

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const ClassificationSchema = z
  .object({
    $canEdit: z
      .boolean()
      .meta({ description: 'Whether an end user can change the classification.', examples: [true] })
      .exactOptional(),
    $parent: z
      .string()
      .meta({
        description:
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
        examples: ['folder_59449484661,'],
      })
      .exactOptional(),
    $scope: z
      .string()
      .meta({
        description:
          'The scope of the enterprise that this classification has been\napplied for.\n\nThis will be in the format `enterprise_{enterprise_id}`.',
        examples: ['enterprise_27335'],
      })
      .exactOptional(),
    $template: z
      .literal('securityClassification-6VMVochwUWo')
      .meta({
        description: '`securityClassification-6VMVochwUWo`',
        examples: ['securityClassification-6VMVochwUWo'],
      })
      .exactOptional(),
    $type: z
      .string()
      .meta({
        description:
          'The unique ID of this classification instance. This will be include\nthe name of the classification template and a unique ID.',
        examples: ['securityClassification-6VMVochwUWo-fd31537a-0f95-4d86-9f2b-5974a29978f8'],
      })
      .exactOptional(),
    $typeVersion: z
      .number()
      .meta({
        description:
          'The version of the metadata template. This version starts at 0 and\nincreases every time the template is updated. This is mostly for internal\nuse.',
        examples: [5],
      })
      .exactOptional(),
    $version: z
      .int()
      .meta({
        description:
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a classification is updated.',
        examples: [1],
      })
      .exactOptional(),
    Box__Security__Classification__Key: z
      .string()
      .meta({
        description: 'The name of the classification applied to the item.',
        examples: ['Sensitive'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
  })

export type Classification = z.infer<typeof ClassificationSchema>

export const ClassificationTemplateSchema = z
  .object({
    copyInstanceOnItemCopy: z
      .boolean()
      .meta({
        description: 'Classifications are always copied along when the file or folder is\ncopied.',
        examples: [true],
      })
      .exactOptional(),
    displayName: z
      .literal('Classification')
      .meta({
        description: 'The name of this template as shown in web and mobile interfaces.',
        examples: ['Classification'],
      })
      .exactOptional(),
    fields: z
      .array(
        z
          .object({
            displayName: z
              .literal('Classification')
              .meta({ description: '`Classification`', examples: ['Classification'] })
              .exactOptional(),
            hidden: z
              .boolean()
              .meta({
                description: 'Classifications are always visible to web and mobile users.',
                examples: [false],
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'The unique ID of the field.',
                examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
              })
              .exactOptional(),
            key: z
              .literal('Box__Security__Classification__Key')
              .meta({
                description: '`Box__Security__Classification__Key`',
                examples: ['Box__Security__Classification__Key'],
              })
              .exactOptional(),
            options: z
              .array(
                z
                  .object({
                    id: z
                      .string()
                      .meta({
                        description: 'The unique ID of this classification.',
                        examples: ['46aea176-3483-4431-856c-6b5b13d1cc50'],
                      })
                      .exactOptional(),
                    key: z
                      .string()
                      .meta({
                        description: 'The display name and key for this classification.',
                        examples: ['Sensitive'],
                      })
                      .exactOptional(),
                    staticConfig: z
                      .object({
                        classification: z
                          .object({
                            classificationDefinition: z
                              .string()
                              .meta({
                                description: 'A longer description of the classification.',
                                examples: ['Sensitive information'],
                              })
                              .exactOptional(),
                            colorID: z
                              .number()
                              .meta({
                                description:
                                  'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                                examples: [4],
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Additional information about the classification.\n\nThis is not an exclusive list of properties, and\nmore object fields might be returned. These fields\nare used for internal Box Shield and Box Governance\npurposes and no additional value must be derived from\nthese fields.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Additional information about the classification.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'A single classification available in this enterprise.' }),
              )
              .min(1)
              .meta({ description: 'A list of classifications available in this enterprise.' })
              .exactOptional(),
            type: z
              .literal('enum')
              .meta({ description: '`enum`', examples: ['enum'] })
              .exactOptional(),
          })
          .meta({
            description:
              'The metadata template field that represents the available\nclassifications.',
          }),
      )
      .length(1)
      .meta({
        description:
          'A list of fields for this classification template. This includes\nonly one field, the `Box__Security__Classification__Key`, which defines\nthe different classifications available in this enterprise.',
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({
        description: 'This template is always available in web and mobile interfaces.',
        examples: [false],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The ID of the classification template.',
        examples: ['58063d82-4128-7b43-bba9-92f706befcdf'],
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          'The scope of the classification template. This is in the format\n`enterprise_{id}` where the `id` is the enterprise ID.',
        examples: ['enterprise_123456'],
      })
      .exactOptional(),
    templateKey: z
      .literal('securityClassification-6VMVochwUWo')
      .meta({
        description: '`securityClassification-6VMVochwUWo`',
        examples: ['securityClassification-6VMVochwUWo'],
      })
      .exactOptional(),
    type: z
      .literal('metadata_template')
      .meta({ description: '`metadata_template`', examples: ['metadata_template'] }),
  })
  .meta({
    description:
      'A metadata template that holds the security classifications\ndefined by an enterprise.',
  })

export type ClassificationTemplate = z.infer<typeof ClassificationTemplateSchema>

export const ClientErrorSchema = z
  .object({
    code: z
      .enum([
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
      ])
      .meta({ description: 'A Box-specific error code', examples: ['item_name_invalid'] })
      .exactOptional(),
    context_info: z
      .object({
        message: z
          .string()
          .meta({ description: 'More details on the error.', examples: ['Something went wrong.'] })
          .exactOptional(),
      })
      .meta({
        description:
          'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
      })
      .exactOptional(),
    help_url: z
      .string()
      .meta({
        description: 'A URL that links to more information about why this error occurred.',
        examples: [
          'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
        ],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A short message describing the error.',
        examples: ['Method Not Allowed'],
      })
      .exactOptional(),
    request_id: z
      .string()
      .meta({
        description:
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
        examples: ['abcdef123456'],
      })
      .exactOptional(),
    status: z
      .int32()
      .meta({ description: 'The HTTP status of the response.', examples: [400] })
      .exactOptional(),
    type: z
      .literal('error')
      .meta({ description: '`error`', examples: ['error'] })
      .exactOptional(),
  })
  .meta({ description: 'A generic error' })

export type ClientError = z.infer<typeof ClientErrorSchema>

export const TermsOfServiceBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this terms of service.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('terms_of_service')
      .meta({ description: '`terms_of_service`', examples: ['terms_of_service'] })
      .exactOptional(),
  })
  .meta({
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  })

export type TermsOfServiceBase = z.infer<typeof TermsOfServiceBaseSchema>

export const UserBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this user', examples: ['11446498'] })
      .exactOptional(),
    type: z.literal('user').meta({ description: '`user`', examples: ['user'] }),
  })
  .meta({
    description: 'A mini representation of a user, used when\nnested within another resource.',
  })

export type UserBase = z.infer<typeof UserBaseSchema>

export const UserMiniSchema = z
  .intersection(
    UserBaseSchema,
    z.object({
      login: z
        .email()
        .meta({
          description: 'The primary email address of this user',
          examples: ['ceo@example.com'],
        })
        .exactOptional(),
      name: z
        .string()
        .max(50)
        .meta({ description: 'The display name of this user', examples: ['Aaron Levie'] })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of a user, as can be returned when nested within other\nresources.',
  })

export type UserMini = z.infer<typeof UserMiniSchema>

export const FolderBaseSchema = z
  .object({
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        examples: ['1'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
        examples: ['12345'],
      }),
    type: z.literal('folder').meta({ description: '`folder`', examples: ['folder'] }),
  })
  .meta({
    description:
      'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })

export type FolderBase = z.infer<typeof FolderBaseSchema>

export const FolderMiniSchema = z
  .intersection(
    FolderBaseSchema,
    z.object({
      name: z
        .string()
        .meta({ description: 'The name of the folder.', examples: ['Contracts'] })
        .exactOptional(),
      sequence_id: z
        .intersection(
          z
            .string()
            .meta({
              description:
                'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
              examples: ['3'],
            }),
          z.any(),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of a file version, used when\nnested under another resource.',
  })

export type FolderMini = z.infer<typeof FolderMiniSchema>

export const FileSchema = z
  .intersection(
    FileMiniSchema,
    z.object({
      content_created_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      content_modified_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time when the file was created on Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created this file' }),
        )
        .exactOptional(),
      description: z
        .string()
        .max(256)
        .meta({
          description: 'The optional description of this file',
          examples: ['Contract for Q1 renewal'],
        })
        .exactOptional(),
      item_status: z
        .enum(['active', 'trashed', 'deleted'])
        .meta({
          description:
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          examples: ['active'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time when the file was last updated on Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_by: z
        .intersection(
          z.intersection(
            UserMiniSchema,
            z.any().meta({ description: 'The user who last modified this file' }),
          ),
          z.any(),
        )
        .exactOptional(),
      owned_by: z
        .intersection(
          z.intersection(
            UserMiniSchema,
            z.any().meta({ description: 'The user who owns this file' }),
          ),
          z.any(),
        )
        .exactOptional(),
      parent: z
        .intersection(
          FolderMiniSchema,
          z.any().meta({ description: 'The folder that this file is located within.' }),
        )
        .nullable()
        .exactOptional(),
      path_collection: z
        .intersection(
          z.intersection(
            z
              .object({
                entries: z
                  .array(FolderMiniSchema)
                  .meta({ description: 'The parent folders for this item' }),
                total_count: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'The number of folders in this list.', examples: [1] }),
              })
              .meta({ description: 'A list of parent folders for an item.' }),
            z
              .any()
              .meta({
                description:
                  'The tree of folders that this file is contained in,\nstarting at the root.',
              }),
          ),
          z.any(),
        )
        .exactOptional(),
      purged_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The time at which this file is expected to be purged\nfrom the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      shared_link: z
        .intersection(
          z
            .looseObject({
              access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                  examples: ['open'],
                })
                .exactOptional(),
              download_count: z
                .int()
                .meta({
                  description: 'The number of times this item has been downloaded.',
                  examples: [3],
                }),
              download_url: z
                .url()
                .nullable()
                .meta({
                  description:
                    'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                  examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                })
                .exactOptional(),
              effective_access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                  examples: ['company'],
                }),
              effective_permission: z
                .enum(['can_edit', 'can_download', 'can_preview', 'no_access'])
                .meta({
                  description:
                    'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                  examples: ['can_download'],
                }),
              is_password_enabled: z
                .boolean()
                .meta({
                  description: 'Defines if the shared link requires a password to access the item.',
                  examples: [true],
                }),
              permissions: z
                .object({
                  can_download: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                      examples: [true],
                    }),
                  can_edit: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                      examples: [false],
                    }),
                  can_preview: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                      examples: [true],
                    }),
                })
                .meta({
                  description:
                    'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                })
                .exactOptional(),
              preview_count: z
                .int()
                .meta({
                  description: 'The number of times this item has been previewed.',
                  examples: [3],
                }),
              unshared_at: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                  examples: ['2018-04-13T13:53:23-07:00'],
                })
                .exactOptional(),
              url: z
                .url()
                .meta({
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                  examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
                }),
              vanity_name: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The custom name of a shared link, as used in the `vanity_url` field.',
                  examples: ['my_url'],
                })
                .exactOptional(),
              vanity_url: z
                .url()
                .nullable()
                .meta({
                  description:
                    'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                  examples: ['https://acme.app.box.com/v/my_url/'],
                })
                .exactOptional(),
            })
            .refine((val) => ['accessed'].every((key) => key in val))
            .meta({
              description:
                'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
            }),
          z
            .any()
            .meta({
              description:
                'The shared link for this file. This will be\n`null` if no shared link has been created for this\nfile.',
            }),
        )
        .nullable()
        .exactOptional(),
      size: z
        .int()
        .meta({
          description:
            'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
          examples: [629644],
        })
        .exactOptional(),
      trashed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The time at which this file was put in the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a file, as returned from any\nfile API endpoints by default',
  })

export type File = z.infer<typeof FileSchema>

export const WebLinkBaseSchema = z
  .object({
    etag: z
      .string()
      .meta({
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
        examples: ['1'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this web link', examples: ['11446498'] }),
    type: z.literal('web_link').meta({ description: '`web_link`', examples: ['web_link'] }),
  })
  .meta({
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  })

export type WebLinkBase = z.infer<typeof WebLinkBaseSchema>

export const WebLinkMiniSchema = z
  .intersection(
    WebLinkBaseSchema,
    z.object({
      name: z
        .string()
        .meta({ description: 'The name of the web link', examples: ['My Bookmark'] })
        .exactOptional(),
      sequence_id: z
        .intersection(
          z
            .string()
            .meta({
              description:
                'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
              examples: ['3'],
            }),
          z.any(),
        )
        .exactOptional(),
      url: z
        .string()
        .meta({
          description: 'The URL this web link points to',
          examples: ['https://www.example.com/example/1234'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  })

export type WebLinkMini = z.infer<typeof WebLinkMiniSchema>

export const ItemsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination' }),
    z.object({
      entries: z
        .array(z.xor([FileMiniSchema, FolderMiniSchema, WebLinkMiniSchema]))
        .meta({ description: 'The items in this collection.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of files, folders, and web links in\ntheir mini representation.' })

export type Items = z.infer<typeof ItemsSchema>

export const FolderSchema = z
  .intersection(
    FolderMiniSchema,
    z.object({
      content_created_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The date and time at which this folder was originally\ncreated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      content_modified_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The date and time at which this folder was last updated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          z.intersection(
            UserMiniSchema,
            z.any().meta({ description: 'The user who created this folder' }),
          ),
          z.any(),
        )
        .exactOptional(),
      description: z
        .intersection(
          z
            .string()
            .max(256)
            .meta({
              description: 'The optional description of this folder',
              examples: ['Legal contracts for the new ACME deal'],
            }),
          z.any(),
        )
        .exactOptional(),
      folder_upload_email: z
        .object({
          access: z
            .enum(['open', 'collaborators'])
            .meta({
              description:
                'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
              examples: ['open'],
            })
            .exactOptional(),
          email: z
            .email()
            .meta({
              description: 'The optional upload email address for this folder.',
              examples: ['upload.Contracts.asd7asd@u.box.com'],
            })
            .exactOptional(),
        })
        .nullable()
        .exactOptional(),
      item_collection: z
        .intersection(
          z.intersection(
            ItemsSchema,
            z
              .any()
              .meta({
                description:
                  "A page of the items that are in the folder.\n\nThis field can only be requested when querying a folder's\ninformation, not when querying a folder's items.",
              }),
          ),
          z.any(),
        )
        .exactOptional(),
      item_status: z
        .enum(['active', 'trashed', 'deleted'])
        .meta({
          description:
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          examples: ['active'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_by: z
        .intersection(
          z.intersection(
            UserMiniSchema,
            z.any().meta({ description: 'The user who last modified this folder.' }),
          ),
          z.any(),
        )
        .exactOptional(),
      owned_by: z
        .intersection(
          z.intersection(
            UserMiniSchema,
            z.any().meta({ description: 'The user who owns this folder.' }),
          ),
          z.any(),
        )
        .exactOptional(),
      parent: z
        .intersection(
          FolderMiniSchema,
          z
            .any()
            .meta({
              description:
                'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
            }),
        )
        .nullable()
        .exactOptional(),
      path_collection: z
        .intersection(
          z.intersection(
            z
              .object({
                entries: z
                  .array(FolderMiniSchema)
                  .meta({ description: 'The parent folders for this item' }),
                total_count: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'The number of folders in this list.', examples: [1] }),
              })
              .meta({ description: 'A list of parent folders for an item.' }),
            z
              .any()
              .meta({
                description:
                  'The tree of folders that this folder is contained in,\nstarting at the root.',
              }),
          ),
          z.any(),
        )
        .exactOptional(),
      purged_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The time at which this folder is expected to be purged\nfrom the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      shared_link: z
        .intersection(
          z
            .looseObject({
              access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                  examples: ['open'],
                })
                .exactOptional(),
              download_count: z
                .int()
                .meta({
                  description: 'The number of times this item has been downloaded.',
                  examples: [3],
                }),
              download_url: z
                .url()
                .nullable()
                .meta({
                  description:
                    'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                  examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                })
                .exactOptional(),
              effective_access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                  examples: ['company'],
                }),
              effective_permission: z
                .enum(['can_edit', 'can_download', 'can_preview', 'no_access'])
                .meta({
                  description:
                    'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                  examples: ['can_download'],
                }),
              is_password_enabled: z
                .boolean()
                .meta({
                  description: 'Defines if the shared link requires a password to access the item.',
                  examples: [true],
                }),
              permissions: z
                .object({
                  can_download: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                      examples: [true],
                    }),
                  can_edit: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                      examples: [false],
                    }),
                  can_preview: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                      examples: [true],
                    }),
                })
                .meta({
                  description:
                    'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                })
                .exactOptional(),
              preview_count: z
                .int()
                .meta({
                  description: 'The number of times this item has been previewed.',
                  examples: [3],
                }),
              unshared_at: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                  examples: ['2018-04-13T13:53:23-07:00'],
                })
                .exactOptional(),
              url: z
                .url()
                .meta({
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                  examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
                }),
              vanity_name: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The custom name of a shared link, as used in the `vanity_url` field.',
                  examples: ['my_url'],
                })
                .exactOptional(),
              vanity_url: z
                .url()
                .nullable()
                .meta({
                  description:
                    'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                  examples: ['https://acme.app.box.com/v/my_url/'],
                })
                .exactOptional(),
            })
            .refine((val) => ['accessed'].every((key) => key in val))
            .meta({
              description:
                'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
            }),
          z
            .any()
            .meta({
              description:
                'The shared link for this folder. This will be\n`null` if no shared link has been created for this\nfolder.',
            }),
        )
        .nullable()
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
          examples: [629644],
        })
        .exactOptional(),
      trashed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The time at which this folder was put in the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a folder, as returned from any\nfolder API endpoints by default',
  })

export type Folder = z.infer<typeof FolderSchema>

export const WebLinkSchema = z
  .intersection(
    WebLinkMiniSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When this file was created on Box’s servers.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created this web link' }),
        )
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'The description accompanying the web link. This is\nvisible within the Box web application.',
          examples: ['Example page'],
        })
        .exactOptional(),
      item_status: z
        .enum(['active', 'trashed', 'deleted'])
        .meta({
          description:
            'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
          examples: ['active'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When this file was last updated on the Box\nservers.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who last modified this web link' }),
        )
        .exactOptional(),
      owned_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who owns this web link' }),
        )
        .exactOptional(),
      parent: z
        .intersection(
          FolderMiniSchema,
          z.any().meta({ description: 'The parent object the web link belongs to' }),
        )
        .exactOptional(),
      path_collection: z
        .intersection(
          z.intersection(
            z
              .object({
                entries: z
                  .array(FolderMiniSchema)
                  .meta({ description: 'The parent folders for this item' }),
                total_count: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'The number of folders in this list.', examples: [1] }),
              })
              .meta({ description: 'A list of parent folders for an item.' }),
            z
              .any()
              .meta({
                description:
                  'The tree of folders that this web link is contained in,\nstarting at the root.',
              }),
          ),
          z.any(),
        )
        .exactOptional(),
      purged_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When this file will be permanently deleted.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      shared_link: z
        .intersection(
          z
            .looseObject({
              access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                  examples: ['open'],
                })
                .exactOptional(),
              download_count: z
                .int()
                .meta({
                  description: 'The number of times this item has been downloaded.',
                  examples: [3],
                }),
              download_url: z
                .url()
                .nullable()
                .meta({
                  description:
                    'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                  examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                })
                .exactOptional(),
              effective_access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                  examples: ['company'],
                }),
              effective_permission: z
                .enum(['can_edit', 'can_download', 'can_preview', 'no_access'])
                .meta({
                  description:
                    'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                  examples: ['can_download'],
                }),
              is_password_enabled: z
                .boolean()
                .meta({
                  description: 'Defines if the shared link requires a password to access the item.',
                  examples: [true],
                }),
              permissions: z
                .object({
                  can_download: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                      examples: [true],
                    }),
                  can_edit: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                      examples: [false],
                    }),
                  can_preview: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                      examples: [true],
                    }),
                })
                .meta({
                  description:
                    'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                })
                .exactOptional(),
              preview_count: z
                .int()
                .meta({
                  description: 'The number of times this item has been previewed.',
                  examples: [3],
                }),
              unshared_at: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                  examples: ['2018-04-13T13:53:23-07:00'],
                })
                .exactOptional(),
              url: z
                .url()
                .meta({
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                  examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
                }),
              vanity_name: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The custom name of a shared link, as used in the `vanity_url` field.',
                  examples: ['my_url'],
                })
                .exactOptional(),
              vanity_url: z
                .url()
                .nullable()
                .meta({
                  description:
                    'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                  examples: ['https://acme.app.box.com/v/my_url/'],
                })
                .exactOptional(),
            })
            .refine((val) => ['accessed'].every((key) => key in val))
            .meta({
              description:
                'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
            }),
          z
            .any()
            .meta({
              description:
                'The shared link object for this item. Will be\n`null` if no shared link has been created.',
            }),
        )
        .nullable()
        .exactOptional(),
      trashed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When this file was moved to the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  })

export type WebLink = z.infer<typeof WebLinkSchema>

export const CollaborationSchema = z
  .object({
    acceptance_requirements_status: z
      .object({
        strong_password_requirement: z
          .object({
            enterprise_has_strong_password_required_for_external_users: z
              .boolean()
              .meta({
                description:
                  'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content.',
                examples: [true],
              })
              .exactOptional(),
            user_has_strong_password: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Whether or not the user has a strong password set for their\naccount. The field is `null` when a strong password is not\nrequired.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        terms_of_service_requirement: z
          .object({
            is_accepted: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
                examples: [true],
              })
              .exactOptional(),
            terms_of_service: z
              .intersection(
                TermsOfServiceBaseSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
                  }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        two_factor_authentication_requirement: z
          .object({
            enterprise_has_two_factor_auth_enabled: z
              .boolean()
              .meta({
                description:
                  'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
                examples: [true],
              })
              .exactOptional(),
            user_has_two_factor_authentication_enabled: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    accessible_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user or group that is granted access' }),
      )
      .exactOptional(),
    acknowledged_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the `status` of the collaboration object changed to\n`accepted` or `rejected`',
        examples: ['2012-12-12T10:55:20-08:00'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the collaboration object was created',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        z.intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created the collaboration object' }),
        ),
        z
          .any()
          .meta({
            examples: [
              [
                { id: 33224412 },
                { type: 'user' },
                { login: 'dylan@example.com' },
                { name: 'Dylan Smith' },
              ],
            ],
          }),
      )
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the collaboration will expire, or `null` if no expiration\ndate is set.',
        examples: ['2012-12-26T10:53:43-08:00'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this collaboration.',
        examples: ['12345678'],
      })
      .exactOptional(),
    invite_email: z
      .string()
      .nullable()
      .meta({
        description:
          'The email address used to invite an unregistered collaborator, if\nthey are not a registered user.',
        examples: ['john@example.com'],
      })
      .exactOptional(),
    item: z
      .intersection(
        z.xor([FileSchema, FolderSchema, WebLinkSchema]),
        z
          .any()
          .meta({
            description:
              'The file or folder to which access is granted. The field is\n`null` when the collaboration `status` is `pending`.',
          }),
      )
      .nullable()
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the collaboration object was last modified',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    role: z
      .enum([
        'editor',
        'viewer',
        'previewer',
        'uploader',
        'previewer uploader',
        'viewer uploader',
        'co-owner',
        'owner',
      ])
      .meta({ description: 'The level of access granted.', examples: ['editor'] })
      .exactOptional(),
    status: z
      .enum(['accepted', 'pending', 'rejected'])
      .meta({ description: 'The status of the collaboration invitation.', examples: ['accepted'] })
      .exactOptional(),
    type: z
      .literal('collaboration')
      .meta({ description: '`collaboration`', examples: ['collaboration'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
  })

export type Collaboration = z.infer<typeof CollaborationSchema>

export const CollaborationAllowlistEntrySchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the entry was created at',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    direction: z
      .enum(['inbound', 'outbound', 'both'])
      .meta({ description: 'The direction of the collaborations to allow.', examples: ['both'] })
      .exactOptional(),
    domain: z
      .string()
      .meta({ description: 'The whitelisted domain', examples: ['example.com'] })
      .exactOptional(),
    enterprise: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({
                description: 'The unique identifier for this enterprise.',
                examples: ['11446498'],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the enterprise', examples: ['Acme Inc.'] })
              .exactOptional(),
            type: z
              .literal('enterprise')
              .meta({ description: '`enterprise`', examples: ['enterprise'] })
              .exactOptional(),
          })
          .meta({ description: 'A representation of a Box enterprise' }),
        z.any().meta({ description: 'The enterprise this list is applied to' }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this entry', examples: ['11446498'] })
      .exactOptional(),
    type: z
      .literal('collaboration_whitelist_entry')
      .meta({
        description: '`collaboration_whitelist_entry`',
        examples: ['collaboration_whitelist_entry'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
  })

export type CollaborationAllowlistEntry = z.infer<typeof CollaborationAllowlistEntrySchema>

export const CollaborationAllowlistEntriesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(CollaborationAllowlistEntrySchema).exactOptional() }),
  )
  .meta({ description: 'A list of allowed domains for collaboration.' })

export type CollaborationAllowlistEntries = z.infer<typeof CollaborationAllowlistEntriesSchema>

export const CollaborationAllowlistExemptTargetSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the entry was created',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    enterprise: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({
                description: 'The unique identifier for this enterprise.',
                examples: ['11446498'],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the enterprise', examples: ['Acme Inc.'] })
              .exactOptional(),
            type: z
              .literal('enterprise')
              .meta({ description: '`enterprise`', examples: ['enterprise'] })
              .exactOptional(),
          })
          .meta({ description: 'A representation of a Box enterprise' }),
        z.any().meta({ description: 'The enterprise this entry belongs to' }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this exemption', examples: ['11446498'] })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the entry was modified',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    type: z
      .literal('collaboration_whitelist')
      .meta({ description: '`collaboration_whitelist`', examples: ['collaboration_whitelist'] })
      .exactOptional(),
    user: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({
                description: 'The unique identifier for this enterprise.',
                examples: ['11446498'],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the enterprise', examples: ['Acme Inc.'] })
              .exactOptional(),
            type: z
              .literal('enterprise')
              .meta({ description: '`enterprise`', examples: ['enterprise'] })
              .exactOptional(),
          })
          .meta({ description: 'A representation of a Box enterprise' }),
        z.any().meta({ description: 'The user that has been exempt' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  })

export type CollaborationAllowlistExemptTarget = z.infer<
  typeof CollaborationAllowlistExemptTargetSchema
>

export const CollaborationAllowlistExemptTargetsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(CollaborationAllowlistExemptTargetSchema).exactOptional() }),
  )
  .meta({
    description:
      'A list of users that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  })

export type CollaborationAllowlistExemptTargets = z.infer<
  typeof CollaborationAllowlistExemptTargetsSchema
>

export const CollaborationsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination' }),
    z.object({ entries: z.array(CollaborationSchema).exactOptional() }),
  )
  .meta({ description: 'A list of collaborations' })

export type Collaborations = z.infer<typeof CollaborationsSchema>

export const CollectionSchema = z
  .object({
    collection_type: z
      .literal('favorites')
      .meta({
        description:
          'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
        examples: ['favorites'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this collection.', examples: ['11446498'] })
      .exactOptional(),
    name: z
      .literal('Favorites')
      .meta({ description: 'The name of the collection.', examples: ['Favorites'] })
      .exactOptional(),
    type: z
      .literal('collection')
      .meta({ description: '`collection`', examples: ['collection'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
  })

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination' }),
    z.object({ entries: z.array(CollectionSchema).exactOptional() }),
  )
  .meta({ description: 'A list of collections' })

export type Collections = z.infer<typeof CollectionsSchema>

export const CommentBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this comment.', examples: ['11446498'] })
      .exactOptional(),
    type: z
      .literal('comment')
      .meta({ description: '`comment`', examples: ['comment'] })
      .exactOptional(),
  })
  .meta({ description: 'Base representation of a comment.' })

export type CommentBase = z.infer<typeof CommentBaseSchema>

export const CommentSchema = z
  .intersection(
    CommentBaseSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time this comment was created',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserMiniSchema,
          z
            .any()
            .meta({ description: 'A mini user object representing the author of the\ncomment' }),
        )
        .exactOptional(),
      is_reply_comment: z
        .boolean()
        .meta({
          description: 'Whether or not this comment is a reply to another\ncomment',
          examples: [true],
        })
        .exactOptional(),
      item: z
        .intersection(
          z
            .object({
              id: z
                .string()
                .meta({
                  description: 'The unique identifier for this object',
                  examples: ['11446498'],
                })
                .exactOptional(),
              type: z
                .string()
                .meta({ description: 'The type for this object', examples: ['file'] })
                .exactOptional(),
            })
            .meta({ description: 'The bare basic reference for an object' }),
          z.any().meta({ description: 'The file this comment was placed on' }),
        )
        .exactOptional(),
      message: z
        .string()
        .meta({
          description: 'The text of the comment, as provided by the user',
          examples: ['@Aaron Levie these tigers are cool!'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time this comment was last modified',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Standard representation of a comment.' })

export type Comment = z.infer<typeof CommentSchema>

export const CommentFullSchema = z
  .intersection(
    CommentSchema,
    z.object({
      tagged_message: z
        .string()
        .meta({
          description:
            "The string representing the comment text with\n@mentions included. @mention format is @[id:username]\nwhere `id` is user's Box ID and `username` is\ntheir display name.",
          examples: ['@[1234567:Aaron Levie] these tigers are cool!'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Comments are messages created on files. Comments\ncan be made independently or created as responses to other\ncomments',
  })

export type CommentFull = z.infer<typeof CommentFullSchema>

export const CommentsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination' }),
    z.object({ entries: z.array(CommentSchema).exactOptional() }),
  )
  .meta({ description: 'A list of comments' })

export type Comments = z.infer<typeof CommentsSchema>

export const FileConflictSchema = z
  .intersection(
    FileMiniSchema,
    z.object({
      file_version: FileVersionMiniSchema.exactOptional(),
      sha1: z
        .string()
        .meta({
          description: 'The SHA1 hash of the file.',
          examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A representation of a file that is used to show' })

export type FileConflict = z.infer<typeof FileConflictSchema>

export const ConflictErrorSchema = z
  .intersection(
    ClientErrorSchema,
    z.object({
      context_info: z
        .object({
          conflicts: z
            .array(FileConflictSchema)
            .meta({ description: 'A list of the file conflicts that caused this error.' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The error that occurs when a file can not be created due\nto a conflict.' })

export type ConflictError = z.infer<typeof ConflictErrorSchema>

export const DevicePinnerSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this device pin.', examples: ['11446498'] })
      .exactOptional(),
    owned_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user that the device pin belongs to' }),
      )
      .exactOptional(),
    product_name: z
      .string()
      .meta({ description: 'The type of device being pinned', examples: ['iPad'] })
      .exactOptional(),
    type: z
      .literal('device_pinner')
      .meta({ description: '`device_pinner`', examples: ['device_pinner'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Device pins allow enterprises to control what devices can\nuse native Box applications.',
  })

export type DevicePinner = z.infer<typeof DevicePinnerSchema>

export const DevicePinnersSchema = z
  .object({
    entries: z.array(DevicePinnerSchema).exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(100n)
      .meta({
        description:
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        examples: [200],
      })
      .exactOptional(),
    next_marker: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The marker for the start of the next page of results.',
        examples: [3000],
      })
      .exactOptional(),
    order: z
      .array(
        z
          .object({
            by: z
              .literal('id')
              .meta({ description: 'The field that is ordered by', examples: ['id'] })
              .exactOptional(),
            direction: z
              .enum(['asc', 'desc'])
              .meta({
                description: 'The direction to order by, either ascending or descending',
                examples: ['asc'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The order in which a pagination is ordered' }),
      )
      .meta({ description: 'The order by which items are returned.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of device pins' })

export type DevicePinners = z.infer<typeof DevicePinnersSchema>

export const EmailAliasSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'The email address', examples: ['alias@example.com'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this object', examples: ['11446498'] })
      .exactOptional(),
    is_confirmed: z
      .boolean()
      .meta({ description: 'Whether the email address has been confirmed', examples: [true] })
      .exactOptional(),
    type: z
      .literal('email_alias')
      .meta({ description: '`email_alias`', examples: ['email_alias'] })
      .exactOptional(),
  })
  .meta({ description: 'An email alias for a user.' })

export type EmailAlias = z.infer<typeof EmailAliasSchema>

export const EmailAliasesSchema = z
  .object({
    entries: z.array(EmailAliasSchema).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of email aliases.', examples: [5000] })
      .exactOptional(),
  })
  .meta({ description: 'A list of email aliases' })

export type EmailAliases = z.infer<typeof EmailAliasesSchema>

export const EnterpriseBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this enterprise', examples: ['1910967'] })
      .exactOptional(),
    type: z
      .literal('enterprise')
      .meta({ description: '`enterprise`', examples: ['enterprise'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A mini representation of a enterprise, used when\nnested within another resource.',
  })

export type EnterpriseBase = z.infer<typeof EnterpriseBaseSchema>

export const UserSchema = z
  .intersection(
    UserMiniSchema,
    z.object({
      address: z
        .string()
        .max(255)
        .meta({
          description: 'The user’s address',
          examples: ['900 Jefferson Ave, Redwood City, CA 94063'],
        })
        .exactOptional(),
      avatar_url: z
        .string()
        .meta({
          description: 'URL of the user’s avatar image',
          examples: ['https://www.box.com/api/avatar/large/181216415'],
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the user object was created',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      job_title: z
        .string()
        .max(100)
        .meta({ description: 'The user’s job title', examples: ['CEO'] })
        .exactOptional(),
      language: z
        .string()
        .meta({
          description:
            'The language of the user, formatted in modified version of the\n[ISO 639-1](/guides/api-calls/language-codes) format.',
          examples: ['en'],
        })
        .exactOptional(),
      max_upload_size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The maximum individual file size in bytes the user can have',
          examples: [2147483648],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the user object was last modified',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      notification_email: z
        .object({
          email: z
            .string()
            .meta({
              description: 'The email address to send the notifications to.',
              examples: ['notifications@example.com'],
            })
            .exactOptional(),
          is_confirmed: z
            .boolean()
            .meta({
              description: 'Specifies if this email address has been confirmed.',
              examples: [true],
            })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.",
        })
        .exactOptional(),
      phone: z
        .string()
        .max(100)
        .meta({ description: 'The user’s phone number', examples: ['6509241374'] })
        .exactOptional(),
      space_amount: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The user’s total available space amount in bytes',
          examples: [11345156112],
        })
        .exactOptional(),
      space_used: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The amount of space in use by the user', examples: [1237009912] })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload'])
        .meta({ description: "The user's account status", examples: ['active'] })
        .exactOptional(),
      timezone: z
        .string()
        .meta({ description: "The user's timezone", examples: ['Africa/Bujumbura'] })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a user, as returned from any\nuser API endpoints by default',
  })

export type User = z.infer<typeof UserSchema>

export const EventSourceSchema = z
  .object({
    classification: z
      .object({
        name: z
          .string()
          .meta({ description: "The classification's name", examples: ['Top Secret'] })
          .exactOptional(),
      })
      .meta({
        description:
          'The object containing classification information for the item that\ntriggered the event. This field will not appear if the item does not\nhave a classification set.',
      })
      .exactOptional(),
    item_id: z
      .string()
      .meta({
        description: 'The unique identifier that represents the\nitem.\n',
        examples: ['560284318361'],
      }),
    item_name: z
      .string()
      .meta({ description: 'The name of the item.\n', examples: ['report.pdf'] }),
    item_type: z
      .enum(['file', 'folder'])
      .meta({
        description:
          'The type of the item that the event\nrepresents. Can be `file` or `folder`.\n',
        examples: ['file'],
      }),
    owned_by: z
      .intersection(
        z.intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who owns this item.' }),
        ),
        z.any(),
      )
      .exactOptional(),
    parent: z
      .intersection(
        FolderMiniSchema,
        z
          .any()
          .meta({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          }),
      )
      .nullable()
      .exactOptional(),
  })
  .meta({ description: 'The source file or folder that triggered an event in\nthe event stream.' })

export type EventSource = z.infer<typeof EventSourceSchema>

export const EventSchema = z
  .object({
    additional_details: z
      .object({})
      .meta({
        description:
          'This object provides additional information about the event if available.\n\nThis can include how a user performed an event as well as additional\ninformation to correlate an event to external KeySafe logs. Not all events\nhave an `additional_details` object.  This object is only available in the\nEnterprise Events.',
        examples: [{ key: 'value' }],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the event object was created',
        examples: ['2022-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserMiniSchema,
        z
          .any()
          .meta({
            description:
              'The user that performed the action represented by the event.\nSome events may be performed by users not logged into Box.\nIn that case, not all attributes of the object are populated and the\nevent is attributed to a unknown user (`user_id = 2`)',
          }),
      )
      .exactOptional(),
    event_id: z
      .string()
      .meta({
        description: 'The ID of the event object. You can use this to detect duplicate events',
        examples: ['f82c3ba03e41f7e8a7608363cc6c0390183c3f83'],
      })
      .exactOptional(),
    event_type: z
      .intersection(
        z
          .enum([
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
          ])
          .meta({
            description: 'An event type that can trigger an event',
            examples: ['FILE_MARKED_MALICIOUS'],
          }),
        z.any().meta({ description: 'The event type that triggered this event' }),
      )
      .exactOptional(),
    recorded_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the event object was recorded in database',
        examples: ['2022-12-12T10:54:43-08:00'],
      })
      .exactOptional(),
    session_id: z
      .string()
      .meta({
        description:
          'The session of the user that performed the action. Not all events will\npopulate this attribute.',
        examples: ['70090280850c8d2a1933c1'],
      })
      .exactOptional(),
    source: z
      .intersection(
        z.xor([UserSchema, EventSourceSchema, FileSchema, FolderSchema]),
        z
          .any()
          .meta({
            description:
              'The resource that triggered this event. For more information,\ncheck out the guide on event triggers.',
          }),
      )
      .exactOptional(),
    type: z
      .string()
      .meta({ description: '`event`', examples: ['event'] })
      .exactOptional(),
  })
  .meta({ description: 'The description of an event that happened within Box' })

export type Event = z.infer<typeof EventSchema>

export const EventsSchema = z
  .object({
    chunk_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of events returned in this response.', examples: [2] })
      .exactOptional(),
    entries: z.array(EventSchema).exactOptional(),
    next_stream_position: z
      .string()
      .meta({
        description: 'The stream position of the start of the next page (chunk)\nof events.',
        examples: ['1152922976252290886'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of event objects' })

export type Events = z.infer<typeof EventsSchema>

export const MetadataBaseSchema = z
  .object({
    $parent: z
      .string()
      .meta({
        description:
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
        examples: ['folder_59449484661,'],
      })
      .exactOptional(),
    $scope: z
      .string()
      .meta({
        description:
          'An ID for the scope in which this template\nhas been applied. This will be `enterprise_{enterprise_id}` for templates\ndefined for use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
        examples: ['enterprise_27335'],
      })
      .exactOptional(),
    $template: z
      .string()
      .meta({ description: 'The name of the template', examples: ['marketingCollateral'] })
      .exactOptional(),
    $version: z
      .int()
      .meta({
        description:
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a user-defined property is modified.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ description: 'The base representation of a metadata instance.' })

export type MetadataBase = z.infer<typeof MetadataBaseSchema>

export const MetadataSchema = MetadataBaseSchema.meta({
  description: 'An instance of a metadata template, which has been applied to a file or\nfolder.',
})

export type Metadata = z.infer<typeof MetadataSchema>

export const FileFullSchema = z
  .intersection(
    FileSchema,
    z.object({
      allowed_invitee_roles: z
        .array(
          z.enum([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
          ]),
        )
        .meta({
          description:
            'A list of the types of roles that user can be invited at\nwhen sharing this file.',
          examples: [['editor']],
        })
        .exactOptional(),
      classification: z
        .intersection(
          z
            .object({
              color: z
                .string()
                .meta({
                  description:
                    'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                  examples: ['#FF0000'],
                })
                .exactOptional(),
              definition: z
                .string()
                .meta({
                  description: 'An explanation of the meaning of this classification.',
                  examples: ['Content that should not be shared outside the company.'],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the classification', examples: ['Top Secret'] })
                .exactOptional(),
            })
            .meta({ description: 'The classification applied to an item' }),
          z.any().meta({ description: 'Details about the classification applied to this file.' }),
        )
        .nullable()
        .exactOptional(),
      comment_count: z
        .int()
        .meta({ description: 'The number of comments on this file', examples: [10] })
        .exactOptional(),
      disposition_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The retention expiration timestamp for the given file',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      expires_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When the file will automatically be deleted',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      expiring_embed_link: z
        .intersection(
          z
            .intersection(
              z
                .object({
                  access_token: z
                    .string()
                    .meta({
                      description: 'The requested access token.',
                      examples: [
                        'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
                      ],
                    })
                    .exactOptional(),
                  expires_in: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The time in seconds in seconds by which this token will expire.',
                      examples: [3600],
                    })
                    .exactOptional(),
                  restricted_to: z
                    .array(FileScopeSchema)
                    .meta({
                      description:
                        'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                    })
                    .exactOptional(),
                  token_type: z
                    .literal('bearer')
                    .meta({
                      description: 'The type of access token returned.',
                      examples: ['bearer'],
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The basics of an access token' }),
              z.object({
                url: z
                  .url()
                  .meta({
                    description:
                      'The actual expiring embed URL for this file, constructed\nfrom the file ID and access tokens specified in this object.',
                    examples: ['https://cloud.app.box.com/preview/expiring_embed/...'],
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'An expiring Box Embed Link.' }),
          z
            .any()
            .meta({
              description:
                'Requesting this field creates an expiring Box Embed URL for an\nembedded preview session in an `iframe`.\n\nThis URL will expire after 60 seconds and the session will\nexpire after 60 minutes.\n\nNot all file types are supported for these embed URLs. Box Embed\nis not optimized for mobile browsers and should not be used in web\nexperiences designed for mobile devices. Many UI elements, like\nthe **download** and **print** options might not show in mobile\nbrowsers.',
            }),
        )
        .exactOptional(),
      extension: z
        .string()
        .meta({
          description:
            'Indicates the (optional) file extension for this file. By default,\nthis is set to an empty string.',
          examples: ['pdf'],
        })
        .exactOptional(),
      has_collaborations: z
        .boolean()
        .meta({
          description: 'Specifies if this file has any other collaborators.',
          examples: [true],
        })
        .exactOptional(),
      is_accessible_via_shared_link: z
        .union([z.literal(true), z.literal(false)])
        .meta({
          description:
            'Specifies if the file can be accessed\nvia the direct shared link or a shared link\nto a parent folder.',
          examples: [true],
        })
        .exactOptional(),
      is_externally_owned: z
        .boolean()
        .meta({
          description:
            'Specifies if this file is owned by a user outside of the\nauthenticated enterprise.',
          examples: [true],
        })
        .exactOptional(),
      is_package: z
        .boolean()
        .meta({
          description:
            'Indicates if the file is a package. Packages are commonly used\nby Mac Applications and can include iWork files.',
          examples: [true],
        })
        .exactOptional(),
      lock: z
        .intersection(
          z
            .object({
              app_type: z
                .enum(['gsuite', 'office_wopi', 'office_wopiplus', 'other'])
                .nullable()
                .meta({
                  description:
                    'If the lock is managed by an application rather than a user, this\nfield identifies the type of the application that holds the lock.\nThis is an open enum and may be extended with additional values in\nthe future.',
                  examples: ['office_wopiplus'],
                })
                .exactOptional(),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The time this lock was created at.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                })
                .exactOptional(),
              created_by: z
                .intersection(
                  UserMiniSchema,
                  z.any().meta({ description: 'The user who created the lock.' }),
                )
                .exactOptional(),
              expired_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The time this lock is to expire at, which might be in the past.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'The unique identifier for this lock',
                  examples: ['11446498'],
                })
                .exactOptional(),
              is_download_prevented: z
                .boolean()
                .meta({
                  description: 'Whether or not the file can be downloaded while locked.',
                  examples: [true],
                })
                .exactOptional(),
              type: z
                .literal('lock')
                .meta({ description: '`lock`', examples: ['lock'] })
                .exactOptional(),
            })
            .meta({
              description:
                'The lock held on a file. A lock prevents a file from being moved,\nrenamed, or otherwise changed by anyone else than the user who created the\nlock.',
            }),
          z
            .any()
            .meta({
              description:
                'The lock held on this file. If there is no lock, this can either\nbe `null` or have a timestamp in the past.',
            }),
        )
        .nullable()
        .exactOptional(),
      metadata: z
        .intersection(
          z
            .record(
              z.string(),
              z
                .record(z.string(), MetadataSchema)
                .meta({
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
            )
            .meta({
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
            }),
          z
            .any()
            .meta({
              description:
                'An object containing the metadata instances that have been\nattached to this file.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each file. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
            }),
        )
        .exactOptional(),
      permissions: z
        .intersection(
          z.intersection(
            z
              .intersection(
                z
                  .object({
                    can_delete: z
                      .boolean()
                      .meta({
                        description: 'Specifies if the current user can delete this item.',
                        examples: [true],
                      }),
                    can_download: z
                      .boolean()
                      .meta({
                        description: 'Specifies if the current user can download this item.',
                        examples: [true],
                      }),
                    can_invite_collaborator: z
                      .boolean()
                      .meta({
                        description:
                          'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                        examples: [true],
                      }),
                    can_rename: z
                      .boolean()
                      .meta({
                        description: 'Specifies if the user can rename this item.',
                        examples: [true],
                      }),
                    can_set_share_access: z
                      .boolean()
                      .meta({
                        description:
                          'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                        examples: [true],
                      }),
                    can_share: z
                      .boolean()
                      .meta({
                        description:
                          'Specifies if the user can create a shared link for this item.',
                        examples: [true],
                      }),
                  })
                  .meta({
                    description: 'The permissions that the authenticated user has for an item.',
                  }),
                z.object({
                  can_annotate: z
                    .boolean()
                    .meta({
                      description: 'Specifies if the user can place annotations on this file.',
                      examples: [true],
                    })
                    .exactOptional(),
                  can_comment: z
                    .boolean()
                    .meta({
                      description: 'Specifies if the user can place comments on this file.',
                      examples: [true],
                    })
                    .exactOptional(),
                  can_preview: z
                    .boolean()
                    .meta({
                      description: 'Specifies if the user can preview this file.',
                      examples: [true],
                    })
                    .exactOptional(),
                  can_upload: z
                    .boolean()
                    .meta({
                      description: 'Specifies if the user can upload a new version of this file.',
                      examples: [true],
                    })
                    .exactOptional(),
                  can_view_annotations_all: z
                    .boolean()
                    .meta({
                      description: 'Specifies if the user view all annotations placed on this file',
                      examples: [true],
                    })
                    .exactOptional(),
                  can_view_annotations_self: z
                    .boolean()
                    .meta({
                      description:
                        'Specifies if the user view annotations placed by themselves\non this file',
                      examples: [true],
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'The permissions that the authenticated user has for a file.' }),
            z
              .any()
              .meta({
                description: 'Describes the permissions that the current user has\nfor this file.',
              }),
          ),
          z.any(),
        )
        .exactOptional(),
      representations: z
        .intersection(
          z
            .object({
              entries: z
                .array(
                  z
                    .object({
                      content: z
                        .object({
                          url_template: z
                            .string()
                            .meta({
                              description:
                                "The download URL that can be used to fetch the representation.\nMake sure to make an authenticated API call to this endpoint.\n\nThis URL is a template and will require the `{+asset_path}` to\nbe replaced by a path. In general, for unpaged representations\nit can be replaced by an empty string.\n\nFor paged representations, replace the `{+asset_path}` with the\npage to request plus the extension for the file, for example\n`1.pdf`.\n\nWhen requesting the download URL the following additional\nquery params can be passed along.\n\n* `set_content_disposition_type` - Sets the\n`Content-Disposition` header in the API response with the\nspecified disposition type of either `inline` or `attachment`.\nIf not supplied, the `Content-Disposition` header is not\nincluded in the response.\n\n* `set_content_disposition_filename` - Allows the application to\n  define the representation's file name used in the\n  `Content-Disposition` header.  If not defined, the filename\n  is derived from the source file name in Box combined with the\n  extension of the representation.",
                              examples: [
                                'https://dl.boxcloud.com/api/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048/content/{+asset_path}?watermark_content=4567',
                              ],
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'An object containing the URL that can be used to actually fetch\nthe representation.',
                        })
                        .exactOptional(),
                      info: z
                        .object({
                          url: z
                            .string()
                            .meta({
                              description:
                                'The API URL that can be used to get more info on this file\nrepresentation. Make sure to make an authenticated API call\nto this endpoint.',
                              examples: [
                                'https://api.box.com/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048',
                              ],
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'An object containing the URL that can be used to fetch more info\non this representation.',
                        })
                        .exactOptional(),
                      properties: z
                        .object({
                          dimensions: z
                            .string()
                            .meta({
                              description:
                                'The width by height size of this representation in pixels.',
                              examples: ['2048x2048'],
                            })
                            .exactOptional(),
                          paged: z
                            .boolean()
                            .meta({
                              description:
                                'Indicates if the representation is build up out of multiple\npages.',
                              examples: [true],
                            })
                            .exactOptional(),
                          thumb: z
                            .boolean()
                            .meta({
                              description:
                                'Indicates if the representation can be used as a thumbnail of\nthe file.',
                              examples: [true],
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'An object containing the size and type of this presentation.',
                        })
                        .exactOptional(),
                      representation: z
                        .string()
                        .meta({
                          description: 'Indicates the file type of the returned representation.',
                          examples: ['png'],
                        })
                        .exactOptional(),
                      status: z
                        .object({
                          state: z
                            .enum(['success', 'viewable', 'pending', 'none'])
                            .meta({
                              description:
                                'The status of the representation.\n\n* `success` defines the representation as ready to be viewed.\n* `viewable` defines a video to be ready for viewing.\n* `pending` defines the representation as to be generated. Retry\n  this endpoint to re-check the status.\n* `none` defines that the representation will be created when\n  requested. Request the URL defined in the `info` object to\n  trigger this generation.',
                              examples: ['success'],
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'An object containing the status of this representation.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'A file representation' }),
                )
                .meta({ description: 'A list of files' })
                .exactOptional(),
            })
            .meta({ description: 'A list of file representations' }),
          z
            .any()
            .meta({
              description:
                'A list of representations for a file that can be used to\ndisplay a placeholder of the file in your application. By default\nthis returns all representations and we recommend using the\n`x-rep-hints` header to further customize the desired\nrepresentations.',
            }),
        )
        .exactOptional(),
      shared_link_permission_options: z
        .array(z.enum(['can_preview', 'can_download', 'can_edit']))
        .nullable()
        .meta({
          description:
            'A list of the types of roles that user can be invited at\nwhen sharing this file.',
          examples: [['can_preview']],
        })
        .exactOptional(),
      tags: z
        .intersection(
          z
            .array(z.string())
            .min(1)
            .max(100)
            .meta({
              description:
                "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
              examples: [['approved']],
            }),
          z.any(),
        )
        .exactOptional(),
      uploader_display_name: z
        .string()
        .meta({
          description:
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
          examples: ['Ellis Wiggins'],
        })
        .exactOptional(),
      version_number: z
        .string()
        .meta({ description: 'The version number of this file', examples: ['1'] })
        .exactOptional(),
      watermark_info: z
        .intersection(
          z
            .object({
              is_watermarked: z
                .boolean()
                .meta({
                  description: 'Specifies if this item has a watermark applied.',
                  examples: [true],
                })
                .exactOptional(),
            })
            .meta({ description: 'Details about the watermark applied to this item' }),
          z.any().meta({ description: 'Details about the watermark applied to this file' }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A full representation of a file, as can be returned from any\nfile API endpoints by default',
  })

export type FileFull = z.infer<typeof FileFullSchema>

export const FileRequestSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file request was created.',
        examples: ['2020-09-28T10:53:43-08:00'],
      }),
    created_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who created this file request.' }),
      )
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'The optional description of this file request. This is\nshown in the Box UI to users uploading files.\n\nThis defaults to description of the file request that was\ncopied to create this file request.',
        examples: ['Following documents are requested for your process'],
      })
      .exactOptional(),
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this file. This can be used in combination with\nthe `If-Match` header when updating a file request. By providing that\nheader, a change will only be performed on the  file request if the `etag`\non the file request still matches the `etag` provided in the `If-Match`\nheader.',
        examples: ['1'],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.',
        examples: ['2020-09-28T10:53:43-08:00'],
      })
      .exactOptional(),
    folder: z.intersection(
      FolderMiniSchema,
      z
        .any()
        .meta({
          description:
            'The folder that this file request is associated with.\n\nFiles submitted through the file request form will be\nuploaded to this folder.',
        }),
    ),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this file request.',
        examples: ['42037322'],
        readOnly: true,
      })
      .exactOptional(),
    is_description_required: z
      .boolean()
      .meta({
        description:
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
        examples: [true],
      })
      .exactOptional(),
    is_email_required: z
      .boolean()
      .meta({
        description:
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
        examples: [true],
      })
      .exactOptional(),
    status: z
      .enum(['active', 'inactive'])
      .meta({
        description:
          'The status of the file request. This defaults\nto `active`.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis defaults to status of file request that was\ncopied to create this file request.',
        examples: ['active'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The title of file request. This is shown\nin the Box UI to users uploading files.\n\nThis defaults to title of the file request that was\ncopied to create this file request.',
        examples: ['Please upload documents'],
      })
      .exactOptional(),
    type: z
      .literal('file_request')
      .meta({ description: '`file_request`', examples: ['file_request'], readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file request was last updated.',
        examples: ['2020-09-28T10:53:43-08:00'],
      }),
    updated_by: z
      .intersection(
        z.intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who last modified this file request.' }),
        ),
        z.any(),
      )
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The generated URL for this file request. This URL can be shared\nwith users to let them upload files to the associated folder.',
        examples: ['/f/19e57f40ace247278a8e3d336678c64a'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
  })

export type FileRequest = z.infer<typeof FileRequestSchema>

export const FileRequestUpdateRequestSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
        examples: ['Please upload required documents'],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
        examples: ['2020-09-28T10:53:43-08:00'],
      })
      .exactOptional(),
    is_description_required: z
      .boolean()
      .meta({
        description:
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
        examples: [true],
      })
      .exactOptional(),
    is_email_required: z
      .boolean()
      .meta({
        description:
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
        examples: [true],
      })
      .exactOptional(),
    status: z
      .enum(['active', 'inactive'])
      .meta({
        description:
          'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
        examples: ['active'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
        examples: ['Please upload required documents'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The request body to update a file request.' })

export type FileRequestUpdateRequest = z.infer<typeof FileRequestUpdateRequestSchema>

export const FileRequestCopyRequestSchema = z
  .intersection(
    FileRequestUpdateRequestSchema,
    z.object({
      folder: z
        .object({
          id: z
            .string()
            .meta({
              description: 'The ID of the folder to associate the new\nfile request to.',
              examples: ['42037322'],
            }),
          type: z
            .literal('folder')
            .meta({ description: '`folder`', examples: ['folder'] })
            .exactOptional(),
        })
        .meta({ description: 'The folder to associate the new file request to.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The request body to copy a file request.' })

export type FileRequestCopyRequest = z.infer<typeof FileRequestCopyRequestSchema>

export const FileVersionSchema = z
  .intersection(
    FileVersionMiniSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the file version object was created',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the file version object was last updated',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who last updated the file version' }),
        )
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the file version', examples: ['tigers.jpeg'] })
        .exactOptional(),
      purged_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When the file version object will be permanently deleted.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      restored_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When the file version was restored from the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      restored_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who restored the file version from the trash.' }),
        )
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Size of the file version in bytes', examples: [629644] })
        .exactOptional(),
      trashed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When the file version object was trashed.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      trashed_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who trashed the file version' }),
        )
        .exactOptional(),
      uploader_display_name: z
        .string()
        .meta({
          description:
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
          examples: ['Ellis Wiggins'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A standard representation of a file version' })

export type FileVersion = z.infer<typeof FileVersionSchema>

export const FileVersionFullSchema = z
  .intersection(
    FileVersionSchema,
    z.object({
      version_number: z
        .string()
        .meta({ description: 'The version number of this file version', examples: ['1'] })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A full representation of a file version, as can be returned from any\nfile version API endpoints by default',
  })

export type FileVersionFull = z.infer<typeof FileVersionFullSchema>

export const LegalHoldPolicyAssignmentBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this legal hold assignment',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('legal_hold_policy_assignment')
      .meta({
        description: '`legal_hold_policy_assignment`',
        examples: ['legal_hold_policy_assignment'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  })

export type LegalHoldPolicyAssignmentBase = z.infer<typeof LegalHoldPolicyAssignmentBaseSchema>

export const LegalHoldPolicyMiniSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this legal hold policy',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('legal_hold_policy')
      .meta({ description: '`legal_hold_policy`', examples: ['legal_hold_policy'] })
      .exactOptional(),
  })
  .meta({ description: 'A mini legal hold policy' })

export type LegalHoldPolicyMini = z.infer<typeof LegalHoldPolicyMiniSchema>

export const LegalHoldPolicyAssignmentSchema = z
  .intersection(
    LegalHoldPolicyAssignmentBaseSchema,
    z.object({
      assigned_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the legal hold policy assignment object was\ncreated',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      assigned_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created the legal hold policy\nassignment' }),
        )
        .exactOptional(),
      assigned_to: z
        .intersection(
          z.xor([FileSchema, FolderSchema, WebLinkSchema]),
          z
            .any()
            .meta({
              description:
                'The item that the the legal hold policy\nis assigned to. Includes type and ID.',
            }),
        )
        .exactOptional(),
      deleted_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "When the assignment release request was sent.\n(Because it can take time for an assignment to fully\ndelete, this isn't quite the same time that the\nassignment is fully deleted). If null, Assignment\nwas not deleted.",
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      legal_hold_policy: z
        .intersection(
          LegalHoldPolicyMiniSchema,
          z
            .any()
            .meta({ description: 'The policy that the legal hold policy assignment\nis part of' }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  })

export type LegalHoldPolicyAssignment = z.infer<typeof LegalHoldPolicyAssignmentSchema>

export const FileVersionLegalHoldSchema = z
  .object({
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Time that this File-Version-Legal-Hold was\ndeleted.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    file: z
      .intersection(
        FileMiniSchema,
        z
          .any()
          .meta({
            description:
              'The file for the file version held.\nNote that there is no guarantee that the current\nversion of this file is held.',
          }),
      )
      .exactOptional(),
    file_version: z
      .intersection(
        FileVersionMiniSchema,
        z.any().meta({ description: 'The file version that is held' }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this file version legal hold',
        examples: ['11446498'],
      })
      .exactOptional(),
    legal_hold_policy_assignments: z
      .array(LegalHoldPolicyAssignmentSchema)
      .meta({ description: 'List of assignments contributing to this Hold.' })
      .exactOptional(),
    type: z
      .literal('file_version_legal_hold')
      .meta({ description: '`file_version_legal_hold`', examples: ['file_version_legal_hold'] })
      .exactOptional(),
  })
  .meta({
    description: 'File-Version-Legal-Hold is an entity representing all\nholds on a File Version.',
  })

export type FileVersionLegalHold = z.infer<typeof FileVersionLegalHoldSchema>

export const FileVersionLegalHoldsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(FileVersionLegalHoldSchema).exactOptional() }),
  )
  .meta({ description: 'A list of file version legal holds.' })

export type FileVersionLegalHolds = z.infer<typeof FileVersionLegalHoldsSchema>

export const RetentionPolicyBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier that represents a retention policy.',
        examples: ['12345'],
      }),
    type: z
      .literal('retention_policy')
      .meta({ description: '`retention_policy`', examples: ['retention_policy'] }),
  })
  .meta({ description: 'A base representation of a retention policy.' })

export type RetentionPolicyBase = z.infer<typeof RetentionPolicyBaseSchema>

export const RetentionPolicyMiniSchema = z
  .intersection(
    RetentionPolicyBaseSchema,
    z.object({
      disposition_action: z
        .enum(['permanently_delete', 'remove_retention'])
        .meta({
          description:
            'The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.',
          examples: ['permanently_delete'],
        })
        .exactOptional(),
      policy_name: z
        .string()
        .meta({
          description: 'The name given to the retention policy.',
          examples: ['Some Policy Name'],
        })
        .exactOptional(),
      retention_length: z
        .string()
        .meta({
          description:
            'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
          examples: ['365'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of a retention policy, used when\nnested within another resource.',
  })

export type RetentionPolicyMini = z.infer<typeof RetentionPolicyMiniSchema>

export const FileVersionRetentionSchema = z
  .object({
    applied_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this file version retention object was\ncreated',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    disposition_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the retention expires on this file\nversion retention',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    file: z
      .intersection(
        FileMiniSchema,
        z.any().meta({ description: 'The file this file version retention was applied to' }),
      )
      .exactOptional(),
    file_version: z
      .intersection(
        FileVersionMiniSchema,
        z
          .any()
          .meta({ description: 'The file version this file version retention was\napplied to' }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this file version retention.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('file_version_retention')
      .meta({ description: '`file_version_retention`', examples: ['file_version_retention'] })
      .exactOptional(),
    winning_retention_policy: z
      .intersection(
        RetentionPolicyMiniSchema,
        z
          .any()
          .meta({
            description:
              'The winning retention policy applied to this file\nversion retention. A file version can have multiple\nretention policies applied.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key via  your application management console. For more information\nabout retention policies, please visit our help documentation',
  })

export type FileVersionRetention = z.infer<typeof FileVersionRetentionSchema>

export const FileVersionRetentionsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(FileVersionRetentionSchema).exactOptional() }),
  )
  .meta({ description: 'A list of file version retentions.' })

export type FileVersionRetentions = z.infer<typeof FileVersionRetentionsSchema>

export const FileVersionsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination' }),
    z.object({ entries: z.array(FileVersionSchema).exactOptional() }),
  )
  .meta({ description: 'A list of file versions' })

export type FileVersions = z.infer<typeof FileVersionsSchema>

export const FilesSchema = z
  .object({
    entries: z.array(FileSchema).meta({ description: 'A list of files' }).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of files.', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'A list of files' })

export type Files = z.infer<typeof FilesSchema>

export const FilesUnderRetentionSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(FileMiniSchema).exactOptional() }),
  )
  .meta({ description: 'A list of files under retention.' })

export type FilesUnderRetention = z.infer<typeof FilesUnderRetentionSchema>

export const FolderFullSchema = z
  .intersection(
    FolderSchema,
    z.object({
      allowed_invitee_roles: z
        .array(
          z.enum([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
          ]),
        )
        .meta({
          description:
            'A list of the types of roles that user can be invited at\nwhen sharing this folder.',
          examples: [['editor']],
        })
        .exactOptional(),
      allowed_shared_link_access_levels: z
        .array(z.enum(['open', 'company', 'collaborators']))
        .meta({
          description:
            'A list of access levels that are available\nfor this folder.\n\nFor some folders, like the root folder, this will always\nbe an empty list as sharing is not allowed at that level.',
          examples: [['open']],
        })
        .exactOptional(),
      can_non_owners_invite: z
        .intersection(
          z
            .boolean()
            .meta({
              description:
                'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
              examples: [true],
            }),
          z.any(),
        )
        .exactOptional(),
      can_non_owners_view_collaborators: z
        .boolean()
        .meta({
          description:
            'Specifies if collaborators who are not owners\nof this folder are restricted from viewing other\ncollaborations on this folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.',
          examples: [true],
        })
        .exactOptional(),
      classification: z
        .intersection(
          z
            .object({
              color: z
                .string()
                .meta({
                  description:
                    'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                  examples: ['#FF0000'],
                })
                .exactOptional(),
              definition: z
                .string()
                .meta({
                  description: 'An explanation of the meaning of this classification.',
                  examples: ['Content that should not be shared outside the company.'],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the classification', examples: ['Top Secret'] })
                .exactOptional(),
            })
            .meta({ description: 'The classification applied to an item' }),
          z.any().meta({ description: 'Details about the classification applied to this folder.' }),
        )
        .nullable()
        .exactOptional(),
      has_collaborations: z
        .boolean()
        .meta({
          description: 'Specifies if this folder has any other collaborators.',
          examples: [true],
        })
        .exactOptional(),
      is_accessible_via_shared_link: z
        .union([z.literal(true), z.literal(false)])
        .meta({
          description:
            'Specifies if the folder can be accessed\nwith the direct shared link or a shared link\nto a parent folder.',
          examples: [true],
        })
        .exactOptional(),
      is_collaboration_restricted_to_enterprise: z
        .intersection(
          z
            .boolean()
            .meta({
              description:
                'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
              examples: [true],
            }),
          z.any(),
        )
        .exactOptional(),
      is_externally_owned: z
        .boolean()
        .meta({
          description:
            'Specifies if this folder is owned by a user outside of the\nauthenticated enterprise.',
          examples: [true],
        })
        .exactOptional(),
      metadata: z
        .intersection(
          z
            .record(
              z.string(),
              z
                .record(z.string(), MetadataSchema)
                .meta({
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
            )
            .meta({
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
            }),
          z
            .any()
            .meta({
              description:
                'An object containing the metadata instances that have been\nattached to this folder.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each folder. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
            }),
        )
        .exactOptional(),
      permissions: z
        .intersection(
          z.intersection(
            z
              .intersection(
                z
                  .object({
                    can_delete: z
                      .boolean()
                      .meta({
                        description: 'Specifies if the current user can delete this item.',
                        examples: [true],
                      }),
                    can_download: z
                      .boolean()
                      .meta({
                        description: 'Specifies if the current user can download this item.',
                        examples: [true],
                      }),
                    can_invite_collaborator: z
                      .boolean()
                      .meta({
                        description:
                          'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                        examples: [true],
                      }),
                    can_rename: z
                      .boolean()
                      .meta({
                        description: 'Specifies if the user can rename this item.',
                        examples: [true],
                      }),
                    can_set_share_access: z
                      .boolean()
                      .meta({
                        description:
                          'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                        examples: [true],
                      }),
                    can_share: z
                      .boolean()
                      .meta({
                        description:
                          'Specifies if the user can create a shared link for this item.',
                        examples: [true],
                      }),
                  })
                  .meta({
                    description: 'The permissions that the authenticated user has for an item.',
                  }),
                z.object({
                  can_upload: z
                    .boolean()
                    .meta({
                      description: 'Specifies if the user can upload into this folder.',
                      examples: [true],
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'The permissions that the authenticated user has for a folder.',
              }),
            z
              .any()
              .meta({
                description: 'Describes the permissions that the current user has\nfor this folder',
              }),
          ),
          z.any(),
        )
        .exactOptional(),
      sync_state: z
        .enum(['synced', 'not_synced', 'partially_synced'])
        .meta({
          description:
            "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
          examples: ['synced'],
        })
        .exactOptional(),
      tags: z
        .intersection(
          z
            .array(z.string())
            .min(1)
            .max(100)
            .meta({
              description:
                "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
              examples: [['approved']],
            }),
          z.any(),
        )
        .exactOptional(),
      watermark_info: z
        .intersection(
          z.intersection(
            z
              .object({
                is_watermarked: z
                  .boolean()
                  .meta({
                    description: 'Specifies if this item has a watermark applied.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Details about the watermark applied to this item' }),
            z.any().meta({ description: 'Details about the watermark applied to this folder' }),
          ),
          z.any(),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A full representation of a folder, as can be returned from any\nfolder API endpoints by default',
  })

export type FolderFull = z.infer<typeof FolderFullSchema>

export const FolderLockSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the folder lock object was created.',
        examples: ['2020-09-14T23:12:53Z'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserBaseSchema,
        z.any().meta({ description: 'The user or group that created the lock.' }),
      )
      .exactOptional(),
    folder: z
      .intersection(
        FolderMiniSchema,
        z.any().meta({ description: 'The folder that the lock applies to.' }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this folder lock.', examples: ['12345678'] })
      .exactOptional(),
    lock_type: z
      .string()
      .meta({ description: 'The lock type, always `freeze`.', examples: ['freeze'] })
      .exactOptional(),
    locked_operations: z
      .object({
        delete: z
          .boolean()
          .meta({ description: 'Whether deleting the folder is restricted.', examples: [true] }),
        move: z
          .boolean()
          .meta({ description: 'Whether moving the folder is restricted.', examples: [true] }),
      })
      .meta({
        description:
          'The operations that have been locked. Currently the `move`\nand `delete` operations cannot be locked separately, and both need to be\nset to `true`.\n',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The object type, always `folder_lock`.', examples: ['folder_lock'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
  })

export type FolderLock = z.infer<typeof FolderLockSchema>

export const FolderLocksSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(FolderLockSchema).exactOptional() }),
  )
  .meta({ description: 'A list of folder locks' })

export type FolderLocks = z.infer<typeof FolderLocksSchema>

export const GroupBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this object', examples: ['11446498'] })
      .exactOptional(),
    type: z
      .literal('group')
      .meta({ description: '`group`', examples: ['group'] })
      .exactOptional(),
  })
  .meta({ description: 'A base representation of a group.' })

export type GroupBase = z.infer<typeof GroupBaseSchema>

export const GroupMiniSchema = z
  .intersection(
    GroupBaseSchema,
    z.object({
      group_type: z
        .enum(['managed_group', 'all_users_group'])
        .meta({ description: 'The type of the group.', examples: ['managed_group'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the group', examples: ['Support'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Mini representation of a group, including id and name of\ngroup.' })

export type GroupMini = z.infer<typeof GroupMiniSchema>

export const GroupSchema = z
  .intersection(
    GroupMiniSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the group object was created',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the group object was last modified',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a group, as returned from any\ngroup API endpoints by default',
  })

export type Group = z.infer<typeof GroupSchema>

export const GroupFullSchema = z
  .intersection(
    GroupSchema,
    z.object({
      description: z
        .string()
        .max(255)
        .meta({
          description: 'Human readable description of the group.',
          examples: ['Support Group - as imported from Active Directory'],
        })
        .exactOptional(),
      external_sync_identifier: z
        .string()
        .meta({
          description:
            'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group. Example values of this field\ncould be an Active Directory Object ID or a Google\nGroup ID.  We recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
          examples: ['AD:123456'],
        })
        .exactOptional(),
      invitability_level: z
        .enum(['admins_only', 'admins_and_members', 'all_managed_users'])
        .meta({
          description:
            "Specifies who can invite the group to collaborate\non items.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
          examples: ['admins_only'],
        })
        .exactOptional(),
      member_viewability_level: z
        .enum(['admins_only', 'admins_and_members', 'all_managed_users'])
        .meta({
          description:
            "Specifies who can view the members of the group\n(Get Memberships for Group).\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
          examples: ['admins_only'],
        })
        .exactOptional(),
      permissions: z
        .intersection(
          z
            .object({
              can_invite_as_collaborator: z
                .boolean()
                .meta({
                  description:
                    'Specifies if the user can invite the group to collaborate on any items.',
                  examples: [true],
                })
                .exactOptional(),
            })
            .meta({ description: 'The permissions that the authenticated user has for a group.' }),
          z
            .any()
            .meta({
              description: 'Describes the permissions that the current user has\nfor this group.',
            }),
        )
        .exactOptional(),
      provenance: z
        .string()
        .max(255)
        .meta({
          description:
            'Keeps track of which external source this group is\ncoming from (e.g. "Active Directory", "Google Groups",\n"Facebook Groups").  Setting this will\nalso prevent Box users from editing the group name\nand its members directly via the Box web application.\nThis is desirable for one-way syncing of groups.',
          examples: ['Active Directory'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Groups contain a set of users, and can be used in place of\nusers in some operations, such as collaborations.',
  })

export type GroupFull = z.infer<typeof GroupFullSchema>

export const GroupMembershipSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this membership was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    group: z
      .intersection(
        GroupMiniSchema,
        z.any().meta({ description: 'The group that the membership applies to' }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this group membership',
        examples: ['11446498'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this membership was last modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    role: z
      .enum(['member', 'admin'])
      .meta({ description: 'The role of the user in the group.', examples: ['member'] })
      .exactOptional(),
    type: z
      .literal('group_membership')
      .meta({ description: '`group_membership`', examples: ['group_membership'] })
      .exactOptional(),
    user: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user that the membership applies to' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Membership is used to signify that a user is part of a\ngroup.' })

export type GroupMembership = z.infer<typeof GroupMembershipSchema>

export const GroupMembershipsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination' }),
    z.object({ entries: z.array(GroupMembershipSchema).exactOptional() }),
  )
  .meta({ description: 'A list of group memberships.' })

export type GroupMemberships = z.infer<typeof GroupMembershipsSchema>

export const GroupsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination' }),
    z.object({ entries: z.array(GroupMiniSchema).exactOptional() }),
  )
  .meta({ description: 'A list of groups.' })

export type Groups = z.infer<typeof GroupsSchema>

export const InviteSchema = z
  .object({
    actionable_by: UserMiniSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the invite was created', examples: ['2012-12-12T10:53:43-08:00'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this invite', examples: ['11446498'] })
      .exactOptional(),
    invited_by: UserMiniSchema.exactOptional(),
    invited_to: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The unique identifier for this enterprise.',
            examples: ['11446498'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the enterprise', examples: ['Acme Inc.'] })
          .exactOptional(),
        type: z
          .literal('enterprise')
          .meta({ description: '`enterprise`', examples: ['enterprise'] })
          .exactOptional(),
      })
      .meta({ description: 'A representation of a Box enterprise' })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the invite was modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the invite', examples: ['pending'] })
      .exactOptional(),
    type: z
      .literal('invite')
      .meta({ description: '`invite`', examples: ['invite'] })
      .exactOptional(),
  })
  .meta({ description: 'An invite for a user to an enterprise.' })

export type Invite = z.infer<typeof InviteSchema>

export const KeywordSkillCardSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      })
      .exactOptional(),
    entries: z
      .array(
        z
          .object({
            text: z
              .string()
              .meta({ description: 'The text of the keyword.', examples: ['keyword1'] })
              .exactOptional(),
          })
          .meta({ description: 'An entry in the `entries` attribute of a metadata card' }),
      )
      .meta({ description: 'An list of entries in the metadata card.' }),
    invocation: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            examples: ['image-recognition-service-123'],
          }),
        type: z
          .literal('skill_invocation')
          .meta({ description: '`skill_invocation`', examples: ['skill_invocation'] }),
      })
      .meta({
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      }),
    skill: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the service that\napplied this metadata.',
            examples: ['image-recognition-service'],
          }),
        type: z.literal('service').meta({ description: '`service`', examples: ['service'] }),
      })
      .meta({ description: 'The service that applied this metadata.' }),
    skill_card_title: z
      .object({
        code: z
          .string()
          .meta({ description: 'An optional identifier for the title.', examples: ['labels'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'The actual title to show in the UI.', examples: ['Labels'] }),
      })
      .meta({ description: 'The title of the card.' })
      .exactOptional(),
    skill_card_type: z.literal('keyword').meta({ description: '`keyword`', examples: ['keyword'] }),
    type: z.literal('skill_card').meta({ description: '`skill_card`', examples: ['skill_card'] }),
  })
  .meta({ description: 'A skill card that contains a set of keywords' })

export type KeywordSkillCard = z.infer<typeof KeywordSkillCardSchema>

export const LegalHoldPolicySchema = z
  .intersection(
    LegalHoldPolicyMiniSchema,
    z.object({
      assignment_counts: z
        .object({
          file: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The number of files this policy is applied to', examples: [3] })
            .exactOptional(),
          file_version: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The number of file versions this policy is applied to',
              examples: [4],
            })
            .exactOptional(),
          folder: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The number of folders this policy is applied to', examples: [2] })
            .exactOptional(),
          user: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The number of users this policy is applied to', examples: [1] })
            .exactOptional(),
        })
        .meta({ description: 'Counts of assignments within this a legal hold policy by item type' })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the legal hold policy object was created',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created the legal hold policy object' }),
        )
        .exactOptional(),
      deleted_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "When the policy release request was sent. (Because\nit can take time for a policy to fully delete, this\nisn't quite the same time that the policy is fully deleted).\n\nIf `null`, the policy was not deleted.",
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      description: z
        .string()
        .max(500)
        .meta({
          description:
            'Description of the legal hold policy. Optional\nproperty with a 500 character limit.',
          examples: ['Postman created policy'],
        })
        .exactOptional(),
      filter_ended_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'User-specified, optional date filter applies to\nCustodian assignments only',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      filter_started_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'User-specified, optional date filter applies to\nCustodian assignments only',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'When the legal hold policy object was modified.\nDoes not update when assignments are added or removed.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      policy_name: z
        .string()
        .max(254)
        .meta({ description: 'Name of the legal hold policy.', examples: ['Policy 4'] })
        .exactOptional(),
      release_notes: z
        .string()
        .max(500)
        .meta({
          description: 'Optional notes about why the policy was created.',
          examples: ['Example'],
        })
        .exactOptional(),
      status: z
        .enum(['active', 'applying', 'releasing', 'released'])
        .meta({
          description:
            "* 'active' - the policy is not in a transition state\n* 'applying' - that the policy is in the process of\n  being applied\n* 'releasing' - that the process is in the process\n  of being released\n* 'released' - the policy is no longer active",
          examples: ['active'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Legal Hold Policy information describes the basic\ncharacteristics of the Policy, such as name, description,\nand filter dates.',
  })

export type LegalHoldPolicy = z.infer<typeof LegalHoldPolicySchema>

export const LegalHoldPoliciesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(LegalHoldPolicySchema).exactOptional() }),
  )
  .meta({ description: 'A list of legal hold policies.' })

export type LegalHoldPolicies = z.infer<typeof LegalHoldPoliciesSchema>

export const LegalHoldPolicyAssignmentsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(LegalHoldPolicyAssignmentBaseSchema).exactOptional() }),
  )
  .meta({ description: 'A list of legal hold policies assignments.' })

export type LegalHoldPolicyAssignments = z.infer<typeof LegalHoldPolicyAssignmentsSchema>

export const MetadataFullSchema = z
  .intersection(
    z.intersection(
      MetadataSchema,
      z.object({
        $canEdit: z
          .boolean()
          .meta({
            description: 'Whether the user can edit this metadata instance.',
            examples: [true],
          })
          .exactOptional(),
        $id: z
          .uuid()
          .max(36)
          .meta({
            description: 'A UUID to identify the metadata instance.',
            examples: ['01234500-12f1-1234-aa12-b1d234cb567e'],
          })
          .exactOptional(),
        $type: z
          .string()
          .meta({
            description:
              'A unique identifier for the "type" of this instance. This is an\ninternal system property and should not be used by a client\napplication.',
            examples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'],
          })
          .exactOptional(),
        $typeVersion: z
          .int()
          .meta({
            description:
              'The last-known version of the template of the object. This is an\ninternal system property and should not be used by a client\napplication.',
            examples: [2],
          })
          .exactOptional(),
      }),
    ),
    z.record(z.string(), z.any().meta({ examples: ['Aaron Levie'] })),
  )
  .meta({
    description: 'An instance of a metadata template, which has been applied to a file or\nfolder.',
  })

export type MetadataFull = z.infer<typeof MetadataFullSchema>

export const MetadataCascadePolicySchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID of the metadata cascade policy object',
        examples: ['6fd4ff89-8fc1-42cf-8b29-1890dedd26d7'],
      })
      .exactOptional(),
    owner_enterprise: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID of the enterprise that owns the policy.',
            examples: ['690678'],
          })
          .exactOptional(),
        type: z
          .literal('enterprise')
          .meta({ description: '`enterprise`', examples: ['enterprise'] })
          .exactOptional(),
      })
      .meta({ description: 'The enterprise that owns this policy.' })
      .exactOptional(),
    parent: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID of the folder the policy is applied to.',
            examples: ['1234567'],
          })
          .exactOptional(),
        type: z
          .literal('folder')
          .meta({ description: '`folder`', examples: ['folder'] })
          .exactOptional(),
      })
      .meta({ description: 'Represent the folder the policy is applied to.' })
      .exactOptional(),
    scope: z
      .enum(['global', 'enterprise_*'])
      .meta({
        description:
          "The scope of the of the template that is cascaded down to the folder's\nchildren.",
        examples: ['global'],
      })
      .exactOptional(),
    templateKey: z
      .string()
      .meta({
        description:
          "The key of the template that is cascaded down to the folder's\nchildren.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
        examples: ['productInfo'],
      })
      .exactOptional(),
    type: z
      .literal('metadata_cascade_policy')
      .meta({ description: '`metadata_cascade_policy`', examples: ['metadata_cascade_policy'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
  })

export type MetadataCascadePolicy = z.infer<typeof MetadataCascadePolicySchema>

export const MetadataCascadePoliciesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(MetadataCascadePolicySchema).exactOptional() }),
  )
  .meta({ description: 'A list of metadata cascade policies.' })

export type MetadataCascadePolicies = z.infer<typeof MetadataCascadePoliciesSchema>

export const MetadataFieldFilterDateRangeSchema = z
  .record(
    z.string(),
    z
      .object({
        gt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
            examples: ['2016-08-01T00:00:00Z'],
          })
          .exactOptional(),
        lt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
            examples: ['2017-08-01T00:00:00Z'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'Match a `date` metadata field to a range of values.',
        examples: [{ gt: '2016-08-01T00:00:00Z', lt: '2017-08-01T00:00:00Z' }],
      }),
  )
  .meta({
    description:
      'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
    examples: [{ expirationDate: { gt: '2016-08-01T00:00:00Z', lt: '2017-08-01T00:00:00Z' } }],
  })

export type MetadataFieldFilterDateRange = z.infer<typeof MetadataFieldFilterDateRangeSchema>

export const MetadataFieldFilterFloatSchema = z
  .record(
    z.string(),
    z
      .number()
      .meta({
        description:
          'A mapping between a metadata `float` field key and\nthe value to match search results on.',
        examples: [10000],
      }),
  )
  .meta({
    description: 'Specifies which `float` field on the template to filter the search\nresults by.',
    examples: [{ contractValue: 10000 }],
  })

export type MetadataFieldFilterFloat = z.infer<typeof MetadataFieldFilterFloatSchema>

export const MetadataFieldFilterFloatRangeSchema = z
  .record(
    z.string(),
    z
      .object({
        gt: z
          .number()
          .meta({
            description:
              'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
            examples: [100000],
          })
          .exactOptional(),
        lt: z
          .number()
          .meta({
            description:
              'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
            examples: [200000],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
        examples: [{ gt: 100000, lt: 200000 }],
      }),
  )
  .meta({
    description:
      'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
    examples: [{ contractValue: { gt: 100000, lt: 200000 } }],
  })

export type MetadataFieldFilterFloatRange = z.infer<typeof MetadataFieldFilterFloatRangeSchema>

export const MetadataFieldFilterMultiSelectSchema = z
  .record(
    z.string(),
    z
      .array(z.string())
      .meta({
        description:
          'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
        examples: [['online', 'enterprise']],
      }),
  )
  .meta({
    description:
      'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
    examples: [{ category: ['online', 'enterprise'] }],
  })

export type MetadataFieldFilterMultiSelect = z.infer<typeof MetadataFieldFilterMultiSelectSchema>

export const MetadataFieldFilterStringSchema = z
  .record(
    z.string(),
    z
      .string()
      .meta({
        description:
          'A mapping between a metadata `string` field key and\nthe value to match search results on.',
        examples: ['online'],
      }),
  )
  .meta({
    description: 'Specifies which text field on the template to filter the search\nresults by.',
    examples: [{ category: 'online' }],
  })

export type MetadataFieldFilterString = z.infer<typeof MetadataFieldFilterStringSchema>

export const MetadataFilterSchema = z
  .object({
    filters: z
      .intersection(
        z.intersection(
          z.union([
            MetadataFieldFilterStringSchema,
            MetadataFieldFilterFloatSchema,
            MetadataFieldFilterMultiSelectSchema,
            MetadataFieldFilterFloatRangeSchema,
            MetadataFieldFilterDateRangeSchema,
          ]),
          z
            .any()
            .meta({
              description:
                'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
            }),
        ),
        z.any().meta({ examples: [{ category: 'online', contractValue: 1000000 }] }),
      )
      .exactOptional(),
    scope: z
      .enum(['global', 'enterprise', 'enterprise_{enterprise_id}'])
      .meta({
        description:
          'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
        examples: ['enterprise'],
      })
      .exactOptional(),
    templateKey: z
      .string()
      .meta({
        description:
          "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
        examples: ['contract'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A metadata template to filter the search results by.' })

export type MetadataFilter = z.infer<typeof MetadataFilterSchema>

export const MetadataQuerySchema = z
  .object({
    ancestor_folder_id: z
      .string()
      .meta({
        description:
          'The ID of the folder that you are restricting the query to. A\nvalue of zero will return results from all folders you have access\nto. A non-zero value will only return results found in the folder\ncorresponding to the ID or in any of its subfolders.',
        examples: ['0'],
      }),
    fields: z
      .array(z.string())
      .meta({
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
      })
      .exactOptional(),
    from: z
      .string()
      .meta({
        description:
          'Specifies the template used in the query. Must be in the form\n`scope.templateKey`. Not all templates can be used in this field,\nmost notably the built-in, Box-provided classification templates\ncan not be used in a query.',
        examples: ['enterprise_123456.someTemplate'],
      }),
    limit: z
      .int()
      .min(0)
      .max(100)
      .default(100)
      .meta({
        description:
          'A value between 0 and 100 that indicates the maximum number of results\nto return for a single request. This only specifies a maximum\nboundary and will not guarantee the minimum number of results\nreturned.',
        examples: [50],
      })
      .exactOptional(),
    marker: z
      .string()
      .meta({
        description: 'Marker to use for requesting the next page.',
        examples: [
          'AAAAAmVYB1FWec8GH6yWu2nwmanfMh07IyYInaa7DZDYjgO1H4KoLW29vPlLY173OKsci6h6xGh61gG73gnaxoS+o0BbI1/h6le6cikjlupVhASwJ2Cj0tOD9wlnrUMHHw3/ISf+uuACzrOMhN6d5fYrbidPzS6MdhJOejuYlvsg4tcBYzjauP3+VU51p77HFAIuObnJT0ff',
        ],
      })
      .exactOptional(),
    order_by: z
      .array(
        z
          .object({
            direction: z
              .enum(['ASC', 'DESC', 'asc', 'desc'])
              .meta({
                description:
                  'The direction to order by, either ascending or descending.\n\nThe `ordering` direction must be the same for each item in the\narray.',
                examples: ['asc'],
              })
              .exactOptional(),
            field_key: z
              .string()
              .meta({
                description:
                  'The metadata template field to order by.\n\nThe `field_key` represents the `key` value of a field from the\nmetadata template being searched for.',
                examples: ['amount'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An object representing one of the metadata template fields to sort the\nmetadata query results by.',
          }),
      )
      .meta({
        description:
          'A list of template fields and directions to sort the metadata query\nresults by.\n\nThe ordering `direction` must be the same for each item in the array.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'The query to perform. A query is a logical expression that is very similar\nto a SQL `SELECT` statement. Values in the search query can be turned into\nparameters specified in the `query_param` arguments list to prevent having\nto manually insert search values into the query string.\n\nFor example, a value of `:amount` would represent the `amount` value in\n`query_params` object.',
        examples: ['value >= :amount'],
      })
      .exactOptional(),
    query_params: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              'The value for the argument being used in the metadata search.\n\nThe type of this parameter must match the type of the corresponding\nmetadata template field.',
            examples: ['100'],
          }),
      )
      .meta({
        description:
          'Set of arguments corresponding to the parameters specified in the\n`query`. The type of each parameter used in the `query_params` must match\nthe type of the corresponding metadata template field.',
        examples: [{ amount: '100' }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Create a search using SQL-like syntax to return items that match specific\nmetadata.',
  })

export type MetadataQuery = z.infer<typeof MetadataQuerySchema>

export const MetadataQueryIndexSchema = z
  .object({
    fields: z
      .array(
        z
          .object({
            key: z
              .string()
              .meta({ description: 'The metadata template field key.', examples: ['vendor name'] })
              .exactOptional(),
            sort_direction: z
              .enum(['asc', 'desc'])
              .meta({ description: 'The sort direction of the field.', examples: ['asc'] })
              .exactOptional(),
          })
          .meta({ description: 'The field which makes up the index.' }),
      )
      .meta({ description: 'A list of template fields which make up the index.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the metadata query index.', examples: ['-9876'] })
      .exactOptional(),
    status: z
      .enum(['building', 'active', 'disabled'])
      .meta({ description: 'The status of the metadata query index', examples: ['active'] }),
    type: z
      .string()
      .meta({
        description: 'Value is always `metadata_query_index`',
        examples: ['metadata_query_index'],
      }),
  })
  .meta({ description: 'A metadata query index' })

export type MetadataQueryIndex = z.infer<typeof MetadataQueryIndexSchema>

export const MetadataQueryIndicesSchema = z
  .object({
    entries: z
      .array(MetadataQueryIndexSchema)
      .meta({ description: 'A collection of metadata query indices.' })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(100n)
      .meta({ description: 'The limit that was used for this request.', examples: [100] })
      .exactOptional(),
    next_marker: z
      .string()
      .meta({
        description: 'The marker for the start of the next page of results.',
        examples: [
          '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'A collection of metadata query indices.' })

export type MetadataQueryIndices = z.infer<typeof MetadataQueryIndicesSchema>

export const MetadataQueryResultsSchema = z
  .object({
    entries: z
      .array(z.xor([FileSchema, FolderSchema]))
      .meta({
        description:
          'The mini representation of the files and folders that match the search\nterms.\n\nBy default, this endpoint returns only the most basic info about the\nitems. To get additional fields for each item, including any of the\nmetadata, use the `fields` attribute in the query.',
      })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(100n)
      .meta({
        description:
          'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        examples: [100],
      })
      .exactOptional(),
    next_marker: z
      .string()
      .meta({
        description: 'The marker for the start of the next page of results.',
        examples: [
          '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'A page of files and folders that matched the metadata query.' })

export type MetadataQueryResults = z.infer<typeof MetadataQueryResultsSchema>

export const MetadataTemplateSchema = z
  .object({
    copyInstanceOnItemCopy: z
      .boolean()
      .meta({
        description: 'Whether or not to include the metadata when a file or folder is copied.',
        examples: [true],
      })
      .exactOptional(),
    displayName: z
      .string()
      .max(4096)
      .meta({
        description:
          'The display name of the template. This can be seen in the Box web app\nand mobile apps.',
        examples: ['Product Info'],
      })
      .exactOptional(),
    fields: z
      .array(
        z
          .intersection(
            z
              .object({
                description: z
                  .string()
                  .max(4096)
                  .meta({
                    description: 'A description of the field. This is not shown to the user.',
                    examples: ['The category'],
                  })
                  .exactOptional(),
                displayName: z
                  .string()
                  .max(4096)
                  .meta({
                    description:
                      'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                    examples: ['Category'],
                  }),
                hidden: z
                  .boolean()
                  .meta({
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                    examples: [true],
                  })
                  .exactOptional(),
                key: z
                  .string()
                  .max(256)
                  .meta({
                    description:
                      'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                    examples: ['category'],
                  }),
                options: z
                  .array(
                    z
                      .object({
                        key: z
                          .string()
                          .meta({
                            description:
                              'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                            examples: ['Category 1'],
                          }),
                      })
                      .meta({
                        description:
                          'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                      }),
                  )
                  .meta({
                    description:
                      'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                  })
                  .exactOptional(),
                type: z
                  .enum(['string', 'float', 'date', 'enum', 'multiSelect'])
                  .meta({
                    description:
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
                    examples: ['string'],
                  }),
              })
              .meta({
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
              }),
            z.object({
              id: z
                .string()
                .meta({
                  description: 'The unique ID of the metadata template field.',
                  examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
                })
                .exactOptional(),
              options: z
                .array(
                  z
                    .intersection(
                      z
                        .object({
                          key: z
                            .string()
                            .meta({
                              description:
                                'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                              examples: ['Category 1'],
                            }),
                        })
                        .meta({
                          description:
                            'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                        }),
                      z.object({
                        id: z
                          .string()
                          .meta({
                            description: 'The internal unique identifier of the the option.',
                            examples: ['45dc2849-a4a7-40a9-a751-4a699a589190'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'An option for a Metadata Template Field.\n\nOptions are only present for fields of type `enum` and\n`multiSelect`. Options represent the value(s) a user can\nselect for the field either through the UI or through the API.',
                    }),
                )
                .meta({
                  description:
                    'A list of options for this field. This is used in combination\nwith the `enum` and `multiSelect` field types.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
          }),
      )
      .meta({
        description:
          'An ordered list of template fields which are part of the template. Each\nfield can be a regular text field, date field, number field, as well as a\nsingle or multi-select list.',
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({
        description:
          'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
        examples: [true],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The ID of the metadata template.',
        examples: ['58063d82-4128-7b43-bba9-92f706befcdf'],
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          'The scope of the metadata template can either be `global` or\n`enterprise_*`. The `global` scope is used for templates that are\navailable to any Box enterprise. The `enterprise_*` scope represents\ntemplates that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
        examples: ['enterprise_123456'],
      })
      .exactOptional(),
    templateKey: z
      .string()
      .regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
      .max(64)
      .meta({
        description:
          'A unique identifier for the template. This identifier is unique across\nthe `scope` of the enterprise to which the metadata template is being\napplied, yet is not necessarily unique across different enterprises.',
        examples: ['productInfo'],
      })
      .exactOptional(),
    type: z
      .literal('metadata_template')
      .meta({ description: '`metadata_template`', examples: ['metadata_template'] }),
  })
  .meta({ description: 'A template for metadata that can be applied to files and folders' })

export type MetadataTemplate = z.infer<typeof MetadataTemplateSchema>

export const MetadataTemplatesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(MetadataTemplateSchema).exactOptional() }),
  )
  .meta({ description: 'A list of metadata templates' })

export type MetadataTemplates = z.infer<typeof MetadataTemplatesSchema>

export const MetadatasSchema = z
  .object({
    entries: z
      .array(MetadataSchema)
      .meta({ description: 'A list of metadata instances, as applied to this file or folder.' })
      .exactOptional(),
    limit: z
      .int()
      .meta({ description: 'The limit that was used for this page of results.', examples: [100] })
      .exactOptional(),
  })
  .meta({ description: 'A list of metadata instances that have been applied to a file or folder.' })

export type Metadatas = z.infer<typeof MetadatasSchema>

export const OAuth2ErrorSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'The type of the error returned.', examples: ['invalid_client'] })
      .exactOptional(),
    error_description: z
      .string()
      .meta({
        description: 'The type of the error returned.',
        examples: ['The client credentials are not valid'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An OAuth 2.0 error' })

export type OAuth2Error = z.infer<typeof OAuth2ErrorSchema>

export const PostOAuth2RevokeSchema = z
  .looseObject({
    client_id: z
      .string()
      .meta({
        description: 'The Client ID of the application requesting to revoke the\naccess token.',
        examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      })
      .exactOptional(),
    client_secret: z
      .string()
      .meta({
        description: 'The client secret of the application requesting to revoke\nan access token.',
        examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: 'The access token to revoke.',
        examples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'],
      })
      .exactOptional(),
  })
  .refine((val) => ['grant_type'].every((key) => key in val))
  .meta({ description: 'A request to revoke an OAuth 2.0 token' })

export type PostOAuth2Revoke = z.infer<typeof PostOAuth2RevokeSchema>

export const PostOAuth2TokenSchema = z
  .object({
    actor_token: z
      .string()
      .meta({
        description:
          'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      })
      .exactOptional(),
    actor_token_type: z
      .literal('urn:ietf:params:oauth:token-type:id_token')
      .meta({
        description:
          'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['urn:ietf:params:oauth:token-type:id_token'],
      })
      .exactOptional(),
    assertion: z
      .jwt()
      .meta({
        description:
          'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
        examples: ['xxxxx.yyyyy.zzzzz'],
      })
      .exactOptional(),
    box_shared_link: z
      .url()
      .meta({
        description:
          'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
        examples: ['https://cloud.box.com/s/123456'],
      })
      .exactOptional(),
    box_subject_id: z
      .string()
      .meta({
        description:
          'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
        examples: ['123456789'],
      })
      .exactOptional(),
    box_subject_type: z
      .enum(['enterprise', 'user'])
      .meta({
        description: 'Used in combination with `client_credentials` as the `grant_type`.',
        examples: ['enterprise'],
      })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
        examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      })
      .exactOptional(),
    client_secret: z
      .string()
      .meta({
        description:
          'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
        examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
      })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
        examples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'],
      })
      .exactOptional(),
    grant_type: z
      .enum([
        'authorization_code',
        'refresh_token',
        'client_credentials',
        'urn:ietf:params:oauth:grant-type:jwt-bearer',
        'urn:ietf:params:oauth:grant-type:token-exchange',
      ])
      .meta({
        description:
          'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
        examples: ['authorization_code'],
      }),
    refresh_token: z
      .string()
      .meta({
        description:
          'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      })
      .exactOptional(),
    resource: z
      .url()
      .meta({
        description: 'Full URL for the file that the token should be generated for.',
        examples: ['https://api.box.com/2.0/files/123456'],
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**.',
        examples: ['item_upload item_preview base_explorer'],
      })
      .exactOptional(),
    subject_token: z
      .string()
      .meta({
        description:
          'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      })
      .exactOptional(),
    subject_token_type: z
      .literal('urn:ietf:params:oauth:token-type:access_token')
      .meta({
        description:
          'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['urn:ietf:params:oauth:token-type:access_token'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A request for a new OAuth 2.0 token' })

export type PostOAuth2Token = z.infer<typeof PostOAuth2TokenSchema>

export const PostOAuth2TokenRefreshAccessTokenSchema = z
  .object({
    client_id: z
      .string()
      .meta({
        description: 'The client ID of the application requesting to refresh the token.',
        examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      }),
    client_secret: z
      .string()
      .meta({
        description: 'The client secret of the application requesting to refresh the token.',
        examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
      }),
    grant_type: z
      .literal('refresh_token')
      .meta({
        description: 'The type of request being made, in this case a refresh request.',
        examples: ['refresh_token'],
      }),
    refresh_token: z
      .string()
      .meta({
        description: 'The refresh token to refresh.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
  })
  .meta({
    description:
      'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
  })

export type PostOAuth2TokenRefreshAccessToken = z.infer<
  typeof PostOAuth2TokenRefreshAccessTokenSchema
>

export const RealtimeServerSchema = z
  .object({
    max_retries: z
      .int()
      .meta({
        description:
          'The maximum number of retries this server will\nallow before a new long poll should be started by\ngetting a [new list of server](#options-events).',
        examples: [10],
      })
      .exactOptional(),
    retry_timeout: z
      .int()
      .meta({
        description:
          'The maximum number of seconds without a response\nafter which you should retry the long poll connection.\n\nThis helps to overcome network issues where the long\npoll looks to be working but no packages are coming\nthrough.',
        examples: [610],
      })
      .exactOptional(),
    ttl: z
      .int()
      .meta({
        description: 'The time in minutes for which this server is available',
        examples: [10],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: '`realtime_server`', examples: ['realtime_server'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL for the server.',
        examples: [
          'http://2.realtime.services.box.net/subscribe?channel=cc807c9c4869ffb1c81a&stream_type=all',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'A real-time server that can be used for\nlong polling user events' })

export type RealtimeServer = z.infer<typeof RealtimeServerSchema>

export const RealtimeServersSchema = z
  .object({
    chunk_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items in this response.', examples: [1] })
      .exactOptional(),
    entries: z.array(RealtimeServerSchema).exactOptional(),
  })
  .meta({ description: 'A list of real-time servers that can\nbe used for long-polling.' })

export type RealtimeServers = z.infer<typeof RealtimeServersSchema>

export const RecentItemSchema = z
  .object({
    interacted_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time of the most recent interaction.',
        examples: ['2018-04-13T13:53:23-07:00'],
      })
      .exactOptional(),
    interaction_shared_link: z
      .string()
      .meta({
        description:
          'If the item was accessed through a shared link it will appear here,\notherwise this will be null.',
        examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
      })
      .exactOptional(),
    interaction_type: z
      .enum(['item_preview', 'item_upload', 'item_comment', 'item_open', 'item_modify'])
      .meta({
        description: 'The most recent type of access the user performed on\nthe item.',
        examples: ['item_preview'],
      })
      .exactOptional(),
    item: z
      .intersection(
        z.xor([FileSchema, FolderSchema, WebLinkSchema]),
        z.any().meta({ description: 'The item that was recently accessed.' }),
      )
      .exactOptional(),
    type: z
      .string()
      .meta({ description: '`recent_item`', examples: ['recent_item'] })
      .exactOptional(),
  })
  .meta({ description: 'A recent item accessed by a user.' })

export type RecentItem = z.infer<typeof RecentItemSchema>

export const RecentItemsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(RecentItemSchema).exactOptional() }),
  )
  .meta({ description: 'A list of recent items.' })

export type RecentItems = z.infer<typeof RecentItemsSchema>

export const RetentionPoliciesSchema = z
  .intersection(
    z.object({
      entries: z
        .array(RetentionPolicyMiniSchema)
        .meta({ description: 'A list in which each entry represents a retention policy object.' })
        .exactOptional(),
    }),
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
  )
  .meta({ description: 'A list of retention policies.' })

export type RetentionPolicies = z.infer<typeof RetentionPoliciesSchema>

export const RetentionPolicySchema = z
  .intersection(
    RetentionPolicyMiniSchema,
    z.object({
      are_owners_notified: z
        .boolean()
        .meta({
          description:
            'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
          examples: [false],
        })
        .exactOptional(),
      assignment_counts: z
        .object({
          enterprise: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The number of enterprise assignments this policy has. The maximum value is 1.',
              examples: [1],
            })
            .exactOptional(),
          folder: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The number of folder assignments this policy has.',
              examples: [1],
            })
            .exactOptional(),
          metadata_template: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The number of metadata template assignments this policy has.',
              examples: [1],
            })
            .exactOptional(),
        })
        .meta({ description: 'Counts the retention policy assignments for each item type.' })
        .exactOptional(),
      can_owner_extend_retention: z
        .boolean()
        .meta({
          description:
            'Determines if the owner of items under the policy\ncan extend the retention when the original\nretention duration is about to end.',
          examples: [false],
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the retention policy object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserMiniSchema,
          z
            .any()
            .meta({
              description:
                'A mini user object representing the user that\ncreated the retention policy.',
            }),
        )
        .exactOptional(),
      custom_notification_recipients: z
        .array(UserMiniSchema)
        .meta({
          description:
            'A list of users notified when the retention policy duration is about to end.',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The additional text description of the retention policy.',
          examples: ['Policy to retain all reports for at least one month'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the retention policy object was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      policy_type: z
        .enum(['finite', 'indefinite'])
        .meta({
          description:
            'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
          examples: ['finite'],
        })
        .exactOptional(),
      retention_type: z
        .enum(['modifiable', 'non-modifiable'])
        .meta({
          description:
            'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\n you can add or remove folders, shorten or lengthen\n the policy duration, or delete the assignment.\n Use this type if your retention policy\n is not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\n only in a limited way: add a folder, lengthen the duration,\n retire the policy, change the disposition action\n or notification settings. You cannot perform other actions,\n such as deleting the assignment or shortening the\n policy duration. Use this type to ensure\n compliance with regulatory retention policies.',
          examples: ['non-modifiable'],
        })
        .exactOptional(),
      status: z
        .enum(['active', 'retired'])
        .meta({
          description:
            'The status of the retention policy. The status of\na policy will be `active`, unless explicitly retired by an\nadministrator, in which case the status will be `retired`.\nOnce a policy has been retired, it cannot become\nactive again.',
          examples: ['active'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can create retention\npolicies and then later assign them to specific folders, metadata\ntemplates, or their entire enterprise.  To use this feature, you must\nhave the manage retention policies scope enabled\nfor your API key via your application management console.',
  })

export type RetentionPolicy = z.infer<typeof RetentionPolicySchema>

export const RetentionPolicyAssignmentSchema = z
  .object({
    assigned_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the retention policy assignment object was\ncreated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    assigned_by: z
      .intersection(
        UserMiniSchema,
        z
          .any()
          .meta({
            description:
              'A mini user object representing the user that\ncreated the retention policy assignment.',
          }),
      )
      .exactOptional(),
    assigned_to: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'The ID of the folder, enterprise, or metadata template\nthe policy is assigned to.',
            examples: ['a983f69f-e85f-4ph4-9f46-4afdf9c1af65'],
          })
          .exactOptional(),
        type: z
          .enum(['folder', 'enterprise', 'metadata_template'])
          .meta({
            description: 'The type of resource the policy is assigned to.',
            examples: ['metadata_template'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The `type` and `id` of the content that is under\nretention. The `type` can either be `folder`\n`enterprise`, or `metadata_template`.',
      })
      .exactOptional(),
    filter_fields: z
      .array(
        z
          .object({
            field: z
              .string()
              .nullable()
              .meta({
                description: 'The metadata attribute key id.',
                examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
              })
              .exactOptional(),
            value: z
              .string()
              .nullable()
              .meta({
                description:
                  'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
              })
              .exactOptional(),
          })
          .nullable(),
      )
      .nullable()
      .meta({
        description:
          'An array of field objects. Values are only returned if the `assigned_to`\ntype is `metadata_template`. Otherwise, the array is blank.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for a retention policy assignment.',
        examples: ['11446498'],
      })
      .exactOptional(),
    retention_policy: z
      .intersection(
        RetentionPolicyMiniSchema,
        z
          .any()
          .meta({
            description:
              'A mini representation of a retention policy object\nthat has been assigned to the content.',
          }),
      )
      .exactOptional(),
    start_date_field: z
      .string()
      .meta({
        description: 'The date the retention policy assignment begins.',
        examples: ['upload_date'],
      })
      .exactOptional(),
    type: z
      .literal('retention_policy_assignment')
      .meta({
        description: '`retention_policy_assignment`',
        examples: ['retention_policy_assignment'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
  })

export type RetentionPolicyAssignment = z.infer<typeof RetentionPolicyAssignmentSchema>

export const RetentionPolicyAssignmentBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier that represents a file version.',
        examples: ['12345'],
      }),
    type: z
      .literal('retention_policy_assignment')
      .meta({
        description: '`retention_policy_assignment`',
        examples: ['retention_policy_assignment'],
      }),
  })
  .meta({ description: 'A base representation of a retention policy assignment.' })

export type RetentionPolicyAssignmentBase = z.infer<typeof RetentionPolicyAssignmentBaseSchema>

export const RetentionPolicyAssignmentsSchema = z
  .intersection(
    z.object({ entries: z.array(RetentionPolicyAssignmentBaseSchema).exactOptional() }),
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
  )
  .meta({ description: 'A list of retention policy assignments.' })

export type RetentionPolicyAssignments = z.infer<typeof RetentionPolicyAssignmentsSchema>

export const SearchResultWithSharedLinkSchema = z
  .object({
    accessible_via_shared_link: z
      .url()
      .meta({
        description:
          'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
        examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
      })
      .exactOptional(),
    item: z
      .intersection(
        z.xor([FileSchema, FolderSchema, WebLinkSchema]),
        z
          .any()
          .meta({ description: 'The file, folder or web link that matched the\nsearch query.' }),
      )
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The result type. The value is always `search_result`.',
        examples: ['search_result'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
  })

export type SearchResultWithSharedLink = z.infer<typeof SearchResultWithSharedLinkSchema>

export const SearchResultsSchema = z
  .intersection(
    z.object({
      limit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          examples: [1000],
        })
        .exactOptional(),
      offset: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          examples: [2000],
        })
        .exactOptional(),
      total_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          examples: [5000],
        })
        .exactOptional(),
    }),
    z.object({
      entries: z
        .array(z.xor([FileSchema, FolderSchema, WebLinkSchema]))
        .meta({ description: 'The search results for the query provided.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of files, folders and web links that matched the search query.' })

export type SearchResults = z.infer<typeof SearchResultsSchema>

export const SearchResultsWithSharedLinksSchema = z
  .intersection(
    z.object({
      limit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          examples: [1000],
        })
        .exactOptional(),
      offset: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          examples: [2000],
        })
        .exactOptional(),
      total_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          examples: [5000],
        })
        .exactOptional(),
    }),
    z.object({
      entries: z
        .array(SearchResultWithSharedLinkSchema)
        .meta({
          description:
            'The search results for the query provided, including the\nadditional information about any shared links through\nwhich the item has been shared with the user.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A list of files, folders and web links that matched the search query,\nincluding the additional information about any shared links through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the `include_recent_shared_links`\nquery parameter has been set to `true`.',
  })

export type SearchResultsWithSharedLinks = z.infer<typeof SearchResultsWithSharedLinksSchema>

export const SessionTerminationMessageSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'The unique identifier for the termination job status',
        examples: [
          'Request is successful, please check the admin events for the status of the job',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'A message informing about the\ntermination job status' })

export type SessionTerminationMessage = z.infer<typeof SessionTerminationMessageSchema>

export const ShieldInformationBarrierSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ISO date time string when this\nshield information barrier object was created.',
        examples: ['2020-06-26T18:44:45.869Z'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserBaseSchema,
        z.any().meta({ description: 'The user who created this shield information barrier.' }),
      )
      .exactOptional(),
    enabled_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO date time string when this shield information barrier was enabled.',
        examples: ['2020-07-26T18:44:45.869Z'],
      })
      .exactOptional(),
    enabled_by: z
      .intersection(
        UserBaseSchema,
        z.any().meta({ description: 'The user that enabled this shield information barrier.' }),
      )
      .exactOptional(),
    enterprise: z
      .intersection(
        EnterpriseBaseSchema,
        z.any().meta({ description: 'The `type` and `id` of enterprise this barrier is under.' }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shield information barrier',
        examples: ['11446498'],
      })
      .exactOptional(),
    status: z
      .enum(['draft', 'pending', 'disabled', 'enabled', 'invalid'])
      .meta({ description: 'Status of the shield information barrier', examples: ['draft'] })
      .exactOptional(),
    type: z
      .literal('shield_information_barrier')
      .meta({
        description: 'The type of the shield information barrier',
        examples: ['shield_information_barrier'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO date time string when this shield information barrier was updated.',
        examples: ['2020-07-26T18:44:45.869Z'],
      })
      .exactOptional(),
    updated_by: z
      .intersection(
        UserBaseSchema,
        z.any().meta({ description: 'The user that updated this shield information barrier.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A standard representation of a\nshield information barrier object' })

export type ShieldInformationBarrier = z.infer<typeof ShieldInformationBarrierSchema>

export const ShieldInformationBarrierBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shield information barrier',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('shield_information_barrier')
      .meta({
        description: 'The type of the shield information barrier',
        examples: ['shield_information_barrier'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A base representation of a\nshield information barrier object' })

export type ShieldInformationBarrierBase = z.infer<typeof ShieldInformationBarrierBaseSchema>

export const ShieldInformationBarrierReferenceSchema = z
  .object({ shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional() })
  .meta({ description: 'A shield information barrier reference for requests and responses' })

export type ShieldInformationBarrierReference = z.infer<
  typeof ShieldInformationBarrierReferenceSchema
>

export const ShieldInformationBarrierReportBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shield information barrier report',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('shield_information_barrier_report')
      .meta({
        description: 'The type of the shield information barrier report',
        examples: ['shield_information_barrier_report'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A base representation of a\nshield information barrier report object' })

export type ShieldInformationBarrierReportBase = z.infer<
  typeof ShieldInformationBarrierReportBaseSchema
>

export const ShieldInformationBarrierReportDetailsSchema = z
  .object({
    details: z
      .object({
        folder_id: z
          .string()
          .meta({ description: 'Folder ID for locating this report', examples: ['124235'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates which folder the report\nfile is located and any errors when generating the report.',
  })

export type ShieldInformationBarrierReportDetails = z.infer<
  typeof ShieldInformationBarrierReportDetailsSchema
>

export const ShieldInformationBarrierReportSchema = z
  .intersection(
    ShieldInformationBarrierReportBaseSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'ISO date time string when this\nshield information barrier report object was created.',
          examples: ['2020-06-26T18:44:45.869Z'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({ description: 'The user who created this shield information barrier report.' }),
        )
        .exactOptional(),
      details: ShieldInformationBarrierReportDetailsSchema.exactOptional(),
      shield_information_barrier: ShieldInformationBarrierReferenceSchema.exactOptional(),
      status: z
        .enum(['pending', 'error', 'done', 'cancelled'])
        .meta({ description: 'Status of the shield information report', examples: ['pending'] })
        .exactOptional(),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'ISO date time string when this\nshield information barrier report was updated.',
          examples: ['2020-07-26T18:44:45.869Z'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A standard representation\nof a shield information barrier report object' })

export type ShieldInformationBarrierReport = z.infer<typeof ShieldInformationBarrierReportSchema>

export const ShieldInformationBarrierSegmentSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ISO date time string when this shield information\nbarrier object was created.',
        examples: ['2020-06-26T18:44:45.869Z'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserBaseSchema,
        z
          .any()
          .meta({ description: 'The user who created this shield information barrier segment.' }),
      )
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Description of the shield information barrier segment',
        examples: [
          "'Corporate division that engages in advisory_based financial\n transactions on behalf of individuals, corporations, and governments.'",
        ],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shield information barrier segment',
        examples: ['11446498'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Name of the shield information barrier segment',
        examples: ['Investment Banking'],
      })
      .exactOptional(),
    shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
    type: z
      .literal('shield_information_barrier_segment')
      .meta({
        description: 'The type of the shield information barrier segment',
        examples: ['shield_information_barrier_segment'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ISO date time string when this\nshield information barrier segment was updated.',
        examples: ['2020-07-26T18:44:45.869Z'],
      })
      .exactOptional(),
    updated_by: z
      .intersection(
        UserBaseSchema,
        z
          .any()
          .meta({ description: 'The user that updated this shield information barrier segment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A shield information barrier segment object' })

export type ShieldInformationBarrierSegment = z.infer<typeof ShieldInformationBarrierSegmentSchema>

export const ShieldInformationBarrierSegmentMemberBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the\nshield information barrier segment member',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('shield_information_barrier_segment_member')
      .meta({
        description: 'The type of the shield information barrier segment member',
        examples: ['shield_information_barrier_segment_member'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A base representation of a\nshield information barrier segment member object',
  })

export type ShieldInformationBarrierSegmentMemberBase = z.infer<
  typeof ShieldInformationBarrierSegmentMemberBaseSchema
>

export const ShieldInformationBarrierSegmentMemberMiniSchema = z
  .intersection(
    ShieldInformationBarrierSegmentMemberBaseSchema,
    z.object({
      user: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description:
                'The `type` and `id` of the requested shield information barrier segment member.',
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description: 'A mini representation of a\nshield information barrier segment member object',
  })

export type ShieldInformationBarrierSegmentMemberMini = z.infer<
  typeof ShieldInformationBarrierSegmentMemberMiniSchema
>

export const ShieldInformationBarrierSegmentMemberSchema = z
  .intersection(
    ShieldInformationBarrierSegmentMemberMiniSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'ISO date time string when this shield\ninformation barrier object was created.',
          examples: ['2020-06-26T18:44:45.869Z'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description: 'The user who created this shield information barrier segment member.',
            }),
        )
        .exactOptional(),
      shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
      shield_information_barrier_segment: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID reference of the requesting\nshield information barrier segment.',
              examples: ['432554'],
            })
            .exactOptional(),
          type: z
            .literal('shield_information_barrier_segment')
            .meta({
              description: 'The type of the shield information barrier segment',
              examples: ['shield_information_barrier_segment'],
            })
            .exactOptional(),
        })
        .meta({
          description: 'The `type` and `id` of the requested\nshield information barrier segment.',
        })
        .exactOptional(),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'ISO date time string when this\nshield information barrier segment Member was updated.',
          examples: ['2020-07-26T18:44:45.869Z'],
        })
        .exactOptional(),
      updated_by: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description: 'The user that updated this shield information barrier segment Member.',
            }),
        )
        .exactOptional(),
      user: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description:
                'The `type` and `id` of the requested shield information barrier segment member.',
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description: 'A standard representation of a\nshield information barrier segment member object',
  })

export type ShieldInformationBarrierSegmentMember = z.infer<
  typeof ShieldInformationBarrierSegmentMemberSchema
>

export const ShieldInformationBarrierSegmentRestrictionBaseSchema = z
  .looseObject({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the\nshield information barrier segment restriction.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('shield_information_barrier_segment_restriction')
      .meta({
        description: 'Shield information barrier segment restriction',
        examples: ['shield_information_barrier_segment_restriction'],
      })
      .exactOptional(),
  })
  .refine((val) =>
    ['shield_information_barrier_segment', 'restricted_segment'].every((key) => key in val),
  )
  .meta({
    description:
      'A base representation of\na segment restriction object for\nthe shield information barrier',
  })

export type ShieldInformationBarrierSegmentRestrictionBase = z.infer<
  typeof ShieldInformationBarrierSegmentRestrictionBaseSchema
>

export const ShieldInformationBarrierSegmentRestrictionMiniSchema = z
  .intersection(
    ShieldInformationBarrierSegmentRestrictionBaseSchema,
    z.object({
      restricted_segment: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID reference of the\nrestricted shield information barrier segment.',
              examples: ['1910967'],
            })
            .exactOptional(),
          type: z
            .literal('shield_information_barrier_segment')
            .meta({
              description: 'The type of the shield information segment',
              examples: ['shield_information_barrier_segment'],
            })
            .exactOptional(),
        })
        .meta({
          description: 'The `type` and `id` of the\nrestricted shield information barrier segment.',
        })
        .exactOptional(),
      shield_information_barrier_segment: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID reference of the\nrequesting shield information barrier segment.',
              examples: ['1910967'],
            })
            .exactOptional(),
          type: z
            .literal('shield_information_barrier_segment')
            .meta({
              description: 'The type of the shield information barrier segment',
              examples: ['shield_information_barrier_segment'],
            })
            .exactOptional(),
        })
        .meta({
          description: 'The `type` and `id` of the\nrequested shield information barrier segment.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of\na segment restriction object for\nthe shield information barrier',
  })

export type ShieldInformationBarrierSegmentRestrictionMini = z.infer<
  typeof ShieldInformationBarrierSegmentRestrictionMiniSchema
>

export const ShieldInformationBarrierSegmentRestrictionSchema = z
  .intersection(
    ShieldInformationBarrierSegmentRestrictionMiniSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'ISO date time string when this\nshield information barrier\nSegment Restriction object was created.',
          examples: ['2020-06-26T18:44:45.869Z'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description:
                'The user who created this shield information barrier segment Restriction.',
            }),
        )
        .exactOptional(),
      shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'ISO date time string when this\nshield information barrier segment\nRestriction was updated.',
          examples: ['2020-07-26T18:44:45.869Z'],
        })
        .exactOptional(),
      updated_by: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description:
                'The user that updated this shield information barrier segment Restriction.',
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a\nsegment restriction of a shield information barrier\nobject',
  })

export type ShieldInformationBarrierSegmentRestriction = z.infer<
  typeof ShieldInformationBarrierSegmentRestrictionSchema
>

export const SignRequestPrefillTagSchema = z
  .object({
    checkbox_value: z
      .boolean()
      .meta({ description: 'Checkbox prefill value', examples: [true] })
      .exactOptional(),
    date_value: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date prefill value', examples: ['2021-04-26T08:12:13.982Z'] })
      .exactOptional(),
    document_tag_id: z
      .string()
      .meta({
        description:
          'This references the ID of a specific tag contained in a file of the sign request.',
        examples: ['1234'],
      })
      .exactOptional(),
    text_value: z
      .string()
      .meta({ description: 'Text prefill value', examples: ['text'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
  })

export type SignRequestPrefillTag = z.infer<typeof SignRequestPrefillTagSchema>

export const SignRequestBaseSchema = z
  .looseObject({
    are_reminders_enabled: z
      .boolean()
      .meta({
        description:
          'Reminds signers to sign a document on day 3, 8, 13 and 18. Reminders are only sent to outstanding signers.',
        examples: [true],
      })
      .exactOptional(),
    are_text_signatures_enabled: z
      .boolean()
      .default(true)
      .meta({
        description: 'Disables the usage of signatures generated by typing (text).',
        examples: [true],
      })
      .exactOptional(),
    days_valid: z
      .int()
      .min(0)
      .max(730)
      .nullable()
      .meta({
        description:
          'Number of days after which this request will automatically expire if not completed.',
        examples: [2],
      })
      .exactOptional(),
    declined_redirect_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The uri that a signer will be redirected to after declining to sign a document.',
        examples: ['https://declined-redirect.com'],
      })
      .exactOptional(),
    email_message: z
      .string()
      .nullable()
      .meta({
        description:
          'Message to include in sign request email. The field is cleaned through sanitization of specific characters. However, some html tags are allowed. Links included in the message are also converted to hyperlinks in the email. The message may contain the following html tags including `a`, `abbr`, `acronym`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and `strong`. Be aware that when the text to html ratio is too high, the email may end up in spam filters. Custom styles on these tags are not allowed. If this field is not passed, a default message will be used.',
        examples: ['Hello! Please sign the document below'],
      })
      .exactOptional(),
    email_subject: z
      .string()
      .nullable()
      .meta({
        description:
          'Subject of sign request email. This is cleaned by sign request. If this field is not passed, a default subject will be used.',
        examples: ['Sign Request from Acme'],
      })
      .exactOptional(),
    external_id: z
      .string()
      .nullable()
      .meta({
        description:
          'This can be used to reference an ID in an external system that the sign request is related to.',
        examples: ['123'],
      })
      .exactOptional(),
    is_document_preparation_needed: z
      .boolean()
      .meta({
        description:
          'Indicates if the sender should receive a `prepare_url` in the response to complete document preparation via UI.',
        examples: [true],
      })
      .exactOptional(),
    is_phone_verification_required_to_view: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Forces signers to verify a text message prior to viewing the document. You must specify the phone number of signers to have this setting apply to them.',
        examples: [true],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the sign request.', examples: ['name'] })
      .exactOptional(),
    parent_folder: z.intersection(
      FolderMiniSchema,
      z
        .any()
        .meta({
          description:
            'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used.',
        }),
    ),
    prefill_tags: z
      .array(SignRequestPrefillTagSchema)
      .meta({
        description:
          "When a document contains sign related tags in the content, you can prefill them using this `prefill_tags` by referencing the 'id' of the tag as the `external_id` field of the prefill tag.",
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .nullable()
      .meta({
        description:
          'When specified, signature request will be redirected to this url when a document is signed.',
        examples: ['https://www.example.com'],
      })
      .exactOptional(),
  })
  .refine((val) => ['source_files'].every((key) => key in val))
  .meta({ description: 'A request to create a sign request object' })

export type SignRequestBase = z.infer<typeof SignRequestBaseSchema>

export const SignRequestCreateSignerSchema = z
  .object({
    declined_redirect_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL that a signer will be redirect\nto after declining to sign a document.\nDefining this URL overrides default or global\ndeclined redirect URL settings for a specific signer.',
        examples: ['https://declined-example.com'],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email address of the signer', examples: ['example@gmail.com'] }),
    embed_url_external_user_id: z
      .string()
      .meta({
        description:
          'User ID for the signer in an external application responsible\nfor authentication when accessing the embed URL.',
        examples: ['1234'],
      })
      .exactOptional(),
    is_in_person: z
      .boolean()
      .meta({
        description:
          'Used in combination with an embed URL for a sender. After the\nsender signs, they are redirected to the next `in_person` signer.',
        examples: [true],
      })
      .exactOptional(),
    login_required: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If set to true, signer will need to login to a Box account\nbefore signing the request. If the signer does not have\nan existing account, they will have an option to create\na free Box account.',
        examples: [true],
      })
      .exactOptional(),
    order: z
      .int()
      .min(0)
      .meta({ description: 'Order of the signer', examples: [2] })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'If set, the signer is required to enter the password before they are able\nto sign a document. This field is write only.',
        examples: ['SecretPassword123'],
        writeOnly: true,
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL that a signer will be redirected\nto after signing a document. Defining this URL\noverrides default or global redirect URL\nsettings for a specific signer.\nIf no declined redirect URL is specified,\nthis URL will be used for decline actions as well.',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    role: z
      .enum(['signer', 'approver', 'final_copy_reader'])
      .default('signer')
      .meta({
        description:
          'Defines the role of the signer in the sign request. A `signer`\nmust sign the document and an `approver` must approve the document. A\n`final_copy_reader` only receives the final signed document and signing\nlog.',
        examples: ['signer'],
      })
      .exactOptional(),
    verification_phone_number: z
      .string()
      .meta({
        description:
          'If set, this phone number is be used to verify the signer\nvia two factor authentication before they are able to sign the document.',
        examples: ['6314578901'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The schema for a Signer in a POST Sign Request request body' })

export type SignRequestCreateSigner = z.infer<typeof SignRequestCreateSignerSchema>

export const SignRequestSignerInputSchema = z
  .intersection(
    SignRequestPrefillTagSchema,
    z.object({
      content_type: z
        .enum([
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
        ])
        .meta({ description: 'Content type of input', examples: ['signature'] })
        .exactOptional(),
      page_index: z
        .int()
        .meta({ description: 'Index of page that the input is on', examples: [4] })
        .exactOptional(),
      type: z
        .enum(['signature', 'date', 'text', 'checkbox'])
        .meta({ description: 'Type of input', examples: ['text'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Input created by a Signer on a Sign Request' })

export type SignRequestSignerInput = z.infer<typeof SignRequestSignerInputSchema>

export const SignRequestSignerSchema = z
  .intersection(
    SignRequestCreateSignerSchema,
    z.object({
      embed_url: z
        .string()
        .meta({
          description: 'URL to direct a signer to for signing',
          examples: ['https://example.com'],
          readOnly: true,
        })
        .exactOptional(),
      has_viewed_document: z
        .boolean()
        .meta({
          description: 'Set to `true` if the signer views the document',
          examples: [true],
          readOnly: true,
        })
        .exactOptional(),
      inputs: z.array(SignRequestSignerInputSchema).meta({ readOnly: true }).exactOptional(),
      signer_decision: z
        .object({
          finalized_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Date and Time that the decision was made',
              examples: ['2021-04-26T08:12:13.982Z'],
            })
            .exactOptional(),
          type: z
            .enum(['signed', 'declined'])
            .meta({ description: 'Type of decision made by the signer', examples: ['signed'] })
            .exactOptional(),
        })
        .meta({ description: 'Final decision made by the signer' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The schema for a Signer in a GET Sign Request request body' })

export type SignRequestSigner = z.infer<typeof SignRequestSignerSchema>

export const SignRequestSchema = z
  .intersection(
    SignRequestBaseSchema,
    z.object({
      auto_expire_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'Uses `days_valid` to calculate the date and time, in GMT, the sign request will expire if unsigned.',
          examples: ['2021-04-26T08:12:13.982Z'],
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Sign request ID', examples: ['12345'] })
        .exactOptional(),
      prepare_url: z
        .string()
        .nullable()
        .meta({
          description:
            'This URL is returned if `is_document_preparation_needed` is\nset to `true` in the request. It is used to prepare the sign request\nvia UI. The sign request is not sent until preparation is complete.',
          examples: ['https://prepareurl.com'],
        })
        .exactOptional(),
      sign_files: z
        .object({
          files: z.array(FileMiniSchema).exactOptional(),
          is_ready_for_download: z
            .boolean()
            .meta({
              description:
                'Indicates whether the `sign_files` documents are processing\nand the PDFs may be out of date. A change to any document\nrequires processing on all `sign_files`. We\nrecommended waiting until processing is finished\n(and this value is true) before downloading the PDFs.',
              examples: [true],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'List of files that will be signed, which are copies of the original\nsource files. A new version of these files are created as signers sign\nand can be downloaded at any point in the signing process.',
        })
        .exactOptional(),
      signature_color: z
        .string()
        .nullable()
        .meta({
          description: 'Force a specific color for the signature (blue, black, or red).',
          examples: ['blue'],
        })
        .exactOptional(),
      signers: z
        .array(SignRequestSignerSchema)
        .meta({ description: 'Array of signers for the sign request' })
        .exactOptional(),
      signing_log: z
        .intersection(
          FileMiniSchema,
          z
            .any()
            .meta({
              description:
                'Reference to a file that holds a log of all signer activity for\nthe request',
            }),
        )
        .exactOptional(),
      source_files: z
        .array(FileMiniSchema)
        .meta({
          description:
            'List of files to create a signing document from. Only the ID and type fields are required for each file. The array will be empty if the `source_files` are deleted.',
        })
        .exactOptional(),
      status: z
        .enum([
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
        ])
        .meta({ description: 'Describes the status of the sign request', examples: ['converting'] })
        .exactOptional(),
      type: z
        .literal('sign-request')
        .meta({ description: 'object type', examples: ['sign-request'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A Sign Request Object' })

export type SignRequest = z.infer<typeof SignRequestSchema>

export const SignRequestCreateRequestSchema = z
  .intersection(
    SignRequestBaseSchema,
    z.object({
      signature_color: z
        .enum(['blue', 'black', 'red'])
        .nullable()
        .meta({
          description: 'Force a specific signature color (blue, black, or red).',
          examples: ['blue'],
        })
        .exactOptional(),
      signers: z
        .array(SignRequestCreateSignerSchema)
        .meta({
          description:
            'Array of signers for the sign request. 35 is the\nmax number of signers permitted.',
        })
        .exactOptional(),
      source_files: z
        .array(FileMiniSchema)
        .meta({
          description:
            'List of files to create a signing document from. This is currently\nlimited to 10 files. Only the ID and type fields are required\nfor each file. The array will be empty if the `source_files`\nare deleted.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A request to create a sign request object' })

export type SignRequestCreateRequest = z.infer<typeof SignRequestCreateRequestSchema>

export const SignRequestsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(SignRequestSchema).exactOptional() }),
  )
  .meta({
    description:
      'A standard representation of a sign request, as returned from any Box Sign\nAPI endpoints by default.',
  })

export type SignRequests = z.infer<typeof SignRequestsSchema>

export const SkillCardSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      })
      .exactOptional(),
    duration: z
      .int()
      .meta({
        description:
          'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
        examples: [1000],
      })
      .exactOptional(),
    entries: z
      .array(
        z
          .object({
            appears: z
              .array(
                z
                  .object({
                    end: z
                      .int()
                      .meta({
                        description:
                          'The time in seconds when an\nentry should stop appearing on a timeline. For\na `skill_card_type` of `transcript` this value\nis ignored.',
                        examples: [20],
                      })
                      .exactOptional(),
                    start: z
                      .int()
                      .meta({
                        description:
                          'The time in seconds when an\nentry should start appearing on a timeline.',
                        examples: [1],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The timestamp for an entry.' }),
              )
              .meta({
                description:
                  'Defines a list of timestamps for an entry. This is\nused with a `skill_card_type` of `transcript` as\nwell as `timeline` to place items on a timeline.\n\nFor a `skill_card_type` of `transcript` there can\nonly be one entry in this list for each item, and\nonly the `start` time is used to place the\ntranscript on the timeline.',
              })
              .exactOptional(),
            image_url: z
              .string()
              .meta({
                description:
                  'The image to show on a for an entry that appears\non a timeline. This image URL is required for any\n`timeline` cards. The image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
                examples: ['https://example.com/image1.jpg'],
              })
              .exactOptional(),
            text: z
              .string()
              .meta({
                description:
                  'The text of the entry. This would be the actual\nkeyword in a `keyword` card, the line of a\ntranscript in a `transcript` card, or the display\nname for an item when using the `timeline` entry.',
                examples: ['keyword1'],
              })
              .exactOptional(),
          })
          .meta({ description: 'An entry in the `entries` attribute of a metadata card' }),
      )
      .meta({
        description:
          'An optional list of entries in the metadata card.\n\nThis field is used with a `skill_card_type` of\n`transcript`, `keyword` or `timeline`.',
      })
      .exactOptional(),
    invocation: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            examples: ['image-recognition-service-123'],
          }),
        type: z
          .literal('skill_invocation')
          .meta({ description: '`skill_invocation`', examples: ['skill_invocation'] }),
      })
      .meta({
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      }),
    skill: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the service that\napplied this metadata.',
            examples: ['image-recognition-service'],
          }),
        type: z.literal('service').meta({ description: '`service`', examples: ['service'] }),
      })
      .meta({ description: 'The service that applied this metadata.' }),
    skill_card_title: z
      .object({
        code: z
          .string()
          .meta({
            description: 'An optional identifier for the title.',
            examples: ['my_transcripts'],
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description: 'The actual title to show in the UI.',
            examples: ['My Transcripts'],
          }),
      })
      .meta({ description: 'The title of the card.' })
      .exactOptional(),
    skill_card_type: z
      .enum(['transcript', 'keyword', 'timeline', 'status'])
      .meta({ description: 'The type of card to add to the file.', examples: ['status'] }),
    status: z
      .object({
        code: z
          .enum(['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure'])
          .meta({
            description:
              'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
            examples: ['success'],
          }),
        message: z
          .string()
          .meta({
            description:
              'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
            examples: ["We're preparing to process your file. Please hold on!"],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Used with a card of type `status` to set the status of the skill. This can be used to show a message to the user while the Skill is processing the data.',
      })
      .exactOptional(),
    type: z.literal('skill_card').meta({ description: '`skill_card`', examples: ['skill_card'] }),
  })
  .meta({ description: 'A generic Box Skill metadata card.' })

export type SkillCard = z.infer<typeof SkillCardSchema>

export const TimelineSkillCardSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      })
      .exactOptional(),
    duration: z
      .int()
      .meta({ description: 'An total duration in seconds of the timeline.', examples: [1000] })
      .exactOptional(),
    entries: z
      .array(
        z
          .object({
            appears: z
              .array(
                z
                  .object({
                    end: z
                      .int()
                      .meta({
                        description:
                          'The time in seconds when an\nentry should stop appearing on a timeline.',
                        examples: [20],
                      })
                      .exactOptional(),
                    start: z
                      .int()
                      .meta({
                        description:
                          'The time in seconds when an\nentry should start appearing on a timeline.',
                        examples: [1],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The timestamp for an entry.' }),
              )
              .meta({
                description:
                  'Defines a list of timestamps for when this item should appear on the\ntimeline.',
              })
              .exactOptional(),
            image_url: z
              .string()
              .meta({
                description:
                  'The image to show on a for an entry that appears\non a timeline. This image URL is required for every entry.\n\nThe image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
                examples: ['https://example.com/image1.jpg'],
              })
              .exactOptional(),
            text: z
              .string()
              .meta({
                description:
                  'The text of the entry. This would be the display\nname for an item being placed on the timeline, for example the name\nof the person who was detected in a video.',
                examples: ['John'],
              })
              .exactOptional(),
          })
          .meta({ description: "An single item that's placed on multiple items on the timeline." }),
      )
      .meta({ description: 'A list of entries on the timeline.' }),
    invocation: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            examples: ['image-recognition-service-123'],
          }),
        type: z
          .literal('skill_invocation')
          .meta({ description: '`skill_invocation`', examples: ['skill_invocation'] }),
      })
      .meta({
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      }),
    skill: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the service that\napplied this metadata.',
            examples: ['image-recognition-service'],
          }),
        type: z.literal('service').meta({ description: '`service`', examples: ['service'] }),
      })
      .meta({ description: 'The service that applied this metadata.' }),
    skill_card_title: z
      .object({
        code: z
          .string()
          .meta({ description: 'An optional identifier for the title.', examples: ['Faces'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'The actual title to show in the UI.', examples: ['Faces'] }),
      })
      .meta({ description: 'The title of the card.' })
      .exactOptional(),
    skill_card_type: z
      .literal('timeline')
      .meta({ description: '`timeline`', examples: ['timeline'] }),
    type: z.literal('skill_card').meta({ description: '`skill_card`', examples: ['skill_card'] }),
  })
  .meta({ description: 'A Box Skill metadata card that places a list of images on a\ntimeline.' })

export type TimelineSkillCard = z.infer<typeof TimelineSkillCardSchema>

export const TranscriptSkillCardSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      })
      .exactOptional(),
    duration: z
      .int()
      .meta({
        description:
          'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
        examples: [1000],
      })
      .exactOptional(),
    entries: z
      .array(
        z
          .object({
            appears: z
              .array(
                z
                  .object({
                    start: z
                      .int()
                      .meta({
                        description:
                          'The time in seconds when an\nentry should start appearing on a timeline.',
                        examples: [1],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The timestamp for an entry.' }),
              )
              .meta({
                description:
                  'Defines when a transcribed bit of text appears. This only includes a\nstart time and no end time.',
              })
              .exactOptional(),
            text: z
              .string()
              .meta({
                description:
                  'The text of the entry. This would be the transcribed text assigned\nto the entry on the timeline.',
                examples: ['Hi, and welcome to this video...'],
              })
              .exactOptional(),
          })
          .meta({ description: 'An entry in the `entries` attribute of a metadata card' }),
      )
      .meta({
        description:
          'An list of entries for the card. This represents the individual entries of\nthe transcription.',
      }),
    invocation: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            examples: ['transciption-service-123'],
          }),
        type: z
          .literal('skill_invocation')
          .meta({ description: '`skill_invocation`', examples: ['skill_invocation'] }),
      })
      .meta({
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      }),
    skill: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the service that\napplied this metadata.',
            examples: ['transciption-service'],
          }),
        type: z.literal('service').meta({ description: '`service`', examples: ['service'] }),
      })
      .meta({ description: 'The service that applied this metadata.' }),
    skill_card_title: z
      .object({
        code: z
          .string()
          .meta({
            description: 'An optional identifier for the title.',
            examples: ['my_transcripts'],
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description: 'The actual title to show in the UI.',
            examples: ['My Transcripts'],
          }),
      })
      .meta({ description: 'The title of the card.' })
      .exactOptional(),
    skill_card_type: z
      .literal('transcript')
      .meta({ description: '`transcript`', examples: ['transcript'] }),
    type: z.literal('skill_card').meta({ description: '`skill_card`', examples: ['skill_card'] }),
  })
  .meta({ description: 'A Box Skill metadata card that adds a transcript to a file.' })

export type TranscriptSkillCard = z.infer<typeof TranscriptSkillCardSchema>

export const StatusSkillCardSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      })
      .exactOptional(),
    invocation: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            examples: ['image-recognition-service-123'],
          }),
        type: z
          .literal('skill_invocation')
          .meta({ description: '`skill_invocation`', examples: ['skill_invocation'] }),
      })
      .meta({
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      }),
    skill: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the service that\napplied this metadata.',
            examples: ['image-recognition-service'],
          }),
        type: z.literal('service').meta({ description: '`service`', examples: ['service'] }),
      })
      .meta({ description: 'The service that applied this metadata.' }),
    skill_card_title: z
      .object({
        code: z
          .string()
          .meta({ description: 'An optional identifier for the title.', examples: ['status'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'The actual title to show in the UI.', examples: ['Status'] }),
      })
      .meta({ description: 'The title of the card.' })
      .exactOptional(),
    skill_card_type: z.literal('status').meta({ description: '`status`', examples: ['status'] }),
    status: z
      .object({
        code: z
          .enum(['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure'])
          .meta({
            description:
              'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
            examples: ['success'],
          }),
        message: z
          .string()
          .meta({
            description:
              'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
            examples: ["We're preparing to process your file. Please hold on!"],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Sets the status of the skill. This can be used to show a message to the user while the Skill is processing the data, or if it was not able to process the file.',
      }),
    type: z.literal('skill_card').meta({ description: '`skill_card`', examples: ['skill_card'] }),
  })
  .meta({
    description: 'A Box Skill metadata card that puts a status message in the metadata sidebar.',
  })

export type StatusSkillCard = z.infer<typeof StatusSkillCardSchema>

export const SkillCardsMetadataSchema = z
  .object({
    $canEdit: z
      .boolean()
      .meta({ description: 'Whether the user can edit this metadata', examples: [true] })
      .exactOptional(),
    $id: z
      .uuid()
      .max(36)
      .meta({
        description: 'A UUID to identify the metadata object',
        examples: ['01234500-12f1-1234-aa12-b1d234cb567e'],
      })
      .exactOptional(),
    $parent: z
      .string()
      .meta({ description: 'An ID for the parent folder', examples: ['folder_59449484661,'] })
      .exactOptional(),
    $scope: z
      .string()
      .meta({
        description: 'An ID for the scope in which this template\nhas been applied',
        examples: ['enterprise_27335'],
      })
      .exactOptional(),
    $template: z
      .string()
      .meta({ description: 'The name of the template', examples: ['properties'] })
      .exactOptional(),
    $type: z
      .string()
      .meta({
        description:
          'A unique identifier for the "type" of this instance. This is an internal\nsystem property and should not be used by a client application.',
        examples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'],
      })
      .exactOptional(),
    $typeVersion: z
      .int()
      .meta({
        description:
          'The last-known version of the template of the object. This is an internal\nsystem property and should not be used by a client application.',
        examples: [2],
      })
      .exactOptional(),
    $version: z
      .int()
      .meta({
        description:
          'The version of the metadata object. Starts at 0 and increases every time\na user-defined property is modified.',
        examples: [1],
      })
      .exactOptional(),
    cards: z
      .array(
        z.xor([
          SkillCardSchema,
          KeywordSkillCardSchema,
          TimelineSkillCardSchema,
          TranscriptSkillCardSchema,
          StatusSkillCardSchema,
        ]),
      )
      .meta({ description: 'A list of Box Skill cards that have been applied to this file.' })
      .exactOptional(),
  })
  .meta({ description: 'The metadata assigned to a using for Box skills.' })

export type SkillCardsMetadata = z.infer<typeof SkillCardsMetadataSchema>

export const SkillInvocationSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this invocation was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    enterprise: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({
                description: 'The unique identifier for this enterprise.',
                examples: ['11446498'],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the enterprise', examples: ['Acme Inc.'] })
              .exactOptional(),
            type: z
              .literal('enterprise')
              .meta({ description: '`enterprise`', examples: ['enterprise'] })
              .exactOptional(),
          })
          .meta({ description: 'A representation of a Box enterprise' }),
        z.any().meta({ description: 'The enterprise that this invocation was triggered for' }),
      )
      .exactOptional(),
    event: z
      .intersection(
        EventSchema,
        z.any().meta({ description: 'The event that triggered this invocation' }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the invocation request.',
        examples: ['fd1d2e53-35f5-41fb-9c25-4ba326daf2f9_341016304'],
      })
      .exactOptional(),
    skill: z
      .intersection(
        z
          .object({
            api_key: z
              .string()
              .meta({
                description: 'The client ID of the application',
                examples: ['hxel2s12wd2h9r8ne103c4gjbqefofih'],
              })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'The unique identifier for this skill', examples: ['11446498'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the skill', examples: ['Hello World Skill'] })
              .exactOptional(),
            type: z
              .literal('skill')
              .meta({ description: '`skill`', examples: ['skill'] })
              .exactOptional(),
          })
          .meta({ description: 'An object representing a skill' }),
        z.any().meta({ description: 'The skill that triggered this invocation' }),
      )
      .exactOptional(),
    source: z
      .intersection(
        z.xor([FileSchema, FolderSchema]),
        z.any().meta({ description: 'The item that caused the invocation to trigger' }),
      )
      .exactOptional(),
    status: z
      .object({
        additional_info: z
          .string()
          .meta({ description: 'Additional status information.', examples: ['Example'] })
          .exactOptional(),
        error_code: z
          .string()
          .meta({ description: 'Error code information, if error occurred.', examples: ['400'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'Status information', examples: ['Example'] })
          .exactOptional(),
        state: z
          .enum(['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure'])
          .meta({
            description:
              'The state of this event.\n\n* `invoked` - Triggered the skill with event details to start\n  applying skill on the file.\n* `processing` - Currently processing.\n* `success` - Completed processing with a success.\n* `transient_failure` - Encountered an issue which can be\n  retried.\n* `permanent_failure` -  Encountered a permanent issue and\n  retry would not help.',
            examples: ['invoked'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The details status of this event.' })
      .exactOptional(),
    token: z
      .object({
        read: z
          .object({
            access_token: z
              .string()
              .meta({
                description: 'The requested access token.',
                examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
              })
              .exactOptional(),
            expires_in: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description: 'The time in seconds in seconds by which this token will expire.',
                examples: [3600],
              })
              .exactOptional(),
            restricted_to: z
              .string()
              .meta({
                description:
                  'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                examples: [
                  '[{"scope":"gcm"}, {"scope":"item_upload","object_id":933941692081,"object_type":"file"}, {"scope":"manage_skill_invocations"}]',
                ],
              })
              .exactOptional(),
            token_type: z
              .literal('bearer')
              .meta({ description: 'The type of access token returned.', examples: ['bearer'] })
              .exactOptional(),
          })
          .meta({ description: 'The basics of an access token' })
          .exactOptional(),
        write: z
          .object({
            access_token: z
              .string()
              .meta({
                description: 'The requested access token.',
                examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
              })
              .exactOptional(),
            expires_in: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description: 'The time in seconds in seconds by which this token will expire.',
                examples: [3600],
              })
              .exactOptional(),
            restricted_to: z
              .string()
              .meta({
                description:
                  'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                examples: [
                  '[{"scope":"gcm"}, {"scope":"item_upload","object_id":933941692081,"object_type":"file"}, {"scope":"manage_skill_invocations"}]',
                ],
              })
              .exactOptional(),
            token_type: z
              .literal('bearer')
              .meta({ description: 'The type of access token returned.', examples: ['bearer'] })
              .exactOptional(),
          })
          .meta({ description: 'The basics of an access token' })
          .exactOptional(),
      })
      .meta({ description: 'The read-only and read-write access tokens for this item' })
      .exactOptional(),
    trigger: z
      .string()
      .meta({ description: 'Action that triggered the invocation', examples: ['FILE_CONTENT'] })
      .exactOptional(),
    type: z
      .literal('skill_invocation')
      .meta({ description: '`skill_invocation`', examples: ['skill_invocation'] })
      .exactOptional(),
  })
  .meta({ description: "The payload of a Box skill as sent to a skill's\n`invocation_url`." })

export type SkillInvocation = z.infer<typeof SkillInvocationSchema>

export const StoragePolicyMiniSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this storage policy',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('storage_policy')
      .meta({ description: '`storage_policy`', examples: ['storage_policy'] })
      .exactOptional(),
  })
  .meta({ description: 'A mini description of a Storage Policy object' })

export type StoragePolicyMini = z.infer<typeof StoragePolicyMiniSchema>

export const StoragePolicySchema = z
  .intersection(
    StoragePolicyMiniSchema,
    z.object({
      name: z
        .string()
        .meta({ description: 'A descriptive name of the region', examples: ['Montreal / Dublin'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The Storage Policy object describes the storage zone.' })

export type StoragePolicy = z.infer<typeof StoragePolicySchema>

export const StoragePoliciesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(StoragePolicySchema).exactOptional() }),
  )
  .meta({ description: 'A list of storage policies.' })

export type StoragePolicies = z.infer<typeof StoragePoliciesSchema>

export const StoragePolicyAssignmentSchema = z
  .object({
    assigned_to: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({
                description: 'The unique identifier for this object',
                examples: ['11446498'],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'The type for this object', examples: ['file'] })
              .exactOptional(),
          })
          .meta({ description: 'The bare basic reference for an object' }),
        z.any().meta({ description: 'The enterprise or use the policy is assigned to' }),
      )
      .exactOptional(),
    storage_policy: z
      .intersection(
        StoragePolicyMiniSchema,
        z.any().meta({ description: 'The assigned storage policy' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The assignment of a storage policy to a user or enterprise' })

export type StoragePolicyAssignment = z.infer<typeof StoragePolicyAssignmentSchema>

export const StoragePolicyAssignmentsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(StoragePolicyAssignmentSchema).exactOptional() }),
  )
  .meta({ description: 'A list of storage policy assignments.' })

export type StoragePolicyAssignments = z.infer<typeof StoragePolicyAssignmentsSchema>

export const TaskAssignmentSchema = z
  .object({
    assigned_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date at which this task was assigned to the user.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    assigned_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who assigned this task.' }),
      )
      .exactOptional(),
    assigned_to: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user that the task has been assigned to.' }),
      )
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date at which this task assignment was\ncompleted. This will be `null` if the task is not completed yet.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this task assignment',
        examples: ['11446498'],
      })
      .exactOptional(),
    item: z
      .intersection(
        FileMiniSchema,
        z.any().meta({ description: 'The file that the task has been assigned to.' }),
      )
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A message that will is included with the task\nassignment. This is visible to the assigned user in the web and mobile\nUI.',
        examples: ['Please review'],
      })
      .exactOptional(),
    reminded_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date at which the assigned user was reminded of this task\nassignment.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    resolution_state: z
      .enum(['completed', 'incomplete', 'approved', 'rejected'])
      .meta({
        description:
          'The current state of the assignment. The available states depend on\nthe `action` value of the task object.',
        examples: ['incomplete'],
      })
      .exactOptional(),
    type: z
      .literal('task_assignment')
      .meta({ description: '`task_assignment`', examples: ['task_assignment'] })
      .exactOptional(),
  })
  .meta({
    description: 'A task assignment defines which task is assigned to which user to complete.',
  })

export type TaskAssignment = z.infer<typeof TaskAssignmentSchema>

export const TaskAssignmentsSchema = z
  .object({
    entries: z.array(TaskAssignmentSchema).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of items in this collection.', examples: [100] })
      .exactOptional(),
  })
  .meta({ description: 'A list of task assignments' })

export type TaskAssignments = z.infer<typeof TaskAssignmentsSchema>

export const TaskSchema = z
  .object({
    action: z
      .enum(['review', 'complete'])
      .meta({
        description: 'The type of task the task assignee will be prompted to\nperform.',
        examples: ['review'],
      })
      .exactOptional(),
    completion_rule: z
      .enum(['all_assignees', 'any_assignee'])
      .meta({
        description:
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
        examples: ['all_assignees'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the task object was created',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_by: z
      .intersection(UserMiniSchema, z.any().meta({ description: 'The user who created the task' }))
      .exactOptional(),
    due_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the task is due', examples: ['2012-12-12T10:53:43-08:00'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this task', examples: ['11446498'] })
      .exactOptional(),
    is_completed: z
      .boolean()
      .meta({ description: 'Whether the task has been completed', examples: [true] })
      .exactOptional(),
    item: z
      .intersection(
        FileMiniSchema,
        z.any().meta({ description: 'The file associated with the task' }),
      )
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A message that will be included with the task',
        examples: ['Legal review'],
      })
      .exactOptional(),
    task_assignment_collection: z
      .intersection(
        TaskAssignmentsSchema,
        z
          .any()
          .meta({
            description: 'A collection of task assignment objects\nassociated with the task',
          }),
      )
      .exactOptional(),
    type: z
      .literal('task')
      .meta({ description: '`task`', examples: ['task'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
  })

export type Task = z.infer<typeof TaskSchema>

export const TasksSchema = z
  .object({
    entries: z.array(TaskSchema).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.',
        examples: [5000],
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of tasks' })

export type Tasks = z.infer<typeof TasksSchema>

export const TermsOfServiceSchema = z
  .intersection(
    TermsOfServiceBaseSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the legal item was created',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      enterprise: z
        .intersection(
          z
            .object({
              id: z
                .string()
                .meta({
                  description: 'The unique identifier for this enterprise.',
                  examples: ['11446498'],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the enterprise', examples: ['Acme Inc.'] })
                .exactOptional(),
              type: z
                .literal('enterprise')
                .meta({ description: '`enterprise`', examples: ['enterprise'] })
                .exactOptional(),
            })
            .meta({ description: 'A representation of a Box enterprise' }),
          z.any().meta({ description: 'The enterprise these terms apply to' }),
        )
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the legal item was modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      status: z
        .enum(['enabled', 'disabled'])
        .meta({ description: 'Whether these terms are enabled or not', examples: ['enabled'] })
        .exactOptional(),
      text: z
        .string()
        .meta({
          description:
            'The text for your terms and conditions. This text could be\nempty if the `status` is set to `disabled`.',
          examples: ['By using this service, you agree to ...'],
        })
        .exactOptional(),
      tos_type: z
        .enum(['managed', 'external'])
        .meta({
          description: 'Whether to apply these terms to managed users or external users',
          examples: ['managed'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  })

export type TermsOfService = z.infer<typeof TermsOfServiceSchema>

export const TermsOfServiceUserStatusSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the legal item was created',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this terms of service user status',
        examples: ['11446498'],
      })
      .exactOptional(),
    is_accepted: z
      .boolean()
      .meta({ description: 'If the user has accepted the terms of services', examples: [true] })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the legal item was modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    tos: z
      .intersection(TermsOfServiceBaseSchema, z.any().meta({ description: 'The terms of service' }))
      .exactOptional(),
    type: z
      .literal('terms_of_service_user_status')
      .meta({
        description: '`terms_of_service_user_status`',
        examples: ['terms_of_service_user_status'],
      })
      .exactOptional(),
    user: z.intersection(UserMiniSchema, z.any().meta({ description: 'The user' })).exactOptional(),
  })
  .meta({ description: 'The association between a Terms of Service and a user' })

export type TermsOfServiceUserStatus = z.infer<typeof TermsOfServiceUserStatusSchema>

export const TermsOfServiceUserStatusesSchema = z
  .object({
    entries: z.array(TermsOfServiceUserStatusSchema).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of objects.', examples: [2] })
      .exactOptional(),
  })
  .meta({ description: 'A list of terms of service user statuses' })

export type TermsOfServiceUserStatuses = z.infer<typeof TermsOfServiceUserStatusesSchema>

export const TermsOfServicesSchema = z
  .object({
    entries: z.array(TermsOfServiceSchema).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of objects.', examples: [2] })
      .exactOptional(),
  })
  .meta({ description: 'A list of terms of services' })

export type TermsOfServices = z.infer<typeof TermsOfServicesSchema>

export const TrackingCodeSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the tracking code, which must be preconfigured in\nthe Admin Console',
        examples: ['department'],
      })
      .exactOptional(),
    type: z
      .literal('tracking_code')
      .meta({ description: '`tracking_code`', examples: ['tracking_code'] })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the tracking code', examples: ['Sales'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
  })

export type TrackingCode = z.infer<typeof TrackingCodeSchema>

export const TrashFileSchema = z
  .object({
    content_created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    content_modified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was created on Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    created_by: z
      .intersection(UserMiniSchema, z.any().meta({ description: 'The user who created this file' }))
      .exactOptional(),
    description: z
      .string()
      .max(256)
      .meta({
        description: 'The optional description of this file',
        examples: ['Contract for Q1 renewal'],
      }),
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        examples: ['1'],
      })
      .exactOptional(),
    file_version: z
      .intersection(
        FileVersionMiniSchema,
        z.any().meta({ description: 'The information about the current version of the file.' }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
        examples: ['123456789'],
      }),
    item_status: z
      .enum(['active', 'trashed', 'deleted'])
      .meta({
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['trashed'],
      }),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was last updated on Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    modified_by: z.intersection(
      z.intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who last modified this file' }),
      ),
      z.any(),
    ),
    name: z
      .string()
      .meta({ description: 'The name of the file', examples: ['Contract.pdf'] })
      .exactOptional(),
    owned_by: z.intersection(
      z.intersection(UserMiniSchema, z.any().meta({ description: 'The user who owns this file' })),
      z.any(),
    ),
    parent: z
      .intersection(
        FolderMiniSchema,
        z.any().meta({ description: 'The folder that this file is located within.' }),
      )
      .nullable()
      .exactOptional(),
    path_collection: z.intersection(
      z.intersection(
        z
          .object({
            entries: z
              .array(
                z
                  .object({
                    etag: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'This field is null for the Trash folder',
                        examples: [null],
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description: 'The unique identifier that represent a folder.',
                        examples: ['123456789'],
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'The name of the Trash folder.', examples: ['Trash'] })
                      .exactOptional(),
                    sequence_id: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'This field is null for the Trash folder',
                        examples: [null],
                      })
                      .exactOptional(),
                    type: z
                      .literal('folder')
                      .meta({ description: '`folder`', examples: ['folder'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'The parent folder for this item' }),
              )
              .meta({ description: "Array of folders for this item's path collection" }),
            total_count: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of folders in this list.', examples: [1] }),
          })
          .meta({ description: 'A list of parent folders for an item in the trash.' }),
        z
          .any()
          .meta({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
      ),
      z.any(),
    ),
    purged_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time at which this file is expected to be purged\nfrom the trash.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    sequence_id: z.intersection(
      z
        .string()
        .meta({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          examples: ['3'],
        }),
      z.any(),
    ),
    sha1: z
      .string()
      .meta({
        description:
          'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
        examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
      }),
    shared_link: z
      .string()
      .nullable()
      .meta({
        description:
          'The shared link for this file. This will\nbe `null` if a file has been trashed, since the link will no longer\nbe active.',
        examples: [null],
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
        examples: [629644],
      }),
    trashed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time at which this file was put in the trash.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    type: z.literal('file').meta({ description: '`file`', examples: ['file'] }),
  })
  .meta({ description: 'Represents a trashed file.' })

export type TrashFile = z.infer<typeof TrashFileSchema>

export const TrashFileRestoredSchema = z
  .object({
    content_created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    content_modified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was created on Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    created_by: z
      .intersection(UserMiniSchema, z.any().meta({ description: 'The user who created this file' }))
      .exactOptional(),
    description: z
      .string()
      .max(256)
      .meta({
        description: 'The optional description of this file',
        examples: ['Contract for Q1 renewal'],
      }),
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        examples: ['1'],
      })
      .exactOptional(),
    file_version: z
      .intersection(
        FileVersionMiniSchema,
        z.any().meta({ description: 'The information about the current version of the file.' }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
        examples: ['123456789'],
      }),
    item_status: z
      .enum(['active', 'trashed', 'deleted'])
      .meta({
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['active'],
      }),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was last updated on Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    modified_by: z.intersection(
      z.intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who last modified this file' }),
      ),
      z.any(),
    ),
    name: z
      .string()
      .meta({ description: 'The name of the file', examples: ['Contract.pdf'] })
      .exactOptional(),
    owned_by: z.intersection(
      z.intersection(UserMiniSchema, z.any().meta({ description: 'The user who owns this file' })),
      z.any(),
    ),
    parent: z
      .intersection(
        FolderMiniSchema,
        z.any().meta({ description: 'The folder that this file is located within.' }),
      )
      .nullable()
      .exactOptional(),
    path_collection: z.intersection(
      z.intersection(
        z
          .object({
            entries: z
              .array(FolderMiniSchema)
              .meta({ description: 'The parent folders for this item' }),
            total_count: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of folders in this list.', examples: [1] }),
          })
          .meta({ description: 'A list of parent folders for an item.' }),
        z
          .any()
          .meta({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
      ),
      z.any(),
    ),
    purged_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The time at which this file is expected to be purged\nfrom the trash  - becomes `null` after restore.',
        examples: [null],
      })
      .exactOptional(),
    sequence_id: z.intersection(
      z
        .string()
        .meta({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          examples: ['3'],
        }),
      z.any(),
    ),
    sha1: z
      .string()
      .meta({
        description:
          'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
        examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
      }),
    shared_link: z
      .string()
      .nullable()
      .meta({
        description:
          'The shared link for this file. This will\nbe `null` if a file had been trashed, even though the original shared\nlink does become active again.',
        examples: [null],
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
        examples: [629644],
      }),
    trashed_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The time at which this file was put in the\ntrash - becomes `null` after restore.',
        examples: [null],
      })
      .exactOptional(),
    type: z.literal('file').meta({ description: '`file`', examples: ['file'] }),
  })
  .meta({ description: 'Represents a file restored from the trash.' })

export type TrashFileRestored = z.infer<typeof TrashFileRestoredSchema>

export const TrashFolderSchema = z
  .object({
    content_created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time at which this folder was originally\ncreated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    content_modified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time at which this folder was last updated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_by: z.intersection(
      z.intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who created this folder' }),
      ),
      z.any(),
    ),
    description: z.intersection(
      z
        .string()
        .max(256)
        .meta({
          description: 'The optional description of this folder',
          examples: ['Legal contracts for the new ACME deal'],
        }),
      z.any(),
    ),
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        examples: ['1'],
      })
      .exactOptional(),
    folder_upload_email: z
      .string()
      .nullable()
      .meta({
        description:
          'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, since the upload will no longer\nwork.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
        examples: ['123456789'],
      }),
    item_status: z
      .enum(['active', 'trashed', 'deleted'])
      .meta({
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['trashed'],
      }),
    modified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_by: z.intersection(
      z.intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who last modified this folder.' }),
      ),
      z.any(),
    ),
    name: z.string().meta({ description: 'The name of the folder.', examples: ['Contracts'] }),
    owned_by: z.intersection(
      z.intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who owns this folder.' }),
      ),
      z.any(),
    ),
    parent: z
      .intersection(
        FolderMiniSchema,
        z
          .any()
          .meta({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          }),
      )
      .nullable()
      .exactOptional(),
    path_collection: z.intersection(
      z.intersection(
        z
          .object({
            entries: z
              .array(
                z
                  .object({
                    etag: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'This field is null for the Trash folder',
                        examples: [null],
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description: 'The unique identifier that represent a folder.',
                        examples: ['123456789'],
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'The name of the Trash folder.', examples: ['Trash'] })
                      .exactOptional(),
                    sequence_id: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'This field is null for the Trash folder',
                        examples: [null],
                      })
                      .exactOptional(),
                    type: z
                      .literal('folder')
                      .meta({ description: '`folder`', examples: ['folder'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'The parent folder for this item' }),
              )
              .meta({ description: "Array of folders for this item's path collection" }),
            total_count: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of folders in this list.', examples: [1] }),
          })
          .meta({ description: 'A list of parent folders for an item in the trash.' }),
        z
          .any()
          .meta({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
      ),
      z.any(),
    ),
    purged_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time at which this folder is expected to be purged\nfrom the trash.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    sequence_id: z
      .intersection(
        z
          .string()
          .meta({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            examples: ['3'],
          }),
        z.any(),
      )
      .exactOptional(),
    shared_link: z
      .string()
      .nullable()
      .meta({
        description:
          'The shared link for this folder. This will\nbe `null` if a folder has been trashed, since the link will no longer\nbe active.',
        examples: [null],
      })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        examples: [629644],
      }),
    trashed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time at which this folder was put in the trash.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    type: z.literal('folder').meta({ description: '`folder`', examples: ['folder'] }),
  })
  .meta({ description: 'Represents a trashed folder.' })

export type TrashFolder = z.infer<typeof TrashFolderSchema>

export const TrashFolderRestoredSchema = z
  .object({
    content_created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time at which this folder was originally\ncreated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    content_modified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time at which this folder was last updated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        z.intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created this folder' }),
        ),
        z.any(),
      )
      .exactOptional(),
    description: z
      .intersection(
        z
          .string()
          .max(256)
          .meta({
            description: 'The optional description of this folder',
            examples: ['Legal contracts for the new ACME deal'],
          }),
        z.any(),
      )
      .exactOptional(),
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        examples: ['1'],
      })
      .exactOptional(),
    folder_upload_email: z
      .string()
      .nullable()
      .meta({
        description:
          'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, even though the original upload\nemail does become active again.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
        examples: ['123456789'],
      })
      .exactOptional(),
    item_status: z
      .enum(['active', 'trashed', 'deleted'])
      .meta({
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['active'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_by: z
      .intersection(
        z.intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who last modified this folder.' }),
        ),
        z.any(),
      )
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the folder.', examples: ['Contracts'] })
      .exactOptional(),
    owned_by: z
      .intersection(
        z.intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who owns this folder.' }),
        ),
        z.any(),
      )
      .exactOptional(),
    parent: z
      .intersection(
        FolderMiniSchema,
        z
          .any()
          .meta({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          }),
      )
      .nullable()
      .exactOptional(),
    path_collection: z
      .intersection(
        z.intersection(
          z
            .object({
              entries: z
                .array(FolderMiniSchema)
                .meta({ description: 'The parent folders for this item' }),
              total_count: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The number of folders in this list.', examples: [1] }),
            })
            .meta({ description: 'A list of parent folders for an item.' }),
          z
            .any()
            .meta({
              description:
                'The tree of folders that this file is contained in,\nstarting at the root.',
            }),
        ),
        z.any(),
      )
      .exactOptional(),
    purged_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The time at which this folder is expected to be purged\nfrom the trash  - becomes `null` after restore.',
        examples: [null],
      })
      .exactOptional(),
    sequence_id: z
      .intersection(
        z
          .string()
          .meta({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            examples: ['3'],
          }),
        z.any(),
      )
      .exactOptional(),
    shared_link: z
      .string()
      .nullable()
      .meta({
        description:
          'The shared link for this file. This will\nbe `null` if a folder had been trashed, even though the original shared\nlink does become active again.',
        examples: [null],
      })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        examples: [629644],
      })
      .exactOptional(),
    trashed_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The time at which this folder was put in the\ntrash - becomes `null` after restore.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('folder')
      .meta({ description: '`folder`', examples: ['folder'] })
      .exactOptional(),
  })
  .meta({ description: 'Represents a folder restored from the trash.' })

export type TrashFolderRestored = z.infer<typeof TrashFolderRestoredSchema>

export const TrashWebLinkSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this file was created on Box’s servers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who created this web link' }),
      )
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
        examples: ['Example page'],
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
        examples: ['1'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this web link', examples: ['11446498'] })
      .exactOptional(),
    item_status: z
      .enum(['active', 'trashed', 'deleted'])
      .meta({
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
        examples: ['trashed'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this file was last updated on the Box\nservers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who last modified this web link' }),
      )
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the web link', examples: ['My Bookmark'] })
      .exactOptional(),
    owned_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who owns this web link' }),
      )
      .exactOptional(),
    parent: z
      .intersection(
        FolderMiniSchema,
        z.any().meta({ description: 'The parent object the web link belongs to' }),
      )
      .exactOptional(),
    path_collection: z
      .intersection(
        z.intersection(
          z
            .object({
              entries: z
                .array(
                  z
                    .object({
                      etag: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'This field is null for the Trash folder',
                          examples: [null],
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'The unique identifier that represent a folder.',
                          examples: ['123456789'],
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'The name of the Trash folder.', examples: ['Trash'] })
                        .exactOptional(),
                      sequence_id: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'This field is null for the Trash folder',
                          examples: [null],
                        })
                        .exactOptional(),
                      type: z
                        .literal('folder')
                        .meta({ description: '`folder`', examples: ['folder'] })
                        .exactOptional(),
                    })
                    .meta({ description: 'The parent folder for this item' }),
                )
                .meta({ description: "Array of folders for this item's path collection" }),
              total_count: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The number of folders in this list.', examples: [1] }),
            })
            .meta({ description: 'A list of parent folders for an item in the trash.' }),
          z
            .any()
            .meta({
              description:
                'The tree of folders that this web link is contained in,\nstarting at the root.',
            }),
        ),
        z.any(),
      )
      .exactOptional(),
    purged_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When this file will be permanently deleted.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    sequence_id: z
      .intersection(
        z
          .string()
          .meta({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            examples: ['3'],
          }),
        z.any(),
      )
      .exactOptional(),
    shared_link: z
      .string()
      .nullable()
      .meta({
        description:
          'The shared link for this bookmark. This will\nbe `null` if a bookmark has been trashed, since the link will no longer\nbe active.',
        examples: [null],
      })
      .exactOptional(),
    trashed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When this file was last moved to the trash.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    type: z
      .literal('web_link')
      .meta({ description: '`web_link`', examples: ['web_link'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL this web link points to',
        examples: ['https://www.example.com/example/1234'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a trashed web link.' })

export type TrashWebLink = z.infer<typeof TrashWebLinkSchema>

export const TrashWebLinkRestoredSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this file was created on Box’s servers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who created this web link' }),
      )
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
        examples: ['Example page'],
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
        examples: ['1'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this web link', examples: ['11446498'] })
      .exactOptional(),
    item_status: z
      .enum(['active', 'trashed', 'deleted'])
      .meta({
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
        examples: ['trashed'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this file was last updated on the Box\nservers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who last modified this web link' }),
      )
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the web link', examples: ['My Bookmark'] })
      .exactOptional(),
    owned_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who owns this web link' }),
      )
      .exactOptional(),
    parent: z
      .intersection(
        FolderMiniSchema,
        z.any().meta({ description: 'The parent object the web link belongs to' }),
      )
      .exactOptional(),
    path_collection: z.intersection(
      z.intersection(
        z
          .object({
            entries: z
              .array(FolderMiniSchema)
              .meta({ description: 'The parent folders for this item' }),
            total_count: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of folders in this list.', examples: [1] }),
          })
          .meta({ description: 'A list of parent folders for an item.' }),
        z
          .any()
          .meta({
            description:
              'The tree of folders that this web link is contained in,\nstarting at the root.',
          }),
      ),
      z.any(),
    ),
    purged_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The time at which this bookmark will be permanently\ndeleted - becomes `null` after restore.',
        examples: [null],
      })
      .exactOptional(),
    sequence_id: z.intersection(
      z
        .string()
        .meta({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          examples: ['3'],
        }),
      z.any(),
    ),
    shared_link: z
      .string()
      .nullable()
      .meta({
        description:
          'The shared link for this bookmark. This will\nbe `null` if a bookmark had been trashed, even though the original shared\nlink does become active again.',
        examples: [null],
      })
      .exactOptional(),
    trashed_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The time at which this bookmark was put in the\ntrash - becomes `null` after restore.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('web_link')
      .meta({ description: '`web_link`', examples: ['web_link'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL this web link points to',
        examples: ['https://www.example.com/example/1234'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a web link restored from the trash.' })

export type TrashWebLinkRestored = z.infer<typeof TrashWebLinkRestoredSchema>

export const UploadPartMiniSchema = z
  .object({
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
        examples: [16777216],
      })
      .exactOptional(),
    part_id: z
      .string()
      .meta({ description: 'The unique ID of the chunk.', examples: ['6F2D3486'] })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the chunk in bytes.', examples: [3222784] })
      .exactOptional(),
  })
  .meta({ description: 'The basic representation of an upload\nsession chunk.' })

export type UploadPartMini = z.infer<typeof UploadPartMiniSchema>

export const UploadPartSchema = z
  .intersection(
    UploadPartMiniSchema,
    z.object({
      sha1: z
        .string()
        .meta({
          description: 'The SHA1 hash of the chunk.',
          examples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The representation of an upload\nsession chunk.' })

export type UploadPart = z.infer<typeof UploadPartSchema>

export const UploadPartsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination' }),
    z.object({ entries: z.array(UploadPartSchema).exactOptional() }),
  )
  .meta({ description: 'A list of uploaded chunks for an upload\nsession.' })

export type UploadParts = z.infer<typeof UploadPartsSchema>

export const UploadSessionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this session',
        examples: ['F971964745A5CD0C001BBE4E58196BFD'],
      })
      .exactOptional(),
    num_parts_processed: z
      .int32()
      .meta({
        description:
          'The number of parts that have been uploaded and processed\nby the server. This starts at `0`.\n\nWhen committing a file files, inspecting this property can\nprovide insight if all parts have been uploaded correctly.',
        examples: [455],
      })
      .exactOptional(),
    part_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The  size in bytes that must be used for all parts of of the\nupload.\n\nOnly the last part is allowed to be of a smaller size.',
        examples: [1024],
      })
      .exactOptional(),
    session_endpoints: z
      .intersection(
        z
          .object({
            abort: z
              .string()
              .meta({
                description: 'The URL for used to abort the session.',
                examples: [
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                ],
              })
              .exactOptional(),
            commit: z
              .string()
              .meta({
                description: 'The URL used to commit the file',
                examples: [
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/commit',
                ],
              })
              .exactOptional(),
            list_parts: z
              .string()
              .meta({
                description: 'The URL users to list all parts.',
                examples: [
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/parts',
                ],
              })
              .exactOptional(),
            log_event: z
              .string()
              .meta({
                description: 'The URL used to get the upload log from.',
                examples: [
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/log',
                ],
              })
              .exactOptional(),
            status: z
              .string()
              .meta({
                description: 'The URL used to get the status of the upload.',
                examples: [
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                ],
              })
              .exactOptional(),
            upload_part: z
              .string()
              .meta({
                description: 'The URL to upload parts to',
                examples: [
                  'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                ],
              })
              .exactOptional(),
          })
          .meta({ description: 'A list of endpoints for a chunked upload session.' }),
        z.any().meta({ description: 'A list of endpoints for this session.' }),
      )
      .exactOptional(),
    session_expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this session expires.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    total_parts: z
      .int32()
      .meta({
        description:
          'The total number of parts expected in this upload session,\nas determined by the file size and part size.',
        examples: [1000],
      })
      .exactOptional(),
    type: z
      .literal('upload_session')
      .meta({ description: '`upload_session`', examples: ['upload_session'] })
      .exactOptional(),
  })
  .meta({ description: 'An upload session for chunk uploading a file.' })

export type UploadSession = z.infer<typeof UploadSessionSchema>

export const UploadUrlSchema = z
  .object({
    upload_token: z
      .string()
      .meta({
        description: 'An optional access token to use to upload the file',
        examples: ['Pc3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQP'],
      })
      .exactOptional(),
    upload_url: z
      .string()
      .meta({
        description: 'A URL for an upload session that can be used to upload\nthe file.',
        examples: ['https://upload-las.app.box.com/api/2.0/files/content?upload_session_id=1234'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The details for the upload session for the file.' })

export type UploadUrl = z.infer<typeof UploadUrlSchema>

export const UploadedPartSchema = z
  .object({ part: UploadPartSchema.exactOptional() })
  .meta({
    description:
      'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
  })

export type UploadedPart = z.infer<typeof UploadedPartSchema>

export const UserFullSchema = z
  .intersection(
    UserSchema,
    z.object({
      can_see_managed_users: z
        .boolean()
        .meta({
          description: 'Whether the user can see other enterprise users in their contact list',
          examples: [true],
        })
        .exactOptional(),
      enterprise: z
        .intersection(
          z
            .object({
              id: z
                .string()
                .meta({
                  description: 'The unique identifier for this enterprise.',
                  examples: ['11446498'],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the enterprise', examples: ['Acme Inc.'] })
                .exactOptional(),
              type: z
                .literal('enterprise')
                .meta({ description: '`enterprise`', examples: ['enterprise'] })
                .exactOptional(),
            })
            .meta({ description: 'A representation of a Box enterprise' }),
          z.any().meta({ description: 'Representation of the user’s enterprise' }),
        )
        .exactOptional(),
      external_app_user_id: z
        .string()
        .meta({
          description:
            'An external identifier for an app user, which can be used to look up\nthe user. This can be used to tie user IDs from external identity\nproviders to Box users.',
          examples: ['my-user-1234'],
        })
        .exactOptional(),
      hostname: z
        .string()
        .meta({
          description:
            'The root (protocol, subdomain, domain) of any links that need to be\ngenerated for the user',
          examples: ['https://example.app.box.com/'],
        })
        .exactOptional(),
      is_exempt_from_device_limits: z
        .boolean()
        .meta({
          description: 'Whether to exempt the user from Enterprise device limits',
          examples: [true],
        })
        .exactOptional(),
      is_exempt_from_login_verification: z
        .boolean()
        .meta({
          description: 'Whether the user must use two-factor authentication',
          examples: [true],
        })
        .exactOptional(),
      is_external_collab_restricted: z
        .boolean()
        .meta({
          description:
            'Whether the user is allowed to collaborate with users outside their\nenterprise',
          examples: [true],
        })
        .exactOptional(),
      is_platform_access_only: z
        .boolean()
        .meta({ description: 'Whether the user is an App User', examples: [true] })
        .exactOptional(),
      is_sync_enabled: z
        .boolean()
        .meta({ description: 'Whether the user can use Box Sync', examples: [true] })
        .exactOptional(),
      my_tags: z
        .array(z.string())
        .meta({
          description:
            'Tags for all files and folders owned by the user. Values returned\nwill only contain tags that were set by the requester.',
          examples: [['important']],
        })
        .exactOptional(),
      role: z
        .enum(['admin', 'coadmin', 'user'])
        .meta({ description: 'The user’s enterprise role', examples: ['admin'] })
        .exactOptional(),
      tracking_codes: z
        .array(TrackingCodeSchema)
        .meta({
          description:
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise\nbefore it can be used.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'A full representation of a user, as can be returned from any\nuser API endpoint.',
  })

export type UserFull = z.infer<typeof UserFullSchema>

export const UserAvatarSchema = z
  .object({
    pic_urls: z
      .object({
        large: z
          .string()
          .meta({
            description: 'The location of a large-sized avatar.',
            examples: [
              'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks pac3kv01!lipGQlQQOtCTCoB6zCOArUjVWLFJtLr5tn6aOZMCybhRx0NNuFQbVI36nw jtEk5YjUUz1KVdVuvU2yDhu_ftK_bvxeKP1Ffrx9vKGVvJ-UJc1z32p6n2CmFzzpc gSoX4pnPhFgydAL-u9jDspXUGElr-htDG_HPMiE9DZjqDueOxXHy8xe22wbaPAheC ao1emv8r_fmufaUgSndeMYmyZj-KqOYsLBrBNgdeiK5tZmPOQggAEUmyQPkrd8W92TQ6sSlIp0r',
            ],
          })
          .exactOptional(),
        preview: z
          .string()
          .meta({
            description: 'The location of the avatar preview.',
            examples: [
              'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!8UcNPweOOAWj2DtHk_dCQB4wJpzyPkl7mT5nHj5ZdjY92ejYCBBZc95--403b29CW k-8hSo_uBjh5h9QG42Ihu-cOZ-816sej1kof3SOm5gjn7qjMAx89cHjUaNK-6XasRqSNboenjZ 04laZuV9vSH12BZGAYycIZvvQ5R66Go8xG5GTMARf2nBU84c4H_SL5iws-HeBS4oQJWOJh6FBl sSJDSTI74LGXqeZb3EY_As34VFC95F10uozoTOSubZmPYylPlaKXoKWk2f9wYQso1ZTN7sh-Gc 9Kp43zMLhArIWhok0Im6FlRAuWOQ03KYgL-k4L5EZp4Gw6B7uqVRwcBbsTwMIorWq1g',
            ],
          })
          .exactOptional(),
        small: z
          .string()
          .meta({
            description: 'The location of a small-sized avatar.',
            examples: [
              'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!7B6R5cZLmurEV_xB-KkycPk8Oi7oENUX2O_qUtIuO4342CG IldyCto9hqiQP7uxqYU5V2w63Ft4ln4UVVLDtDZu903OqzkflY2O-Lq00 ubA29xU-RJ6b_KzJEWRYgUhX1zEl3dzWo12g8eWRE2rStf123DF7AYahNqM 1BmLmviL_nODc7SDQHedTXPAjxURUAra5BvtLe7B05AizbNXdPlCNp-LNh _S-eZ_RjDXcGO-MkRWd_3BOMHnvjf450t5BfKoJ15WhEfiMlfXH1tmouHXrsC 66cT6-pzF9E40Iir_zThqSlrFxzP_xcmXzHapr_k-0E2qr2TXp4iC396TSlEw',
            ],
          })
          .exactOptional(),
      })
      .meta({ description: 'Represents an object with user avatar URLs.' })
      .exactOptional(),
  })
  .meta({ description: 'A resource holding URLs to the\navatar uploaded to a Box application.' })

export type UserAvatar = z.infer<typeof UserAvatarSchema>

export const UsersSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination' }),
    z.object({ entries: z.array(UserSchema).exactOptional() }),
  )
  .meta({ description: 'A list of users.' })

export type Users = z.infer<typeof UsersSchema>

export const WatermarkSchema = z
  .object({
    watermark: z
      .object({
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When this watermark was created',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        modified_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When this task was modified',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content",
  })

export type Watermark = z.infer<typeof WatermarkSchema>

export const WebhookMiniSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this webhook.', examples: ['11446498'] })
      .exactOptional(),
    target: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the item to trigger a webhook', examples: ['1231232'] })
          .exactOptional(),
        type: z
          .enum(['file', 'folder'])
          .meta({ description: 'The type of item to trigger a webhook', examples: ['file'] })
          .exactOptional(),
      })
      .meta({ description: 'The item that will trigger the webhook' })
      .exactOptional(),
    type: z
      .literal('webhook')
      .meta({ description: '`webhook`', examples: ['webhook'] })
      .exactOptional(),
  })
  .meta({ description: 'Represents a configured webhook.' })

export type WebhookMini = z.infer<typeof WebhookMiniSchema>

export const WebhookSchema = z
  .intersection(
    WebhookMiniSchema,
    z.object({
      address: z
        .string()
        .meta({
          description: 'The URL that is notified by this webhook',
          examples: ['https://example.com/webhooks'],
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'A timestamp identifying the time that\nthe webhook was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created the webhook' }),
        )
        .exactOptional(),
      triggers: z
        .array(
          z
            .enum([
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
            ])
            .meta({
              description: 'The event name that triggered this webhook',
              examples: ['FILE.UPLOADED'],
            }),
        )
        .meta({
          description: 'An array of event names that this webhook is\nto be triggered for',
          examples: [['FILE.UPLOADED']],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Represents a configured webhook.' })

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhookInvocationSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'A timestamp identifying the time that\nthe webhook event was triggered.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user that triggered this event' }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this webhook invocation',
        examples: ['11446498'],
      })
      .exactOptional(),
    source: z
      .intersection(
        z.xor([FileSchema, FolderSchema]),
        z.any().meta({ description: 'The item that caused the event to trigger' }),
      )
      .exactOptional(),
    trigger: z
      .intersection(
        z
          .enum([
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
          ])
          .meta({
            description: 'The event name that triggered this webhook',
            examples: ['FILE.UPLOADED'],
          }),
        z.any().meta({ description: 'The event name that triggered this webhook' }),
      )
      .exactOptional(),
    type: z
      .literal('webhook_event')
      .meta({ description: '`webhook_event`', examples: ['webhook_event'] })
      .exactOptional(),
    webhook: z
      .intersection(
        WebhookSchema,
        z.any().meta({ description: 'The webhook object that triggered this event' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The event that is sent to a webhook address when an event happens.' })

export type WebhookInvocation = z.infer<typeof WebhookInvocationSchema>

export const WebhooksSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(WebhookMiniSchema).exactOptional() }),
  )
  .meta({ description: 'A list of webhooks.' })

export type Webhooks = z.infer<typeof WebhooksSchema>

export const WorkflowMiniSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'The description for a workflow.',
        examples: ['This workflow sets off a new hire approval flow'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the workflow', examples: ['11446498'] })
      .exactOptional(),
    is_enabled: z
      .boolean()
      .meta({ description: 'Specifies if this workflow is enabled', examples: [true] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the workflow', examples: ['New Hire Workflow'] })
      .exactOptional(),
    type: z
      .literal('workflow')
      .meta({ description: '`workflow`', examples: ['workflow'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })

export type WorkflowMini = z.infer<typeof WorkflowMiniSchema>

export const WorkflowSchema = z
  .intersection(
    WorkflowMiniSchema,
    z.object({
      flows: z
        .array(
          z
            .object({
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'When this flow was created',
                  examples: ['2012-12-12T10:53:43-08:00'],
                })
                .exactOptional(),
              created_by: z
                .intersection(
                  UserBaseSchema,
                  z.any().meta({ description: 'The user who created this flow' }),
                )
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'The identifier of the flow', examples: ['12345'] })
                .exactOptional(),
              outcomes: z
                .intersection(
                  z.array(
                    z
                      .object({
                        action_type: z
                          .intersection(
                            z
                              .enum([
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
                              ])
                              .meta({
                                description: 'The type of outcome',
                                examples: ['assign_task'],
                              }),
                            z.any().meta({ description: 'The type of outcome' }),
                          )
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description: 'The identifier of the outcome',
                            examples: ['12345'],
                          })
                          .exactOptional(),
                        if_rejected: z
                          .array(
                            z.object({
                              action_type: z
                                .intersection(
                                  z
                                    .enum([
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
                                    ])
                                    .meta({
                                      description: 'The type of outcome',
                                      examples: ['assign_task'],
                                    }),
                                  z.any().meta({ description: 'The type of outcome' }),
                                )
                                .exactOptional(),
                              id: z
                                .string()
                                .meta({
                                  description: 'The identifier of the outcome',
                                  examples: ['12345'],
                                })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({
                                  description: 'The name of the outcome',
                                  examples: ['Approval Rejection Outcome'],
                                })
                                .exactOptional(),
                              type: z
                                .literal('outcome')
                                .meta({
                                  description: 'The outcomes resource type',
                                  examples: ['outcome'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'If `action_type` is `assign_task` and the task is rejected, returns a\nlist of outcomes to complete',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description: 'The name of the outcome',
                            examples: ['Task Approval Outcome'],
                          })
                          .exactOptional(),
                        type: z
                          .literal('outcome')
                          .meta({
                            description: 'The outcomes resource type',
                            examples: ['outcome'],
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'List of outcomes to perform once the conditions of trigger are met.',
                      }),
                  ),
                  z
                    .any()
                    .meta({ description: 'Actions that are completed once the flow is triggered' }),
                )
                .exactOptional(),
              trigger: z
                .intersection(
                  z.object({
                    scope: z
                      .array(
                        z
                          .object({
                            object: z
                              .object({
                                id: z
                                  .string()
                                  .meta({
                                    description: 'The id of the object',
                                    examples: ['12345'],
                                  })
                                  .exactOptional(),
                                type: z
                                  .literal('folder')
                                  .meta({
                                    description: 'The type of the object',
                                    examples: ['folder'],
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'The object the `ref` points to' })
                              .exactOptional(),
                            ref: z
                              .string()
                              .meta({
                                description: 'Indicates the path of the condition value to check',
                                examples: ['/event/source/parameters/folder'],
                              })
                              .exactOptional(),
                            type: z
                              .literal('trigger_scope')
                              .meta({
                                description: "The trigger scope's resource type",
                                examples: ['trigger_scope'],
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Object that describes where and how a Trigger condition is met',
                          }),
                      )
                      .meta({ description: 'List of trigger scopes' })
                      .exactOptional(),
                    trigger_type: z
                      .literal('WORKFLOW_MANUAL_START')
                      .meta({
                        description: 'The type of trigger selected for this flow',
                        examples: ['WORKFLOW_MANUAL_START'],
                      })
                      .exactOptional(),
                    type: z
                      .literal('trigger')
                      .meta({ description: "The trigger's resource type", examples: ['trigger'] })
                      .exactOptional(),
                  }),
                  z.any().meta({ description: 'Trigger that initiates flow' }),
                )
                .exactOptional(),
              type: z
                .literal('flow')
                .meta({ description: "The flow's resource type", examples: ['flow'] })
                .exactOptional(),
            })
            .meta({
              description:
                'A step in a Box Relay Workflow. Each flow contains a `Trigger` and\na collection of Outcomes to perform once the conditions of a\n`Trigger` are met',
            }),
        )
        .meta({ description: 'A list of flows assigned to a workflow.' })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYour application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })

export type Workflow = z.infer<typeof WorkflowSchema>

export const WorkflowFullSchema = z
  .intersection(
    WorkflowSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time when the workflow was created on Box',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserBaseSchema,
          z.any().meta({ description: 'The user who created this workflow' }),
        )
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time when the workflow was last updated on Box',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_by: z
        .intersection(
          UserBaseSchema,
          z.any().meta({ description: 'The user who last modified this workflow' }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })

export type WorkflowFull = z.infer<typeof WorkflowFullSchema>

export const WorkflowsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: [3000],
          })
          .exactOptional(),
        prev_marker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: [1000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes marker\nbased pagination' }),
    z.object({ entries: z.array(WorkflowSchema).exactOptional() }),
  )
  .meta({
    description:
      'A list of workflows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })

export type Workflows = z.infer<typeof WorkflowsSchema>

export const ZipDownloadSchema = z
  .object({
    download_url: z
      .string()
      .meta({
        description:
          "The URL that can be used to download the `zip` archive. A `Get` request to\nthis URL will start streaming the items requested. By default, this URL\nis only valid for a few seconds, until the `expires_at` time, unless a\ndownload is started after which it is valid for the duration of the\ndownload.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
        examples: [
          'https://dl.boxcloud.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/content',
        ],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time and date when this archive will expire. After this time the\n`status_url` and `download_url` will return an error.\n\nBy default, these URLs are only valid for a few seconds, unless a download\nis started after which the `download_url` is valid for the duration of the\ndownload, and the `status_url` is valid for 12 hours from the start of the\ndownload.',
        examples: ['2019-08-29T23:59:00-07:00'],
      })
      .exactOptional(),
    name_conflicts: z
      .array(
        z
          .array(
            z
              .object({
                download_name: z
                  .string()
                  .meta({
                    description:
                      'The new name of this item as it will appear in the\ndownloaded `zip` archive.',
                    examples: ['3aa6a7.pdf'],
                  })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'The identifier of the item', examples: ['12345'] })
                  .exactOptional(),
                original_name: z
                  .string()
                  .meta({ description: 'The original name of this item', examples: ['Report.pdf'] })
                  .exactOptional(),
                type: z
                  .enum(['file', 'folder'])
                  .meta({ description: 'The type of this item', examples: ['file'] })
                  .exactOptional(),
              })
              .meta({
                description:
                  "A file or folder for which a conflict was encountered, This object provides the type and identifier of the original item, as well as a mapping between its original name and it's new name as it will appear in the archive.",
              }),
          )
          .meta({
            description:
              'An individual conflict that occurred when trying to create the archive.\nThis includes an array of 2 objects, each containing the original name\nand the renamed filename of a file or folder for which the names\nconflicted.',
          }),
      )
      .meta({
        description:
          "A list of conflicts that occurred when trying to create the archive. This\nwould occur when multiple items have been requested with the\nsame name.\n\nTo solve these conflicts, the API will automatically rename an item\nand return a mapping between the original item's name and its new\nname.\n\nFor every conflict, both files will be renamed and therefore this list\nwill always be a multiple of 2.",
      })
      .exactOptional(),
    status_url: z
      .string()
      .meta({
        description:
          "The URL that can be used to get the status of the `zip` archive being\ndownloaded. A `Get` request to this URL will return the number of files\nin the archive as well as the number of items already downloaded or\nskipped. By default, this URL is only valid for a few seconds, until the\n`expires_at` time, unless a download is started after which the URL is\nvalid for 12 hours from the start of the download.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
        examples: [
          'https://api.box.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/status',
        ],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type ZipDownload = z.infer<typeof ZipDownloadSchema>

export const ZipDownloadRequestSchema = z
  .object({
    download_file_name: z
      .string()
      .meta({
        description:
          'The optional name of the `zip` archive. This name will be appended by the\n`.zip` file extension, for example `January Financials.zip`.',
        examples: ['January Financials'],
      })
      .exactOptional(),
    items: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The identifier of the item to add to the archive. When this item is\na folder then this can not be the root folder with ID `0`.',
                examples: ['12345'],
              }),
            type: z
              .enum(['file', 'folder.'])
              .meta({
                description: 'The type of the item to add to the archive.',
                examples: ['file'],
              }),
          })
          .meta({
            description: 'An item to add to the `zip` archive. This can be a file or a folder.',
          }),
      )
      .meta({
        description: 'A list of items to add to the `zip` archive. These can\nbe folders or files.',
      }),
  })
  .meta({ description: 'A request to create a `zip` archive to download' })

export type ZipDownloadRequest = z.infer<typeof ZipDownloadRequestSchema>

export const ZipDownloadStatusSchema = z
  .object({
    downloaded_file_count: z
      .int()
      .min(0)
      .meta({
        description: 'The number of files that have already been downloaded.',
        examples: [10],
      })
      .exactOptional(),
    skipped_file_count: z
      .int()
      .min(0)
      .meta({
        description:
          'The number of files that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
        examples: [5],
      })
      .exactOptional(),
    skipped_folder_count: z
      .int()
      .min(0)
      .meta({
        description:
          'The number of folders that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
        examples: [5],
      })
      .exactOptional(),
    state: z
      .enum(['in_progress', 'failed', 'success'])
      .default('in_progress')
      .meta({ description: 'The state of the archive being downloaded.', examples: ['success'] })
      .exactOptional(),
    total_file_count: z
      .int()
      .min(0)
      .max(10000)
      .meta({ description: 'The total number of files in the archive.', examples: [20] })
      .exactOptional(),
  })
  .meta({ description: 'The status of a `zip` archive being downloaded.' })

export type ZipDownloadStatus = z.infer<typeof ZipDownloadStatusSchema>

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
  query: z.object({
    response_type: z.literal('code'),
    client_id: z.string(),
    redirect_uri: z.url().exactOptional(),
    state: z.string().exactOptional(),
    scope: z.string().exactOptional(),
  }),
})

export const getCollaborationWhitelistEntriesHandler = defineHandler({
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: CollaborationAllowlistEntriesSchema,
})

export const postCollaborationWhitelistEntriesHandler = defineHandler({
  json: z.object({
    direction: z
      .enum(['inbound', 'outbound', 'both'])
      .meta({
        description: 'The direction in which to allow collaborations.',
        examples: ['inbound'],
      }),
    domain: z
      .string()
      .meta({
        description: 'The domain to add to the list of allowed domains.',
        examples: ['example.com'],
      }),
  }),
  response: CollaborationAllowlistEntrySchema,
})

export const getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdHandler = defineHandler({
  param: z.object({ collaboration_whitelist_entry_id: z.string() }),
  response: CollaborationAllowlistEntrySchema,
})

export const deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdHandler =
  defineHandler({ param: z.object({ collaboration_whitelist_entry_id: z.string() }) })

export const getCollaborationWhitelistExemptTargetsHandler = defineHandler({
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: CollaborationAllowlistExemptTargetsSchema,
})

export const postCollaborationWhitelistExemptTargetsHandler = defineHandler({
  json: z.object({
    user: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the user to exempt.', examples: ['23522323'] }),
      })
      .meta({ description: 'The user to exempt.' }),
  }),
  response: CollaborationAllowlistExemptTargetSchema,
})

export const getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdHandler =
  defineHandler({
    param: z.object({ collaboration_whitelist_exempt_target_id: z.string() }),
    response: CollaborationAllowlistExemptTargetSchema,
  })

export const deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdHandler =
  defineHandler({ param: z.object({ collaboration_whitelist_exempt_target_id: z.string() }) })

export const getCollaborationsHandler = defineHandler({
  query: z.object({
    status: z.literal('pending'),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: CollaborationsSchema,
})

export const postCollaborationsHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    notify: z.stringbool().exactOptional(),
  }),
  json: z.object({
    accessible_by: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
            examples: ['23522323'],
          })
          .exactOptional(),
        login: z
          .string()
          .meta({
            description:
              'The email address of the user to grant access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
            examples: ['john@example.com'],
          })
          .exactOptional(),
        type: z
          .enum(['user', 'group'])
          .meta({ description: 'The type of collaborator to invite.', examples: ['user'] }),
      })
      .meta({ description: 'The user or group to give access to the item.' }),
    can_view_path: z
      .boolean()
      .meta({
        description:
          "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
        examples: [true],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Set the expiration date for the collaboration. At this date, the\ncollaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.',
        examples: ['2019-08-29T23:59:00-07:00'],
      })
      .exactOptional(),
    item: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID of the item that will be granted access to',
            examples: ['11446498'],
          }),
        type: z
          .enum(['file', 'folder'])
          .meta({
            description: 'The type of the item that this collaboration will be\ngranted access to',
            examples: ['file'],
          }),
      })
      .meta({ description: 'The item to attach the comment to.' }),
    role: z
      .enum([
        'editor',
        'viewer',
        'previewer',
        'uploader',
        'previewer uploader',
        'viewer uploader',
        'co-owner',
      ])
      .meta({ description: 'The level of access granted.', examples: ['editor'] }),
  }),
  response: CollaborationSchema,
})

export const getCollaborationsCollaborationIdHandler = defineHandler({
  param: z.object({ collaboration_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: CollaborationSchema,
})

export const putCollaborationsCollaborationIdHandler = defineHandler({
  param: z.object({ collaboration_id: z.string() }),
  json: z.object({
    can_view_path: z
      .boolean()
      .meta({
        description:
          "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
        examples: [true],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Update the expiration date for the collaboration. At this date,\nthe collaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.\n\nAdditionally, a collaboration can only be given an\nexpiration if it was created after the **Automatically remove\ninvited collaborator** setting was enabled.',
        examples: ['2019-08-29T23:59:00-07:00'],
      })
      .exactOptional(),
    role: z
      .enum([
        'editor',
        'viewer',
        'previewer',
        'uploader',
        'previewer uploader',
        'viewer uploader',
        'co-owner',
        'owner',
      ])
      .meta({ description: 'The level of access granted.', examples: ['editor'] }),
    status: z
      .enum(['pending', 'accepted', 'rejected'])
      .meta({
        description:
          '<!--alex ignore reject-->\nSet the status of a `pending` collaboration invitation,\neffectively accepting, or rejecting the invite.',
        examples: ['accepted'],
      })
      .exactOptional(),
  }),
  response: CollaborationSchema,
})

export const deleteCollaborationsCollaborationIdHandler = defineHandler({
  param: z.object({ collaboration_id: z.string() }),
})

export const getCollectionsHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: CollectionsSchema,
})

export const getCollectionsCollectionIdItemsHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: ItemsSchema,
})

export const postCommentsHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    item: z
      .object({
        id: z.string().meta({ description: 'The ID of the item', examples: ['11446498'] }),
        type: z
          .enum(['file', 'comment'])
          .meta({
            description: 'The type of the item that this comment will be placed on.',
            examples: ['file'],
          }),
      })
      .meta({ description: 'The item to attach the comment to.' })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
        examples: ['Review completed!'],
      }),
    tagged_message: z
      .string()
      .meta({
        description:
          "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
        examples: ['@[1234:John] Review completed!'],
      })
      .exactOptional(),
  }),
  response: CommentSchema,
})

export const getCommentsCommentIdHandler = defineHandler({
  param: z.object({ comment_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: CommentSchema,
})

export const putCommentsCommentIdHandler = defineHandler({
  param: z.object({ comment_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    message: z
      .string()
      .meta({ description: 'The text of the comment to update', examples: ['Review completed!'] })
      .exactOptional(),
  }),
  response: CommentSchema,
})

export const deleteCommentsCommentIdHandler = defineHandler({
  param: z.object({ comment_id: z.string() }),
})

export const getDevicePinnersDevicePinnerIdHandler = defineHandler({
  param: z.object({ device_pinner_id: z.string() }),
  response: DevicePinnerSchema,
})

export const deleteDevicePinnersDevicePinnerIdHandler = defineHandler({
  param: z.object({ device_pinner_id: z.string() }),
})

export const getEnterprisesEnterpriseIdDevicePinnersHandler = defineHandler({
  param: z.object({ enterprise_id: z.string() }),
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    direction: z.enum(['ASC', 'DESC']).exactOptional(),
  }),
  response: DevicePinnersSchema,
})

export const getEventsHandler = defineHandler({
  query: z.object({
    stream_type: z
      .enum(['all', 'changes', 'sync', 'admin_logs', 'admin_logs_streaming'])
      .default('all')
      .exactOptional(),
    stream_position: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(500n)).default(100n).exactOptional(),
    event_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .enum([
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
            ])
            .meta({ description: 'An event type that can be filtered by' }),
        ),
      )
      .exactOptional(),
    created_after: z.iso.datetime({ offset: true }).exactOptional(),
    created_before: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: EventsSchema,
})

export const optionsEventsHandler = defineHandler({ response: RealtimeServersSchema })

export const getFileRequestsFileRequestIdHandler = defineHandler({
  param: z.object({ file_request_id: z.string() }),
  response: FileRequestSchema,
})

export const putFileRequestsFileRequestIdHandler = defineHandler({
  param: z.object({ file_request_id: z.string() }),
  header: z.object({ 'if-match': z.string().exactOptional() }),
  json: FileRequestUpdateRequestSchema,
  response: FileRequestSchema,
})

export const deleteFileRequestsFileRequestIdHandler = defineHandler({
  param: z.object({ file_request_id: z.string() }),
})

export const postFileRequestsFileRequestIdCopyHandler = defineHandler({
  param: z.object({ file_request_id: z.string() }),
  json: FileRequestCopyRequestSchema,
  response: FileRequestSchema,
})

export const getFileVersionLegalHoldsHandler = defineHandler({
  query: z.object({
    policy_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: FileVersionLegalHoldsSchema,
})

export const getFileVersionLegalHoldsFileVersionLegalHoldIdHandler = defineHandler({
  param: z.object({ file_version_legal_hold_id: z.string() }),
  response: FileVersionLegalHoldSchema,
})

export const getFileVersionRetentionsHandler = defineHandler({
  query: z.object({
    file_id: z.string().exactOptional(),
    file_version_id: z.string().exactOptional(),
    policy_id: z.string().exactOptional(),
    disposition_action: z.enum(['permanently_delete', 'remove_retention']).exactOptional(),
    disposition_before: z.string().exactOptional(),
    disposition_after: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    marker: z.string().exactOptional(),
  }),
  response: FileVersionRetentionsSchema,
})

export const getFileVersionRetentionsFileVersionRetentionIdHandler = defineHandler({
  param: z.object({ file_version_retention_id: z.string() }),
  response: FileVersionRetentionSchema,
})

export const postFilesContentHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'content-md5': z.string().exactOptional() }),
  form: z.object({
    attributes: z
      .object({
        content_created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Defines the time the file was originally created at.\n\nIf not set, the upload time will be used.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        content_modified_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the file', examples: ['Photo.png'] }),
        parent: z
          .object({
            id: z
              .string()
              .meta({
                description: "The id of the parent folder. Use\n`0` for the user's root folder.",
                examples: ['124132'],
              }),
          })
          .meta({ description: 'The parent folder to upload the file to' }),
      })
      .meta({
        description:
          'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      }),
    file: z
      .file()
      .meta({
        description:
          'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      }),
  }),
  response: FilesSchema,
})

export const optionsFilesContentHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .meta({ description: 'The name for the file', examples: ['File.mp4'] })
      .exactOptional(),
    parent: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of parent item', examples: ['123'] })
              .exactOptional(),
          })
          .meta({ description: 'The parent for this item' }),
        z.any().meta({ description: 'The parent folder to upload the file to' }),
      )
      .exactOptional(),
    size: z
      .int32()
      .meta({ description: 'The size of the file in bytes', examples: [1024] })
      .exactOptional(),
  }),
  response: UploadUrlSchema,
})

export const postFilesUploadSessionsHandler = defineHandler({
  json: z.object({
    file_name: z.string().meta({ description: 'The name of new file', examples: ['Project.mov'] }),
    file_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total number of bytes of the file to be uploaded',
        examples: [104857600],
      }),
    folder_id: z
      .string()
      .meta({ description: 'The ID of the folder to upload the new file to.', examples: ['0'] }),
  }),
  response: UploadSessionSchema,
})

export const getFilesUploadSessionsUploadSessionIdHandler = defineHandler({
  param: z.object({ upload_session_id: z.string() }),
  response: UploadSessionSchema,
})

export const putFilesUploadSessionsUploadSessionIdHandler = defineHandler({
  param: z.object({ upload_session_id: z.string() }),
  header: z.object({ digest: z.string(), 'content-range': z.string() }),
  response: UploadedPartSchema,
})

export const deleteFilesUploadSessionsUploadSessionIdHandler = defineHandler({
  param: z.object({ upload_session_id: z.string() }),
})

export const postFilesUploadSessionsUploadSessionIdCommitHandler = defineHandler({
  param: z.object({ upload_session_id: z.string() }),
  header: z.object({
    digest: z.string(),
    'if-match': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
  json: z.object({
    parts: z
      .array(UploadPartSchema)
      .meta({ description: 'The list details for the uploaded parts' }),
  }),
  response: FilesSchema,
})

export const getFilesUploadSessionsUploadSessionIdPartsHandler = defineHandler({
  param: z.object({ upload_session_id: z.string() }),
  query: z.object({
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: UploadPartsSchema,
})

export const getFilesFileIdHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'if-none-match': z.string().exactOptional(),
    boxapi: z.string().exactOptional(),
    'x-rep-hints': z.string().nullable(),
  }),
  response: FileSchema,
})

export const putFilesFileIdHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'if-match': z.string().exactOptional() }),
  json: z.object({
    description: z
      .string()
      .max(256)
      .meta({
        description:
          'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
        examples: ['The latest reports. Automatically updated'],
      })
      .exactOptional(),
    disposition_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    lock: z
      .looseObject({
        access: z
          .literal('lock')
          .meta({ description: 'The type of this object.', examples: ['lock'] })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Defines the time at which the lock expires.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        is_download_prevented: z
          .boolean()
          .meta({
            description: 'Defines if the file can be downloaded while it is locked.',
            examples: [true],
          })
          .exactOptional(),
      })
      .refine((val) => ['type'].every((key) => key in val))
      .meta({
        description:
          'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'An optional different name for the file. This can be used to\nrename the file.',
        examples: ['NewFile.txt'],
      })
      .exactOptional(),
    parent: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of parent item', examples: ['123'] })
              .exactOptional(),
          })
          .meta({ description: 'The parent for this item' }),
        z
          .any()
          .meta({
            description:
              'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
          }),
      )
      .exactOptional(),
    permissions: z
      .object({
        can_download: z
          .enum(['open', 'company'])
          .meta({
            description:
              "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
            examples: ['open'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Defines who can download a file.' })
      .exactOptional(),
    shared_link: z
      .intersection(
        z
          .object({
            access: z
              .enum(['open', 'company', 'collaborators'])
              .meta({
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                examples: ['open'],
              })
              .exactOptional(),
            password: z
              .string()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                examples: ['do-not-use-this-password'],
              })
              .exactOptional(),
            permissions: z
              .object({
                can_download: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            vanity_name: z
              .string()
              .meta({
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                examples: ['my-shared-link'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
          }),
        z
          .any()
          .meta({
            description:
              'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
          }),
      )
      .exactOptional(),
    tags: z
      .array(z.string())
      .min(1)
      .max(100)
      .meta({
        description:
          "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
        examples: [['approved']],
      })
      .exactOptional(),
  }),
  response: FileSchema,
})

export const postFilesFileIdHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .meta({ description: 'An optional new name for the file.', examples: ['Restored.docx'] })
      .exactOptional(),
    parent: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of parent item', examples: ['123'] })
              .exactOptional(),
          })
          .meta({ description: 'The parent for this item' }),
        z
          .any()
          .meta({
            description:
              'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
          }),
      )
      .exactOptional(),
  }),
  response: TrashFileRestoredSchema,
})

export const deleteFilesFileIdHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  header: z.object({ 'if-match': z.string().exactOptional() }),
})

export const putFilesFileIdAddSharedLinkHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({ fields: z.string() }),
  json: z.object({
    shared_link: z
      .object({
        access: z
          .enum(['open', 'company', 'collaborators'])
          .meta({
            description:
              'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
            examples: ['open'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
            examples: ['do-not-use-this-password'],
          })
          .exactOptional(),
        permissions: z
          .object({
            can_download: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                examples: [true],
              })
              .exactOptional(),
            can_edit: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                examples: [true],
              })
              .exactOptional(),
            can_preview: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        unshared_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        vanity_name: z
          .string()
          .min(12)
          .meta({
            description:
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            examples: ['my-shared-link'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
      })
      .exactOptional(),
  }),
  response: FileSchema,
})

export const getFilesFileIdGetSharedLinkHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({ fields: z.string() }),
  response: FileSchema,
})

export const putFilesFileIdRemoveSharedLinkHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({ fields: z.string() }),
  json: z.object({
    shared_link: z
      .object({})
      .nullable()
      .meta({
        description: 'By setting this value to `null`, the shared link\nis removed from the file.',
        examples: [null],
      })
      .exactOptional(),
  }),
  response: FileSchema,
})

export const putFilesFileIdUpdateSharedLinkHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({ fields: z.string() }),
  json: z.object({
    shared_link: z
      .object({
        access: z
          .enum(['open', 'company', 'collaborators'])
          .meta({
            description:
              'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
            examples: ['open'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
            examples: ['do-not-use-this-password'],
          })
          .exactOptional(),
        permissions: z
          .object({
            can_download: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                examples: [true],
              })
              .exactOptional(),
            can_edit: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                examples: [true],
              })
              .exactOptional(),
            can_preview: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        unshared_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        vanity_name: z
          .string()
          .min(12)
          .meta({
            description:
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            examples: ['my-shared-link'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The settings for the shared link to update.' })
      .exactOptional(),
  }),
  response: FileSchema,
})

export const getFilesFileIdCollaborationsHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    marker: z.string().exactOptional(),
  }),
  response: CollaborationsSchema,
})

export const getFilesFileIdCommentsHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: CommentsSchema,
})

export const getFilesFileIdContentHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({
    version: z.string().exactOptional(),
    access_token: z.string().exactOptional(),
  }),
  header: z.object({ range: z.string().exactOptional(), boxapi: z.string().exactOptional() }),
})

export const postFilesFileIdContentHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'if-match': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
  }),
  form: z.object({
    attributes: z
      .object({
        content_modified_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'An optional new name for the file. If specified, the file\nwill be renamed when the new version is uploaded.',
            examples: ['Photo 2.0.png'],
          }),
      })
      .meta({
        description:
          'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      }),
    file: z
      .file()
      .meta({
        description:
          'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      }),
  }),
  response: FilesSchema,
})

export const postFilesFileIdCopyHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .max(255)
      .meta({
        description:
          'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
        examples: ['FileCopy.txt'],
      })
      .exactOptional(),
    parent: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of folder to copy the file to.', examples: ['0'] }),
      })
      .meta({ description: 'The destination folder to copy the file to.' }),
    version: z
      .string()
      .meta({
        description: 'An optional ID of the specific file version to copy.',
        examples: ['0'],
      })
      .exactOptional(),
  }),
  response: FileSchema,
})

export const getFilesFileIdMetadataHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  response: MetadatasSchema,
})

export const getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({ param: z.object({ file_id: z.string() }), response: ClassificationSchema })

export const putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: z.object({ file_id: z.string() }),
    json: z
      .array(
        z
          .object({
            op: z
              .literal('replace')
              .meta({ description: '`replace`', examples: ['replace'] })
              .exactOptional(),
            path: z
              .literal('/Box__Security__Classification__Key')
              .meta({
                description: '`/Box__Security__Classification__Key`',
                examples: ['/Box__Security__Classification__Key'],
              })
              .exactOptional(),
            value: z
              .string()
              .meta({
                description:
                  'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
                examples: ['Sensitive'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
          }),
      )
      .meta({
        description:
          'A list containing the one change to make, to\nupdate the classification label.',
      }),
    response: ClassificationSchema,
  })

export const postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: z.object({ file_id: z.string() }),
    json: z.object({
      Box__Security__Classification__Key: z
        .string()
        .meta({
          description:
            'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
          examples: ['Sensitive'],
        })
        .exactOptional(),
    }),
    response: ClassificationSchema,
  })

export const deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({ param: z.object({ file_id: z.string() }) })

export const getFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  response: SkillCardsMetadataSchema,
})

export const putFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  json: z
    .array(
      z
        .object({
          op: z
            .literal('replace')
            .meta({ description: '`replace`', examples: ['replace'] })
            .exactOptional(),
          path: z
            .string()
            .meta({
              description:
                'The JSON Path that represents the card to replace. In most cases\nthis will be in the format `/cards/{index}` where `index` is the\nzero-indexed position of the card in the list of cards.',
              examples: ['/cards/0'],
            })
            .exactOptional(),
          value: z
            .intersection(
              z.xor([
                SkillCardSchema,
                KeywordSkillCardSchema,
                TimelineSkillCardSchema,
                TranscriptSkillCardSchema,
                StatusSkillCardSchema,
              ]),
              z
                .any()
                .meta({
                  description:
                    'The card to insert into the list of cards at the\nposition defined by `path`.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'An operation that replaces an existing card.' }),
    )
    .meta({
      description:
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
    }),
  response: SkillCardsMetadataSchema,
})

export const postFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  json: z.object({
    cards: z
      .array(
        z.xor([
          SkillCardSchema,
          KeywordSkillCardSchema,
          TimelineSkillCardSchema,
          TranscriptSkillCardSchema,
          StatusSkillCardSchema,
        ]),
      )
      .meta({ description: 'A list of Box Skill cards to apply to this file.' }),
  }),
  response: SkillCardsMetadataSchema,
})

export const deleteFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
})

export const getFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: z.object({
    file_id: z.string(),
    scope: z.enum(['global', 'enterprise']),
    template_key: z.string(),
  }),
  response: MetadataSchema,
})

export const putFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: z.object({
    file_id: z.string(),
    scope: z.enum(['global', 'enterprise']),
    template_key: z.string(),
  }),
  json: z
    .array(
      z
        .object({
          from: z
            .string()
            .meta({
              description:
                'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
              examples: ['/nextState'],
            })
            .exactOptional(),
          op: z
            .enum(['add', 'replace', 'remove', 'test', 'move', 'copy'])
            .meta({
              description:
                'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
              examples: ['add'],
            })
            .exactOptional(),
          path: z
            .string()
            .meta({
              description:
                'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
              examples: ['/currentState'],
            })
            .exactOptional(),
          value: z
            .string()
            .meta({
              description:
                'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
              examples: ['reviewed'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
        }),
    )
    .meta({
      description:
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
    }),
  response: MetadataSchema,
})

export const postFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: z.object({
    file_id: z.string(),
    scope: z.enum(['global', 'enterprise']),
    template_key: z.string(),
  }),
  json: z
    .record(
      z.string(),
      z
        .string()
        .meta({
          description:
            'A value for each of the fields that are present on the metadata\ntemplate.\n\nFor the `global.properties` template this can be an a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored on the template.',
          examples: ['Aaron Levie'],
        }),
    )
    .meta({ examples: [{ name: 'Aaron Levie' }] }),
  response: MetadataSchema,
})

export const deleteFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: z.object({
    file_id: z.string(),
    scope: z.enum(['global', 'enterprise']),
    template_key: z.string(),
  }),
})

export const getFilesFileIdTasksHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  response: TasksSchema,
})

export const getFilesFileIdThumbnailExtensionHandler = defineHandler({
  param: z.object({ file_id: z.string(), extension: z.enum(['png', 'jpg']) }),
  query: z.object({
    min_height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(32).max(320),
      )
      .exactOptional(),
    min_width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(32).max(320),
      )
      .exactOptional(),
    max_height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(32).max(320),
      )
      .exactOptional(),
    max_width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(32).max(320),
      )
      .exactOptional(),
  }),
})

export const getFilesFileIdTrashHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: TrashFileSchema,
})

export const deleteFilesFileIdTrashHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
})

export const postFilesFileIdUploadSessionsHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  json: z.object({
    file_name: z
      .string()
      .meta({ description: 'The optional new name of new file', examples: ['Project.mov'] })
      .exactOptional(),
    file_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total number of bytes of the file to be uploaded',
        examples: [104857600],
      }),
  }),
  response: UploadSessionSchema,
})

export const getFilesFileIdVersionsHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: FileVersionsSchema,
})

export const postFilesFileIdVersionsCurrentHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z
    .object({
      id: z
        .string()
        .meta({ description: 'The file version ID', examples: ['11446498'] })
        .exactOptional(),
      type: z
        .literal('file_version')
        .meta({ description: 'The type to promote', examples: ['file_version'] })
        .exactOptional(),
    })
    .meta({ description: 'The file version to promote' }),
  response: FileVersionSchema,
})

export const getFilesFileIdVersionsFileVersionIdHandler = defineHandler({
  param: z.object({ file_id: z.string(), file_version_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: FileVersionSchema,
})

export const putFilesFileIdVersionsFileVersionIdHandler = defineHandler({
  param: z.object({ file_id: z.string(), file_version_id: z.string() }),
  json: z
    .object({
      trashed_at: z
        .string()
        .meta({
          description: 'Set this to `null` to clear\nthe date and restore the file.',
          examples: ['null'],
        })
        .exactOptional(),
    })
    .meta({ description: 'The file version to be\nrestored' }),
  response: FileVersionSchema,
})

export const deleteFilesFileIdVersionsFileVersionIdHandler = defineHandler({
  param: z.object({ file_id: z.string(), file_version_id: z.string() }),
  header: z.object({ 'if-match': z.string().exactOptional() }),
})

export const getFilesFileIdWatermarkHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  response: WatermarkSchema,
})

export const putFilesFileIdWatermarkHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  json: z.object({
    watermark: z
      .object({
        imprint: z
          .literal('default')
          .meta({
            description: 'The type of watermark to apply.\n\nCurrently only supports one option.',
            examples: ['default'],
          }),
      })
      .meta({ description: 'The watermark to imprint on the file' }),
  }),
  response: WatermarkSchema,
})

export const deleteFilesFileIdWatermarkHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
})

export const getFolderLocksHandler = defineHandler({
  query: z.object({ folder_id: z.string() }),
  response: FolderLocksSchema,
})

export const postFolderLocksHandler = defineHandler({
  json: z.object({
    folder: z
      .object({
        id: z.string().meta({ description: 'The ID of the folder.', examples: ['1234567890'] }),
        type: z
          .string()
          .meta({
            description:
              'The content type the lock is being applied to. Only `folder`\nis supported.',
            examples: ['folder'],
          }),
      })
      .meta({ description: 'The folder to apply the lock to.' }),
    locked_operations: z
      .object({
        delete: z
          .boolean()
          .meta({ description: 'Whether deleting the folder should be locked.', examples: [true] }),
        move: z
          .boolean()
          .meta({ description: 'Whether moving the folder should be locked.', examples: [true] }),
      })
      .meta({
        description:
          'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
      })
      .exactOptional(),
  }),
  response: FolderLockSchema,
})

export const deleteFolderLocksFolderLockIdHandler = defineHandler({
  param: z.object({ folder_lock_id: z.string() }),
})

export const postFoldersHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    folder_upload_email: z
      .intersection(
        z
          .object({
            access: z
              .enum(['open', 'collaborators'])
              .meta({
                description:
                  'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                examples: ['open'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The Write Folder Upload Email object' }),
        z
          .any()
          .meta({
            description:
              'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.',
          }),
      )
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description:
          'The name for the new folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
        examples: ['New Folder'],
      }),
    parent: z
      .object({ id: z.string().meta({ description: 'The ID of parent folder', examples: ['0'] }) })
      .meta({ description: 'The parent folder to create the new folder within.' }),
    sync_state: z
      .enum(['synced', 'not_synced', 'partially_synced'])
      .meta({
        description:
          "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
        examples: ['synced'],
      })
      .exactOptional(),
  }),
  response: FolderSchema,
})

export const getFoldersTrashItemsHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    usemarker: z.stringbool().exactOptional(),
    marker: z.string().exactOptional(),
    direction: z.enum(['ASC', 'DESC']).exactOptional(),
    sort: z.enum(['id', 'name', 'date', 'size']).exactOptional(),
  }),
  response: ItemsSchema,
})

export const getFoldersFolderIdHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'if-none-match': z.string().exactOptional(),
    boxapi: z.string().exactOptional(),
  }),
  response: FolderSchema,
})

export const putFoldersFolderIdHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'if-match': z.string().exactOptional() }),
  json: z.object({
    can_non_owners_invite: z
      .boolean()
      .meta({
        description:
          'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
        examples: [true],
      })
      .exactOptional(),
    can_non_owners_view_collaborators: z
      .boolean()
      .meta({
        description:
          'Restricts collaborators who are not the owner of\nthis folder from viewing other collaborations on\nthis folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.\n\nWhen setting this field to `false`, it is required\nto also set `can_non_owners_invite_collaborators` to\n`false` if it has not already been set.',
        examples: [true],
      })
      .exactOptional(),
    collections: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({
                description: 'The unique identifier for this object',
                examples: ['11446498'],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'The type for this object', examples: ['file'] })
              .exactOptional(),
          })
          .meta({ description: 'The bare basic reference for an object' }),
      )
      .meta({
        description:
          'An array of collections to make this folder\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe folder from all collections.\n\n[1]: ../advanced-files-and-folders/#get-collections',
      })
      .exactOptional(),
    description: z
      .string()
      .max(256)
      .meta({
        description: 'The optional description of this folder',
        examples: ['Legal contracts for the new ACME deal'],
      })
      .exactOptional(),
    folder_upload_email: z
      .intersection(
        z
          .object({
            access: z
              .enum(['open', 'collaborators'])
              .meta({
                description:
                  'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                examples: ['open'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The Write Folder Upload Email object' }),
        z
          .any()
          .meta({
            description:
              'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.\n\nSetting the value to `null` will disable the email address.',
          }),
      )
      .exactOptional(),
    is_collaboration_restricted_to_enterprise: z
      .boolean()
      .meta({
        description:
          'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
        examples: [true],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The optional new name for this folder.', examples: ['New Folder'] })
      .exactOptional(),
    parent: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the new parent folder', examples: ['0'] })
          .exactOptional(),
      })
      .meta({
        description:
          'The parent folder for this folder. Use this to move\nthe folder or to restore it out of the trash.',
      })
      .exactOptional(),
    shared_link: z
      .intersection(
        z
          .object({
            access: z
              .enum(['open', 'company', 'collaborators'])
              .meta({
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                examples: ['open'],
              })
              .exactOptional(),
            password: z
              .string()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                examples: ['do-not-use-this-password'],
              })
              .exactOptional(),
            permissions: z
              .object({
                can_download: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            vanity_name: z
              .string()
              .meta({
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                examples: ['my-shared-link'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
          }),
        z.any().meta({ description: 'Enables the creation of a shared link for a folder.' }),
      )
      .exactOptional(),
    sync_state: z
      .enum(['synced', 'not_synced', 'partially_synced'])
      .meta({
        description:
          "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
        examples: ['synced'],
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .min(1)
      .max(100)
      .meta({
        description:
          "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
        examples: [['approved']],
      })
      .exactOptional(),
  }),
  response: FolderSchema,
})

export const postFoldersFolderIdHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .meta({ description: 'An optional new name for the folder.', examples: ['Restored Photos'] })
      .exactOptional(),
    parent: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of parent item', examples: ['123'] })
              .exactOptional(),
          })
          .meta({ description: 'The parent for this item' }),
        z
          .any()
          .meta({
            description:
              'Specifies an optional ID of a folder to restore the folder\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the folder to if the original location\nhas been deleted.',
          }),
      )
      .exactOptional(),
  }),
  response: TrashFolderRestoredSchema,
})

export const deleteFoldersFolderIdHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({ recursive: z.stringbool().exactOptional() }),
  header: z.object({ 'if-match': z.string().exactOptional() }),
})

export const putFoldersFolderIdAddSharedLinkHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({ fields: z.string() }),
  json: z.object({
    shared_link: z
      .object({
        access: z
          .enum(['open', 'company', 'collaborators'])
          .meta({
            description:
              'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
            examples: ['open'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
            examples: ['do-not-use-this-password'],
          })
          .exactOptional(),
        permissions: z
          .object({
            can_download: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                examples: [true],
              })
              .exactOptional(),
            can_edit: z
              .boolean()
              .meta({
                description: 'This value can only be `false` for items\nwith a `type` of `folder`.',
                examples: [false],
              })
              .exactOptional(),
            can_preview: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        unshared_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        vanity_name: z
          .string()
          .min(12)
          .meta({
            description:
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            examples: ['my-shared-link'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The settings for the shared link to create on the folder.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
      })
      .exactOptional(),
  }),
  response: FolderSchema,
})

export const getFoldersFolderIdGetSharedLinkHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({ fields: z.string() }),
  response: FolderSchema,
})

export const putFoldersFolderIdRemoveSharedLinkHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({ fields: z.string() }),
  json: z.object({
    shared_link: z
      .object({})
      .nullable()
      .meta({
        description:
          'By setting this value to `null`, the shared link\nis removed from the folder.',
        examples: [null],
      })
      .exactOptional(),
  }),
  response: FolderSchema,
})

export const putFoldersFolderIdUpdateSharedLinkHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({ fields: z.string() }),
  json: z.object({
    shared_link: z
      .object({
        access: z
          .enum(['open', 'company', 'collaborators'])
          .meta({
            description:
              'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
            examples: ['open'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
            examples: ['do-not-use-this-password'],
          })
          .exactOptional(),
        permissions: z
          .object({
            can_download: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                examples: [true],
              })
              .exactOptional(),
            can_edit: z
              .boolean()
              .meta({
                description: 'This value can only be `false` for items\nwith a `type` of `folder`.',
                examples: [false],
              })
              .exactOptional(),
            can_preview: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        unshared_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        vanity_name: z
          .string()
          .min(12)
          .meta({
            description:
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            examples: ['my-shared-link'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The settings for the shared link to update.' })
      .exactOptional(),
  }),
  response: FolderSchema,
})

export const getFoldersFolderIdCollaborationsHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: CollaborationsSchema,
})

export const postFoldersFolderIdCopyHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description:
          'An optional new name for the copied folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
        examples: ['New Folder'],
      })
      .exactOptional(),
    parent: z
      .object({ id: z.string().meta({ description: 'The ID of parent folder', examples: ['0'] }) })
      .meta({ description: 'The destination folder to copy the folder to.' }),
  }),
  response: FolderSchema,
})

export const getFoldersFolderIdItemsHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    usemarker: z.stringbool().exactOptional(),
    marker: z.string().exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    sort: z.enum(['id', 'name', 'date', 'size']).exactOptional(),
    direction: z.enum(['ASC', 'DESC']).exactOptional(),
  }),
  header: z.object({ boxapi: z.string().exactOptional() }),
  response: ItemsSchema,
})

export const getFoldersFolderIdMetadataHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  response: MetadatasSchema,
})

export const getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({ param: z.object({ folder_id: z.string() }), response: ClassificationSchema })

export const putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: z.object({ folder_id: z.string() }),
    json: z
      .array(
        z
          .object({
            op: z
              .literal('replace')
              .meta({ description: '`replace`', examples: ['replace'] })
              .exactOptional(),
            path: z
              .literal('/Box__Security__Classification__Key')
              .meta({
                description: '`/Box__Security__Classification__Key`',
                examples: ['/Box__Security__Classification__Key'],
              })
              .exactOptional(),
            value: z
              .string()
              .meta({
                description:
                  'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
                examples: ['Sensitive'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
          }),
      )
      .meta({
        description:
          'A list containing the one change to make, to\nupdate the classification label.',
      }),
    response: ClassificationSchema,
  })

export const postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: z.object({ folder_id: z.string() }),
    json: z.object({
      Box__Security__Classification__Key: z
        .string()
        .meta({
          description:
            'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
          examples: ['Sensitive'],
        })
        .exactOptional(),
    }),
    response: ClassificationSchema,
  })

export const deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({ param: z.object({ folder_id: z.string() }) })

export const getFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: z.object({
    folder_id: z.string(),
    scope: z.enum(['global', 'enterprise']),
    template_key: z.string(),
  }),
  response: MetadataSchema,
})

export const putFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: z.object({
    folder_id: z.string(),
    scope: z.enum(['global', 'enterprise']),
    template_key: z.string(),
  }),
  json: z
    .array(
      z
        .object({
          from: z
            .string()
            .meta({
              description:
                'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
              examples: ['/nextState'],
            })
            .exactOptional(),
          op: z
            .enum(['add', 'replace', 'remove', 'test', 'move', 'copy'])
            .meta({
              description:
                'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
              examples: ['add'],
            })
            .exactOptional(),
          path: z
            .string()
            .meta({
              description:
                'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
              examples: ['/currentState'],
            })
            .exactOptional(),
          value: z
            .string()
            .meta({
              description:
                'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
              examples: ['reviewed'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
        }),
    )
    .meta({
      description:
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
    }),
  response: MetadataSchema,
})

export const postFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: z.object({
    folder_id: z.string(),
    scope: z.enum(['global', 'enterprise']),
    template_key: z.string(),
  }),
  json: z
    .record(
      z.string(),
      z
        .string()
        .meta({
          description:
            'A value for each of the fields that are present on the metadata\ntemplate.\n\nFor the `global.properties` template this can be an a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored on the template.',
          examples: ['Aaron Levie'],
        }),
    )
    .meta({ examples: [{ name: 'Aaron Levie' }] }),
  response: MetadataSchema,
})

export const deleteFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: z.object({
    folder_id: z.string(),
    scope: z.enum(['global', 'enterprise']),
    template_key: z.string(),
  }),
})

export const getFoldersFolderIdTrashHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: TrashFolderSchema,
})

export const deleteFoldersFolderIdTrashHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
})

export const getFoldersFolderIdWatermarkHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  response: WatermarkSchema,
})

export const putFoldersFolderIdWatermarkHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
  json: z.object({
    watermark: z
      .object({
        imprint: z
          .literal('default')
          .meta({
            description: 'The type of watermark to apply.\n\nCurrently only supports one option.',
            examples: ['default'],
          }),
      })
      .meta({ description: 'The watermark to imprint on the folder' }),
  }),
  response: WatermarkSchema,
})

export const deleteFoldersFolderIdWatermarkHandler = defineHandler({
  param: z.object({ folder_id: z.string() }),
})

export const postGroupMembershipsHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    configurable_permissions: z
      .record(
        z.string(),
        z
          .boolean()
          .meta({ description: 'A key value pair of custom permissions.', examples: [true] }),
      )
      .meta({
        description:
          'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
        examples: [{ can_run_reports: true }],
      })
      .exactOptional(),
    group: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the group to add the user to', examples: ['4545523'] }),
      })
      .meta({ description: 'The group to add the user to.' }),
    role: z
      .enum(['member', 'admin'])
      .meta({ description: 'The role of the user in the group.', examples: ['member'] })
      .exactOptional(),
    user: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the user to add to the group', examples: ['1434325'] }),
      })
      .meta({ description: 'The user to add to the group.' }),
  }),
  response: GroupMembershipSchema,
})

export const getGroupMembershipsGroupMembershipIdHandler = defineHandler({
  param: z.object({ group_membership_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GroupMembershipSchema,
})

export const putGroupMembershipsGroupMembershipIdHandler = defineHandler({
  param: z.object({ group_membership_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    configurable_permissions: z
      .record(
        z.string(),
        z
          .boolean()
          .meta({ description: 'A key value pair of custom permissions.', examples: [true] }),
      )
      .meta({
        description:
          'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
        examples: [{ can_run_reports: true }],
      })
      .exactOptional(),
    role: z
      .enum(['member', 'admin'])
      .meta({ description: 'The role of the user in the group.', examples: ['member'] })
      .exactOptional(),
  }),
  response: GroupMembershipSchema,
})

export const deleteGroupMembershipsGroupMembershipIdHandler = defineHandler({
  param: z.object({ group_membership_id: z.string() }),
})

export const getGroupsHandler = defineHandler({
  query: z.object({
    filter_term: z.string().exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: GroupsSchema,
})

export const postGroupsHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .max(255)
      .meta({
        description: 'A human readable description of the group.',
        examples: ['"Customer Support Group - as imported from Active Directory"'],
      })
      .exactOptional(),
    external_sync_identifier: z
      .string()
      .meta({
        description:
          'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
        examples: ['AD:123456'],
      })
      .exactOptional(),
    invitability_level: z
      .enum(['admins_only', 'admins_and_members', 'all_managed_users'])
      .meta({
        description:
          "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
        examples: ['admins_only'],
      })
      .exactOptional(),
    member_viewability_level: z
      .enum(['admins_only', 'admins_and_members', 'all_managed_users'])
      .meta({
        description:
          "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
        examples: ['admins_only'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
        examples: ['Customer Support'],
      }),
    provenance: z
      .string()
      .max(255)
      .meta({
        description:
          'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
        examples: ['Active Directory'],
      })
      .exactOptional(),
  }),
  response: GroupSchema,
})

export const postGroupsTerminateSessionsHandler = defineHandler({
  json: z.object({
    group_ids: z
      .array(z.string())
      .meta({ description: 'A list of group IDs', examples: [['123456', '456789']] }),
  }),
  response: SessionTerminationMessageSchema,
})

export const getGroupsGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GroupSchema,
})

export const putGroupsGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .max(255)
      .meta({
        description: 'A human readable description of the group.',
        examples: ['"Customer Support Group - as imported from Active Directory"'],
      })
      .exactOptional(),
    external_sync_identifier: z
      .string()
      .meta({
        description:
          'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
        examples: ['AD:123456'],
      })
      .exactOptional(),
    invitability_level: z
      .enum(['admins_only', 'admins_and_members', 'all_managed_users'])
      .meta({
        description:
          "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
        examples: ['admins_only'],
      })
      .exactOptional(),
    member_viewability_level: z
      .enum(['admins_only', 'admins_and_members', 'all_managed_users'])
      .meta({
        description:
          "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
        examples: ['admins_only'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the new group to be created. Must be unique within the\nenterprise.',
        examples: ['Customer Support'],
      })
      .exactOptional(),
    provenance: z
      .string()
      .max(255)
      .meta({
        description:
          'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
        examples: ['Active Directory'],
      })
      .exactOptional(),
  }),
  response: GroupSchema,
})

export const deleteGroupsGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
})

export const getGroupsGroupIdCollaborationsHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: CollaborationsSchema,
})

export const getGroupsGroupIdMembershipsHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: GroupMembershipsSchema,
})

export const postInvitesHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    actionable_by: z
      .looseObject({
        login: z
          .string()
          .meta({ description: 'The login of the invited user', examples: ['john@example.com'] })
          .exactOptional(),
      })
      .refine((val) => ['id'].every((key) => key in val))
      .meta({ description: 'The user to invite' }),
    enterprise: z
      .object({
        id: z.string().meta({ description: 'The ID of the enterprise', examples: ['1232234'] }),
      })
      .meta({ description: 'The enterprise to invite the user to' }),
  }),
  response: InviteSchema,
})

export const getInvitesInviteIdHandler = defineHandler({
  param: z.object({ invite_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: InviteSchema,
})

export const getLegalHoldPoliciesHandler = defineHandler({
  query: z.object({
    policy_name: z.string().exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: LegalHoldPoliciesSchema,
})

export const postLegalHoldPoliciesHandler = defineHandler({
  json: z.object({
    description: z
      .string()
      .max(500)
      .meta({
        description: 'A description for the policy.',
        examples: ['A custom policy for the sales team'],
      })
      .exactOptional(),
    filter_ended_at: z.iso
      .datetime({ offset: true })
      .max(500)
      .meta({
        description:
          'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
        examples: ['2012-12-18T10:53:43-08:00'],
      })
      .exactOptional(),
    filter_started_at: z.iso
      .datetime({ offset: true })
      .max(500)
      .meta({
        description:
          'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    is_ongoing: z
      .boolean()
      .meta({
        description:
          'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
        examples: [true],
      })
      .exactOptional(),
    policy_name: z
      .string()
      .max(254)
      .meta({ description: 'The name of the policy.', examples: ['Sales Policy'] }),
  }),
  response: LegalHoldPolicySchema,
})

export const getLegalHoldPoliciesLegalHoldPolicyIdHandler = defineHandler({
  param: z.object({ legal_hold_policy_id: z.string() }),
  response: LegalHoldPolicySchema,
})

export const putLegalHoldPoliciesLegalHoldPolicyIdHandler = defineHandler({
  param: z.object({ legal_hold_policy_id: z.string() }),
  json: z.object({
    description: z
      .string()
      .max(500)
      .meta({
        description: 'A description for the policy.',
        examples: ['A custom policy for the sales team'],
      })
      .exactOptional(),
    policy_name: z
      .string()
      .max(254)
      .meta({ description: 'The name of the policy.', examples: ['Sales Policy'] })
      .exactOptional(),
    release_notes: z
      .string()
      .max(500)
      .meta({
        description: 'Notes around why the policy was released.',
        examples: ['Required for GDPR'],
      })
      .exactOptional(),
  }),
  response: LegalHoldPolicySchema,
})

export const deleteLegalHoldPoliciesLegalHoldPolicyIdHandler = defineHandler({
  param: z.object({ legal_hold_policy_id: z.string() }),
})

export const getLegalHoldPolicyAssignmentsHandler = defineHandler({
  query: z.object({
    policy_id: z.string(),
    assign_to_type: z.enum(['file', 'file_version', 'folder', 'user']).exactOptional(),
    assign_to_id: z.string().exactOptional(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: LegalHoldPolicyAssignmentsSchema,
})

export const postLegalHoldPolicyAssignmentsHandler = defineHandler({
  json: z.object({
    assign_to: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of item to assign the policy to', examples: ['6564564'] }),
        type: z
          .enum(['file', 'file_version', 'folder', 'user'])
          .meta({ description: 'The type of item to assign the policy to', examples: ['folder'] }),
      })
      .meta({ description: 'The item to assign the policy to' }),
    policy_id: z
      .string()
      .meta({ description: 'The ID of the policy to assign.', examples: ['123244'] }),
  }),
  response: LegalHoldPolicyAssignmentSchema,
})

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdHandler = defineHandler({
  param: z.object({ legal_hold_policy_assignment_id: z.string() }),
  response: LegalHoldPolicyAssignmentSchema,
})

export const deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdHandler = defineHandler({
  param: z.object({ legal_hold_policy_assignment_id: z.string() }),
})

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldHandler =
  defineHandler({
    param: z.object({ legal_hold_policy_assignment_id: z.string() }),
    query: z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
    response: FileVersionLegalHoldsSchema,
  })

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldHandler =
  defineHandler({
    param: z.object({ legal_hold_policy_assignment_id: z.string() }),
    query: z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
    response: FileVersionLegalHoldsSchema,
  })

export const getMetadataCascadePoliciesHandler = defineHandler({
  query: z.object({
    folder_id: z.string(),
    owner_enterprise_id: z.string().exactOptional(),
    marker: z.string().exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: MetadataCascadePoliciesSchema,
})

export const postMetadataCascadePoliciesHandler = defineHandler({
  json: z.object({
    folder_id: z
      .string()
      .meta({
        description:
          'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
        examples: ['1234567'],
      }),
    scope: z
      .enum(['global', 'enterprise'])
      .meta({
        description:
          'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
        examples: ['enterprise'],
      }),
    templateKey: z
      .string()
      .meta({
        description:
          "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
        examples: ['productInfo'],
      }),
  }),
  response: MetadataCascadePolicySchema,
})

export const getMetadataCascadePoliciesMetadataCascadePolicyIdHandler = defineHandler({
  param: z.object({ metadata_cascade_policy_id: z.string() }),
  response: MetadataCascadePolicySchema,
})

export const deleteMetadataCascadePoliciesMetadataCascadePolicyIdHandler = defineHandler({
  param: z.object({ metadata_cascade_policy_id: z.string() }),
})

export const postMetadataCascadePoliciesMetadataCascadePolicyIdApplyHandler = defineHandler({
  param: z.object({ metadata_cascade_policy_id: z.string() }),
  json: z.object({
    conflict_resolution: z
      .enum(['none', 'overwrite'])
      .meta({
        description:
          'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
        examples: ['none'],
      }),
  }),
})

export const postMetadataQueriesExecuteReadHandler = defineHandler({
  json: MetadataQuerySchema,
  response: MetadataQueryResultsSchema,
})

export const getMetadataQueryIndicesHandler = defineHandler({
  query: z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }),
  response: MetadataQueryIndicesSchema,
})

export const getMetadataTemplatesHandler = defineHandler({
  query: z.object({ metadata_instance_id: z.uuid() }),
  response: MetadataTemplatesSchema,
})

export const getMetadataTemplatesEnterpriseHandler = defineHandler({
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: MetadataTemplatesSchema,
})

export const getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaHandler =
  defineHandler({ response: ClassificationTemplateSchema })

export const deleteMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaHandler =
  defineHandler({})

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddHandler =
  defineHandler({
    json: z
      .array(
        z
          .object({
            data: z
              .object({
                classification: z
                  .object({
                    classificationDefinition: z
                      .string()
                      .meta({
                        description: 'A longer description of the classification.',
                        examples: ['Sensitive information that must not be shared.'],
                      })
                      .exactOptional(),
                    colorID: z
                      .number()
                      .meta({
                        description:
                          'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                        examples: [4],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Additional details for the classification.' })
                  .exactOptional(),
                key: z
                  .string()
                  .meta({
                    description:
                      'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
                    examples: ['Sensitive'],
                  }),
              })
              .meta({ description: 'The details of the classification to add.' }),
            fieldKey: z
              .string()
              .meta({
                description: '`Box__Security__Classification__Key`',
                examples: ['Box__Security__Classification__Key'],
              }),
            op: z.string().meta({ description: '`addEnumOption`', examples: ['addEnumOption'] }),
          })
          .meta({ description: 'A single classification to add to the enterprise.' }),
      )
      .meta({
        description:
          "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
      }),
    response: ClassificationTemplateSchema,
  })

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaDeleteHandler =
  defineHandler({
    json: z
      .array(
        z
          .object({
            enumOptionKey: z
              .string()
              .meta({
                description: 'The label of the classification to remove.',
                examples: ['Sensitive'],
              }),
            fieldKey: z
              .string()
              .meta({
                description: '`Box__Security__Classification__Key`',
                examples: ['Box__Security__Classification__Key'],
              }),
            op: z
              .string()
              .meta({ description: '`removeEnumOption`', examples: ['removeEnumOption'] }),
          })
          .meta({ description: 'A single classification to remove.' }),
      )
      .meta({ description: 'An array that contains one or more classifications to remove.' }),
    response: ClassificationTemplateSchema,
  })

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateHandler =
  defineHandler({
    json: z
      .array(
        z
          .object({
            data: z
              .object({
                classification: z
                  .object({
                    classificationDefinition: z
                      .string()
                      .meta({
                        description: 'A longer description of the classification.',
                        examples: ['Sensitive information that must not be shared.'],
                      })
                      .exactOptional(),
                    colorID: z
                      .number()
                      .meta({
                        description:
                          'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                        examples: [4],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Additional details for the classification.' })
                  .exactOptional(),
                key: z
                  .string()
                  .meta({
                    description:
                      'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
                    examples: ['Very Sensitive'],
                  }),
              })
              .meta({ description: 'The details of the updated classification.' }),
            enumOptionKey: z
              .string()
              .meta({
                description: 'The original label of the classification to change.',
                examples: ['Sensitive'],
              }),
            fieldKey: z
              .string()
              .meta({
                description: '`Box__Security__Classification__Key`',
                examples: ['Box__Security__Classification__Key'],
              }),
            op: z.string().meta({ description: '`editEnumOption`', examples: ['editEnumOption'] }),
          })
          .meta({ description: 'A single classification to update.' }),
      )
      .meta({ description: 'An array that contains one or more classifications to update.' }),
    response: ClassificationTemplateSchema,
  })

export const getMetadataTemplatesGlobalHandler = defineHandler({
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: MetadataTemplatesSchema,
})

export const postMetadataTemplatesSchemaHandler = defineHandler({
  json: z.object({
    copyInstanceOnItemCopy: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
        examples: [true],
      })
      .exactOptional(),
    displayName: z
      .string()
      .max(4096)
      .meta({ description: 'The display name of the template.', examples: ['Product Info'] }),
    fields: z
      .array(
        z
          .object({
            description: z
              .string()
              .max(4096)
              .meta({
                description: 'A description of the field. This is not shown to the user.',
                examples: ['The category'],
              })
              .exactOptional(),
            displayName: z
              .string()
              .max(4096)
              .meta({
                description:
                  'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                examples: ['Category'],
              }),
            hidden: z
              .boolean()
              .meta({
                description:
                  'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                examples: [true],
              })
              .exactOptional(),
            key: z
              .string()
              .max(256)
              .meta({
                description:
                  'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                examples: ['category'],
              }),
            options: z
              .array(
                z
                  .object({
                    key: z
                      .string()
                      .meta({
                        description:
                          'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                        examples: ['Category 1'],
                      }),
                  })
                  .meta({
                    description:
                      'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                  }),
              )
              .meta({
                description:
                  'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
              })
              .exactOptional(),
            type: z
              .enum(['string', 'float', 'date', 'enum', 'multiSelect'])
              .meta({
                description:
                  'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
                examples: ['string'],
              }),
          })
          .meta({
            description:
              'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
          }),
      )
      .meta({
        description:
          'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
        examples: [true],
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
        examples: ['enterprise'],
      }),
    templateKey: z
      .string()
      .regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
      .max(64)
      .meta({
        description:
          'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
        examples: ['productInfo'],
      })
      .exactOptional(),
  }),
  response: MetadataTemplateSchema,
})

export const postMetadataTemplatesSchemaClassificationsHandler = defineHandler({
  json: z.object({
    copyInstanceOnItemCopy: z
      .boolean()
      .meta({ description: '`false`', examples: [false] })
      .exactOptional(),
    displayName: z
      .literal('Classification')
      .meta({ description: '`Classification`', examples: ['Classification'] }),
    fields: z
      .array(
        z
          .object({
            displayName: z
              .literal('Classification')
              .meta({ description: '`Classification`', examples: ['Classification'] })
              .exactOptional(),
            hidden: z
              .boolean()
              .meta({ description: '`false`', examples: [false] })
              .exactOptional(),
            key: z
              .literal('Box__Security__Classification__Key')
              .meta({
                description: '`Box__Security__Classification__Key`',
                examples: ['Box__Security__Classification__Key'],
              })
              .exactOptional(),
            options: z
              .array(
                z
                  .object({
                    key: z
                      .string()
                      .meta({
                        description:
                          'The display name and key this classification. This\nwill be show in the Box UI.',
                        examples: ['Sensitive'],
                      })
                      .exactOptional(),
                    staticConfig: z
                      .object({
                        classification: z
                          .object({
                            classificationDefinition: z
                              .string()
                              .meta({
                                description: 'A longer description of the classification.',
                                examples: ['Sensitive information'],
                              })
                              .exactOptional(),
                            colorID: z
                              .number()
                              .meta({
                                description:
                                  'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                                examples: [4],
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Additional information about the classification.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Additional information about the classification.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'An individual classification.' }),
              )
              .meta({
                description:
                  'The actual list of classifications that are present on\nthis template.',
              })
              .exactOptional(),
            type: z
              .literal('enum')
              .meta({ description: '`enum`', examples: ['enum'] })
              .exactOptional(),
          })
          .meta({
            description: 'The `enum` field which holds all the valid classification\nvalues.',
          }),
      )
      .meta({
        description:
          'The classification template holds one field, which holds\nall the valid classification values.',
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({ description: '`false`', examples: [false] })
      .exactOptional(),
    scope: z
      .literal('enterprise')
      .meta({
        description:
          'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
        examples: ['enterprise'],
      }),
    templateKey: z
      .literal('securityClassification-6VMVochwUWo')
      .meta({
        description: '`securityClassification-6VMVochwUWo`',
        examples: ['securityClassification-6VMVochwUWo'],
      })
      .exactOptional(),
  }),
  response: ClassificationTemplateSchema,
})

export const getMetadataTemplatesScopeTemplateKeySchemaHandler = defineHandler({
  param: z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }),
  response: MetadataTemplateSchema,
})

export const putMetadataTemplatesScopeTemplateKeySchemaHandler = defineHandler({
  param: z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }),
  json: z
    .array(
      z
        .object({
          data: z
            .record(
              z.string(),
              z
                .string()
                .meta({
                  description: 'The value of a custom data entry.',
                  examples: ['Aaron Levie'],
                }),
            )
            .meta({
              description:
                'The data for the operation. This will vary depending on the\noperation being performed.',
              examples: [{ name: 'Aaron Levie' }],
            })
            .exactOptional(),
          enumOptionKey: z
            .string()
            .meta({
              description:
                'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
              examples: ['option1'],
            })
            .exactOptional(),
          enumOptionKeys: z
            .array(z.string())
            .meta({
              description:
                'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
              examples: [['option1', 'option2', 'option3']],
            })
            .exactOptional(),
          fieldKey: z
            .string()
            .meta({
              description:
                'For operations that affect a single field this defines the key of\nthe field that is affected.',
              examples: ['category'],
            })
            .exactOptional(),
          fieldKeys: z
            .array(z.string())
            .meta({
              description:
                'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
              examples: [['category', 'name']],
            })
            .exactOptional(),
          multiSelectOptionKey: z
            .string()
            .meta({
              description:
                'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
              examples: ['option1'],
            })
            .exactOptional(),
          multiSelectOptionKeys: z
            .array(z.string())
            .meta({
              description:
                'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
              examples: [['option1', 'option2', 'option3']],
            })
            .exactOptional(),
          op: z
            .enum([
              'editTemplate',
              'addField',
              'reorderFields',
              'addEnumOption',
              'reorderEnumOptions',
              'reorderMultiSelectOptions',
              'addMultiSelectOption',
              'editField',
              'removeField',
              'editEnumOption',
              'removeEnumOption',
              'editMultiSelectOption',
              'removeMultiSelectOption',
            ])
            .meta({
              description:
                'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
              examples: ['addEnumOption'],
            }),
        })
        .meta({
          description:
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
        }),
    )
    .meta({
      description:
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
    }),
  response: MetadataTemplateSchema,
})

export const deleteMetadataTemplatesScopeTemplateKeySchemaHandler = defineHandler({
  param: z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }),
})

export const getMetadataTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  response: MetadataTemplateSchema,
})

export const postOauth2RevokeHandler = defineHandler({ form: PostOAuth2RevokeSchema })

export const postOauth2TokenHandler = defineHandler({
  form: PostOAuth2TokenSchema,
  response: AccessTokenSchema,
})

export const postOauth2TokenRefreshHandler = defineHandler({
  form: PostOAuth2TokenRefreshAccessTokenSchema,
  response: AccessTokenSchema,
})

export const getRecentItemsHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    marker: z.string().exactOptional(),
  }),
  response: RecentItemsSchema,
})

export const getRetentionPoliciesHandler = defineHandler({
  query: z.object({
    policy_name: z.string().exactOptional(),
    policy_type: z.enum(['finite', 'indefinite']).exactOptional(),
    created_by_user_id: z.string().exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    marker: z.string().exactOptional(),
  }),
  response: RetentionPoliciesSchema,
})

export const postRetentionPoliciesHandler = defineHandler({
  json: z.object({
    are_owners_notified: z
      .union([z.literal(true), z.literal(false)])
      .meta({
        description:
          'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
        examples: [true],
      })
      .exactOptional(),
    can_owner_extend_retention: z
      .union([z.literal(true), z.literal(false)])
      .meta({
        description: 'Whether the owner of a file will be allowed to\nextend the retention.',
        examples: [true],
      })
      .exactOptional(),
    custom_notification_recipients: z
      .array(UserMiniSchema)
      .meta({
        description:
          'A list of users notified when\nthe retention policy duration is about to end.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The additional text description of the retention policy.',
        examples: ['Policy to retain all reports for at least one month'],
      })
      .exactOptional(),
    disposition_action: z
      .enum(['permanently_delete', 'remove_retention'])
      .meta({
        description:
          'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
        examples: ['permanently_delete'],
      }),
    policy_name: z
      .string()
      .meta({ description: 'The name for the retention policy', examples: ['Some Policy Name'] }),
    policy_type: z
      .enum(['finite', 'indefinite'])
      .meta({
        description:
          'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
        examples: ['finite'],
      }),
    retention_length: z
      .string()
      .meta({
        description:
          'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
        examples: ['365'],
      })
      .exactOptional(),
    retention_type: z
      .enum(['modifiable', 'non-modifiable'])
      .meta({
        description:
          'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
        examples: ['modifiable'],
      })
      .exactOptional(),
  }),
  response: RetentionPolicySchema,
})

export const getRetentionPoliciesRetentionPolicyIdHandler = defineHandler({
  param: z.object({ retention_policy_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: RetentionPolicySchema,
})

export const putRetentionPoliciesRetentionPolicyIdHandler = defineHandler({
  param: z.object({ retention_policy_id: z.string() }),
  json: z.object({
    are_owners_notified: z
      .union([z.literal(true), z.literal(false)])
      .meta({
        description:
          'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
        examples: [false],
      })
      .exactOptional(),
    can_owner_extend_retention: z
      .boolean()
      .meta({
        description:
          'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
        examples: [false],
      })
      .exactOptional(),
    custom_notification_recipients: z
      .array(UserMiniSchema)
      .meta({
        description: 'A list of users notified when the retention duration is about to end.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The additional text description of the retention policy.',
        examples: ['Policy to retain all reports for at least one month'],
      })
      .exactOptional(),
    disposition_action: z
      .enum(['permanently_delete', 'remove_retention'])
      .meta({
        description:
          'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
        examples: ['permanently_delete'],
      })
      .exactOptional(),
    policy_name: z
      .string()
      .meta({ description: 'The name for the retention policy', examples: ['Some Policy Name'] })
      .exactOptional(),
    retention_length: z
      .string()
      .meta({
        description:
          'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
        examples: ['365'],
      })
      .exactOptional(),
    retention_type: z
      .string()
      .meta({
        description:
          'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
        examples: ['non-modifiable'],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
        examples: ['retired'],
      })
      .exactOptional(),
  }),
  response: RetentionPolicySchema,
})

export const deleteRetentionPoliciesRetentionPolicyIdHandler = defineHandler({
  param: z.object({ retention_policy_id: z.string() }),
})

export const getRetentionPoliciesRetentionPolicyIdAssignmentsHandler = defineHandler({
  param: z.object({ retention_policy_id: z.string() }),
  query: z.object({
    type: z.enum(['folder', 'enterprise', 'metadata_template']).exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: RetentionPolicyAssignmentsSchema,
})

export const postRetentionPolicyAssignmentsHandler = defineHandler({
  json: z.object({
    assign_to: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
            examples: ['6564564'],
          }),
        type: z
          .enum(['enterprise', 'folder', 'metadata_template'])
          .meta({
            description: 'The type of item to assign the policy to.',
            examples: ['metadata_template'],
          }),
      })
      .meta({ description: 'The item to assign the policy to' }),
    filter_fields: z
      .array(
        z.object({
          field: z
            .string()
            .meta({
              description: 'The metadata attribute key id.',
              examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
            })
            .exactOptional(),
          value: z
            .string()
            .meta({
              description:
                'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
              examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
      })
      .exactOptional(),
    policy_id: z
      .string()
      .meta({ description: 'The ID of the retention policy to assign', examples: ['173463'] }),
    start_date_field: z
      .string()
      .meta({
        description:
          "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
        examples: ['upload_date'],
      })
      .exactOptional(),
  }),
  response: RetentionPolicyAssignmentSchema,
})

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdHandler = defineHandler({
  param: z.object({ retention_policy_assignment_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: RetentionPolicyAssignmentSchema,
})

export const deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdHandler = defineHandler({
  param: z.object({ retention_policy_assignment_id: z.string() }),
})

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionHandler =
  defineHandler({
    param: z.object({ retention_policy_assignment_id: z.string() }),
    query: z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
    response: FilesUnderRetentionSchema,
  })

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionHandler =
  defineHandler({
    param: z.object({ retention_policy_assignment_id: z.string() }),
    query: z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
    response: FilesUnderRetentionSchema,
  })

export const getSearchHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    scope: z.enum(['user_content', 'enterprise_content']).default('user_content').exactOptional(),
    file_extensions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    created_at_range: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    updated_at_range: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    size_range: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    owner_user_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    recent_updater_user_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ancestor_folder_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    content_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['name', 'description', 'file_content', 'comments', 'tag'])),
      )
      .exactOptional(),
    type: z.enum(['file', 'folder', 'web_link']).exactOptional(),
    trash_content: z
      .enum(['non_trashed_only', 'trashed_only'])
      .default('non_trashed_only')
      .exactOptional(),
    mdfilters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z
              .object({
                filters: z
                  .intersection(
                    z.intersection(
                      z.union([
                        MetadataFieldFilterStringSchema,
                        z
                          .record(
                            z.string(),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  'A mapping between a metadata `float` field key and\nthe value to match search results on.',
                                examples: [10000],
                              }),
                          )
                          .meta({
                            description:
                              'Specifies which `float` field on the template to filter the search\nresults by.',
                            examples: [{ contractValue: 10000 }],
                          }),
                        z
                          .record(
                            z.string(),
                            z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.string()),
                              )
                              .meta({
                                description:
                                  'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                                examples: [['online', 'enterprise']],
                              }),
                          )
                          .meta({
                            description:
                              'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                            examples: [{ category: ['online', 'enterprise'] }],
                          }),
                        z
                          .record(
                            z.string(),
                            z
                              .object({
                                gt: z
                                  .preprocess(
                                    (val) =>
                                      typeof val === 'string' &&
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number(),
                                  )
                                  .meta({
                                    description:
                                      'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
                                    examples: [100000],
                                  })
                                  .exactOptional(),
                                lt: z
                                  .preprocess(
                                    (val) =>
                                      typeof val === 'string' &&
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number(),
                                  )
                                  .meta({
                                    description:
                                      'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
                                    examples: [200000],
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                                examples: [{ gt: 100000, lt: 200000 }],
                              }),
                          )
                          .meta({
                            description:
                              'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                            examples: [{ contractValue: { gt: 100000, lt: 200000 } }],
                          }),
                        MetadataFieldFilterDateRangeSchema,
                      ]),
                      z
                        .any()
                        .meta({
                          description:
                            'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
                        }),
                    ),
                    z.any().meta({ examples: [{ category: 'online', contractValue: 1000000 }] }),
                  )
                  .exactOptional(),
                scope: z
                  .enum(['global', 'enterprise', 'enterprise_{enterprise_id}'])
                  .meta({
                    description:
                      'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
                    examples: ['enterprise'],
                  })
                  .exactOptional(),
                templateKey: z
                  .string()
                  .meta({
                    description:
                      "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
                    examples: ['contract'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'A metadata template to filter the search results by.' }),
          )
          .length(1),
      )
      .meta({
        description:
          'A list of metadata templates to filter the search results by.\n\nRequired unless `query` parameter is defined.',
      })
      .exactOptional(),
    sort: z.enum(['modified_at', 'relevance']).default('relevance').exactOptional(),
    direction: z.enum(['DESC', 'ASC']).default('DESC').exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(200n)).default(30n).exactOptional(),
    include_recent_shared_links: z.stringbool().default(false).exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: z.xor([SearchResultsSchema, SearchResultsWithSharedLinksSchema]),
})

export const getSharedItemsHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional(), boxapi: z.string() }),
  response: FileSchema,
})

export const getSharedItemsFoldersHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional(), boxapi: z.string() }),
  response: FolderSchema,
})

export const getSharedItemsWebLinksHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional(), boxapi: z.string() }),
  response: WebLinkSchema,
})

export const getShieldInformationBarrierReportsHandler = defineHandler({
  query: z.object({
    shield_information_barrier_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: z.object({
    entries: z
      .array(ShieldInformationBarrierReportSchema)
      .meta({ description: 'A list of shield barrier reports.' })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
        examples: [1000],
      })
      .exactOptional(),
    next_marker: z
      .string()
      .meta({
        description: 'The marker for the start of the next page of results.',
        examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      })
      .exactOptional(),
  }),
})

export const postShieldInformationBarrierReportsHandler = defineHandler({
  json: ShieldInformationBarrierReferenceSchema,
  response: ShieldInformationBarrierReportSchema,
})

export const getShieldInformationBarrierReportsShieldInformationBarrierReportIdHandler =
  defineHandler({
    param: z.object({ shield_information_barrier_report_id: z.string() }),
    response: ShieldInformationBarrierReportSchema,
  })

export const getShieldInformationBarrierSegmentMembersHandler = defineHandler({
  query: z.object({
    shield_information_barrier_segment_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: z.object({
    entries: z.array(ShieldInformationBarrierSegmentMemberSchema).exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that value\nexceeded the maximum value\nallowed. The maximum value varies by API.',
        examples: [1000],
      })
      .exactOptional(),
    next_marker: z
      .string()
      .meta({
        description: 'The marker for the start of the next page of results.',
        examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      })
      .exactOptional(),
  }),
})

export const postShieldInformationBarrierSegmentMembersHandler = defineHandler({
  json: z.object({
    shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
    shield_information_barrier_segment: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID reference of the\nrequesting shield information barrier segment.',
            examples: ['432554'],
          })
          .exactOptional(),
        type: z
          .literal('shield_information_barrier_segment')
          .meta({
            description: 'The type of the shield barrier segment for this member.',
            examples: ['shield_information_barrier_segment'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The `type` and `id` of the\nrequested shield information barrier segment.',
      }),
    type: z
      .literal('shield_information_barrier_segment_member')
      .meta({
        description: '-| A type of the shield barrier segment member.',
        examples: ['shield_information_barrier_segment_member'],
      })
      .exactOptional(),
    user: z.intersection(
      UserBaseSchema,
      z
        .any()
        .meta({
          description:
            'The `type` and `id` of the requested shield information barrier segment Member.',
        }),
    ),
  }),
  response: ShieldInformationBarrierSegmentMemberSchema,
})

export const getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdHandler =
  defineHandler({
    param: z.object({ shield_information_barrier_segment_member_id: z.string() }),
    response: ShieldInformationBarrierSegmentMemberSchema,
  })

export const deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdHandler =
  defineHandler({ param: z.object({ shield_information_barrier_segment_member_id: z.string() }) })

export const getShieldInformationBarrierSegmentRestrictionsHandler = defineHandler({
  query: z.object({
    shield_information_barrier_segment_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: z.object({
    entries: z.array(ShieldInformationBarrierSegmentRestrictionSchema).exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
        examples: [1000],
      })
      .exactOptional(),
    next_marker: z
      .string()
      .meta({
        description: 'The marker for the start of the next page of results.',
        examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      })
      .exactOptional(),
  }),
})

export const postShieldInformationBarrierSegmentRestrictionsHandler = defineHandler({
  json: z.object({
    restricted_segment: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID reference of the restricted\nshield information barrier segment.',
            examples: ['1910967'],
          })
          .exactOptional(),
        type: z
          .literal('shield_information_barrier_segment')
          .meta({
            description: 'The type of the restricted shield\ninformation barrier segment.',
            examples: ['shield_information_barrier_segment'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The `type` and `id` of the restricted\nshield information barrier segment.',
      }),
    shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
    shield_information_barrier_segment: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID reference of the requesting\nshield information barrier segment.',
            examples: ['1910967'],
          })
          .exactOptional(),
        type: z
          .literal('shield_information_barrier_segment')
          .meta({
            description: 'The type of the shield barrier segment for this member.',
            examples: ['shield_information_barrier_segment'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The `type` and `id` of the requested\nshield information barrier segment.',
      }),
    type: z
      .literal('shield_information_barrier_segment_restriction')
      .meta({
        description: 'The type of the shield barrier segment\nrestriction for this member.',
        examples: ['shield_information_barrier_segment_restriction'],
      }),
  }),
  response: ShieldInformationBarrierSegmentRestrictionSchema,
})

export const getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdHandler =
  defineHandler({
    param: z.object({ shield_information_barrier_segment_restriction_id: z.string() }),
    response: ShieldInformationBarrierSegmentRestrictionSchema,
  })

export const deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdHandler =
  defineHandler({
    param: z.object({ shield_information_barrier_segment_restriction_id: z.string() }),
  })

export const getShieldInformationBarrierSegmentsHandler = defineHandler({
  query: z.object({
    shield_information_barrier_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: z.object({
    entries: z.array(ShieldInformationBarrierSegmentSchema).exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
        examples: [1000],
      })
      .exactOptional(),
    next_marker: z
      .string()
      .meta({
        description: 'The marker for the start of the next page of results.',
        examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      })
      .exactOptional(),
  }),
})

export const postShieldInformationBarrierSegmentsHandler = defineHandler({
  json: z.object({
    description: z
      .string()
      .meta({
        description: 'Description of the shield information barrier segment',
        examples: [
          "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
        ],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Name of the shield information barrier segment',
        examples: ['Investment Banking'],
      }),
    shield_information_barrier: ShieldInformationBarrierBaseSchema,
  }),
  response: ShieldInformationBarrierSegmentSchema,
})

export const getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler =
  defineHandler({
    param: z.object({ shield_information_barrier_segment_id: z.string() }),
    response: ShieldInformationBarrierSegmentSchema,
  })

export const putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler =
  defineHandler({
    param: z.object({ shield_information_barrier_segment_id: z.string() }),
    json: z
      .object({
        description: z
          .string()
          .nullable()
          .meta({
            description: 'The updated description for\nthe shield information barrier segment.',
            examples: [
              "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
            ],
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/\S+/)
          .meta({
            description: 'The updated name for the shield information barrier segment.',
            examples: ['Investment Banking'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
      }),
    response: ShieldInformationBarrierSegmentSchema,
  })

export const deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler =
  defineHandler({ param: z.object({ shield_information_barrier_segment_id: z.string() }) })

export const getShieldInformationBarriersHandler = defineHandler({
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: z.object({
    entries: z.array(ShieldInformationBarrierSchema).exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
        examples: [1000],
      })
      .exactOptional(),
    next_marker: z
      .string()
      .meta({
        description: 'The marker for the start of the next page of results.',
        examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      })
      .exactOptional(),
  }),
})

export const postShieldInformationBarriersHandler = defineHandler({
  json: ShieldInformationBarrierSchema,
  response: ShieldInformationBarrierSchema,
})

export const postShieldInformationBarriersChangeStatusHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({ description: 'The ID of the shield information barrier.', examples: ['1910967'] }),
    status: z
      .enum(['pending', 'disabled'])
      .meta({
        description: 'The desired status for the shield information barrier.',
        examples: ['pending'],
      }),
  }),
  response: ShieldInformationBarrierSchema,
})

export const getShieldInformationBarriersShieldInformationBarrierIdHandler = defineHandler({
  param: z.object({ shield_information_barrier_id: z.string() }),
  response: ShieldInformationBarrierSchema,
})

export const getSignRequestsHandler = defineHandler({
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: SignRequestsSchema,
})

export const postSignRequestsHandler = defineHandler({
  json: SignRequestCreateRequestSchema,
  response: SignRequestSchema,
})

export const getSignRequestsSignRequestIdHandler = defineHandler({
  param: z.object({ sign_request_id: z.string() }),
  response: SignRequestSchema,
})

export const postSignRequestsSignRequestIdCancelHandler = defineHandler({
  param: z.object({ sign_request_id: z.string() }),
  response: SignRequestSchema,
})

export const postSignRequestsSignRequestIdResendHandler = defineHandler({
  param: z.object({ sign_request_id: z.string() }),
})

export const putSkillInvocationsSkillIdHandler = defineHandler({
  param: z.object({ skill_id: z.string() }),
  json: z.object({
    file: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the file', examples: ['3243244'] })
          .exactOptional(),
        type: z
          .literal('file')
          .meta({ description: '`file`', examples: ['file'] })
          .exactOptional(),
      })
      .meta({ description: 'The file to assign the cards to.' }),
    file_version: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the file version', examples: ['731381601045'] })
          .exactOptional(),
        type: z
          .literal('file_version')
          .meta({ description: '`file_version`', examples: ['file_version'] })
          .exactOptional(),
      })
      .meta({ description: 'The optional file version to assign the cards to.' })
      .exactOptional(),
    metadata: z
      .object({
        cards: z
          .array(
            z.xor([
              SkillCardSchema,
              KeywordSkillCardSchema,
              TimelineSkillCardSchema,
              TranscriptSkillCardSchema,
              StatusSkillCardSchema,
            ]),
          )
          .meta({ description: 'A list of Box Skill cards to apply to this file.' })
          .exactOptional(),
      })
      .meta({
        description:
          'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
      }),
    status: z
      .enum(['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure'])
      .meta({
        description:
          'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
        examples: ['success'],
      }),
    usage: z
      .object({
        unit: z
          .string()
          .meta({ description: '`file`', examples: ['file'] })
          .exactOptional(),
        value: z
          .number()
          .meta({ description: '`1`', examples: [1] })
          .exactOptional(),
      })
      .meta({
        description:
          'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
      })
      .exactOptional(),
  }),
})

export const getStoragePoliciesHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: StoragePoliciesSchema,
})

export const getStoragePoliciesStoragePolicyIdHandler = defineHandler({
  param: z.object({ storage_policy_id: z.string() }),
  response: StoragePolicySchema,
})

export const getStoragePolicyAssignmentsHandler = defineHandler({
  query: z.object({
    marker: z.string().exactOptional(),
    resolved_for_type: z.enum(['user', 'enterprise']),
    resolved_for_id: z.string(),
  }),
  response: StoragePolicyAssignmentsSchema,
})

export const postStoragePolicyAssignmentsHandler = defineHandler({
  json: z.object({
    assigned_to: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the user or enterprise', examples: ['9987987'] }),
        type: z
          .enum(['user', 'enterprise'])
          .meta({ description: 'The type to assign the policy to.', examples: ['user'] }),
      })
      .meta({ description: 'The user or enterprise to assign the storage\npolicy to.' }),
    storage_policy: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the storage policy to assign.', examples: ['1434325'] }),
        type: z
          .literal('storage_policy')
          .meta({ description: 'The type to assign.', examples: ['storage_policy'] }),
      })
      .meta({ description: 'The storage policy to assign to the user or\nenterprise' }),
  }),
  response: StoragePolicyAssignmentSchema,
})

export const getStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler = defineHandler({
  param: z.object({ storage_policy_assignment_id: z.string() }),
  response: StoragePolicyAssignmentSchema,
})

export const putStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler = defineHandler({
  param: z.object({ storage_policy_assignment_id: z.string() }),
  json: z.object({
    storage_policy: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the storage policy to assign.', examples: ['1434325'] }),
        type: z
          .literal('storage_policy')
          .meta({ description: 'The type to assign.', examples: ['storage_policy'] }),
      })
      .meta({ description: 'The storage policy to assign to the user or\nenterprise' }),
  }),
  response: StoragePolicyAssignmentSchema,
})

export const deleteStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler = defineHandler({
  param: z.object({ storage_policy_assignment_id: z.string() }),
})

export const postTaskAssignmentsHandler = defineHandler({
  json: z.object({
    assign_to: z
      .object({
        id: z
          .string()
          .meta({
            description:
              'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
            examples: ['3242343'],
          })
          .exactOptional(),
        login: z
          .string()
          .meta({
            description:
              'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
            examples: ['john@example.com'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The user to assign the task to.' }),
    task: z
      .object({
        id: z.string().meta({ description: 'The ID of the task', examples: ['11446498'] }),
        type: z
          .literal('task')
          .meta({ description: 'The type of the item to assign.', examples: ['task'] }),
      })
      .meta({ description: 'The task to assign to a user.' }),
  }),
  response: TaskAssignmentSchema,
})

export const getTaskAssignmentsTaskAssignmentIdHandler = defineHandler({
  param: z.object({ task_assignment_id: z.string() }),
  response: TaskAssignmentSchema,
})

export const putTaskAssignmentsTaskAssignmentIdHandler = defineHandler({
  param: z.object({ task_assignment_id: z.string() }),
  json: z.object({
    message: z
      .string()
      .meta({
        description: 'An optional message by the assignee that can be added to the task.',
        examples: ['Looks good to me'],
      })
      .exactOptional(),
    resolution_state: z
      .enum(['completed', 'incomplete', 'approved', 'rejected'])
      .meta({
        description:
          'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
        examples: ['completed'],
      })
      .exactOptional(),
  }),
  response: TaskAssignmentSchema,
})

export const deleteTaskAssignmentsTaskAssignmentIdHandler = defineHandler({
  param: z.object({ task_assignment_id: z.string() }),
})

export const postTasksHandler = defineHandler({
  json: z.object({
    action: z
      .enum(['review', 'complete'])
      .default('review')
      .meta({
        description:
          'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected\n* `complete` defines a general task which can be completed',
        examples: ['review'],
      })
      .exactOptional(),
    completion_rule: z
      .enum(['all_assignees', 'any_assignee'])
      .default('all_assignees')
      .meta({
        description:
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
        examples: ['all_assignees'],
      })
      .exactOptional(),
    due_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Defines when the task is due. Defaults to `null` if not\nprovided.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    item: z
      .object({
        id: z.string().meta({ description: 'The ID of the file', examples: ['11446498'] }),
        type: z.literal('file').meta({ description: '`file`', examples: ['file'] }),
      })
      .meta({ description: 'The file to attach the task to.' }),
    message: z
      .string()
      .default('')
      .meta({
        description: 'An optional message to include with the task.',
        examples: ['Please review'],
      })
      .exactOptional(),
  }),
  response: TaskSchema,
})

export const getTasksTaskIdHandler = defineHandler({
  param: z.object({ task_id: z.string() }),
  response: TaskSchema,
})

export const putTasksTaskIdHandler = defineHandler({
  param: z.object({ task_id: z.string() }),
  json: z.object({
    action: z
      .enum(['review', 'complete'])
      .meta({
        description:
          'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected\n* `complete` defines a general task which can be completed',
        examples: ['review'],
      })
      .exactOptional(),
    completion_rule: z
      .enum(['all_assignees', 'any_assignee'])
      .meta({
        description:
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
        examples: ['all_assignees'],
      })
      .exactOptional(),
    due_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the task is due at.', examples: ['2012-12-12T10:53:43-08:00'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'The message included with the task.', examples: ['Please review'] })
      .exactOptional(),
  }),
  response: TaskSchema,
})

export const deleteTasksTaskIdHandler = defineHandler({ param: z.object({ task_id: z.string() }) })

export const getTasksTaskIdAssignmentsHandler = defineHandler({
  param: z.object({ task_id: z.string() }),
  response: TaskAssignmentsSchema,
})

export const getTermsOfServiceUserStatusesHandler = defineHandler({
  query: z.object({ tos_id: z.string(), user_id: z.string().exactOptional() }),
  response: TermsOfServiceUserStatusesSchema,
})

export const postTermsOfServiceUserStatusesHandler = defineHandler({
  json: z.object({
    is_accepted: z
      .boolean()
      .meta({ description: 'Whether the user has accepted the terms.', examples: [true] }),
    tos: z
      .object({
        id: z.string().meta({ description: 'The ID of terms of service', examples: ['1232132'] }),
        type: z
          .literal('terms_of_service')
          .meta({ description: 'The type of object.', examples: ['terms_of_service'] }),
      })
      .meta({ description: 'The terms of service to set the status for.' }),
    user: z
      .object({
        id: z.string().meta({ description: 'The ID of user', examples: ['3423423'] }),
        type: z.literal('user').meta({ description: 'The type of object.', examples: ['user'] }),
      })
      .meta({ description: 'The user to set the status for.' }),
  }),
  response: TermsOfServiceUserStatusSchema,
})

export const putTermsOfServiceUserStatusesTermsOfServiceUserStatusIdHandler = defineHandler({
  param: z.object({ terms_of_service_user_status_id: z.string() }),
  json: z.object({
    is_accepted: z
      .boolean()
      .meta({ description: 'Whether the user has accepted the terms.', examples: [true] }),
  }),
  response: TermsOfServiceUserStatusSchema,
})

export const getTermsOfServicesHandler = defineHandler({
  query: z.object({ tos_type: z.enum(['external', 'managed']).exactOptional() }),
  response: TermsOfServicesSchema,
})

export const postTermsOfServicesHandler = defineHandler({
  json: z.object({
    status: z
      .enum(['enabled', 'disabled'])
      .meta({ description: 'Whether this terms of service is active.', examples: ['enabled'] }),
    text: z
      .string()
      .meta({
        description:
          'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
        examples: ['By collaborating on this file you are accepting...'],
      }),
    tos_type: z
      .enum(['external', 'managed'])
      .meta({
        description: 'The type of user to set the terms of\nservice for.',
        examples: ['managed'],
      })
      .exactOptional(),
  }),
  response: TaskSchema,
})

export const getTermsOfServicesTermsOfServiceIdHandler = defineHandler({
  param: z.object({ terms_of_service_id: z.string() }),
  response: TermsOfServiceSchema,
})

export const putTermsOfServicesTermsOfServiceIdHandler = defineHandler({
  param: z.object({ terms_of_service_id: z.string() }),
  json: z.object({
    status: z
      .enum(['enabled', 'disabled'])
      .meta({ description: 'Whether this terms of service is active.', examples: ['enabled'] }),
    text: z
      .string()
      .meta({
        description:
          'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
        examples: ['By collaborating on this file you are accepting...'],
      }),
  }),
  response: TermsOfServiceSchema,
})

export const getUsersHandler = defineHandler({
  query: z.object({
    filter_term: z.string().exactOptional(),
    user_type: z.enum(['all', 'managed', 'external']).exactOptional(),
    external_app_user_id: z.string().exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    usemarker: z.stringbool().exactOptional(),
    marker: z.string().exactOptional(),
  }),
  response: UsersSchema,
})

export const postUsersHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    address: z
      .string()
      .max(255)
      .meta({
        description: 'The user’s address',
        examples: ['900 Jefferson Ave, Redwood City, CA 94063'],
      })
      .exactOptional(),
    can_see_managed_users: z
      .boolean()
      .meta({
        description: 'Whether the user can see other enterprise users in their\ncontact list',
        examples: [true],
      })
      .exactOptional(),
    external_app_user_id: z
      .string()
      .meta({
        description:
          'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
        examples: ['my-user-1234'],
      })
      .exactOptional(),
    is_exempt_from_device_limits: z
      .boolean()
      .meta({
        description: 'Whether to exempt the user from enterprise device limits',
        examples: [true],
      })
      .exactOptional(),
    is_exempt_from_login_verification: z
      .boolean()
      .meta({
        description: 'Whether the user must use two-factor authentication',
        examples: [true],
      })
      .exactOptional(),
    is_external_collab_restricted: z
      .boolean()
      .meta({
        description:
          'Whether the user is allowed to collaborate with users outside\ntheir enterprise',
        examples: [true],
      })
      .exactOptional(),
    is_platform_access_only: z
      .boolean()
      .meta({ description: 'Specifies that the user is an app user.', examples: [true] })
      .exactOptional(),
    is_sync_enabled: z
      .boolean()
      .meta({ description: 'Whether the user can use Box Sync', examples: [true] })
      .exactOptional(),
    job_title: z
      .string()
      .max(100)
      .meta({ description: 'The user’s job title', examples: ['CEO'] })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language of the user, formatted in modified version of the\n[ISO 639-1](/guides/api-calls/language-codes) format.',
        examples: ['en'],
      })
      .exactOptional(),
    login: z
      .string()
      .meta({
        description:
          'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
        examples: ['boss@box.com'],
      })
      .exactOptional(),
    name: z
      .string()
      .max(50)
      .meta({ description: 'The name of the user', examples: ['Aaron Levie'] }),
    phone: z
      .string()
      .max(100)
      .meta({ description: 'The user’s phone number', examples: ['6509241374'] })
      .exactOptional(),
    role: z
      .enum(['coadmin', 'user'])
      .meta({ description: 'The user’s enterprise role', examples: ['user'] })
      .exactOptional(),
    space_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
        examples: [11345156112],
      })
      .exactOptional(),
    status: z
      .enum(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload'])
      .meta({ description: "The user's account status", examples: ['active'] })
      .exactOptional(),
    timezone: z
      .string()
      .meta({ description: "The user's timezone", examples: ['Africa/Bujumbura'] })
      .exactOptional(),
    tracking_codes: z
      .array(TrackingCodeSchema)
      .meta({
        description:
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
      })
      .exactOptional(),
  }),
  response: UserSchema,
})

export const getUsersMeHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: UserSchema,
})

export const postUsersTerminateSessionsHandler = defineHandler({
  json: z.object({
    user_ids: z
      .array(z.string())
      .meta({ description: 'A list of user IDs', examples: [['123456', '456789']] }),
    user_logins: z
      .array(z.string())
      .meta({
        description: 'A list of user logins',
        examples: [['user@sample.com', 'user2@sample.com']],
      }),
  }),
  response: SessionTerminationMessageSchema,
})

export const getUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: UserSchema,
})

export const putUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    address: z
      .string()
      .max(255)
      .meta({
        description: 'The user’s address',
        examples: ['900 Jefferson Ave, Redwood City, CA 94063'],
      })
      .exactOptional(),
    can_see_managed_users: z
      .boolean()
      .meta({
        description: 'Whether the user can see other enterprise users in their\ncontact list',
        examples: [true],
      })
      .exactOptional(),
    enterprise: z
      .string()
      .nullable()
      .meta({
        description:
          'Set this to `null` to roll the user out of the enterprise\nand make them a free user',
        examples: [null],
      })
      .exactOptional(),
    external_app_user_id: z
      .string()
      .meta({
        description:
          'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
        examples: ['my-user-1234'],
      })
      .exactOptional(),
    is_exempt_from_device_limits: z
      .boolean()
      .meta({
        description: 'Whether to exempt the user from enterprise device limits',
        examples: [true],
      })
      .exactOptional(),
    is_exempt_from_login_verification: z
      .boolean()
      .meta({
        description: 'Whether the user must use two-factor authentication',
        examples: [true],
      })
      .exactOptional(),
    is_external_collab_restricted: z
      .boolean()
      .meta({
        description:
          'Whether the user is allowed to collaborate with users outside\ntheir enterprise',
        examples: [true],
      })
      .exactOptional(),
    is_password_reset_required: z
      .boolean()
      .meta({
        description: 'Whether the user is required to reset their password',
        examples: [true],
      })
      .exactOptional(),
    is_sync_enabled: z
      .boolean()
      .meta({ description: 'Whether the user can use Box Sync', examples: [true] })
      .exactOptional(),
    job_title: z
      .string()
      .max(100)
      .meta({ description: 'The user’s job title', examples: ['CEO'] })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language of the user, formatted in modified version of the\n[ISO 639-1](/guides/api-calls/language-codes) format.',
        examples: ['en'],
      })
      .exactOptional(),
    login: z
      .string()
      .meta({
        description:
          "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
        examples: ['somename@box.com'],
      })
      .exactOptional(),
    name: z
      .string()
      .max(50)
      .meta({ description: 'The name of the user', examples: ['Aaron Levie'] })
      .exactOptional(),
    notification_email: z
      .object({
        email: z
          .string()
          .meta({
            description: 'The email address to send the notifications to.',
            examples: ['notifications@example.com'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
      })
      .exactOptional(),
    notify: z
      .boolean()
      .meta({
        description:
          'Whether the user should receive an email when they\nare rolled out of an enterprise',
        examples: [true],
      })
      .exactOptional(),
    phone: z
      .string()
      .max(100)
      .meta({ description: 'The user’s phone number', examples: ['6509241374'] })
      .exactOptional(),
    role: z
      .enum(['coadmin', 'user'])
      .meta({ description: 'The user’s enterprise role', examples: ['user'] })
      .exactOptional(),
    space_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
        examples: [11345156112],
      })
      .exactOptional(),
    status: z
      .enum(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload'])
      .meta({ description: "The user's account status", examples: ['active'] })
      .exactOptional(),
    timezone: z
      .string()
      .meta({ description: "The user's timezone", examples: ['Africa/Bujumbura'] })
      .exactOptional(),
    tracking_codes: z
      .array(TrackingCodeSchema)
      .meta({
        description:
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
      })
      .exactOptional(),
  }),
  response: UserSchema,
})

export const deleteUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    notify: z.stringbool().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
})

export const getUsersUserIdAvatarHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
})

export const postUsersUserIdAvatarHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  form: z.object({
    pic: z
      .file()
      .meta({
        description:
          'The image file to be uploaded to Box.\nAccepted file extensions are `.jpg` or `.png`.\nThe maximum file size is 1MB.',
      }),
  }),
  response: UserAvatarSchema,
})

export const deleteUsersUserIdAvatarHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
})

export const getUsersUserIdEmailAliasesHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: EmailAliasesSchema,
})

export const postUsersUserIdEmailAliasesHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: z.object({
    email: z
      .string()
      .meta({
        description:
          'The email address to add to the account as an alias.\n\nNote: The domain of the email alias needs to be registered\n to your enterprise.\nSee the [domain verification guide](\n  https://support.box.com/hc/en-us/articles/4408619650579-Domain-Verification\n  ) for steps to add a new domain.',
        examples: ['alias@example.com'],
      }),
  }),
  response: EmailAliasSchema,
})

export const deleteUsersUserIdEmailAliasesEmailAliasIdHandler = defineHandler({
  param: z.object({ user_id: z.string(), email_alias_id: z.string() }),
})

export const putUsersUserIdFolders0Handler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    notify: z.stringbool().exactOptional(),
  }),
  json: z.object({
    owned_by: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID of the user who the folder will be\ntransferred to',
            examples: ['1232234'],
          }),
      })
      .meta({ description: 'The user who the folder will be transferred to' }),
  }),
  response: FolderSchema,
})

export const getUsersUserIdMembershipsHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: GroupMembershipsSchema,
})

export const postWebLinksHandler = defineHandler({
  json: z.object({
    description: z
      .string()
      .meta({ description: 'Description of the web link.', examples: ['Cloud Content Management'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Name of the web link. Defaults to the URL if not set.',
        examples: ['Box Website'],
      })
      .exactOptional(),
    parent: z
      .object({ id: z.string().meta({ description: 'The ID of parent folder', examples: ['0'] }) })
      .meta({ description: 'The parent folder to create the web link within.' }),
    shared_link: z
      .object({
        access: z
          .enum(['open', 'company', 'collaborators'])
          .meta({
            description:
              'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
            examples: ['open'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
            examples: ['do-not-use-this-password'],
          })
          .exactOptional(),
        unshared_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        vanity_name: z
          .string()
          .min(12)
          .meta({
            description:
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            examples: ['my-shared-link'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The settings for the shared link to update.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL that this web link links to. Must start with\n`"http://"` or `"https://"`.',
        examples: ['https://box.com'],
      }),
  }),
  response: WebLinkSchema,
})

export const getWebLinksWebLinkIdHandler = defineHandler({
  param: z.object({ web_link_id: z.string() }),
  header: z.object({ boxapi: z.string().exactOptional() }),
  response: WebLinkSchema,
})

export const putWebLinksWebLinkIdHandler = defineHandler({
  param: z.object({ web_link_id: z.string() }),
  json: z.object({
    description: z
      .string()
      .meta({
        description: 'A new description of the web link.',
        examples: ['Cloud Content Management'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A new name for the web link. Defaults to the URL if not set.',
        examples: ['Box Website'],
      })
      .exactOptional(),
    parent: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of parent item', examples: ['123'] })
              .exactOptional(),
          })
          .meta({ description: 'The parent for this item' }),
        z
          .any()
          .meta({
            description:
              'The new parent folder to put the web link in.\nUse this to move the web link to a different folder.',
          }),
      )
      .exactOptional(),
    shared_link: z
      .object({
        access: z
          .enum(['open', 'company', 'collaborators'])
          .meta({
            description:
              'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
            examples: ['open'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
            examples: ['do-not-use-this-password'],
          })
          .exactOptional(),
        unshared_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        vanity_name: z
          .string()
          .min(12)
          .meta({
            description:
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            examples: ['my-shared-link'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The settings for the shared link to update.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
        examples: ['https://box.com'],
      })
      .exactOptional(),
  }),
  response: WebLinkSchema,
})

export const postWebLinksWebLinkIdHandler = defineHandler({
  param: z.object({ web_link_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .meta({ description: 'An optional new name for the web link.', examples: ['Restored.docx'] })
      .exactOptional(),
    parent: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of parent item', examples: ['123'] })
              .exactOptional(),
          })
          .meta({ description: 'The parent for this item' }),
        z
          .any()
          .meta({
            description:
              'Specifies an optional ID of a folder to restore the web link\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the web link to if the original location\nhas been deleted.',
          }),
      )
      .exactOptional(),
  }),
  response: TrashWebLinkRestoredSchema,
})

export const deleteWebLinksWebLinkIdHandler = defineHandler({
  param: z.object({ web_link_id: z.string() }),
})

export const putWebLinksWebLinkIdAddSharedLinkHandler = defineHandler({
  param: z.object({ web_link_id: z.string() }),
  query: z.object({ fields: z.string() }),
  json: z.object({
    shared_link: z
      .object({
        access: z
          .enum(['open', 'company', 'collaborators'])
          .meta({
            description:
              'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
            examples: ['open'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
            examples: ['do-not-use-this-password'],
          })
          .exactOptional(),
        permissions: z
          .object({
            can_download: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                examples: [true],
              })
              .exactOptional(),
            can_edit: z
              .boolean()
              .meta({
                description: 'This value can only be `true` is `type` is `file`.',
                examples: [false],
              })
              .exactOptional(),
            can_preview: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        unshared_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        vanity_name: z
          .string()
          .min(12)
          .meta({
            description:
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            examples: ['my-shared-link'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The settings for the shared link to create on the web link.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
      })
      .exactOptional(),
  }),
  response: WebLinkSchema,
})

export const getWebLinksWebLinkIdGetSharedLinkHandler = defineHandler({
  param: z.object({ web_link_id: z.string() }),
  query: z.object({ fields: z.string() }),
  response: WebLinkSchema,
})

export const putWebLinksWebLinkIdRemoveSharedLinkHandler = defineHandler({
  param: z.object({ web_link_id: z.string() }),
  query: z.object({ fields: z.string() }),
  json: z.object({
    shared_link: z
      .object({})
      .nullable()
      .meta({
        description:
          'By setting this value to `null`, the shared link\nis removed from the web link.',
        examples: [null],
      })
      .exactOptional(),
  }),
  response: WebLinkSchema,
})

export const putWebLinksWebLinkIdUpdateSharedLinkHandler = defineHandler({
  param: z.object({ web_link_id: z.string() }),
  query: z.object({ fields: z.string() }),
  json: z.object({
    shared_link: z
      .object({
        access: z
          .enum(['open', 'company', 'collaborators'])
          .meta({
            description:
              'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
            examples: ['open'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
            examples: ['do-not-use-this-password'],
          })
          .exactOptional(),
        permissions: z
          .object({
            can_download: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                examples: [true],
              })
              .exactOptional(),
            can_edit: z
              .boolean()
              .meta({
                description: 'This value can only be `true` is `type` is `file`.',
                examples: [true],
              })
              .exactOptional(),
            can_preview: z
              .boolean()
              .meta({
                description:
                  'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        unshared_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        vanity_name: z
          .string()
          .min(12)
          .meta({
            description:
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            examples: ['my-shared-link'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The settings for the shared link to update.' })
      .exactOptional(),
  }),
  response: WebLinkSchema,
})

export const getWebLinksWebLinkIdTrashHandler = defineHandler({
  param: z.object({ web_link_id: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: TrashWebLinkSchema,
})

export const deleteWebLinksWebLinkIdTrashHandler = defineHandler({
  param: z.object({ web_link_id: z.string() }),
})

export const getWebhooksHandler = defineHandler({
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  response: WebhooksSchema,
})

export const postWebhooksHandler = defineHandler({
  json: z.object({
    address: z
      .string()
      .meta({
        description: 'The URL that is notified by this webhook',
        examples: ['https://example.com/webhooks'],
      }),
    target: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the item to trigger a webhook', examples: ['1231232'] })
          .exactOptional(),
        type: z
          .enum(['file', 'folder'])
          .meta({ description: 'The type of item to trigger a webhook', examples: ['file'] })
          .exactOptional(),
      })
      .meta({ description: 'The item that will trigger the webhook' }),
    triggers: z
      .array(
        z
          .enum([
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
          ])
          .meta({
            description: 'The event name that triggered this webhook',
            examples: ['FILE.UPLOADED'],
          }),
      )
      .meta({
        description: 'An array of event names that this webhook is\nto be triggered for',
        examples: [['FILE.UPLOADED']],
      }),
  }),
  response: WebhookSchema,
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string() }),
  response: WebhookSchema,
})

export const putWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string() }),
  json: z.object({
    address: z
      .string()
      .meta({
        description: 'The URL that is notified by this webhook',
        examples: ['https://example.com/webhooks'],
      })
      .exactOptional(),
    target: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the item to trigger a webhook', examples: ['1231232'] })
          .exactOptional(),
        type: z
          .enum(['file', 'folder'])
          .meta({ description: 'The type of item to trigger a webhook', examples: ['file'] })
          .exactOptional(),
      })
      .meta({ description: 'The item that will trigger the webhook' })
      .exactOptional(),
    triggers: z
      .array(
        z
          .enum([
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
          ])
          .meta({
            description: 'The event name that triggered this webhook',
            examples: ['FILE.UPLOADED'],
          }),
      )
      .meta({
        description: 'An array of event names that this webhook is\nto be triggered for',
        examples: [['FILE.UPLOADED']],
      })
      .exactOptional(),
  }),
  response: WebhookSchema,
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string() }),
})

export const getWorkflowsHandler = defineHandler({
  query: z.object({
    folder_id: z.string(),
    trigger_type: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    marker: z.string().exactOptional(),
  }),
  response: WorkflowsSchema,
})

export const postWorkflowsWorkflowIdStartHandler = defineHandler({
  param: z.object({ workflow_id: z.string() }),
  json: z.object({
    files: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'The id of the file', examples: ['12345678'] })
              .exactOptional(),
            type: z
              .literal('file')
              .meta({ description: 'The type of the file object', examples: ['file'] })
              .exactOptional(),
          })
          .meta({ description: 'A file the workflow should start for' }),
      )
      .meta({
        description:
          "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
      }),
    flow: z
      .object({
        id: z
          .string()
          .meta({ description: 'The id of the flow', examples: ['123456789'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The type of the flow object', examples: ['flow'] })
          .exactOptional(),
      })
      .meta({ description: 'The flow that will be triggered' }),
    folder: z
      .object({
        id: z
          .string()
          .meta({ description: 'The id of the folder', examples: ['87654321'] })
          .exactOptional(),
        type: z
          .literal('folder')
          .meta({ description: 'The type of the folder object', examples: ['folder'] })
          .exactOptional(),
      })
      .meta({ description: 'The folder object for which the workflow is configured.' }),
    outcomes: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'The id of the outcome', examples: ['890375782'] })
              .exactOptional(),
            parameter: z
              .string()
              .meta({
                description:
                  'This is a placeholder example for various objects that\ncan be passed in - refer to the guides section to find\nout more information.',
                examples: ['placeholder'],
              })
              .exactOptional(),
            type: z
              .literal('outcome')
              .meta({ description: 'The type of the outcome object', examples: ['outcome'] })
              .exactOptional(),
          })
          .meta({
            description:
              'A configurable outcome the workflow should complete. If you\nhave a `task_completion_rule`, you may input `all_assignees` or\n`any_assignee` in the `variable_value` field. Similarly, if you\nhave a `collaborator_role`, you may input `editor`, `viewer`,\n`previewer`, `uploader`, `previewer uploader`, `viewer uploader`\n, `co-owner` in the `variable_value` field.',
          }),
      )
      .meta({ description: 'A list of outcomes required to be configured at start time.' })
      .exactOptional(),
    type: z
      .literal('workflow_parameters')
      .meta({ description: 'The type of the parameters object', examples: ['workflow_parameters'] })
      .exactOptional(),
  }),
})

export const postZipDownloadsHandler = defineHandler({
  json: ZipDownloadRequestSchema,
  response: ZipDownloadSchema,
})

export const getZipDownloadsZipDownloadIdContentHandler = defineHandler({
  param: z.object({ zip_download_id: z.string() }),
})

export const getZipDownloadsZipDownloadIdStatusHandler = defineHandler({
  param: z.object({ zip_download_id: z.string() }),
  response: ZipDownloadStatusSchema,
})
