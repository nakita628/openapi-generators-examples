import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FileBaseSchema = v.pipe(
  v.object({
    etag: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
    type: v.pipe(v.literal('file'), v.description('`file`'), v.metadata({ examples: ['file'] })),
  }),
  v.description(
    'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  ),
)

export type FileBase = v.InferOutput<typeof FileBaseSchema>

export const FileVersionBaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier that represent a file version.'),
      v.metadata({ examples: ['12345'] }),
    ),
    type: v.pipe(
      v.literal('file_version'),
      v.description('`file_version`'),
      v.metadata({ examples: ['file_version'] }),
    ),
  }),
  v.description(
    'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  ),
)

export type FileVersionBase = v.InferOutput<typeof FileVersionBaseSchema>

export const FileVersionMiniSchema = v.pipe(
  v.intersect([
    FileVersionBaseSchema,
    v.partial(
      v.object({
        sha1: v.pipe(
          v.string(),
          v.description('The SHA1 hash of this version of the file.'),
          v.metadata({ examples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'A mini representation of a file version, used when\nnested within another resource.',
  ),
)

export type FileVersionMini = v.InferOutput<typeof FileVersionMiniSchema>

export const FileMiniSchema = v.pipe(
  v.intersect([
    FileBaseSchema,
    v.partial(
      v.object({
        file_version: v.intersect([
          FileVersionMiniSchema,
          v.pipe(v.any(), v.description('The information about the current version of the file.')),
        ]),
        name: v.pipe(
          v.string(),
          v.description('The name of the file'),
          v.metadata({ examples: ['Contract.pdf'] }),
        ),
        sequence_id: v.intersect([
          v.pipe(
            v.string(),
            v.description(
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            ),
            v.metadata({ examples: ['3'] }),
          ),
          v.any(),
        ]),
        sha1: v.pipe(
          v.string(),
          v.description(
            'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
          ),
          v.metadata({ examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'] }),
        ),
      }),
    ),
  ]),
  v.description('A mini representation of a file, used when\nnested under another resource.'),
)

export type FileMini = v.InferOutput<typeof FileMiniSchema>

export const FileScopeSchema = v.pipe(
  v.partial(
    v.object({
      object: v.intersect([
        FileMiniSchema,
        v.pipe(v.any(), v.description('The file for which the file can be accessed')),
      ]),
      scope: v.pipe(
        v.picklist([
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
        ]),
        v.description('The file scopes for the file access'),
        v.metadata({ examples: ['item_download'] }),
      ),
    }),
  ),
  v.description('A relation between a file and the scopes for which the file can be accessed'),
)

export type FileScope = v.InferOutput<typeof FileScopeSchema>

export const AccessTokenSchema = v.pipe(
  v.partial(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description('The requested access token.'),
        v.metadata({
          examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
        }),
      ),
      expires_in: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time in seconds in seconds by which this token will expire.'),
        v.metadata({ examples: [3600] }),
      ),
      issued_token_type: v.pipe(
        v.literal('urn:ietf:params:oauth:token-type:access_token'),
        v.description(
          'The type of downscoped access token returned. This is only\nreturned if an access token has been downscoped.',
        ),
        v.metadata({ examples: ['urn:ietf:params:oauth:token-type:access_token'] }),
      ),
      refresh_token: v.pipe(
        v.string(),
        v.description(
          'The refresh token for this access token, which can be used\nto request a new access token when the current one expires.',
        ),
        v.metadata({
          examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
        }),
      ),
      restricted_to: v.pipe(
        v.array(FileScopeSchema),
        v.description(
          'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
        ),
      ),
      token_type: v.pipe(
        v.literal('bearer'),
        v.description('The type of access token returned.'),
        v.metadata({ examples: ['bearer'] }),
      ),
    }),
  ),
  v.description('A token that can be used to make authenticated API calls.'),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const ClassificationSchema = v.pipe(
  v.partial(
    v.object({
      $canEdit: v.pipe(
        v.boolean(),
        v.description('Whether an end user can change the classification.'),
        v.metadata({ examples: [true] }),
      ),
      $parent: v.pipe(
        v.string(),
        v.description(
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
        ),
        v.metadata({ examples: ['folder_59449484661,'] }),
      ),
      $scope: v.pipe(
        v.string(),
        v.description(
          'The scope of the enterprise that this classification has been\napplied for.\n\nThis will be in the format `enterprise_{enterprise_id}`.',
        ),
        v.metadata({ examples: ['enterprise_27335'] }),
      ),
      $template: v.pipe(
        v.literal('securityClassification-6VMVochwUWo'),
        v.description('`securityClassification-6VMVochwUWo`'),
        v.metadata({ examples: ['securityClassification-6VMVochwUWo'] }),
      ),
      $type: v.pipe(
        v.string(),
        v.description(
          'The unique ID of this classification instance. This will be include\nthe name of the classification template and a unique ID.',
        ),
        v.metadata({
          examples: ['securityClassification-6VMVochwUWo-fd31537a-0f95-4d86-9f2b-5974a29978f8'],
        }),
      ),
      $typeVersion: v.pipe(
        v.number(),
        v.description(
          'The version of the metadata template. This version starts at 0 and\nincreases every time the template is updated. This is mostly for internal\nuse.',
        ),
        v.metadata({ examples: [5] }),
      ),
      $version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a classification is updated.',
        ),
        v.metadata({ examples: [1] }),
      ),
      Box__Security__Classification__Key: v.pipe(
        v.string(),
        v.description('The name of the classification applied to the item.'),
        v.metadata({ examples: ['Sensitive'] }),
      ),
    }),
  ),
  v.description(
    'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
  ),
)

export type Classification = v.InferOutput<typeof ClassificationSchema>

export const ClassificationTemplateSchema = v.pipe(
  v.object({
    copyInstanceOnItemCopy: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Classifications are always copied along when the file or folder is\ncopied.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    displayName: v.optional(
      v.pipe(
        v.literal('Classification'),
        v.description('The name of this template as shown in web and mobile interfaces.'),
        v.metadata({ examples: ['Classification'] }),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  displayName: v.pipe(
                    v.literal('Classification'),
                    v.description('`Classification`'),
                    v.metadata({ examples: ['Classification'] }),
                  ),
                  hidden: v.pipe(
                    v.boolean(),
                    v.description('Classifications are always visible to web and mobile users.'),
                    v.metadata({ examples: [false] }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The unique ID of the field.'),
                    v.metadata({ examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'] }),
                  ),
                  key: v.pipe(
                    v.literal('Box__Security__Classification__Key'),
                    v.description('`Box__Security__Classification__Key`'),
                    v.metadata({ examples: ['Box__Security__Classification__Key'] }),
                  ),
                  options: v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('The unique ID of this classification.'),
                                v.metadata({ examples: ['46aea176-3483-4431-856c-6b5b13d1cc50'] }),
                              ),
                              key: v.pipe(
                                v.string(),
                                v.description('The display name and key for this classification.'),
                                v.metadata({ examples: ['Sensitive'] }),
                              ),
                              staticConfig: v.pipe(
                                v.partial(
                                  v.object({
                                    classification: v.pipe(
                                      v.partial(
                                        v.object({
                                          classificationDefinition: v.pipe(
                                            v.string(),
                                            v.description(
                                              'A longer description of the classification.',
                                            ),
                                            v.metadata({ examples: ['Sensitive information'] }),
                                          ),
                                          colorID: v.pipe(
                                            v.number(),
                                            v.description(
                                              'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                                            ),
                                            v.metadata({ examples: [4] }),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Additional information about the classification.\n\nThis is not an exclusive list of properties, and\nmore object fields might be returned. These fields\nare used for internal Box Shield and Box Governance\npurposes and no additional value must be derived from\nthese fields.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Additional information about the classification.'),
                              ),
                            }),
                          ),
                          v.description('A single classification available in this enterprise.'),
                        ),
                      ),
                      v.minLength(1),
                    ),
                    v.description('A list of classifications available in this enterprise.'),
                  ),
                  type: v.pipe(
                    v.literal('enum'),
                    v.description('`enum`'),
                    v.metadata({ examples: ['enum'] }),
                  ),
                }),
              ),
              v.description(
                'The metadata template field that represents the available\nclassifications.',
              ),
            ),
          ),
          v.length(1),
        ),
        v.description(
          'A list of fields for this classification template. This includes\nonly one field, the `Box__Security__Classification__Key`, which defines\nthe different classifications available in this enterprise.',
        ),
      ),
    ),
    hidden: v.optional(
      v.pipe(
        v.boolean(),
        v.description('This template is always available in web and mobile interfaces.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the classification template.'),
        v.metadata({ examples: ['58063d82-4128-7b43-bba9-92f706befcdf'] }),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The scope of the classification template. This is in the format\n`enterprise_{id}` where the `id` is the enterprise ID.',
        ),
        v.metadata({ examples: ['enterprise_123456'] }),
      ),
    ),
    templateKey: v.optional(
      v.pipe(
        v.literal('securityClassification-6VMVochwUWo'),
        v.description('`securityClassification-6VMVochwUWo`'),
        v.metadata({ examples: ['securityClassification-6VMVochwUWo'] }),
      ),
    ),
    type: v.pipe(
      v.literal('metadata_template'),
      v.description('`metadata_template`'),
      v.metadata({ examples: ['metadata_template'] }),
    ),
  }),
  v.description(
    'A metadata template that holds the security classifications\ndefined by an enterprise.',
  ),
)

export type ClassificationTemplate = v.InferOutput<typeof ClassificationTemplateSchema>

export const ClientErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist([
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
        ]),
        v.description('A Box-specific error code'),
        v.metadata({ examples: ['item_name_invalid'] }),
      ),
      context_info: v.pipe(
        v.partial(
          v.object({
            message: v.pipe(
              v.string(),
              v.description('More details on the error.'),
              v.metadata({ examples: ['Something went wrong.'] }),
            ),
          }),
        ),
        v.description(
          'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
        ),
      ),
      help_url: v.pipe(
        v.string(),
        v.description('A URL that links to more information about why this error occurred.'),
        v.metadata({
          examples: [
            'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
          ],
        }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A short message describing the error.'),
        v.metadata({ examples: ['Method Not Allowed'] }),
      ),
      request_id: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
        ),
        v.metadata({ examples: ['abcdef123456'] }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP status of the response.'),
        v.metadata({ examples: [400] }),
      ),
      type: v.pipe(
        v.literal('error'),
        v.description('`error`'),
        v.metadata({ examples: ['error'] }),
      ),
    }),
  ),
  v.description('A generic error'),
)

export type ClientError = v.InferOutput<typeof ClientErrorSchema>

export const TermsOfServiceBaseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this terms of service.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('terms_of_service'),
        v.description('`terms_of_service`'),
        v.metadata({ examples: ['terms_of_service'] }),
      ),
    }),
  ),
  v.description('The root-level record that is supposed to represent a\nsingle Terms of Service.'),
)

export type TermsOfServiceBase = v.InferOutput<typeof TermsOfServiceBaseSchema>

export const UserBaseSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for this user'),
        v.metadata({ examples: ['11446498'] }),
      ),
    ),
    type: v.pipe(v.literal('user'), v.description('`user`'), v.metadata({ examples: ['user'] })),
  }),
  v.description('A mini representation of a user, used when\nnested within another resource.'),
)

export type UserBase = v.InferOutput<typeof UserBaseSchema>

export const UserMiniSchema = v.pipe(
  v.intersect([
    UserBaseSchema,
    v.partial(
      v.object({
        login: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The primary email address of this user'),
          v.metadata({ examples: ['ceo@example.com'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('The display name of this user'),
          v.metadata({ examples: ['Aaron Levie'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'A mini representation of a user, as can be returned when nested within other\nresources.',
  ),
)

export type UserMini = v.InferOutput<typeof UserMiniSchema>

export const FolderBaseSchema = v.pipe(
  v.object({
    etag: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
    type: v.pipe(
      v.literal('folder'),
      v.description('`folder`'),
      v.metadata({ examples: ['folder'] }),
    ),
  }),
  v.description(
    'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  ),
)

export type FolderBase = v.InferOutput<typeof FolderBaseSchema>

export const FolderMiniSchema = v.pipe(
  v.intersect([
    FolderBaseSchema,
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the folder.'),
          v.metadata({ examples: ['Contracts'] }),
        ),
        sequence_id: v.intersect([
          v.pipe(
            v.string(),
            v.description(
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            ),
            v.metadata({ examples: ['3'] }),
          ),
          v.any(),
        ]),
      }),
    ),
  ]),
  v.description(
    'A mini representation of a file version, used when\nnested under another resource.',
  ),
)

export type FolderMini = v.InferOutput<typeof FolderMiniSchema>

export const FileSchema = v.pipe(
  v.intersect([
    FileMiniSchema,
    v.partial(
      v.object({
        content_created_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        content_modified_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the file was created on Box.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        created_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created this file')),
        ]),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The optional description of this file'),
          v.metadata({ examples: ['Contract for Q1 renewal'] }),
        ),
        item_status: v.pipe(
          v.picklist(['active', 'trashed', 'deleted']),
          v.description(
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the file was last updated on Box.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        modified_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who last modified this file')),
          v.any(),
        ]),
        owned_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who owns this file')),
          v.any(),
        ]),
        parent: v.nullable(
          v.intersect([
            FolderMiniSchema,
            v.pipe(v.any(), v.description('The folder that this file is located within.')),
          ]),
        ),
        path_collection: v.intersect([
          v.pipe(
            v.object({
              entries: v.pipe(
                v.array(FolderMiniSchema),
                v.description('The parent folders for this item'),
              ),
              total_count: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The number of folders in this list.'),
                v.metadata({ examples: [1] }),
              ),
            }),
            v.description('A list of parent folders for an item.'),
          ),
          v.pipe(
            v.any(),
            v.description(
              'The tree of folders that this file is contained in,\nstarting at the root.',
            ),
          ),
          v.any(),
        ]),
        purged_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The time at which this file is expected to be purged\nfrom the trash.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        shared_link: v.nullable(
          v.intersect([
            v.pipe(
              v.pipe(
                v.looseObject({
                  access: v.optional(
                    v.pipe(
                      v.picklist(['open', 'company', 'collaborators']),
                      v.description(
                        'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                      ),
                      v.metadata({ examples: ['open'] }),
                    ),
                  ),
                  download_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of times this item has been downloaded.'),
                    v.metadata({ examples: [3] }),
                  ),
                  download_url: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.url())),
                      v.description(
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                      ),
                      v.metadata({
                        examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                      }),
                    ),
                  ),
                  effective_access: v.pipe(
                    v.picklist(['open', 'company', 'collaborators']),
                    v.description(
                      'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                    ),
                    v.metadata({ examples: ['company'] }),
                  ),
                  effective_permission: v.pipe(
                    v.picklist(['can_edit', 'can_download', 'can_preview', 'no_access']),
                    v.description(
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    ),
                    v.metadata({ examples: ['can_download'] }),
                  ),
                  is_password_enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'Defines if the shared link requires a password to access the item.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  permissions: v.optional(
                    v.pipe(
                      v.object({
                        can_download: v.pipe(
                          v.boolean(),
                          v.description(
                            'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                        can_edit: v.pipe(
                          v.boolean(),
                          v.description(
                            'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                        can_preview: v.pipe(
                          v.boolean(),
                          v.description(
                            'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                      }),
                      v.description(
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                      ),
                    ),
                  ),
                  preview_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of times this item has been previewed.'),
                    v.metadata({ examples: [3] }),
                  ),
                  unshared_at: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description(
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                      ),
                      v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
                    ),
                  ),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                    ),
                    v.metadata({ examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'] }),
                  ),
                  vanity_name: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                      ),
                      v.metadata({ examples: ['my_url'] }),
                    ),
                  ),
                  vanity_url: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.url())),
                      v.description(
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                      ),
                      v.metadata({ examples: ['https://acme.app.box.com/v/my_url/'] }),
                    ),
                  ),
                }),
                v.check((input) => ['accessed'].every((key) => key in input)),
              ),
              v.description(
                'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              ),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The shared link for this file. This will be\n`null` if no shared link has been created for this\nfile.',
              ),
            ),
          ]),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
          ),
          v.metadata({ examples: [629644] }),
        ),
        trashed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The time at which this file was put in the trash.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'A standard representation of a file, as returned from any\nfile API endpoints by default',
  ),
)

export type File = v.InferOutput<typeof FileSchema>

export const WebLinkBaseSchema = v.pipe(
  v.object({
    etag: v.optional(
      v.pipe(
        v.string(),
        v.description('The entity tag of this web link. Used with `If-Match`\nheaders.'),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this web link'),
      v.metadata({ examples: ['11446498'] }),
    ),
    type: v.pipe(
      v.literal('web_link'),
      v.description('`web_link`'),
      v.metadata({ examples: ['web_link'] }),
    ),
  }),
  v.description(
    'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  ),
)

export type WebLinkBase = v.InferOutput<typeof WebLinkBaseSchema>

export const WebLinkMiniSchema = v.pipe(
  v.intersect([
    WebLinkBaseSchema,
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the web link'),
          v.metadata({ examples: ['My Bookmark'] }),
        ),
        sequence_id: v.intersect([
          v.pipe(
            v.string(),
            v.description(
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            ),
            v.metadata({ examples: ['3'] }),
          ),
          v.any(),
        ]),
        url: v.pipe(
          v.string(),
          v.description('The URL this web link points to'),
          v.metadata({ examples: ['https://www.example.com/example/1234'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  ),
)

export type WebLinkMini = v.InferOutput<typeof WebLinkMiniSchema>

export const ItemsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          order: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    by: v.pipe(
                      v.string(),
                      v.description('The field to order by'),
                      v.metadata({ examples: ['type'] }),
                    ),
                    direction: v.pipe(
                      v.picklist(['ASC', 'DESC']),
                      v.description('The direction to order by, either ascending or descending'),
                      v.metadata({ examples: ['ASC'] }),
                    ),
                  }),
                ),
                v.description('The order in which a pagination is ordered'),
              ),
            ),
            v.description(
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [5000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes pagination'),
    ),
    v.partial(
      v.object({
        entries: v.pipe(
          v.array(v.union([FileMiniSchema, FolderMiniSchema, WebLinkMiniSchema])),
          v.description('The items in this collection.'),
        ),
      }),
    ),
  ]),
  v.description('A list of files, folders, and web links in\ntheir mini representation.'),
)

export type Items = v.InferOutput<typeof ItemsSchema>

export const FolderSchema = v.pipe(
  v.intersect([
    FolderMiniSchema,
    v.partial(
      v.object({
        content_created_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time at which this folder was originally\ncreated.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        content_modified_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time at which this folder was last updated.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        created_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        created_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created this folder')),
          v.any(),
        ]),
        description: v.intersect([
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The optional description of this folder'),
            v.metadata({ examples: ['Legal contracts for the new ACME deal'] }),
          ),
          v.any(),
        ]),
        folder_upload_email: v.nullable(
          v.partial(
            v.object({
              access: v.pipe(
                v.picklist(['open', 'collaborators']),
                v.description(
                  'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                ),
                v.metadata({ examples: ['open'] }),
              ),
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The optional upload email address for this folder.'),
                v.metadata({ examples: ['upload.Contracts.asd7asd@u.box.com'] }),
              ),
            }),
          ),
        ),
        item_collection: v.intersect([
          ItemsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A page of the items that are in the folder.\n\nThis field can only be requested when querying a folder's\ninformation, not when querying a folder's items.",
            ),
          ),
          v.any(),
        ]),
        item_status: v.pipe(
          v.picklist(['active', 'trashed', 'deleted']),
          v.description(
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        modified_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        modified_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who last modified this folder.')),
          v.any(),
        ]),
        owned_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who owns this folder.')),
          v.any(),
        ]),
        parent: v.nullable(
          v.intersect([
            FolderMiniSchema,
            v.pipe(
              v.any(),
              v.description(
                'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
              ),
            ),
          ]),
        ),
        path_collection: v.intersect([
          v.pipe(
            v.object({
              entries: v.pipe(
                v.array(FolderMiniSchema),
                v.description('The parent folders for this item'),
              ),
              total_count: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The number of folders in this list.'),
                v.metadata({ examples: [1] }),
              ),
            }),
            v.description('A list of parent folders for an item.'),
          ),
          v.pipe(
            v.any(),
            v.description(
              'The tree of folders that this folder is contained in,\nstarting at the root.',
            ),
          ),
          v.any(),
        ]),
        purged_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The time at which this folder is expected to be purged\nfrom the trash.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        shared_link: v.nullable(
          v.intersect([
            v.pipe(
              v.pipe(
                v.looseObject({
                  access: v.optional(
                    v.pipe(
                      v.picklist(['open', 'company', 'collaborators']),
                      v.description(
                        'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                      ),
                      v.metadata({ examples: ['open'] }),
                    ),
                  ),
                  download_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of times this item has been downloaded.'),
                    v.metadata({ examples: [3] }),
                  ),
                  download_url: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.url())),
                      v.description(
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                      ),
                      v.metadata({
                        examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                      }),
                    ),
                  ),
                  effective_access: v.pipe(
                    v.picklist(['open', 'company', 'collaborators']),
                    v.description(
                      'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                    ),
                    v.metadata({ examples: ['company'] }),
                  ),
                  effective_permission: v.pipe(
                    v.picklist(['can_edit', 'can_download', 'can_preview', 'no_access']),
                    v.description(
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    ),
                    v.metadata({ examples: ['can_download'] }),
                  ),
                  is_password_enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'Defines if the shared link requires a password to access the item.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  permissions: v.optional(
                    v.pipe(
                      v.object({
                        can_download: v.pipe(
                          v.boolean(),
                          v.description(
                            'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                        can_edit: v.pipe(
                          v.boolean(),
                          v.description(
                            'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                        can_preview: v.pipe(
                          v.boolean(),
                          v.description(
                            'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                      }),
                      v.description(
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                      ),
                    ),
                  ),
                  preview_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of times this item has been previewed.'),
                    v.metadata({ examples: [3] }),
                  ),
                  unshared_at: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description(
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                      ),
                      v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
                    ),
                  ),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                    ),
                    v.metadata({ examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'] }),
                  ),
                  vanity_name: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                      ),
                      v.metadata({ examples: ['my_url'] }),
                    ),
                  ),
                  vanity_url: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.url())),
                      v.description(
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                      ),
                      v.metadata({ examples: ['https://acme.app.box.com/v/my_url/'] }),
                    ),
                  ),
                }),
                v.check((input) => ['accessed'].every((key) => key in input)),
              ),
              v.description(
                'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              ),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The shared link for this folder. This will be\n`null` if no shared link has been created for this\nfolder.',
              ),
            ),
          ]),
        ),
        size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
          ),
          v.metadata({ examples: [629644] }),
        ),
        trashed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The time at which this folder was put in the trash.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'A standard representation of a folder, as returned from any\nfolder API endpoints by default',
  ),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const WebLinkSchema = v.pipe(
  v.intersect([
    WebLinkMiniSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this file was created on Box’s servers.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        created_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created this web link')),
        ]),
        description: v.pipe(
          v.string(),
          v.description(
            'The description accompanying the web link. This is\nvisible within the Box web application.',
          ),
          v.metadata({ examples: ['Example page'] }),
        ),
        item_status: v.pipe(
          v.picklist(['active', 'trashed', 'deleted']),
          v.description(
            'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this file was last updated on the Box\nservers.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        modified_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who last modified this web link')),
        ]),
        owned_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who owns this web link')),
        ]),
        parent: v.intersect([
          FolderMiniSchema,
          v.pipe(v.any(), v.description('The parent object the web link belongs to')),
        ]),
        path_collection: v.intersect([
          v.pipe(
            v.object({
              entries: v.pipe(
                v.array(FolderMiniSchema),
                v.description('The parent folders for this item'),
              ),
              total_count: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The number of folders in this list.'),
                v.metadata({ examples: [1] }),
              ),
            }),
            v.description('A list of parent folders for an item.'),
          ),
          v.pipe(
            v.any(),
            v.description(
              'The tree of folders that this web link is contained in,\nstarting at the root.',
            ),
          ),
          v.any(),
        ]),
        purged_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this file will be permanently deleted.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        shared_link: v.nullable(
          v.intersect([
            v.pipe(
              v.pipe(
                v.looseObject({
                  access: v.optional(
                    v.pipe(
                      v.picklist(['open', 'company', 'collaborators']),
                      v.description(
                        'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                      ),
                      v.metadata({ examples: ['open'] }),
                    ),
                  ),
                  download_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of times this item has been downloaded.'),
                    v.metadata({ examples: [3] }),
                  ),
                  download_url: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.url())),
                      v.description(
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                      ),
                      v.metadata({
                        examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                      }),
                    ),
                  ),
                  effective_access: v.pipe(
                    v.picklist(['open', 'company', 'collaborators']),
                    v.description(
                      'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                    ),
                    v.metadata({ examples: ['company'] }),
                  ),
                  effective_permission: v.pipe(
                    v.picklist(['can_edit', 'can_download', 'can_preview', 'no_access']),
                    v.description(
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    ),
                    v.metadata({ examples: ['can_download'] }),
                  ),
                  is_password_enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'Defines if the shared link requires a password to access the item.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  permissions: v.optional(
                    v.pipe(
                      v.object({
                        can_download: v.pipe(
                          v.boolean(),
                          v.description(
                            'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                        can_edit: v.pipe(
                          v.boolean(),
                          v.description(
                            'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                        can_preview: v.pipe(
                          v.boolean(),
                          v.description(
                            'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                      }),
                      v.description(
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                      ),
                    ),
                  ),
                  preview_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of times this item has been previewed.'),
                    v.metadata({ examples: [3] }),
                  ),
                  unshared_at: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description(
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                      ),
                      v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
                    ),
                  ),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                    ),
                    v.metadata({ examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'] }),
                  ),
                  vanity_name: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                      ),
                      v.metadata({ examples: ['my_url'] }),
                    ),
                  ),
                  vanity_url: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.url())),
                      v.description(
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                      ),
                      v.metadata({ examples: ['https://acme.app.box.com/v/my_url/'] }),
                    ),
                  ),
                }),
                v.check((input) => ['accessed'].every((key) => key in input)),
              ),
              v.description(
                'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              ),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The shared link object for this item. Will be\n`null` if no shared link has been created.',
              ),
            ),
          ]),
        ),
        trashed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this file was moved to the trash.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  ),
)

export type WebLink = v.InferOutput<typeof WebLinkSchema>

export const CollaborationSchema = v.pipe(
  v.partial(
    v.object({
      acceptance_requirements_status: v.partial(
        v.object({
          strong_password_requirement: v.partial(
            v.object({
              enterprise_has_strong_password_required_for_external_users: v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content.',
                ),
                v.metadata({ examples: [true] }),
              ),
              user_has_strong_password: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'Whether or not the user has a strong password set for their\naccount. The field is `null` when a strong password is not\nrequired.',
                ),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          terms_of_service_requirement: v.partial(
            v.object({
              is_accepted: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
                ),
                v.metadata({ examples: [true] }),
              ),
              terms_of_service: v.intersect([
                TermsOfServiceBaseSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
                  ),
                ),
              ]),
            }),
          ),
          two_factor_authentication_requirement: v.partial(
            v.object({
              enterprise_has_two_factor_auth_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
                ),
                v.metadata({ examples: [true] }),
              ),
              user_has_two_factor_authentication_enabled: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
                ),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
        }),
      ),
      accessible_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user or group that is granted access')),
      ]),
      acknowledged_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the `status` of the collaboration object changed to\n`accepted` or `rejected`',
        ),
        v.metadata({ examples: ['2012-12-12T10:55:20-08:00'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the collaboration object was created'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      created_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who created the collaboration object')),
        v.pipe(
          v.any(),
          v.metadata({
            examples: [
              [
                { id: 33224412 },
                { type: 'user' },
                { login: 'dylan@example.com' },
                { name: 'Dylan Smith' },
              ],
            ],
          }),
        ),
      ]),
      expires_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'When the collaboration will expire, or `null` if no expiration\ndate is set.',
        ),
        v.metadata({ examples: ['2012-12-26T10:53:43-08:00'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this collaboration.'),
        v.metadata({ examples: ['12345678'] }),
      ),
      invite_email: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The email address used to invite an unregistered collaborator, if\nthey are not a registered user.',
        ),
        v.metadata({ examples: ['john@example.com'] }),
      ),
      item: v.nullable(
        v.intersect([
          v.union([FileSchema, FolderSchema, WebLinkSchema]),
          v.pipe(
            v.any(),
            v.description(
              'The file or folder to which access is granted. The field is\n`null` when the collaboration `status` is `pending`.',
            ),
          ),
        ]),
      ),
      modified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the collaboration object was last modified'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      role: v.pipe(
        v.picklist([
          'editor',
          'viewer',
          'previewer',
          'uploader',
          'previewer uploader',
          'viewer uploader',
          'co-owner',
          'owner',
        ]),
        v.description('The level of access granted.'),
        v.metadata({ examples: ['editor'] }),
      ),
      status: v.pipe(
        v.picklist(['accepted', 'pending', 'rejected']),
        v.description('The status of the collaboration invitation.'),
        v.metadata({ examples: ['accepted'] }),
      ),
      type: v.pipe(
        v.literal('collaboration'),
        v.description('`collaboration`'),
        v.metadata({ examples: ['collaboration'] }),
      ),
    }),
  ),
  v.description(
    'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
  ),
)

export type Collaboration = v.InferOutput<typeof CollaborationSchema>

export const CollaborationAllowlistEntrySchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the entry was created at'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      direction: v.pipe(
        v.picklist(['inbound', 'outbound', 'both']),
        v.description('The direction of the collaborations to allow.'),
        v.metadata({ examples: ['both'] }),
      ),
      domain: v.pipe(
        v.string(),
        v.description('The whitelisted domain'),
        v.metadata({ examples: ['example.com'] }),
      ),
      enterprise: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The unique identifier for this enterprise.'),
                v.metadata({ examples: ['11446498'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the enterprise'),
                v.metadata({ examples: ['Acme Inc.'] }),
              ),
              type: v.pipe(
                v.literal('enterprise'),
                v.description('`enterprise`'),
                v.metadata({ examples: ['enterprise'] }),
              ),
            }),
          ),
          v.description('A representation of a Box enterprise'),
        ),
        v.pipe(v.any(), v.description('The enterprise this list is applied to')),
      ]),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this entry'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('collaboration_whitelist_entry'),
        v.description('`collaboration_whitelist_entry`'),
        v.metadata({ examples: ['collaboration_whitelist_entry'] }),
      ),
    }),
  ),
  v.description(
    'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
  ),
)

export type CollaborationAllowlistEntry = v.InferOutput<typeof CollaborationAllowlistEntrySchema>

export const CollaborationAllowlistEntriesSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(CollaborationAllowlistEntrySchema) })),
  ]),
  v.description('A list of allowed domains for collaboration.'),
)

export type CollaborationAllowlistEntries = v.InferOutput<
  typeof CollaborationAllowlistEntriesSchema
>

export const CollaborationAllowlistExemptTargetSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the entry was created'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      enterprise: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The unique identifier for this enterprise.'),
                v.metadata({ examples: ['11446498'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the enterprise'),
                v.metadata({ examples: ['Acme Inc.'] }),
              ),
              type: v.pipe(
                v.literal('enterprise'),
                v.description('`enterprise`'),
                v.metadata({ examples: ['enterprise'] }),
              ),
            }),
          ),
          v.description('A representation of a Box enterprise'),
        ),
        v.pipe(v.any(), v.description('The enterprise this entry belongs to')),
      ]),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this exemption'),
        v.metadata({ examples: ['11446498'] }),
      ),
      modified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the entry was modified'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      type: v.pipe(
        v.literal('collaboration_whitelist'),
        v.description('`collaboration_whitelist`'),
        v.metadata({ examples: ['collaboration_whitelist'] }),
      ),
      user: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The unique identifier for this enterprise.'),
                v.metadata({ examples: ['11446498'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the enterprise'),
                v.metadata({ examples: ['Acme Inc.'] }),
              ),
              type: v.pipe(
                v.literal('enterprise'),
                v.description('`enterprise`'),
                v.metadata({ examples: ['enterprise'] }),
              ),
            }),
          ),
          v.description('A representation of a Box enterprise'),
        ),
        v.pipe(v.any(), v.description('The user that has been exempt')),
      ]),
    }),
  ),
  v.description(
    'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  ),
)

export type CollaborationAllowlistExemptTarget = v.InferOutput<
  typeof CollaborationAllowlistExemptTargetSchema
>

export const CollaborationAllowlistExemptTargetsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(CollaborationAllowlistExemptTargetSchema) })),
  ]),
  v.description(
    'A list of users that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  ),
)

export type CollaborationAllowlistExemptTargets = v.InferOutput<
  typeof CollaborationAllowlistExemptTargetsSchema
>

export const CollaborationsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          order: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    by: v.pipe(
                      v.string(),
                      v.description('The field to order by'),
                      v.metadata({ examples: ['type'] }),
                    ),
                    direction: v.pipe(
                      v.picklist(['ASC', 'DESC']),
                      v.description('The direction to order by, either ascending or descending'),
                      v.metadata({ examples: ['ASC'] }),
                    ),
                  }),
                ),
                v.description('The order in which a pagination is ordered'),
              ),
            ),
            v.description(
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [5000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes pagination'),
    ),
    v.partial(v.object({ entries: v.array(CollaborationSchema) })),
  ]),
  v.description('A list of collaborations'),
)

export type Collaborations = v.InferOutput<typeof CollaborationsSchema>

export const CollectionSchema = v.pipe(
  v.partial(
    v.object({
      collection_type: v.pipe(
        v.literal('favorites'),
        v.description(
          'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
        ),
        v.metadata({ examples: ['favorites'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this collection.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      name: v.pipe(
        v.literal('Favorites'),
        v.description('The name of the collection.'),
        v.metadata({ examples: ['Favorites'] }),
      ),
      type: v.pipe(
        v.literal('collection'),
        v.description('`collection`'),
        v.metadata({ examples: ['collection'] }),
      ),
    }),
  ),
  v.description(
    'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
  ),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          order: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    by: v.pipe(
                      v.string(),
                      v.description('The field to order by'),
                      v.metadata({ examples: ['type'] }),
                    ),
                    direction: v.pipe(
                      v.picklist(['ASC', 'DESC']),
                      v.description('The direction to order by, either ascending or descending'),
                      v.metadata({ examples: ['ASC'] }),
                    ),
                  }),
                ),
                v.description('The order in which a pagination is ordered'),
              ),
            ),
            v.description(
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [5000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes pagination'),
    ),
    v.partial(v.object({ entries: v.array(CollectionSchema) })),
  ]),
  v.description('A list of collections'),
)

export type Collections = v.InferOutput<typeof CollectionsSchema>

export const CommentBaseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this comment.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('comment'),
        v.description('`comment`'),
        v.metadata({ examples: ['comment'] }),
      ),
    }),
  ),
  v.description('Base representation of a comment.'),
)

export type CommentBase = v.InferOutput<typeof CommentBaseSchema>

export const CommentSchema = v.pipe(
  v.intersect([
    CommentBaseSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time this comment was created'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        created_by: v.intersect([
          UserMiniSchema,
          v.pipe(
            v.any(),
            v.description('A mini user object representing the author of the\ncomment'),
          ),
        ]),
        is_reply_comment: v.pipe(
          v.boolean(),
          v.description('Whether or not this comment is a reply to another\ncomment'),
          v.metadata({ examples: [true] }),
        ),
        item: v.intersect([
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The unique identifier for this object'),
                  v.metadata({ examples: ['11446498'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('The type for this object'),
                  v.metadata({ examples: ['file'] }),
                ),
              }),
            ),
            v.description('The bare basic reference for an object'),
          ),
          v.pipe(v.any(), v.description('The file this comment was placed on')),
        ]),
        message: v.pipe(
          v.string(),
          v.description('The text of the comment, as provided by the user'),
          v.metadata({ examples: ['@Aaron Levie these tigers are cool!'] }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time this comment was last modified'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      }),
    ),
  ]),
  v.description('Standard representation of a comment.'),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommentFullSchema = v.pipe(
  v.intersect([
    CommentSchema,
    v.partial(
      v.object({
        tagged_message: v.pipe(
          v.string(),
          v.description(
            "The string representing the comment text with\n@mentions included. @mention format is @[id:username]\nwhere `id` is user's Box ID and `username` is\ntheir display name.",
          ),
          v.metadata({ examples: ['@[1234567:Aaron Levie] these tigers are cool!'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'Comments are messages created on files. Comments\ncan be made independently or created as responses to other\ncomments',
  ),
)

export type CommentFull = v.InferOutput<typeof CommentFullSchema>

export const CommentsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          order: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    by: v.pipe(
                      v.string(),
                      v.description('The field to order by'),
                      v.metadata({ examples: ['type'] }),
                    ),
                    direction: v.pipe(
                      v.picklist(['ASC', 'DESC']),
                      v.description('The direction to order by, either ascending or descending'),
                      v.metadata({ examples: ['ASC'] }),
                    ),
                  }),
                ),
                v.description('The order in which a pagination is ordered'),
              ),
            ),
            v.description(
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [5000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes pagination'),
    ),
    v.partial(v.object({ entries: v.array(CommentSchema) })),
  ]),
  v.description('A list of comments'),
)

export type Comments = v.InferOutput<typeof CommentsSchema>

export const FileConflictSchema = v.pipe(
  v.intersect([
    FileMiniSchema,
    v.partial(
      v.object({
        file_version: FileVersionMiniSchema,
        sha1: v.pipe(
          v.string(),
          v.description('The SHA1 hash of the file.'),
          v.metadata({ examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'] }),
        ),
      }),
    ),
  ]),
  v.description('A representation of a file that is used to show'),
)

export type FileConflict = v.InferOutput<typeof FileConflictSchema>

export const ConflictErrorSchema = v.pipe(
  v.intersect([
    ClientErrorSchema,
    v.partial(
      v.object({
        context_info: v.partial(
          v.object({
            conflicts: v.pipe(
              v.array(FileConflictSchema),
              v.description('A list of the file conflicts that caused this error.'),
            ),
          }),
        ),
      }),
    ),
  ]),
  v.description('The error that occurs when a file can not be created due\nto a conflict.'),
)

export type ConflictError = v.InferOutput<typeof ConflictErrorSchema>

export const DevicePinnerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this device pin.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      owned_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user that the device pin belongs to')),
      ]),
      product_name: v.pipe(
        v.string(),
        v.description('The type of device being pinned'),
        v.metadata({ examples: ['iPad'] }),
      ),
      type: v.pipe(
        v.literal('device_pinner'),
        v.description('`device_pinner`'),
        v.metadata({ examples: ['device_pinner'] }),
      ),
    }),
  ),
  v.description(
    'Device pins allow enterprises to control what devices can\nuse native Box applications.',
  ),
)

export type DevicePinner = v.InferOutput<typeof DevicePinnerSchema>

export const DevicePinnersSchema = v.pipe(
  v.object({
    entries: v.optional(v.array(DevicePinnerSchema)),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        100n,
      ),
      v.description(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
      ),
      v.metadata({ examples: [200] }),
    ),
    next_marker: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The marker for the start of the next page of results.'),
        v.metadata({ examples: [3000] }),
      ),
    ),
    order: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                by: v.pipe(
                  v.literal('id'),
                  v.description('The field that is ordered by'),
                  v.metadata({ examples: ['id'] }),
                ),
                direction: v.pipe(
                  v.picklist(['asc', 'desc']),
                  v.description('The direction to order by, either ascending or descending'),
                  v.metadata({ examples: ['asc'] }),
                ),
              }),
            ),
            v.description('The order in which a pagination is ordered'),
          ),
        ),
        v.description('The order by which items are returned.'),
      ),
    ),
  }),
  v.description('A list of device pins'),
)

export type DevicePinners = v.InferOutput<typeof DevicePinnersSchema>

export const EmailAliasSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('The email address'),
        v.metadata({ examples: ['alias@example.com'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this object'),
        v.metadata({ examples: ['11446498'] }),
      ),
      is_confirmed: v.pipe(
        v.boolean(),
        v.description('Whether the email address has been confirmed'),
        v.metadata({ examples: [true] }),
      ),
      type: v.pipe(
        v.literal('email_alias'),
        v.description('`email_alias`'),
        v.metadata({ examples: ['email_alias'] }),
      ),
    }),
  ),
  v.description('An email alias for a user.'),
)

export type EmailAlias = v.InferOutput<typeof EmailAliasSchema>

export const EmailAliasesSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.array(EmailAliasSchema),
      total_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of email aliases.'),
        v.metadata({ examples: [5000] }),
      ),
    }),
  ),
  v.description('A list of email aliases'),
)

export type EmailAliases = v.InferOutput<typeof EmailAliasesSchema>

export const EnterpriseBaseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this enterprise'),
        v.metadata({ examples: ['1910967'] }),
      ),
      type: v.pipe(
        v.literal('enterprise'),
        v.description('`enterprise`'),
        v.metadata({ examples: ['enterprise'] }),
      ),
    }),
  ),
  v.description(
    'A mini representation of a enterprise, used when\nnested within another resource.',
  ),
)

export type EnterpriseBase = v.InferOutput<typeof EnterpriseBaseSchema>

export const UserSchema = v.pipe(
  v.intersect([
    UserMiniSchema,
    v.partial(
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The user’s address'),
          v.metadata({ examples: ['900 Jefferson Ave, Redwood City, CA 94063'] }),
        ),
        avatar_url: v.pipe(
          v.string(),
          v.description('URL of the user’s avatar image'),
          v.metadata({ examples: ['https://www.box.com/api/avatar/large/181216415'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the user object was created'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        job_title: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The user’s job title'),
          v.metadata({ examples: ['CEO'] }),
        ),
        language: v.pipe(
          v.string(),
          v.description(
            'The language of the user, formatted in modified version of the\n[ISO 639-1](/guides/api-calls/language-codes) format.',
          ),
          v.metadata({ examples: ['en'] }),
        ),
        max_upload_size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The maximum individual file size in bytes the user can have'),
          v.metadata({ examples: [2147483648] }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the user object was last modified'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        notification_email: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                email: v.pipe(
                  v.string(),
                  v.description('The email address to send the notifications to.'),
                  v.metadata({ examples: ['notifications@example.com'] }),
                ),
                is_confirmed: v.pipe(
                  v.boolean(),
                  v.description('Specifies if this email address has been confirmed.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
          ),
          v.description(
            "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.",
          ),
        ),
        phone: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The user’s phone number'),
          v.metadata({ examples: ['6509241374'] }),
        ),
        space_amount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The user’s total available space amount in bytes'),
          v.metadata({ examples: [11345156112] }),
        ),
        space_used: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The amount of space in use by the user'),
          v.metadata({ examples: [1237009912] }),
        ),
        status: v.pipe(
          v.picklist(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload']),
          v.description("The user's account status"),
          v.metadata({ examples: ['active'] }),
        ),
        timezone: v.pipe(
          v.string(),
          v.description("The user's timezone"),
          v.metadata({ examples: ['Africa/Bujumbura'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'A standard representation of a user, as returned from any\nuser API endpoints by default',
  ),
)

export type User = v.InferOutput<typeof UserSchema>

export const EventSourceSchema = v.pipe(
  v.object({
    classification: v.optional(
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description("The classification's name"),
              v.metadata({ examples: ['Top Secret'] }),
            ),
          }),
        ),
        v.description(
          'The object containing classification information for the item that\ntriggered the event. This field will not appear if the item does not\nhave a classification set.',
        ),
      ),
    ),
    item_id: v.pipe(
      v.string(),
      v.description('The unique identifier that represents the\nitem.\n'),
      v.metadata({ examples: ['560284318361'] }),
    ),
    item_name: v.pipe(
      v.string(),
      v.description('The name of the item.\n'),
      v.metadata({ examples: ['report.pdf'] }),
    ),
    item_type: v.pipe(
      v.picklist(['file', 'folder']),
      v.description(
        'The type of the item that the event\nrepresents. Can be `file` or `folder`.\n',
      ),
      v.metadata({ examples: ['file'] }),
    ),
    owned_by: v.optional(
      v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who owns this item.')),
        v.any(),
      ]),
    ),
    parent: v.optional(
      v.nullable(
        v.intersect([
          FolderMiniSchema,
          v.pipe(
            v.any(),
            v.description(
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
            ),
          ),
        ]),
      ),
    ),
  }),
  v.description('The source file or folder that triggered an event in\nthe event stream.'),
)

export type EventSource = v.InferOutput<typeof EventSourceSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      additional_details: v.pipe(
        v.object({}),
        v.description(
          'This object provides additional information about the event if available.\n\nThis can include how a user performed an event as well as additional\ninformation to correlate an event to external KeySafe logs. Not all events\nhave an `additional_details` object.  This object is only available in the\nEnterprise Events.',
        ),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the event object was created'),
        v.metadata({ examples: ['2022-12-12T10:53:43-08:00'] }),
      ),
      created_by: v.intersect([
        UserMiniSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user that performed the action represented by the event.\nSome events may be performed by users not logged into Box.\nIn that case, not all attributes of the object are populated and the\nevent is attributed to a unknown user (`user_id = 2`)',
          ),
        ),
      ]),
      event_id: v.pipe(
        v.string(),
        v.description('The ID of the event object. You can use this to detect duplicate events'),
        v.metadata({ examples: ['f82c3ba03e41f7e8a7608363cc6c0390183c3f83'] }),
      ),
      event_type: v.intersect([
        v.pipe(
          v.picklist([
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
          ]),
          v.description('An event type that can trigger an event'),
          v.metadata({ examples: ['FILE_MARKED_MALICIOUS'] }),
        ),
        v.pipe(v.any(), v.description('The event type that triggered this event')),
      ]),
      recorded_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the event object was recorded in database'),
        v.metadata({ examples: ['2022-12-12T10:54:43-08:00'] }),
      ),
      session_id: v.pipe(
        v.string(),
        v.description(
          'The session of the user that performed the action. Not all events will\npopulate this attribute.',
        ),
        v.metadata({ examples: ['70090280850c8d2a1933c1'] }),
      ),
      source: v.intersect([
        v.union([UserSchema, EventSourceSchema, FileSchema, FolderSchema]),
        v.pipe(
          v.any(),
          v.description(
            'The resource that triggered this event. For more information,\ncheck out the guide on event triggers.',
          ),
        ),
      ]),
      type: v.pipe(v.string(), v.description('`event`'), v.metadata({ examples: ['event'] })),
    }),
  ),
  v.description('The description of an event that happened within Box'),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventsSchema = v.pipe(
  v.partial(
    v.object({
      chunk_size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of events returned in this response.'),
        v.metadata({ examples: [2] }),
      ),
      entries: v.array(EventSchema),
      next_stream_position: v.pipe(
        v.string(),
        v.description('The stream position of the start of the next page (chunk)\nof events.'),
        v.metadata({ examples: ['1152922976252290886'] }),
      ),
    }),
  ),
  v.description('A list of event objects'),
)

export type Events = v.InferOutput<typeof EventsSchema>

export const MetadataBaseSchema = v.pipe(
  v.partial(
    v.object({
      $parent: v.pipe(
        v.string(),
        v.description(
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
        ),
        v.metadata({ examples: ['folder_59449484661,'] }),
      ),
      $scope: v.pipe(
        v.string(),
        v.description(
          'An ID for the scope in which this template\nhas been applied. This will be `enterprise_{enterprise_id}` for templates\ndefined for use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
        ),
        v.metadata({ examples: ['enterprise_27335'] }),
      ),
      $template: v.pipe(
        v.string(),
        v.description('The name of the template'),
        v.metadata({ examples: ['marketingCollateral'] }),
      ),
      $version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a user-defined property is modified.',
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('The base representation of a metadata instance.'),
)

export type MetadataBase = v.InferOutput<typeof MetadataBaseSchema>

export const MetadataSchema = v.pipe(
  MetadataBaseSchema,
  v.description('An instance of a metadata template, which has been applied to a file or\nfolder.'),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const FileFullSchema = v.pipe(
  v.intersect([
    FileSchema,
    v.partial(
      v.object({
        allowed_invitee_roles: v.pipe(
          v.array(
            v.picklist([
              'editor',
              'viewer',
              'previewer',
              'uploader',
              'previewer uploader',
              'viewer uploader',
              'co-owner',
            ]),
          ),
          v.description(
            'A list of the types of roles that user can be invited at\nwhen sharing this file.',
          ),
          v.metadata({ examples: [['editor']] }),
        ),
        classification: v.nullable(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  color: v.pipe(
                    v.string(),
                    v.description(
                      'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                    ),
                    v.metadata({ examples: ['#FF0000'] }),
                  ),
                  definition: v.pipe(
                    v.string(),
                    v.description('An explanation of the meaning of this classification.'),
                    v.metadata({
                      examples: ['Content that should not be shared outside the company.'],
                    }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the classification'),
                    v.metadata({ examples: ['Top Secret'] }),
                  ),
                }),
              ),
              v.description('The classification applied to an item'),
            ),
            v.pipe(
              v.any(),
              v.description('Details about the classification applied to this file.'),
            ),
          ]),
        ),
        comment_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of comments on this file'),
          v.metadata({ examples: [10] }),
        ),
        disposition_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The retention expiration timestamp for the given file'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        expires_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the file will automatically be deleted'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        expiring_embed_link: v.intersect([
          v.pipe(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    access_token: v.pipe(
                      v.string(),
                      v.description('The requested access token.'),
                      v.metadata({
                        examples: [
                          'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
                        ],
                      }),
                    ),
                    expires_in: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'The time in seconds in seconds by which this token will expire.',
                      ),
                      v.metadata({ examples: [3600] }),
                    ),
                    restricted_to: v.pipe(
                      v.array(FileScopeSchema),
                      v.description(
                        'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                      ),
                    ),
                    token_type: v.pipe(
                      v.literal('bearer'),
                      v.description('The type of access token returned.'),
                      v.metadata({ examples: ['bearer'] }),
                    ),
                  }),
                ),
                v.description('The basics of an access token'),
              ),
              v.partial(
                v.object({
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      'The actual expiring embed URL for this file, constructed\nfrom the file ID and access tokens specified in this object.',
                    ),
                    v.metadata({
                      examples: ['https://cloud.app.box.com/preview/expiring_embed/...'],
                    }),
                  ),
                }),
              ),
            ]),
            v.description('An expiring Box Embed Link.'),
          ),
          v.pipe(
            v.any(),
            v.description(
              'Requesting this field creates an expiring Box Embed URL for an\nembedded preview session in an `iframe`.\n\nThis URL will expire after 60 seconds and the session will\nexpire after 60 minutes.\n\nNot all file types are supported for these embed URLs. Box Embed\nis not optimized for mobile browsers and should not be used in web\nexperiences designed for mobile devices. Many UI elements, like\nthe **download** and **print** options might not show in mobile\nbrowsers.',
            ),
          ),
        ]),
        extension: v.pipe(
          v.string(),
          v.description(
            'Indicates the (optional) file extension for this file. By default,\nthis is set to an empty string.',
          ),
          v.metadata({ examples: ['pdf'] }),
        ),
        has_collaborations: v.pipe(
          v.boolean(),
          v.description('Specifies if this file has any other collaborators.'),
          v.metadata({ examples: [true] }),
        ),
        is_accessible_via_shared_link: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description(
            'Specifies if the file can be accessed\nvia the direct shared link or a shared link\nto a parent folder.',
          ),
          v.metadata({ examples: [true] }),
        ),
        is_externally_owned: v.pipe(
          v.boolean(),
          v.description(
            'Specifies if this file is owned by a user outside of the\nauthenticated enterprise.',
          ),
          v.metadata({ examples: [true] }),
        ),
        is_package: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the file is a package. Packages are commonly used\nby Mac Applications and can include iWork files.',
          ),
          v.metadata({ examples: [true] }),
        ),
        lock: v.nullable(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  app_type: v.pipe(
                    v.nullable(v.picklist(['gsuite', 'office_wopi', 'office_wopiplus', 'other'])),
                    v.description(
                      'If the lock is managed by an application rather than a user, this\nfield identifies the type of the application that holds the lock.\nThis is an open enum and may be extended with additional values in\nthe future.',
                    ),
                    v.metadata({ examples: ['office_wopiplus'] }),
                  ),
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The time this lock was created at.'),
                    v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                  ),
                  created_by: v.intersect([
                    UserMiniSchema,
                    v.pipe(v.any(), v.description('The user who created the lock.')),
                  ]),
                  expired_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time this lock is to expire at, which might be in the past.',
                    ),
                    v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The unique identifier for this lock'),
                    v.metadata({ examples: ['11446498'] }),
                  ),
                  is_download_prevented: v.pipe(
                    v.boolean(),
                    v.description('Whether or not the file can be downloaded while locked.'),
                    v.metadata({ examples: [true] }),
                  ),
                  type: v.pipe(
                    v.literal('lock'),
                    v.description('`lock`'),
                    v.metadata({ examples: ['lock'] }),
                  ),
                }),
              ),
              v.description(
                'The lock held on a file. A lock prevents a file from being moved,\nrenamed, or otherwise changed by anyone else than the user who created the\nlock.',
              ),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The lock held on this file. If there is no lock, this can either\nbe `null` or have a timestamp in the past.',
              ),
            ),
          ]),
        ),
        metadata: v.intersect([
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.record(v.string(), MetadataSchema),
                v.description(
                  'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
                ),
                v.metadata({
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
              ),
            ),
            v.description(
              'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
            ),
            v.metadata({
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
          ),
          v.pipe(
            v.any(),
            v.description(
              'An object containing the metadata instances that have been\nattached to this file.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each file. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
            ),
          ),
        ]),
        permissions: v.intersect([
          v.pipe(
            v.intersect([
              v.pipe(
                v.object({
                  can_delete: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the current user can delete this item.'),
                    v.metadata({ examples: [true] }),
                  ),
                  can_download: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the current user can download this item.'),
                    v.metadata({ examples: [true] }),
                  ),
                  can_invite_collaborator: v.pipe(
                    v.boolean(),
                    v.description(
                      'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  can_rename: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the user can rename this item.'),
                    v.metadata({ examples: [true] }),
                  ),
                  can_set_share_access: v.pipe(
                    v.boolean(),
                    v.description(
                      'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  can_share: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the user can create a shared link for this item.'),
                    v.metadata({ examples: [true] }),
                  ),
                }),
                v.description('The permissions that the authenticated user has for an item.'),
              ),
              v.partial(
                v.object({
                  can_annotate: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the user can place annotations on this file.'),
                    v.metadata({ examples: [true] }),
                  ),
                  can_comment: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the user can place comments on this file.'),
                    v.metadata({ examples: [true] }),
                  ),
                  can_preview: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the user can preview this file.'),
                    v.metadata({ examples: [true] }),
                  ),
                  can_upload: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the user can upload a new version of this file.'),
                    v.metadata({ examples: [true] }),
                  ),
                  can_view_annotations_all: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the user view all annotations placed on this file'),
                    v.metadata({ examples: [true] }),
                  ),
                  can_view_annotations_self: v.pipe(
                    v.boolean(),
                    v.description(
                      'Specifies if the user view annotations placed by themselves\non this file',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
            ]),
            v.description('The permissions that the authenticated user has for a file.'),
          ),
          v.pipe(
            v.any(),
            v.description('Describes the permissions that the current user has\nfor this file.'),
          ),
          v.any(),
        ]),
        representations: v.intersect([
          v.pipe(
            v.partial(
              v.object({
                entries: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          content: v.pipe(
                            v.partial(
                              v.object({
                                url_template: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The download URL that can be used to fetch the representation.\nMake sure to make an authenticated API call to this endpoint.\n\nThis URL is a template and will require the `{+asset_path}` to\nbe replaced by a path. In general, for unpaged representations\nit can be replaced by an empty string.\n\nFor paged representations, replace the `{+asset_path}` with the\npage to request plus the extension for the file, for example\n`1.pdf`.\n\nWhen requesting the download URL the following additional\nquery params can be passed along.\n\n* `set_content_disposition_type` - Sets the\n`Content-Disposition` header in the API response with the\nspecified disposition type of either `inline` or `attachment`.\nIf not supplied, the `Content-Disposition` header is not\nincluded in the response.\n\n* `set_content_disposition_filename` - Allows the application to\n  define the representation's file name used in the\n  `Content-Disposition` header.  If not defined, the filename\n  is derived from the source file name in Box combined with the\n  extension of the representation.",
                                  ),
                                  v.metadata({
                                    examples: [
                                      'https://dl.boxcloud.com/api/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048/content/{+asset_path}?watermark_content=4567',
                                    ],
                                  }),
                                ),
                              }),
                            ),
                            v.description(
                              'An object containing the URL that can be used to actually fetch\nthe representation.',
                            ),
                          ),
                          info: v.pipe(
                            v.partial(
                              v.object({
                                url: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The API URL that can be used to get more info on this file\nrepresentation. Make sure to make an authenticated API call\nto this endpoint.',
                                  ),
                                  v.metadata({
                                    examples: [
                                      'https://api.box.com/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048',
                                    ],
                                  }),
                                ),
                              }),
                            ),
                            v.description(
                              'An object containing the URL that can be used to fetch more info\non this representation.',
                            ),
                          ),
                          properties: v.pipe(
                            v.partial(
                              v.object({
                                dimensions: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The width by height size of this representation in pixels.',
                                  ),
                                  v.metadata({ examples: ['2048x2048'] }),
                                ),
                                paged: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indicates if the representation is build up out of multiple\npages.',
                                  ),
                                  v.metadata({ examples: [true] }),
                                ),
                                thumb: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indicates if the representation can be used as a thumbnail of\nthe file.',
                                  ),
                                  v.metadata({ examples: [true] }),
                                ),
                              }),
                            ),
                            v.description(
                              'An object containing the size and type of this presentation.',
                            ),
                          ),
                          representation: v.pipe(
                            v.string(),
                            v.description(
                              'Indicates the file type of the returned representation.',
                            ),
                            v.metadata({ examples: ['png'] }),
                          ),
                          status: v.pipe(
                            v.partial(
                              v.object({
                                state: v.pipe(
                                  v.picklist(['success', 'viewable', 'pending', 'none']),
                                  v.description(
                                    'The status of the representation.\n\n* `success` defines the representation as ready to be viewed.\n* `viewable` defines a video to be ready for viewing.\n* `pending` defines the representation as to be generated. Retry\n  this endpoint to re-check the status.\n* `none` defines that the representation will be created when\n  requested. Request the URL defined in the `info` object to\n  trigger this generation.',
                                  ),
                                  v.metadata({ examples: ['success'] }),
                                ),
                              }),
                            ),
                            v.description(
                              'An object containing the status of this representation.',
                            ),
                          ),
                        }),
                      ),
                      v.description('A file representation'),
                    ),
                  ),
                  v.description('A list of files'),
                ),
              }),
            ),
            v.description('A list of file representations'),
          ),
          v.pipe(
            v.any(),
            v.description(
              'A list of representations for a file that can be used to\ndisplay a placeholder of the file in your application. By default\nthis returns all representations and we recommend using the\n`x-rep-hints` header to further customize the desired\nrepresentations.',
            ),
          ),
        ]),
        shared_link_permission_options: v.pipe(
          v.nullable(v.array(v.picklist(['can_preview', 'can_download', 'can_edit']))),
          v.description(
            'A list of the types of roles that user can be invited at\nwhen sharing this file.',
          ),
          v.metadata({ examples: [['can_preview']] }),
        ),
        tags: v.intersect([
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
            v.description(
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            ),
            v.metadata({ examples: [['approved']] }),
          ),
          v.any(),
        ]),
        uploader_display_name: v.pipe(
          v.string(),
          v.description(
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
          ),
          v.metadata({ examples: ['Ellis Wiggins'] }),
        ),
        version_number: v.pipe(
          v.string(),
          v.description('The version number of this file'),
          v.metadata({ examples: ['1'] }),
        ),
        watermark_info: v.intersect([
          v.pipe(
            v.partial(
              v.object({
                is_watermarked: v.pipe(
                  v.boolean(),
                  v.description('Specifies if this item has a watermark applied.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description('Details about the watermark applied to this item'),
          ),
          v.pipe(v.any(), v.description('Details about the watermark applied to this file')),
        ]),
      }),
    ),
  ]),
  v.description(
    'A full representation of a file, as can be returned from any\nfile API endpoints by default',
  ),
)

export type FileFull = v.InferOutput<typeof FileFullSchema>

export const FileRequestSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file request was created.'),
      v.metadata({ examples: ['2020-09-28T10:53:43-08:00'] }),
    ),
    created_by: v.optional(
      v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who created this file request.')),
      ]),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The optional description of this file request. This is\nshown in the Box UI to users uploading files.\n\nThis defaults to description of the file request that was\ncopied to create this file request.',
        ),
        v.metadata({ examples: ['Following documents are requested for your process'] }),
      ),
    ),
    etag: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The HTTP `etag` of this file. This can be used in combination with\nthe `If-Match` header when updating a file request. By providing that\nheader, a change will only be performed on the  file request if the `etag`\non the file request still matches the `etag` provided in the `If-Match`\nheader.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.',
        ),
        v.metadata({ examples: ['2020-09-28T10:53:43-08:00'] }),
      ),
    ),
    folder: v.intersect([
      FolderMiniSchema,
      v.pipe(
        v.any(),
        v.description(
          'The folder that this file request is associated with.\n\nFiles submitted through the file request form will be\nuploaded to this folder.',
        ),
      ),
    ]),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for this file request.'),
        v.metadata({ examples: ['42037322'], readOnly: true }),
      ),
    ),
    is_description_required: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    is_email_required: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['active', 'inactive']),
        v.description(
          'The status of the file request. This defaults\nto `active`.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis defaults to status of file request that was\ncopied to create this file request.',
        ),
        v.metadata({ examples: ['active'] }),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The title of file request. This is shown\nin the Box UI to users uploading files.\n\nThis defaults to title of the file request that was\ncopied to create this file request.',
        ),
        v.metadata({ examples: ['Please upload documents'] }),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.literal('file_request'),
        v.description('`file_request`'),
        v.metadata({ examples: ['file_request'], readOnly: true }),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file request was last updated.'),
      v.metadata({ examples: ['2020-09-28T10:53:43-08:00'] }),
    ),
    updated_by: v.optional(
      v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who last modified this file request.')),
        v.any(),
      ]),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The generated URL for this file request. This URL can be shared\nwith users to let them upload files to the associated folder.',
        ),
        v.metadata({ examples: ['/f/19e57f40ace247278a8e3d336678c64a'], readOnly: true }),
      ),
    ),
  }),
  v.description(
    'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
  ),
)

export type FileRequest = v.InferOutput<typeof FileRequestSchema>

export const FileRequestUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
        ),
        v.metadata({ examples: ['Please upload required documents'] }),
      ),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
        ),
        v.metadata({ examples: ['2020-09-28T10:53:43-08:00'] }),
      ),
      is_description_required: v.pipe(
        v.boolean(),
        v.description(
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
        ),
        v.metadata({ examples: [true] }),
      ),
      is_email_required: v.pipe(
        v.boolean(),
        v.description(
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
        ),
        v.metadata({ examples: [true] }),
      ),
      status: v.pipe(
        v.picklist(['active', 'inactive']),
        v.description(
          'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
        ),
        v.metadata({ examples: ['active'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
        ),
        v.metadata({ examples: ['Please upload required documents'] }),
      ),
    }),
  ),
  v.description('The request body to update a file request.'),
)

export type FileRequestUpdateRequest = v.InferOutput<typeof FileRequestUpdateRequestSchema>

export const FileRequestCopyRequestSchema = v.pipe(
  v.intersect([
    FileRequestUpdateRequestSchema,
    v.partial(
      v.object({
        folder: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the folder to associate the new\nfile request to.'),
              v.metadata({ examples: ['42037322'] }),
            ),
            type: v.optional(
              v.pipe(
                v.literal('folder'),
                v.description('`folder`'),
                v.metadata({ examples: ['folder'] }),
              ),
            ),
          }),
          v.description('The folder to associate the new file request to.'),
        ),
      }),
    ),
  ]),
  v.description('The request body to copy a file request.'),
)

export type FileRequestCopyRequest = v.InferOutput<typeof FileRequestCopyRequestSchema>

export const FileVersionSchema = v.pipe(
  v.intersect([
    FileVersionMiniSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the file version object was created'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the file version object was last updated'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        modified_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who last updated the file version')),
        ]),
        name: v.pipe(
          v.string(),
          v.description('The name of the file version'),
          v.metadata({ examples: ['tigers.jpeg'] }),
        ),
        purged_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the file version object will be permanently deleted.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        restored_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the file version was restored from the trash.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        restored_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who restored the file version from the trash.')),
        ]),
        size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Size of the file version in bytes'),
          v.metadata({ examples: [629644] }),
        ),
        trashed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the file version object was trashed.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        trashed_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who trashed the file version')),
        ]),
        uploader_display_name: v.pipe(
          v.string(),
          v.description(
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
          ),
          v.metadata({ examples: ['Ellis Wiggins'] }),
        ),
      }),
    ),
  ]),
  v.description('A standard representation of a file version'),
)

export type FileVersion = v.InferOutput<typeof FileVersionSchema>

export const FileVersionFullSchema = v.pipe(
  v.intersect([
    FileVersionSchema,
    v.partial(
      v.object({
        version_number: v.pipe(
          v.string(),
          v.description('The version number of this file version'),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'A full representation of a file version, as can be returned from any\nfile version API endpoints by default',
  ),
)

export type FileVersionFull = v.InferOutput<typeof FileVersionFullSchema>

export const LegalHoldPolicyAssignmentBaseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this legal hold assignment'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('legal_hold_policy_assignment'),
        v.description('`legal_hold_policy_assignment`'),
        v.metadata({ examples: ['legal_hold_policy_assignment'] }),
      ),
    }),
  ),
  v.description(
    "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  ),
)

export type LegalHoldPolicyAssignmentBase = v.InferOutput<
  typeof LegalHoldPolicyAssignmentBaseSchema
>

export const LegalHoldPolicyMiniSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this legal hold policy'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('legal_hold_policy'),
        v.description('`legal_hold_policy`'),
        v.metadata({ examples: ['legal_hold_policy'] }),
      ),
    }),
  ),
  v.description('A mini legal hold policy'),
)

export type LegalHoldPolicyMini = v.InferOutput<typeof LegalHoldPolicyMiniSchema>

export const LegalHoldPolicyAssignmentSchema = v.pipe(
  v.intersect([
    LegalHoldPolicyAssignmentBaseSchema,
    v.partial(
      v.object({
        assigned_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the legal hold policy assignment object was\ncreated'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        assigned_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created the legal hold policy\nassignment')),
        ]),
        assigned_to: v.intersect([
          v.union([FileSchema, FolderSchema, WebLinkSchema]),
          v.pipe(
            v.any(),
            v.description(
              'The item that the the legal hold policy\nis assigned to. Includes type and ID.',
            ),
          ),
        ]),
        deleted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "When the assignment release request was sent.\n(Because it can take time for an assignment to fully\ndelete, this isn't quite the same time that the\nassignment is fully deleted). If null, Assignment\nwas not deleted.",
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        legal_hold_policy: v.intersect([
          LegalHoldPolicyMiniSchema,
          v.pipe(
            v.any(),
            v.description('The policy that the legal hold policy assignment\nis part of'),
          ),
        ]),
      }),
    ),
  ]),
  v.description(
    "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  ),
)

export type LegalHoldPolicyAssignment = v.InferOutput<typeof LegalHoldPolicyAssignmentSchema>

export const FileVersionLegalHoldSchema = v.pipe(
  v.partial(
    v.object({
      deleted_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time that this File-Version-Legal-Hold was\ndeleted.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      file: v.intersect([
        FileMiniSchema,
        v.pipe(
          v.any(),
          v.description(
            'The file for the file version held.\nNote that there is no guarantee that the current\nversion of this file is held.',
          ),
        ),
      ]),
      file_version: v.intersect([
        FileVersionMiniSchema,
        v.pipe(v.any(), v.description('The file version that is held')),
      ]),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this file version legal hold'),
        v.metadata({ examples: ['11446498'] }),
      ),
      legal_hold_policy_assignments: v.pipe(
        v.array(LegalHoldPolicyAssignmentSchema),
        v.description('List of assignments contributing to this Hold.'),
      ),
      type: v.pipe(
        v.literal('file_version_legal_hold'),
        v.description('`file_version_legal_hold`'),
        v.metadata({ examples: ['file_version_legal_hold'] }),
      ),
    }),
  ),
  v.description('File-Version-Legal-Hold is an entity representing all\nholds on a File Version.'),
)

export type FileVersionLegalHold = v.InferOutput<typeof FileVersionLegalHoldSchema>

export const FileVersionLegalHoldsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(FileVersionLegalHoldSchema) })),
  ]),
  v.description('A list of file version legal holds.'),
)

export type FileVersionLegalHolds = v.InferOutput<typeof FileVersionLegalHoldsSchema>

export const RetentionPolicyBaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier that represents a retention policy.'),
      v.metadata({ examples: ['12345'] }),
    ),
    type: v.pipe(
      v.literal('retention_policy'),
      v.description('`retention_policy`'),
      v.metadata({ examples: ['retention_policy'] }),
    ),
  }),
  v.description('A base representation of a retention policy.'),
)

export type RetentionPolicyBase = v.InferOutput<typeof RetentionPolicyBaseSchema>

export const RetentionPolicyMiniSchema = v.pipe(
  v.intersect([
    RetentionPolicyBaseSchema,
    v.partial(
      v.object({
        disposition_action: v.pipe(
          v.picklist(['permanently_delete', 'remove_retention']),
          v.description(
            'The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.',
          ),
          v.metadata({ examples: ['permanently_delete'] }),
        ),
        policy_name: v.pipe(
          v.string(),
          v.description('The name given to the retention policy.'),
          v.metadata({ examples: ['Some Policy Name'] }),
        ),
        retention_length: v.pipe(
          v.string(),
          v.description(
            'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
          ),
          v.metadata({ examples: ['365'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'A mini representation of a retention policy, used when\nnested within another resource.',
  ),
)

export type RetentionPolicyMini = v.InferOutput<typeof RetentionPolicyMiniSchema>

export const FileVersionRetentionSchema = v.pipe(
  v.partial(
    v.object({
      applied_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When this file version retention object was\ncreated'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      disposition_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the retention expires on this file\nversion retention'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      file: v.intersect([
        FileMiniSchema,
        v.pipe(v.any(), v.description('The file this file version retention was applied to')),
      ]),
      file_version: v.intersect([
        FileVersionMiniSchema,
        v.pipe(
          v.any(),
          v.description('The file version this file version retention was\napplied to'),
        ),
      ]),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this file version retention.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('file_version_retention'),
        v.description('`file_version_retention`'),
        v.metadata({ examples: ['file_version_retention'] }),
      ),
      winning_retention_policy: v.intersect([
        RetentionPolicyMiniSchema,
        v.pipe(
          v.any(),
          v.description(
            'The winning retention policy applied to this file\nversion retention. A file version can have multiple\nretention policies applied.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key via  your application management console. For more information\nabout retention policies, please visit our help documentation',
  ),
)

export type FileVersionRetention = v.InferOutput<typeof FileVersionRetentionSchema>

export const FileVersionRetentionsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(FileVersionRetentionSchema) })),
  ]),
  v.description('A list of file version retentions.'),
)

export type FileVersionRetentions = v.InferOutput<typeof FileVersionRetentionsSchema>

export const FileVersionsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          order: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    by: v.pipe(
                      v.string(),
                      v.description('The field to order by'),
                      v.metadata({ examples: ['type'] }),
                    ),
                    direction: v.pipe(
                      v.picklist(['ASC', 'DESC']),
                      v.description('The direction to order by, either ascending or descending'),
                      v.metadata({ examples: ['ASC'] }),
                    ),
                  }),
                ),
                v.description('The order in which a pagination is ordered'),
              ),
            ),
            v.description(
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [5000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes pagination'),
    ),
    v.partial(v.object({ entries: v.array(FileVersionSchema) })),
  ]),
  v.description('A list of file versions'),
)

export type FileVersions = v.InferOutput<typeof FileVersionsSchema>

export const FilesSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(v.array(FileSchema), v.description('A list of files')),
      total_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of files.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('A list of files'),
)

export type Files = v.InferOutput<typeof FilesSchema>

export const FilesUnderRetentionSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(FileMiniSchema) })),
  ]),
  v.description('A list of files under retention.'),
)

export type FilesUnderRetention = v.InferOutput<typeof FilesUnderRetentionSchema>

export const FolderFullSchema = v.pipe(
  v.intersect([
    FolderSchema,
    v.partial(
      v.object({
        allowed_invitee_roles: v.pipe(
          v.array(
            v.picklist([
              'editor',
              'viewer',
              'previewer',
              'uploader',
              'previewer uploader',
              'viewer uploader',
              'co-owner',
            ]),
          ),
          v.description(
            'A list of the types of roles that user can be invited at\nwhen sharing this folder.',
          ),
          v.metadata({ examples: [['editor']] }),
        ),
        allowed_shared_link_access_levels: v.pipe(
          v.array(v.picklist(['open', 'company', 'collaborators'])),
          v.description(
            'A list of access levels that are available\nfor this folder.\n\nFor some folders, like the root folder, this will always\nbe an empty list as sharing is not allowed at that level.',
          ),
          v.metadata({ examples: [['open']] }),
        ),
        can_non_owners_invite: v.intersect([
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
            ),
            v.metadata({ examples: [true] }),
          ),
          v.any(),
        ]),
        can_non_owners_view_collaborators: v.pipe(
          v.boolean(),
          v.description(
            'Specifies if collaborators who are not owners\nof this folder are restricted from viewing other\ncollaborations on this folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.',
          ),
          v.metadata({ examples: [true] }),
        ),
        classification: v.nullable(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  color: v.pipe(
                    v.string(),
                    v.description(
                      'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                    ),
                    v.metadata({ examples: ['#FF0000'] }),
                  ),
                  definition: v.pipe(
                    v.string(),
                    v.description('An explanation of the meaning of this classification.'),
                    v.metadata({
                      examples: ['Content that should not be shared outside the company.'],
                    }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the classification'),
                    v.metadata({ examples: ['Top Secret'] }),
                  ),
                }),
              ),
              v.description('The classification applied to an item'),
            ),
            v.pipe(
              v.any(),
              v.description('Details about the classification applied to this folder.'),
            ),
          ]),
        ),
        has_collaborations: v.pipe(
          v.boolean(),
          v.description('Specifies if this folder has any other collaborators.'),
          v.metadata({ examples: [true] }),
        ),
        is_accessible_via_shared_link: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description(
            'Specifies if the folder can be accessed\nwith the direct shared link or a shared link\nto a parent folder.',
          ),
          v.metadata({ examples: [true] }),
        ),
        is_collaboration_restricted_to_enterprise: v.intersect([
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
            ),
            v.metadata({ examples: [true] }),
          ),
          v.any(),
        ]),
        is_externally_owned: v.pipe(
          v.boolean(),
          v.description(
            'Specifies if this folder is owned by a user outside of the\nauthenticated enterprise.',
          ),
          v.metadata({ examples: [true] }),
        ),
        metadata: v.intersect([
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.record(v.string(), MetadataSchema),
                v.description(
                  'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
                ),
                v.metadata({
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
              ),
            ),
            v.description(
              'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
            ),
            v.metadata({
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
          ),
          v.pipe(
            v.any(),
            v.description(
              'An object containing the metadata instances that have been\nattached to this folder.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each folder. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
            ),
          ),
        ]),
        permissions: v.intersect([
          v.pipe(
            v.intersect([
              v.pipe(
                v.object({
                  can_delete: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the current user can delete this item.'),
                    v.metadata({ examples: [true] }),
                  ),
                  can_download: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the current user can download this item.'),
                    v.metadata({ examples: [true] }),
                  ),
                  can_invite_collaborator: v.pipe(
                    v.boolean(),
                    v.description(
                      'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  can_rename: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the user can rename this item.'),
                    v.metadata({ examples: [true] }),
                  ),
                  can_set_share_access: v.pipe(
                    v.boolean(),
                    v.description(
                      'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  can_share: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the user can create a shared link for this item.'),
                    v.metadata({ examples: [true] }),
                  ),
                }),
                v.description('The permissions that the authenticated user has for an item.'),
              ),
              v.partial(
                v.object({
                  can_upload: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the user can upload into this folder.'),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
            ]),
            v.description('The permissions that the authenticated user has for a folder.'),
          ),
          v.pipe(
            v.any(),
            v.description('Describes the permissions that the current user has\nfor this folder'),
          ),
          v.any(),
        ]),
        sync_state: v.pipe(
          v.picklist(['synced', 'not_synced', 'partially_synced']),
          v.description(
            "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
          ),
          v.metadata({ examples: ['synced'] }),
        ),
        tags: v.intersect([
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
            v.description(
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            ),
            v.metadata({ examples: [['approved']] }),
          ),
          v.any(),
        ]),
        watermark_info: v.intersect([
          v.pipe(
            v.partial(
              v.object({
                is_watermarked: v.pipe(
                  v.boolean(),
                  v.description('Specifies if this item has a watermark applied.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description('Details about the watermark applied to this item'),
          ),
          v.pipe(v.any(), v.description('Details about the watermark applied to this folder')),
          v.any(),
        ]),
      }),
    ),
  ]),
  v.description(
    'A full representation of a folder, as can be returned from any\nfolder API endpoints by default',
  ),
)

export type FolderFull = v.InferOutput<typeof FolderFullSchema>

export const FolderLockSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the folder lock object was created.'),
        v.metadata({ examples: ['2020-09-14T23:12:53Z'] }),
      ),
      created_by: v.intersect([
        UserBaseSchema,
        v.pipe(v.any(), v.description('The user or group that created the lock.')),
      ]),
      folder: v.intersect([
        FolderMiniSchema,
        v.pipe(v.any(), v.description('The folder that the lock applies to.')),
      ]),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this folder lock.'),
        v.metadata({ examples: ['12345678'] }),
      ),
      lock_type: v.pipe(
        v.string(),
        v.description('The lock type, always `freeze`.'),
        v.metadata({ examples: ['freeze'] }),
      ),
      locked_operations: v.pipe(
        v.object({
          delete: v.pipe(
            v.boolean(),
            v.description('Whether deleting the folder is restricted.'),
            v.metadata({ examples: [true] }),
          ),
          move: v.pipe(
            v.boolean(),
            v.description('Whether moving the folder is restricted.'),
            v.metadata({ examples: [true] }),
          ),
        }),
        v.description(
          'The operations that have been locked. Currently the `move`\nand `delete` operations cannot be locked separately, and both need to be\nset to `true`.\n',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('The object type, always `folder_lock`.'),
        v.metadata({ examples: ['folder_lock'] }),
      ),
    }),
  ),
  v.description(
    'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
  ),
)

export type FolderLock = v.InferOutput<typeof FolderLockSchema>

export const FolderLocksSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(FolderLockSchema) })),
  ]),
  v.description('A list of folder locks'),
)

export type FolderLocks = v.InferOutput<typeof FolderLocksSchema>

export const GroupBaseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this object'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('group'),
        v.description('`group`'),
        v.metadata({ examples: ['group'] }),
      ),
    }),
  ),
  v.description('A base representation of a group.'),
)

export type GroupBase = v.InferOutput<typeof GroupBaseSchema>

export const GroupMiniSchema = v.pipe(
  v.intersect([
    GroupBaseSchema,
    v.partial(
      v.object({
        group_type: v.pipe(
          v.picklist(['managed_group', 'all_users_group']),
          v.description('The type of the group.'),
          v.metadata({ examples: ['managed_group'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the group'),
          v.metadata({ examples: ['Support'] }),
        ),
      }),
    ),
  ]),
  v.description('Mini representation of a group, including id and name of\ngroup.'),
)

export type GroupMini = v.InferOutput<typeof GroupMiniSchema>

export const GroupSchema = v.pipe(
  v.intersect([
    GroupMiniSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the group object was created'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the group object was last modified'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'A standard representation of a group, as returned from any\ngroup API endpoints by default',
  ),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupFullSchema = v.pipe(
  v.intersect([
    GroupSchema,
    v.partial(
      v.object({
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Human readable description of the group.'),
          v.metadata({ examples: ['Support Group - as imported from Active Directory'] }),
        ),
        external_sync_identifier: v.pipe(
          v.string(),
          v.description(
            'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group. Example values of this field\ncould be an Active Directory Object ID or a Google\nGroup ID.  We recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
          ),
          v.metadata({ examples: ['AD:123456'] }),
        ),
        invitability_level: v.pipe(
          v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
          v.description(
            "Specifies who can invite the group to collaborate\non items.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
          ),
          v.metadata({ examples: ['admins_only'] }),
        ),
        member_viewability_level: v.pipe(
          v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
          v.description(
            "Specifies who can view the members of the group\n(Get Memberships for Group).\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
          ),
          v.metadata({ examples: ['admins_only'] }),
        ),
        permissions: v.intersect([
          v.pipe(
            v.partial(
              v.object({
                can_invite_as_collaborator: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specifies if the user can invite the group to collaborate on any items.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description('The permissions that the authenticated user has for a group.'),
          ),
          v.pipe(
            v.any(),
            v.description('Describes the permissions that the current user has\nfor this group.'),
          ),
        ]),
        provenance: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            'Keeps track of which external source this group is\ncoming from (e.g. "Active Directory", "Google Groups",\n"Facebook Groups").  Setting this will\nalso prevent Box users from editing the group name\nand its members directly via the Box web application.\nThis is desirable for one-way syncing of groups.',
          ),
          v.metadata({ examples: ['Active Directory'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'Groups contain a set of users, and can be used in place of\nusers in some operations, such as collaborations.',
  ),
)

export type GroupFull = v.InferOutput<typeof GroupFullSchema>

export const GroupMembershipSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time this membership was created.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      group: v.intersect([
        GroupMiniSchema,
        v.pipe(v.any(), v.description('The group that the membership applies to')),
      ]),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this group membership'),
        v.metadata({ examples: ['11446498'] }),
      ),
      modified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time this membership was last modified.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      role: v.pipe(
        v.picklist(['member', 'admin']),
        v.description('The role of the user in the group.'),
        v.metadata({ examples: ['member'] }),
      ),
      type: v.pipe(
        v.literal('group_membership'),
        v.description('`group_membership`'),
        v.metadata({ examples: ['group_membership'] }),
      ),
      user: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user that the membership applies to')),
      ]),
    }),
  ),
  v.description('Membership is used to signify that a user is part of a\ngroup.'),
)

export type GroupMembership = v.InferOutput<typeof GroupMembershipSchema>

export const GroupMembershipsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          order: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    by: v.pipe(
                      v.string(),
                      v.description('The field to order by'),
                      v.metadata({ examples: ['type'] }),
                    ),
                    direction: v.pipe(
                      v.picklist(['ASC', 'DESC']),
                      v.description('The direction to order by, either ascending or descending'),
                      v.metadata({ examples: ['ASC'] }),
                    ),
                  }),
                ),
                v.description('The order in which a pagination is ordered'),
              ),
            ),
            v.description(
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [5000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes pagination'),
    ),
    v.partial(v.object({ entries: v.array(GroupMembershipSchema) })),
  ]),
  v.description('A list of group memberships.'),
)

export type GroupMemberships = v.InferOutput<typeof GroupMembershipsSchema>

export const GroupsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          order: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    by: v.pipe(
                      v.string(),
                      v.description('The field to order by'),
                      v.metadata({ examples: ['type'] }),
                    ),
                    direction: v.pipe(
                      v.picklist(['ASC', 'DESC']),
                      v.description('The direction to order by, either ascending or descending'),
                      v.metadata({ examples: ['ASC'] }),
                    ),
                  }),
                ),
                v.description('The order in which a pagination is ordered'),
              ),
            ),
            v.description(
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [5000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes pagination'),
    ),
    v.partial(v.object({ entries: v.array(GroupMiniSchema) })),
  ]),
  v.description('A list of groups.'),
)

export type Groups = v.InferOutput<typeof GroupsSchema>

export const InviteSchema = v.pipe(
  v.partial(
    v.object({
      actionable_by: UserMiniSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the invite was created'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this invite'),
        v.metadata({ examples: ['11446498'] }),
      ),
      invited_by: UserMiniSchema,
      invited_to: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The unique identifier for this enterprise.'),
              v.metadata({ examples: ['11446498'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the enterprise'),
              v.metadata({ examples: ['Acme Inc.'] }),
            ),
            type: v.pipe(
              v.literal('enterprise'),
              v.description('`enterprise`'),
              v.metadata({ examples: ['enterprise'] }),
            ),
          }),
        ),
        v.description('A representation of a Box enterprise'),
      ),
      modified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the invite was modified.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the invite'),
        v.metadata({ examples: ['pending'] }),
      ),
      type: v.pipe(
        v.literal('invite'),
        v.description('`invite`'),
        v.metadata({ examples: ['invite'] }),
      ),
    }),
  ),
  v.description('An invite for a user to an enterprise.'),
)

export type Invite = v.InferOutput<typeof InviteSchema>

export const KeywordSkillCardSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The optional date and time this card was created at.'),
        v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
      ),
    ),
    entries: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              text: v.pipe(
                v.string(),
                v.description('The text of the keyword.'),
                v.metadata({ examples: ['keyword1'] }),
              ),
            }),
          ),
          v.description('An entry in the `entries` attribute of a metadata card'),
        ),
      ),
      v.description('An list of entries in the metadata card.'),
    ),
    invocation: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          ),
          v.metadata({ examples: ['image-recognition-service-123'] }),
        ),
        type: v.pipe(
          v.literal('skill_invocation'),
          v.description('`skill_invocation`'),
          v.metadata({ examples: ['skill_invocation'] }),
        ),
      }),
      v.description(
        'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      ),
    ),
    skill: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'A custom identifier that represent the service that\napplied this metadata.',
          ),
          v.metadata({ examples: ['image-recognition-service'] }),
        ),
        type: v.pipe(
          v.literal('service'),
          v.description('`service`'),
          v.metadata({ examples: ['service'] }),
        ),
      }),
      v.description('The service that applied this metadata.'),
    ),
    skill_card_title: v.optional(
      v.pipe(
        v.object({
          code: v.optional(
            v.pipe(
              v.string(),
              v.description('An optional identifier for the title.'),
              v.metadata({ examples: ['labels'] }),
            ),
          ),
          message: v.pipe(
            v.string(),
            v.description('The actual title to show in the UI.'),
            v.metadata({ examples: ['Labels'] }),
          ),
        }),
        v.description('The title of the card.'),
      ),
    ),
    skill_card_type: v.pipe(
      v.literal('keyword'),
      v.description('`keyword`'),
      v.metadata({ examples: ['keyword'] }),
    ),
    type: v.pipe(
      v.literal('skill_card'),
      v.description('`skill_card`'),
      v.metadata({ examples: ['skill_card'] }),
    ),
  }),
  v.description('A skill card that contains a set of keywords'),
)

export type KeywordSkillCard = v.InferOutput<typeof KeywordSkillCardSchema>

export const LegalHoldPolicySchema = v.pipe(
  v.intersect([
    LegalHoldPolicyMiniSchema,
    v.partial(
      v.object({
        assignment_counts: v.pipe(
          v.partial(
            v.object({
              file: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The number of files this policy is applied to'),
                v.metadata({ examples: [3] }),
              ),
              file_version: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The number of file versions this policy is applied to'),
                v.metadata({ examples: [4] }),
              ),
              folder: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The number of folders this policy is applied to'),
                v.metadata({ examples: [2] }),
              ),
              user: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The number of users this policy is applied to'),
                v.metadata({ examples: [1] }),
              ),
            }),
          ),
          v.description('Counts of assignments within this a legal hold policy by item type'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the legal hold policy object was created'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        created_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created the legal hold policy object')),
        ]),
        deleted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "When the policy release request was sent. (Because\nit can take time for a policy to fully delete, this\nisn't quite the same time that the policy is fully deleted).\n\nIf `null`, the policy was not deleted.",
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description(
            'Description of the legal hold policy. Optional\nproperty with a 500 character limit.',
          ),
          v.metadata({ examples: ['Postman created policy'] }),
        ),
        filter_ended_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'User-specified, optional date filter applies to\nCustodian assignments only',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        filter_started_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'User-specified, optional date filter applies to\nCustodian assignments only',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'When the legal hold policy object was modified.\nDoes not update when assignments are added or removed.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        policy_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(254)),
          v.description('Name of the legal hold policy.'),
          v.metadata({ examples: ['Policy 4'] }),
        ),
        release_notes: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description('Optional notes about why the policy was created.'),
          v.metadata({ examples: ['Example'] }),
        ),
        status: v.pipe(
          v.picklist(['active', 'applying', 'releasing', 'released']),
          v.description(
            "* 'active' - the policy is not in a transition state\n* 'applying' - that the policy is in the process of\n  being applied\n* 'releasing' - that the process is in the process\n  of being released\n* 'released' - the policy is no longer active",
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'Legal Hold Policy information describes the basic\ncharacteristics of the Policy, such as name, description,\nand filter dates.',
  ),
)

export type LegalHoldPolicy = v.InferOutput<typeof LegalHoldPolicySchema>

export const LegalHoldPoliciesSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(LegalHoldPolicySchema) })),
  ]),
  v.description('A list of legal hold policies.'),
)

export type LegalHoldPolicies = v.InferOutput<typeof LegalHoldPoliciesSchema>

export const LegalHoldPolicyAssignmentsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(LegalHoldPolicyAssignmentBaseSchema) })),
  ]),
  v.description('A list of legal hold policies assignments.'),
)

export type LegalHoldPolicyAssignments = v.InferOutput<typeof LegalHoldPolicyAssignmentsSchema>

export const MetadataFullSchema = v.pipe(
  v.intersect([
    MetadataSchema,
    v.partial(
      v.object({
        $canEdit: v.pipe(
          v.boolean(),
          v.description('Whether the user can edit this metadata instance.'),
          v.metadata({ examples: [true] }),
        ),
        $id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.maxCodePoints(36),
          ),
          v.description('A UUID to identify the metadata instance.'),
          v.metadata({ examples: ['01234500-12f1-1234-aa12-b1d234cb567e'] }),
        ),
        $type: v.pipe(
          v.string(),
          v.description(
            'A unique identifier for the "type" of this instance. This is an\ninternal system property and should not be used by a client\napplication.',
          ),
          v.metadata({ examples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'] }),
        ),
        $typeVersion: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The last-known version of the template of the object. This is an\ninternal system property and should not be used by a client\napplication.',
          ),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
    v.record(v.string(), v.pipe(v.any(), v.metadata({ examples: ['Aaron Levie'] }))),
  ]),
  v.description('An instance of a metadata template, which has been applied to a file or\nfolder.'),
)

export type MetadataFull = v.InferOutput<typeof MetadataFullSchema>

export const MetadataCascadePolicySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the metadata cascade policy object'),
        v.metadata({ examples: ['6fd4ff89-8fc1-42cf-8b29-1890dedd26d7'] }),
      ),
      owner_enterprise: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the enterprise that owns the policy.'),
              v.metadata({ examples: ['690678'] }),
            ),
            type: v.pipe(
              v.literal('enterprise'),
              v.description('`enterprise`'),
              v.metadata({ examples: ['enterprise'] }),
            ),
          }),
        ),
        v.description('The enterprise that owns this policy.'),
      ),
      parent: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the folder the policy is applied to.'),
              v.metadata({ examples: ['1234567'] }),
            ),
            type: v.pipe(
              v.literal('folder'),
              v.description('`folder`'),
              v.metadata({ examples: ['folder'] }),
            ),
          }),
        ),
        v.description('Represent the folder the policy is applied to.'),
      ),
      scope: v.pipe(
        v.picklist(['global', 'enterprise_*']),
        v.description(
          "The scope of the of the template that is cascaded down to the folder's\nchildren.",
        ),
        v.metadata({ examples: ['global'] }),
      ),
      templateKey: v.pipe(
        v.string(),
        v.description(
          "The key of the template that is cascaded down to the folder's\nchildren.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
        ),
        v.metadata({ examples: ['productInfo'] }),
      ),
      type: v.pipe(
        v.literal('metadata_cascade_policy'),
        v.description('`metadata_cascade_policy`'),
        v.metadata({ examples: ['metadata_cascade_policy'] }),
      ),
    }),
  ),
  v.description(
    'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
  ),
)

export type MetadataCascadePolicy = v.InferOutput<typeof MetadataCascadePolicySchema>

export const MetadataCascadePoliciesSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(MetadataCascadePolicySchema) })),
  ]),
  v.description('A list of metadata cascade policies.'),
)

export type MetadataCascadePolicies = v.InferOutput<typeof MetadataCascadePoliciesSchema>

export const MetadataFieldFilterDateRangeSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.partial(
        v.object({
          gt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
            ),
            v.metadata({ examples: ['2016-08-01T00:00:00Z'] }),
          ),
          lt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
            ),
            v.metadata({ examples: ['2017-08-01T00:00:00Z'] }),
          ),
        }),
      ),
      v.description('Match a `date` metadata field to a range of values.'),
      v.metadata({ examples: [{ gt: '2016-08-01T00:00:00Z', lt: '2017-08-01T00:00:00Z' }] }),
    ),
  ),
  v.description(
    'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
  ),
  v.metadata({
    examples: [{ expirationDate: { gt: '2016-08-01T00:00:00Z', lt: '2017-08-01T00:00:00Z' } }],
  }),
)

export type MetadataFieldFilterDateRange = v.InferOutput<typeof MetadataFieldFilterDateRangeSchema>

export const MetadataFieldFilterFloatSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.number(),
      v.description(
        'A mapping between a metadata `float` field key and\nthe value to match search results on.',
      ),
      v.metadata({ examples: [10000] }),
    ),
  ),
  v.description('Specifies which `float` field on the template to filter the search\nresults by.'),
  v.metadata({ examples: [{ contractValue: 10000 }] }),
)

export type MetadataFieldFilterFloat = v.InferOutput<typeof MetadataFieldFilterFloatSchema>

export const MetadataFieldFilterFloatRangeSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.partial(
        v.object({
          gt: v.pipe(
            v.number(),
            v.description(
              'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
            ),
            v.metadata({ examples: [100000] }),
          ),
          lt: v.pipe(
            v.number(),
            v.description(
              'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
            ),
            v.metadata({ examples: [200000] }),
          ),
        }),
      ),
      v.description(
        'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
      ),
      v.metadata({ examples: [{ gt: 100000, lt: 200000 }] }),
    ),
  ),
  v.description(
    'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
  ),
  v.metadata({ examples: [{ contractValue: { gt: 100000, lt: 200000 } }] }),
)

export type MetadataFieldFilterFloatRange = v.InferOutput<
  typeof MetadataFieldFilterFloatRangeSchema
>

export const MetadataFieldFilterMultiSelectSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.array(v.string()),
      v.description(
        'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
      ),
      v.metadata({ examples: [['online', 'enterprise']] }),
    ),
  ),
  v.description(
    'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
  ),
  v.metadata({ examples: [{ category: ['online', 'enterprise'] }] }),
)

export type MetadataFieldFilterMultiSelect = v.InferOutput<
  typeof MetadataFieldFilterMultiSelectSchema
>

export const MetadataFieldFilterStringSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.string(),
      v.description(
        'A mapping between a metadata `string` field key and\nthe value to match search results on.',
      ),
      v.metadata({ examples: ['online'] }),
    ),
  ),
  v.description('Specifies which text field on the template to filter the search\nresults by.'),
  v.metadata({ examples: [{ category: 'online' }] }),
)

export type MetadataFieldFilterString = v.InferOutput<typeof MetadataFieldFilterStringSchema>

export const MetadataFilterSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.intersect([
        v.union([
          MetadataFieldFilterStringSchema,
          MetadataFieldFilterFloatSchema,
          MetadataFieldFilterMultiSelectSchema,
          MetadataFieldFilterFloatRangeSchema,
          MetadataFieldFilterDateRangeSchema,
        ]),
        v.pipe(
          v.any(),
          v.description(
            'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
          ),
        ),
        v.pipe(v.any(), v.metadata({ examples: [{ category: 'online', contractValue: 1000000 }] })),
      ]),
      scope: v.pipe(
        v.picklist(['global', 'enterprise', 'enterprise_{enterprise_id}']),
        v.description(
          'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
        ),
        v.metadata({ examples: ['enterprise'] }),
      ),
      templateKey: v.pipe(
        v.string(),
        v.description(
          "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
        ),
        v.metadata({ examples: ['contract'] }),
      ),
    }),
  ),
  v.description('A metadata template to filter the search results by.'),
)

export type MetadataFilter = v.InferOutput<typeof MetadataFilterSchema>

export const MetadataQuerySchema = v.pipe(
  v.object({
    ancestor_folder_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the folder that you are restricting the query to. A\nvalue of zero will return results from all folders you have access\nto. A non-zero value will only return results found in the folder\ncorresponding to the ID or in any of its subfolders.',
      ),
      v.metadata({ examples: ['0'] }),
    ),
    fields: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'By default, this endpoint returns only the most basic info about the items for\nwhich the query matches. This attribute can be used to specify a list of\nadditional attributes to return for any item, including its metadata.\n\nThis attribute takes a list of item fields, metadata template identifiers,\nor metadata template field identifiers.\n\nFor example:\n\n* `created_by` will add the details of the user who created the item to\nthe response.\n* `metadata.<scope>.<templateKey>` will return the mini-representation\nof the metadata instance identified by the `scope` and `templateKey`.\n* `metadata.<scope>.<templateKey>.<field>` will return all the mini-representation\nof the metadata instance identified by the `scope` and `templateKey` plus\nthe field specified by the `field` name. Multiple fields for the same\n`scope` and `templateKey` can be defined.',
        ),
        v.metadata({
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
    ),
    from: v.pipe(
      v.string(),
      v.description(
        'Specifies the template used in the query. Must be in the form\n`scope.templateKey`. Not all templates can be used in this field,\nmost notably the built-in, Box-provided classification templates\ncan not be used in a query.',
      ),
      v.metadata({ examples: ['enterprise_123456.someTemplate'] }),
    ),
    limit: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
      v.description(
        'A value between 0 and 100 that indicates the maximum number of results\nto return for a single request. This only specifies a maximum\nboundary and will not guarantee the minimum number of results\nreturned.',
      ),
      v.metadata({ examples: [50] }),
    ),
    marker: v.optional(
      v.pipe(
        v.string(),
        v.description('Marker to use for requesting the next page.'),
        v.metadata({
          examples: [
            'AAAAAmVYB1FWec8GH6yWu2nwmanfMh07IyYInaa7DZDYjgO1H4KoLW29vPlLY173OKsci6h6xGh61gG73gnaxoS+o0BbI1/h6le6cikjlupVhASwJ2Cj0tOD9wlnrUMHHw3/ISf+uuACzrOMhN6d5fYrbidPzS6MdhJOejuYlvsg4tcBYzjauP3+VU51p77HFAIuObnJT0ff',
          ],
        }),
      ),
    ),
    order_by: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                direction: v.pipe(
                  v.picklist(['ASC', 'DESC', 'asc', 'desc']),
                  v.description(
                    'The direction to order by, either ascending or descending.\n\nThe `ordering` direction must be the same for each item in the\narray.',
                  ),
                  v.metadata({ examples: ['asc'] }),
                ),
                field_key: v.pipe(
                  v.string(),
                  v.description(
                    'The metadata template field to order by.\n\nThe `field_key` represents the `key` value of a field from the\nmetadata template being searched for.',
                  ),
                  v.metadata({ examples: ['amount'] }),
                ),
              }),
            ),
            v.description(
              'An object representing one of the metadata template fields to sort the\nmetadata query results by.',
            ),
          ),
        ),
        v.description(
          'A list of template fields and directions to sort the metadata query\nresults by.\n\nThe ordering `direction` must be the same for each item in the array.',
        ),
      ),
    ),
    query: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The query to perform. A query is a logical expression that is very similar\nto a SQL `SELECT` statement. Values in the search query can be turned into\nparameters specified in the `query_param` arguments list to prevent having\nto manually insert search values into the query string.\n\nFor example, a value of `:amount` would represent the `amount` value in\n`query_params` object.',
        ),
        v.metadata({ examples: ['value >= :amount'] }),
      ),
    ),
    query_params: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description(
              'The value for the argument being used in the metadata search.\n\nThe type of this parameter must match the type of the corresponding\nmetadata template field.',
            ),
            v.metadata({ examples: ['100'] }),
          ),
        ),
        v.description(
          'Set of arguments corresponding to the parameters specified in the\n`query`. The type of each parameter used in the `query_params` must match\nthe type of the corresponding metadata template field.',
        ),
        v.metadata({ examples: [{ amount: '100' }] }),
      ),
    ),
  }),
  v.description(
    'Create a search using SQL-like syntax to return items that match specific\nmetadata.',
  ),
)

export type MetadataQuery = v.InferOutput<typeof MetadataQuerySchema>

export const MetadataQueryIndexSchema = v.pipe(
  v.object({
    fields: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                key: v.pipe(
                  v.string(),
                  v.description('The metadata template field key.'),
                  v.metadata({ examples: ['vendor name'] }),
                ),
                sort_direction: v.pipe(
                  v.picklist(['asc', 'desc']),
                  v.description('The sort direction of the field.'),
                  v.metadata({ examples: ['asc'] }),
                ),
              }),
            ),
            v.description('The field which makes up the index.'),
          ),
        ),
        v.description('A list of template fields which make up the index.'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the metadata query index.'),
        v.metadata({ examples: ['-9876'] }),
      ),
    ),
    status: v.pipe(
      v.picklist(['building', 'active', 'disabled']),
      v.description('The status of the metadata query index'),
      v.metadata({ examples: ['active'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Value is always `metadata_query_index`'),
      v.metadata({ examples: ['metadata_query_index'] }),
    ),
  }),
  v.description('A metadata query index'),
)

export type MetadataQueryIndex = v.InferOutput<typeof MetadataQueryIndexSchema>

export const MetadataQueryIndicesSchema = v.pipe(
  v.object({
    entries: v.optional(
      v.pipe(
        v.array(MetadataQueryIndexSchema),
        v.description('A collection of metadata query indices.'),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        100n,
      ),
      v.description('The limit that was used for this request.'),
      v.metadata({ examples: [100] }),
    ),
    next_marker: v.optional(
      v.pipe(
        v.string(),
        v.description('The marker for the start of the next page of results.'),
        v.metadata({
          examples: [
            '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
          ],
        }),
      ),
    ),
  }),
  v.description('A collection of metadata query indices.'),
)

export type MetadataQueryIndices = v.InferOutput<typeof MetadataQueryIndicesSchema>

export const MetadataQueryResultsSchema = v.pipe(
  v.object({
    entries: v.optional(
      v.pipe(
        v.array(v.union([FileSchema, FolderSchema])),
        v.description(
          'The mini representation of the files and folders that match the search\nterms.\n\nBy default, this endpoint returns only the most basic info about the\nitems. To get additional fields for each item, including any of the\nmetadata, use the `fields` attribute in the query.',
        ),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        100n,
      ),
      v.description(
        'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
      ),
      v.metadata({ examples: [100] }),
    ),
    next_marker: v.optional(
      v.pipe(
        v.string(),
        v.description('The marker for the start of the next page of results.'),
        v.metadata({
          examples: [
            '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
          ],
        }),
      ),
    ),
  }),
  v.description('A page of files and folders that matched the metadata query.'),
)

export type MetadataQueryResults = v.InferOutput<typeof MetadataQueryResultsSchema>

export const MetadataTemplateSchema = v.pipe(
  v.object({
    copyInstanceOnItemCopy: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not to include the metadata when a file or folder is copied.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    displayName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4096)),
        v.description(
          'The display name of the template. This can be seen in the Box web app\nand mobile apps.',
        ),
        v.metadata({ examples: ['Product Info'] }),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.intersect([
              v.pipe(
                v.object({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(4096)),
                      v.description('A description of the field. This is not shown to the user.'),
                      v.metadata({ examples: ['The category'] }),
                    ),
                  ),
                  displayName: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                    ),
                    v.metadata({ examples: ['Category'] }),
                  ),
                  hidden: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  ),
                  key: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description(
                      'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                    ),
                    v.metadata({ examples: ['category'] }),
                  ),
                  options: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            key: v.pipe(
                              v.string(),
                              v.description(
                                'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                              ),
                              v.metadata({ examples: ['Category 1'] }),
                            ),
                          }),
                          v.description(
                            'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                          ),
                        ),
                      ),
                      v.description(
                        'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                      ),
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['string', 'float', 'date', 'enum', 'multiSelect']),
                    v.description(
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
                    ),
                    v.metadata({ examples: ['string'] }),
                  ),
                }),
                v.description(
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
                ),
              ),
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The unique ID of the metadata template field.'),
                    v.metadata({ examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'] }),
                  ),
                  options: v.pipe(
                    v.array(
                      v.pipe(
                        v.intersect([
                          v.pipe(
                            v.object({
                              key: v.pipe(
                                v.string(),
                                v.description(
                                  'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                                ),
                                v.metadata({ examples: ['Category 1'] }),
                              ),
                            }),
                            v.description(
                              'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                            ),
                          ),
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('The internal unique identifier of the the option.'),
                                v.metadata({ examples: ['45dc2849-a4a7-40a9-a751-4a699a589190'] }),
                              ),
                            }),
                          ),
                        ]),
                        v.description(
                          'An option for a Metadata Template Field.\n\nOptions are only present for fields of type `enum` and\n`multiSelect`. Options represent the value(s) a user can\nselect for the field either through the UI or through the API.',
                        ),
                      ),
                    ),
                    v.description(
                      'A list of options for this field. This is used in combination\nwith the `enum` and `multiSelect` field types.',
                    ),
                  ),
                }),
              ),
            ]),
            v.description(
              'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
            ),
          ),
        ),
        v.description(
          'An ordered list of template fields which are part of the template. Each\nfield can be a regular text field, date field, number field, as well as a\nsingle or multi-select list.',
        ),
      ),
    ),
    hidden: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the metadata template.'),
        v.metadata({ examples: ['58063d82-4128-7b43-bba9-92f706befcdf'] }),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The scope of the metadata template can either be `global` or\n`enterprise_*`. The `global` scope is used for templates that are\navailable to any Box enterprise. The `enterprise_*` scope represents\ntemplates that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
        ),
        v.metadata({ examples: ['enterprise_123456'] }),
      ),
    ),
    templateKey: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/), v.maxCodePoints(64)),
        v.description(
          'A unique identifier for the template. This identifier is unique across\nthe `scope` of the enterprise to which the metadata template is being\napplied, yet is not necessarily unique across different enterprises.',
        ),
        v.metadata({ examples: ['productInfo'] }),
      ),
    ),
    type: v.pipe(
      v.literal('metadata_template'),
      v.description('`metadata_template`'),
      v.metadata({ examples: ['metadata_template'] }),
    ),
  }),
  v.description('A template for metadata that can be applied to files and folders'),
)

export type MetadataTemplate = v.InferOutput<typeof MetadataTemplateSchema>

export const MetadataTemplatesSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(MetadataTemplateSchema) })),
  ]),
  v.description('A list of metadata templates'),
)

export type MetadataTemplates = v.InferOutput<typeof MetadataTemplatesSchema>

export const MetadatasSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(
        v.array(MetadataSchema),
        v.description('A list of metadata instances, as applied to this file or folder.'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The limit that was used for this page of results.'),
        v.metadata({ examples: [100] }),
      ),
    }),
  ),
  v.description('A list of metadata instances that have been applied to a file or folder.'),
)

export type Metadatas = v.InferOutput<typeof MetadatasSchema>

export const OAuth2ErrorSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('The type of the error returned.'),
        v.metadata({ examples: ['invalid_client'] }),
      ),
      error_description: v.pipe(
        v.string(),
        v.description('The type of the error returned.'),
        v.metadata({ examples: ['The client credentials are not valid'] }),
      ),
    }),
  ),
  v.description('An OAuth 2.0 error'),
)

export type OAuth2Error = v.InferOutput<typeof OAuth2ErrorSchema>

export const PostOAuth2RevokeSchema = v.pipe(
  v.pipe(
    v.looseObject({
      client_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The Client ID of the application requesting to revoke the\naccess token.'),
          v.metadata({ examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'] }),
        ),
      ),
      client_secret: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The client secret of the application requesting to revoke\nan access token.',
          ),
          v.metadata({ examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'] }),
        ),
      ),
      token: v.optional(
        v.pipe(
          v.string(),
          v.description('The access token to revoke.'),
          v.metadata({ examples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'] }),
        ),
      ),
    }),
    v.check((input) => ['grant_type'].every((key) => key in input)),
  ),
  v.description('A request to revoke an OAuth 2.0 token'),
)

export type PostOAuth2Revoke = v.InferOutput<typeof PostOAuth2RevokeSchema>

export const PostOAuth2TokenSchema = v.pipe(
  v.object({
    actor_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        ),
        v.metadata({
          examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
        }),
      ),
    ),
    actor_token_type: v.optional(
      v.pipe(
        v.literal('urn:ietf:params:oauth:token-type:id_token'),
        v.description(
          'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        ),
        v.metadata({ examples: ['urn:ietf:params:oauth:token-type:id_token'] }),
      ),
    ),
    assertion: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
        ),
        v.metadata({ examples: ['xxxxx.yyyyy.zzzzz'] }),
      ),
    ),
    box_shared_link: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
        ),
        v.metadata({ examples: ['https://cloud.box.com/s/123456'] }),
      ),
    ),
    box_subject_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
        ),
        v.metadata({ examples: ['123456789'] }),
      ),
    ),
    box_subject_type: v.optional(
      v.pipe(
        v.picklist(['enterprise', 'user']),
        v.description('Used in combination with `client_credentials` as the `grant_type`.'),
        v.metadata({ examples: ['enterprise'] }),
      ),
    ),
    client_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
        ),
        v.metadata({ examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'] }),
      ),
    ),
    client_secret: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
        ),
        v.metadata({ examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'] }),
      ),
    ),
    code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
        ),
        v.metadata({ examples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'] }),
      ),
    ),
    grant_type: v.pipe(
      v.picklist([
        'authorization_code',
        'refresh_token',
        'client_credentials',
        'urn:ietf:params:oauth:grant-type:jwt-bearer',
        'urn:ietf:params:oauth:grant-type:token-exchange',
      ]),
      v.description(
        'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
      ),
      v.metadata({ examples: ['authorization_code'] }),
    ),
    refresh_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
        ),
        v.metadata({
          examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
        }),
      ),
    ),
    resource: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Full URL for the file that the token should be generated for.'),
        v.metadata({ examples: ['https://api.box.com/2.0/files/123456'] }),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**.',
        ),
        v.metadata({ examples: ['item_upload item_preview base_explorer'] }),
      ),
    ),
    subject_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        ),
        v.metadata({
          examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
        }),
      ),
    ),
    subject_token_type: v.optional(
      v.pipe(
        v.literal('urn:ietf:params:oauth:token-type:access_token'),
        v.description(
          'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        ),
        v.metadata({ examples: ['urn:ietf:params:oauth:token-type:access_token'] }),
      ),
    ),
  }),
  v.description('A request for a new OAuth 2.0 token'),
)

export type PostOAuth2Token = v.InferOutput<typeof PostOAuth2TokenSchema>

export const PostOAuth2TokenRefreshAccessTokenSchema = v.pipe(
  v.object({
    client_id: v.pipe(
      v.string(),
      v.description('The client ID of the application requesting to refresh the token.'),
      v.metadata({ examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'] }),
    ),
    client_secret: v.pipe(
      v.string(),
      v.description('The client secret of the application requesting to refresh the token.'),
      v.metadata({ examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'] }),
    ),
    grant_type: v.pipe(
      v.literal('refresh_token'),
      v.description('The type of request being made, in this case a refresh request.'),
      v.metadata({ examples: ['refresh_token'] }),
    ),
    refresh_token: v.pipe(
      v.string(),
      v.description('The refresh token to refresh.'),
      v.metadata({
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
    ),
  }),
  v.description(
    'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
  ),
)

export type PostOAuth2TokenRefreshAccessToken = v.InferOutput<
  typeof PostOAuth2TokenRefreshAccessTokenSchema
>

export const RealtimeServerSchema = v.pipe(
  v.partial(
    v.object({
      max_retries: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of retries this server will\nallow before a new long poll should be started by\ngetting a [new list of server](#options-events).',
        ),
        v.metadata({ examples: [10] }),
      ),
      retry_timeout: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of seconds without a response\nafter which you should retry the long poll connection.\n\nThis helps to overcome network issues where the long\npoll looks to be working but no packages are coming\nthrough.',
        ),
        v.metadata({ examples: [610] }),
      ),
      ttl: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time in minutes for which this server is available'),
        v.metadata({ examples: [10] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('`realtime_server`'),
        v.metadata({ examples: ['realtime_server'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URL for the server.'),
        v.metadata({
          examples: [
            'http://2.realtime.services.box.net/subscribe?channel=cc807c9c4869ffb1c81a&stream_type=all',
          ],
        }),
      ),
    }),
  ),
  v.description('A real-time server that can be used for\nlong polling user events'),
)

export type RealtimeServer = v.InferOutput<typeof RealtimeServerSchema>

export const RealtimeServersSchema = v.pipe(
  v.partial(
    v.object({
      chunk_size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items in this response.'),
        v.metadata({ examples: [1] }),
      ),
      entries: v.array(RealtimeServerSchema),
    }),
  ),
  v.description('A list of real-time servers that can\nbe used for long-polling.'),
)

export type RealtimeServers = v.InferOutput<typeof RealtimeServersSchema>

export const RecentItemSchema = v.pipe(
  v.partial(
    v.object({
      interacted_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time of the most recent interaction.'),
        v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
      ),
      interaction_shared_link: v.pipe(
        v.string(),
        v.description(
          'If the item was accessed through a shared link it will appear here,\notherwise this will be null.',
        ),
        v.metadata({ examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'] }),
      ),
      interaction_type: v.pipe(
        v.picklist(['item_preview', 'item_upload', 'item_comment', 'item_open', 'item_modify']),
        v.description('The most recent type of access the user performed on\nthe item.'),
        v.metadata({ examples: ['item_preview'] }),
      ),
      item: v.intersect([
        v.union([FileSchema, FolderSchema, WebLinkSchema]),
        v.pipe(v.any(), v.description('The item that was recently accessed.')),
      ]),
      type: v.pipe(
        v.string(),
        v.description('`recent_item`'),
        v.metadata({ examples: ['recent_item'] }),
      ),
    }),
  ),
  v.description('A recent item accessed by a user.'),
)

export type RecentItem = v.InferOutput<typeof RecentItemSchema>

export const RecentItemsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(RecentItemSchema) })),
  ]),
  v.description('A list of recent items.'),
)

export type RecentItems = v.InferOutput<typeof RecentItemsSchema>

export const RetentionPoliciesSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        entries: v.pipe(
          v.array(RetentionPolicyMiniSchema),
          v.description('A list in which each entry represents a retention policy object.'),
        ),
      }),
    ),
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.string(),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
  ]),
  v.description('A list of retention policies.'),
)

export type RetentionPolicies = v.InferOutput<typeof RetentionPoliciesSchema>

export const RetentionPolicySchema = v.pipe(
  v.intersect([
    RetentionPolicyMiniSchema,
    v.partial(
      v.object({
        are_owners_notified: v.pipe(
          v.boolean(),
          v.description(
            'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
          ),
          v.metadata({ examples: [false] }),
        ),
        assignment_counts: v.pipe(
          v.partial(
            v.object({
              enterprise: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'The number of enterprise assignments this policy has. The maximum value is 1.',
                ),
                v.metadata({ examples: [1] }),
              ),
              folder: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The number of folder assignments this policy has.'),
                v.metadata({ examples: [1] }),
              ),
              metadata_template: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The number of metadata template assignments this policy has.'),
                v.metadata({ examples: [1] }),
              ),
            }),
          ),
          v.description('Counts the retention policy assignments for each item type.'),
        ),
        can_owner_extend_retention: v.pipe(
          v.boolean(),
          v.description(
            'Determines if the owner of items under the policy\ncan extend the retention when the original\nretention duration is about to end.',
          ),
          v.metadata({ examples: [false] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the retention policy object was created.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        created_by: v.intersect([
          UserMiniSchema,
          v.pipe(
            v.any(),
            v.description(
              'A mini user object representing the user that\ncreated the retention policy.',
            ),
          ),
        ]),
        custom_notification_recipients: v.pipe(
          v.array(UserMiniSchema),
          v.description(
            'A list of users notified when the retention policy duration is about to end.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('The additional text description of the retention policy.'),
          v.metadata({ examples: ['Policy to retain all reports for at least one month'] }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the retention policy object was last modified.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        policy_type: v.pipe(
          v.picklist(['finite', 'indefinite']),
          v.description(
            'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
          ),
          v.metadata({ examples: ['finite'] }),
        ),
        retention_type: v.pipe(
          v.picklist(['modifiable', 'non-modifiable']),
          v.description(
            'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\n you can add or remove folders, shorten or lengthen\n the policy duration, or delete the assignment.\n Use this type if your retention policy\n is not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\n only in a limited way: add a folder, lengthen the duration,\n retire the policy, change the disposition action\n or notification settings. You cannot perform other actions,\n such as deleting the assignment or shortening the\n policy duration. Use this type to ensure\n compliance with regulatory retention policies.',
          ),
          v.metadata({ examples: ['non-modifiable'] }),
        ),
        status: v.pipe(
          v.picklist(['active', 'retired']),
          v.description(
            'The status of the retention policy. The status of\na policy will be `active`, unless explicitly retired by an\nadministrator, in which case the status will be `retired`.\nOnce a policy has been retired, it cannot become\nactive again.',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can create retention\npolicies and then later assign them to specific folders, metadata\ntemplates, or their entire enterprise.  To use this feature, you must\nhave the manage retention policies scope enabled\nfor your API key via your application management console.',
  ),
)

export type RetentionPolicy = v.InferOutput<typeof RetentionPolicySchema>

export const RetentionPolicyAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      assigned_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the retention policy assignment object was\ncreated.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      assigned_by: v.intersect([
        UserMiniSchema,
        v.pipe(
          v.any(),
          v.description(
            'A mini user object representing the user that\ncreated the retention policy assignment.',
          ),
        ),
      ]),
      assigned_to: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'The ID of the folder, enterprise, or metadata template\nthe policy is assigned to.',
              ),
              v.metadata({ examples: ['a983f69f-e85f-4ph4-9f46-4afdf9c1af65'] }),
            ),
            type: v.pipe(
              v.picklist(['folder', 'enterprise', 'metadata_template']),
              v.description('The type of resource the policy is assigned to.'),
              v.metadata({ examples: ['metadata_template'] }),
            ),
          }),
        ),
        v.description(
          'The `type` and `id` of the content that is under\nretention. The `type` can either be `folder`\n`enterprise`, or `metadata_template`.',
        ),
      ),
      filter_fields: v.pipe(
        v.nullable(
          v.array(
            v.nullable(
              v.partial(
                v.object({
                  field: v.pipe(
                    v.nullable(v.string()),
                    v.description('The metadata attribute key id.'),
                    v.metadata({ examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'] }),
                  ),
                  value: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                    ),
                    v.metadata({ examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'] }),
                  ),
                }),
              ),
            ),
          ),
        ),
        v.description(
          'An array of field objects. Values are only returned if the `assigned_to`\ntype is `metadata_template`. Otherwise, the array is blank.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for a retention policy assignment.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      retention_policy: v.intersect([
        RetentionPolicyMiniSchema,
        v.pipe(
          v.any(),
          v.description(
            'A mini representation of a retention policy object\nthat has been assigned to the content.',
          ),
        ),
      ]),
      start_date_field: v.pipe(
        v.string(),
        v.description('The date the retention policy assignment begins.'),
        v.metadata({ examples: ['upload_date'] }),
      ),
      type: v.pipe(
        v.literal('retention_policy_assignment'),
        v.description('`retention_policy_assignment`'),
        v.metadata({ examples: ['retention_policy_assignment'] }),
      ),
    }),
  ),
  v.description(
    'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
  ),
)

export type RetentionPolicyAssignment = v.InferOutput<typeof RetentionPolicyAssignmentSchema>

export const RetentionPolicyAssignmentBaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier that represents a file version.'),
      v.metadata({ examples: ['12345'] }),
    ),
    type: v.pipe(
      v.literal('retention_policy_assignment'),
      v.description('`retention_policy_assignment`'),
      v.metadata({ examples: ['retention_policy_assignment'] }),
    ),
  }),
  v.description('A base representation of a retention policy assignment.'),
)

export type RetentionPolicyAssignmentBase = v.InferOutput<
  typeof RetentionPolicyAssignmentBaseSchema
>

export const RetentionPolicyAssignmentsSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ entries: v.array(RetentionPolicyAssignmentBaseSchema) })),
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.string(),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
  ]),
  v.description('A list of retention policy assignments.'),
)

export type RetentionPolicyAssignments = v.InferOutput<typeof RetentionPolicyAssignmentsSchema>

export const SearchResultWithSharedLinkSchema = v.pipe(
  v.partial(
    v.object({
      accessible_via_shared_link: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
        ),
        v.metadata({ examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'] }),
      ),
      item: v.intersect([
        v.union([FileSchema, FolderSchema, WebLinkSchema]),
        v.pipe(
          v.any(),
          v.description('The file, folder or web link that matched the\nsearch query.'),
        ),
      ]),
      type: v.pipe(
        v.string(),
        v.description('The result type. The value is always `search_result`.'),
        v.metadata({ examples: ['search_result'] }),
      ),
    }),
  ),
  v.description(
    'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
  ),
)

export type SearchResultWithSharedLink = v.InferOutput<typeof SearchResultWithSharedLinkSchema>

export const SearchResultsSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        limit: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          ),
          v.metadata({ examples: [1000] }),
        ),
        offset: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          ),
          v.metadata({ examples: [2000] }),
        ),
        total_count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          ),
          v.metadata({ examples: [5000] }),
        ),
      }),
    ),
    v.partial(
      v.object({
        entries: v.pipe(
          v.array(v.union([FileSchema, FolderSchema, WebLinkSchema])),
          v.description('The search results for the query provided.'),
        ),
      }),
    ),
  ]),
  v.description('A list of files, folders and web links that matched the search query.'),
)

export type SearchResults = v.InferOutput<typeof SearchResultsSchema>

export const SearchResultsWithSharedLinksSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        limit: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          ),
          v.metadata({ examples: [1000] }),
        ),
        offset: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          ),
          v.metadata({ examples: [2000] }),
        ),
        total_count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          ),
          v.metadata({ examples: [5000] }),
        ),
      }),
    ),
    v.partial(
      v.object({
        entries: v.pipe(
          v.array(SearchResultWithSharedLinkSchema),
          v.description(
            'The search results for the query provided, including the\nadditional information about any shared links through\nwhich the item has been shared with the user.',
          ),
        ),
      }),
    ),
  ]),
  v.description(
    'A list of files, folders and web links that matched the search query,\nincluding the additional information about any shared links through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the `include_recent_shared_links`\nquery parameter has been set to `true`.',
  ),
)

export type SearchResultsWithSharedLinks = v.InferOutput<typeof SearchResultsWithSharedLinksSchema>

export const SessionTerminationMessageSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('The unique identifier for the termination job status'),
        v.metadata({
          examples: [
            'Request is successful, please check the admin events for the status of the job',
          ],
        }),
      ),
    }),
  ),
  v.description('A message informing about the\ntermination job status'),
)

export type SessionTerminationMessage = v.InferOutput<typeof SessionTerminationMessageSchema>

export const ShieldInformationBarrierSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'ISO date time string when this\nshield information barrier object was created.',
        ),
        v.metadata({ examples: ['2020-06-26T18:44:45.869Z'] }),
      ),
      created_by: v.intersect([
        UserBaseSchema,
        v.pipe(v.any(), v.description('The user who created this shield information barrier.')),
      ]),
      enabled_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO date time string when this shield information barrier was enabled.'),
        v.metadata({ examples: ['2020-07-26T18:44:45.869Z'] }),
      ),
      enabled_by: v.intersect([
        UserBaseSchema,
        v.pipe(v.any(), v.description('The user that enabled this shield information barrier.')),
      ]),
      enterprise: v.intersect([
        EnterpriseBaseSchema,
        v.pipe(v.any(), v.description('The `type` and `id` of enterprise this barrier is under.')),
      ]),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the shield information barrier'),
        v.metadata({ examples: ['11446498'] }),
      ),
      status: v.pipe(
        v.picklist(['draft', 'pending', 'disabled', 'enabled', 'invalid']),
        v.description('Status of the shield information barrier'),
        v.metadata({ examples: ['draft'] }),
      ),
      type: v.pipe(
        v.literal('shield_information_barrier'),
        v.description('The type of the shield information barrier'),
        v.metadata({ examples: ['shield_information_barrier'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO date time string when this shield information barrier was updated.'),
        v.metadata({ examples: ['2020-07-26T18:44:45.869Z'] }),
      ),
      updated_by: v.intersect([
        UserBaseSchema,
        v.pipe(v.any(), v.description('The user that updated this shield information barrier.')),
      ]),
    }),
  ),
  v.description('A standard representation of a\nshield information barrier object'),
)

export type ShieldInformationBarrier = v.InferOutput<typeof ShieldInformationBarrierSchema>

export const ShieldInformationBarrierBaseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the shield information barrier'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('shield_information_barrier'),
        v.description('The type of the shield information barrier'),
        v.metadata({ examples: ['shield_information_barrier'] }),
      ),
    }),
  ),
  v.description('A base representation of a\nshield information barrier object'),
)

export type ShieldInformationBarrierBase = v.InferOutput<typeof ShieldInformationBarrierBaseSchema>

export const ShieldInformationBarrierReferenceSchema = v.pipe(
  v.partial(v.object({ shield_information_barrier: ShieldInformationBarrierBaseSchema })),
  v.description('A shield information barrier reference for requests and responses'),
)

export type ShieldInformationBarrierReference = v.InferOutput<
  typeof ShieldInformationBarrierReferenceSchema
>

export const ShieldInformationBarrierReportBaseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the shield information barrier report'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('shield_information_barrier_report'),
        v.description('The type of the shield information barrier report'),
        v.metadata({ examples: ['shield_information_barrier_report'] }),
      ),
    }),
  ),
  v.description('A base representation of a\nshield information barrier report object'),
)

export type ShieldInformationBarrierReportBase = v.InferOutput<
  typeof ShieldInformationBarrierReportBaseSchema
>

export const ShieldInformationBarrierReportDetailsSchema = v.pipe(
  v.partial(
    v.object({
      details: v.partial(
        v.object({
          folder_id: v.pipe(
            v.string(),
            v.description('Folder ID for locating this report'),
            v.metadata({ examples: ['124235'] }),
          ),
        }),
      ),
    }),
  ),
  v.description(
    'Indicates which folder the report\nfile is located and any errors when generating the report.',
  ),
)

export type ShieldInformationBarrierReportDetails = v.InferOutput<
  typeof ShieldInformationBarrierReportDetailsSchema
>

export const ShieldInformationBarrierReportSchema = v.pipe(
  v.intersect([
    ShieldInformationBarrierReportBaseSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'ISO date time string when this\nshield information barrier report object was created.',
          ),
          v.metadata({ examples: ['2020-06-26T18:44:45.869Z'] }),
        ),
        created_by: v.intersect([
          UserBaseSchema,
          v.pipe(
            v.any(),
            v.description('The user who created this shield information barrier report.'),
          ),
        ]),
        details: ShieldInformationBarrierReportDetailsSchema,
        shield_information_barrier: ShieldInformationBarrierReferenceSchema,
        status: v.pipe(
          v.picklist(['pending', 'error', 'done', 'cancelled']),
          v.description('Status of the shield information report'),
          v.metadata({ examples: ['pending'] }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'ISO date time string when this\nshield information barrier report was updated.',
          ),
          v.metadata({ examples: ['2020-07-26T18:44:45.869Z'] }),
        ),
      }),
    ),
  ]),
  v.description('A standard representation\nof a shield information barrier report object'),
)

export type ShieldInformationBarrierReport = v.InferOutput<
  typeof ShieldInformationBarrierReportSchema
>

export const ShieldInformationBarrierSegmentSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'ISO date time string when this shield information\nbarrier object was created.',
        ),
        v.metadata({ examples: ['2020-06-26T18:44:45.869Z'] }),
      ),
      created_by: v.intersect([
        UserBaseSchema,
        v.pipe(
          v.any(),
          v.description('The user who created this shield information barrier segment.'),
        ),
      ]),
      description: v.pipe(
        v.string(),
        v.description('Description of the shield information barrier segment'),
        v.metadata({
          examples: [
            "'Corporate division that engages in advisory_based financial\n transactions on behalf of individuals, corporations, and governments.'",
          ],
        }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the shield information barrier segment'),
        v.metadata({ examples: ['11446498'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the shield information barrier segment'),
        v.metadata({ examples: ['Investment Banking'] }),
      ),
      shield_information_barrier: ShieldInformationBarrierBaseSchema,
      type: v.pipe(
        v.literal('shield_information_barrier_segment'),
        v.description('The type of the shield information barrier segment'),
        v.metadata({ examples: ['shield_information_barrier_segment'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'ISO date time string when this\nshield information barrier segment was updated.',
        ),
        v.metadata({ examples: ['2020-07-26T18:44:45.869Z'] }),
      ),
      updated_by: v.intersect([
        UserBaseSchema,
        v.pipe(
          v.any(),
          v.description('The user that updated this shield information barrier segment.'),
        ),
      ]),
    }),
  ),
  v.description('A shield information barrier segment object'),
)

export type ShieldInformationBarrierSegment = v.InferOutput<
  typeof ShieldInformationBarrierSegmentSchema
>

export const ShieldInformationBarrierSegmentMemberBaseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the\nshield information barrier segment member'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('shield_information_barrier_segment_member'),
        v.description('The type of the shield information barrier segment member'),
        v.metadata({ examples: ['shield_information_barrier_segment_member'] }),
      ),
    }),
  ),
  v.description('A base representation of a\nshield information barrier segment member object'),
)

export type ShieldInformationBarrierSegmentMemberBase = v.InferOutput<
  typeof ShieldInformationBarrierSegmentMemberBaseSchema
>

export const ShieldInformationBarrierSegmentMemberMiniSchema = v.pipe(
  v.intersect([
    ShieldInformationBarrierSegmentMemberBaseSchema,
    v.partial(
      v.object({
        user: v.intersect([
          UserBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'The `type` and `id` of the requested shield information barrier segment member.',
            ),
          ),
        ]),
      }),
    ),
  ]),
  v.description('A mini representation of a\nshield information barrier segment member object'),
)

export type ShieldInformationBarrierSegmentMemberMini = v.InferOutput<
  typeof ShieldInformationBarrierSegmentMemberMiniSchema
>

export const ShieldInformationBarrierSegmentMemberSchema = v.pipe(
  v.intersect([
    ShieldInformationBarrierSegmentMemberMiniSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'ISO date time string when this shield\ninformation barrier object was created.',
          ),
          v.metadata({ examples: ['2020-06-26T18:44:45.869Z'] }),
        ),
        created_by: v.intersect([
          UserBaseSchema,
          v.pipe(
            v.any(),
            v.description('The user who created this shield information barrier segment member.'),
          ),
        ]),
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
        shield_information_barrier_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the requesting\nshield information barrier segment.',
                ),
                v.metadata({ examples: ['432554'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the shield information barrier segment'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the requested\nshield information barrier segment.',
          ),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'ISO date time string when this\nshield information barrier segment Member was updated.',
          ),
          v.metadata({ examples: ['2020-07-26T18:44:45.869Z'] }),
        ),
        updated_by: v.intersect([
          UserBaseSchema,
          v.pipe(
            v.any(),
            v.description('The user that updated this shield information barrier segment Member.'),
          ),
        ]),
        user: v.intersect([
          UserBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'The `type` and `id` of the requested shield information barrier segment member.',
            ),
          ),
        ]),
      }),
    ),
  ]),
  v.description('A standard representation of a\nshield information barrier segment member object'),
)

export type ShieldInformationBarrierSegmentMember = v.InferOutput<
  typeof ShieldInformationBarrierSegmentMemberSchema
>

export const ShieldInformationBarrierSegmentRestrictionBaseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the\nshield information barrier segment restriction.',
          ),
          v.metadata({ examples: ['11446498'] }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.literal('shield_information_barrier_segment_restriction'),
          v.description('Shield information barrier segment restriction'),
          v.metadata({ examples: ['shield_information_barrier_segment_restriction'] }),
        ),
      ),
    }),
    v.check((input) =>
      ['shield_information_barrier_segment', 'restricted_segment'].every((key) => key in input),
    ),
  ),
  v.description(
    'A base representation of\na segment restriction object for\nthe shield information barrier',
  ),
)

export type ShieldInformationBarrierSegmentRestrictionBase = v.InferOutput<
  typeof ShieldInformationBarrierSegmentRestrictionBaseSchema
>

export const ShieldInformationBarrierSegmentRestrictionMiniSchema = v.pipe(
  v.intersect([
    ShieldInformationBarrierSegmentRestrictionBaseSchema,
    v.partial(
      v.object({
        restricted_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the\nrestricted shield information barrier segment.',
                ),
                v.metadata({ examples: ['1910967'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the shield information segment'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the\nrestricted shield information barrier segment.',
          ),
        ),
        shield_information_barrier_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the\nrequesting shield information barrier segment.',
                ),
                v.metadata({ examples: ['1910967'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the shield information barrier segment'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the\nrequested shield information barrier segment.',
          ),
        ),
      }),
    ),
  ]),
  v.description(
    'A mini representation of\na segment restriction object for\nthe shield information barrier',
  ),
)

export type ShieldInformationBarrierSegmentRestrictionMini = v.InferOutput<
  typeof ShieldInformationBarrierSegmentRestrictionMiniSchema
>

export const ShieldInformationBarrierSegmentRestrictionSchema = v.pipe(
  v.intersect([
    ShieldInformationBarrierSegmentRestrictionMiniSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'ISO date time string when this\nshield information barrier\nSegment Restriction object was created.',
          ),
          v.metadata({ examples: ['2020-06-26T18:44:45.869Z'] }),
        ),
        created_by: v.intersect([
          UserBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user who created this shield information barrier segment Restriction.',
            ),
          ),
        ]),
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'ISO date time string when this\nshield information barrier segment\nRestriction was updated.',
          ),
          v.metadata({ examples: ['2020-07-26T18:44:45.869Z'] }),
        ),
        updated_by: v.intersect([
          UserBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user that updated this shield information barrier segment Restriction.',
            ),
          ),
        ]),
      }),
    ),
  ]),
  v.description(
    'A standard representation of a\nsegment restriction of a shield information barrier\nobject',
  ),
)

export type ShieldInformationBarrierSegmentRestriction = v.InferOutput<
  typeof ShieldInformationBarrierSegmentRestrictionSchema
>

export const SignRequestPrefillTagSchema = v.pipe(
  v.partial(
    v.object({
      checkbox_value: v.pipe(
        v.boolean(),
        v.description('Checkbox prefill value'),
        v.metadata({ examples: [true] }),
      ),
      date_value: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date prefill value'),
        v.metadata({ examples: ['2021-04-26T08:12:13.982Z'] }),
      ),
      document_tag_id: v.pipe(
        v.string(),
        v.description(
          'This references the ID of a specific tag contained in a file of the sign request.',
        ),
        v.metadata({ examples: ['1234'] }),
      ),
      text_value: v.pipe(
        v.string(),
        v.description('Text prefill value'),
        v.metadata({ examples: ['text'] }),
      ),
    }),
  ),
  v.description(
    'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
  ),
)

export type SignRequestPrefillTag = v.InferOutput<typeof SignRequestPrefillTagSchema>

export const SignRequestBaseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      are_reminders_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Reminds signers to sign a document on day 3, 8, 13 and 18. Reminders are only sent to outstanding signers.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      are_text_signatures_enabled: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Disables the usage of signatures generated by typing (text).'),
        v.metadata({ examples: [true] }),
      ),
      days_valid: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(730))),
          v.description(
            'Number of days after which this request will automatically expire if not completed.',
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      declined_redirect_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The uri that a signer will be redirected to after declining to sign a document.',
          ),
          v.metadata({ examples: ['https://declined-redirect.com'] }),
        ),
      ),
      email_message: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Message to include in sign request email. The field is cleaned through sanitization of specific characters. However, some html tags are allowed. Links included in the message are also converted to hyperlinks in the email. The message may contain the following html tags including `a`, `abbr`, `acronym`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and `strong`. Be aware that when the text to html ratio is too high, the email may end up in spam filters. Custom styles on these tags are not allowed. If this field is not passed, a default message will be used.',
          ),
          v.metadata({ examples: ['Hello! Please sign the document below'] }),
        ),
      ),
      email_subject: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Subject of sign request email. This is cleaned by sign request. If this field is not passed, a default subject will be used.',
          ),
          v.metadata({ examples: ['Sign Request from Acme'] }),
        ),
      ),
      external_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'This can be used to reference an ID in an external system that the sign request is related to.',
          ),
          v.metadata({ examples: ['123'] }),
        ),
      ),
      is_document_preparation_needed: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the sender should receive a `prepare_url` in the response to complete document preparation via UI.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_phone_verification_required_to_view: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Forces signers to verify a text message prior to viewing the document. You must specify the phone number of signers to have this setting apply to them.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the sign request.'),
          v.metadata({ examples: ['name'] }),
        ),
      ),
      parent_folder: v.intersect([
        FolderMiniSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used.',
          ),
        ),
      ]),
      prefill_tags: v.optional(
        v.pipe(
          v.array(SignRequestPrefillTagSchema),
          v.description(
            "When a document contains sign related tags in the content, you can prefill them using this `prefill_tags` by referencing the 'id' of the tag as the `external_id` field of the prefill tag.",
          ),
        ),
      ),
      redirect_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'When specified, signature request will be redirected to this url when a document is signed.',
          ),
          v.metadata({ examples: ['https://www.example.com'] }),
        ),
      ),
    }),
    v.check((input) => ['source_files'].every((key) => key in input)),
  ),
  v.description('A request to create a sign request object'),
)

export type SignRequestBase = v.InferOutput<typeof SignRequestBaseSchema>

export const SignRequestCreateSignerSchema = v.pipe(
  v.object({
    declined_redirect_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The URL that a signer will be redirect\nto after declining to sign a document.\nDefining this URL overrides default or global\ndeclined redirect URL settings for a specific signer.',
        ),
        v.metadata({ examples: ['https://declined-example.com'] }),
      ),
    ),
    email: v.pipe(
      v.string(),
      v.description('Email address of the signer'),
      v.metadata({ examples: ['example@gmail.com'] }),
    ),
    embed_url_external_user_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'User ID for the signer in an external application responsible\nfor authentication when accessing the embed URL.',
        ),
        v.metadata({ examples: ['1234'] }),
      ),
    ),
    is_in_person: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Used in combination with an embed URL for a sender. After the\nsender signs, they are redirected to the next `in_person` signer.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    login_required: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'If set to true, signer will need to login to a Box account\nbefore signing the request. If the signer does not have\nan existing account, they will have an option to create\na free Box account.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    order: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Order of the signer'),
        v.metadata({ examples: [2] }),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If set, the signer is required to enter the password before they are able\nto sign a document. This field is write only.',
        ),
        v.metadata({ examples: ['SecretPassword123'], writeOnly: true }),
      ),
    ),
    redirect_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The URL that a signer will be redirected\nto after signing a document. Defining this URL\noverrides default or global redirect URL\nsettings for a specific signer.\nIf no declined redirect URL is specified,\nthis URL will be used for decline actions as well.',
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    role: v.pipe(
      v.optional(v.picklist(['signer', 'approver', 'final_copy_reader']), 'signer'),
      v.description(
        'Defines the role of the signer in the sign request. A `signer`\nmust sign the document and an `approver` must approve the document. A\n`final_copy_reader` only receives the final signed document and signing\nlog.',
      ),
      v.metadata({ examples: ['signer'] }),
    ),
    verification_phone_number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If set, this phone number is be used to verify the signer\nvia two factor authentication before they are able to sign the document.',
        ),
        v.metadata({ examples: ['6314578901'] }),
      ),
    ),
  }),
  v.description('The schema for a Signer in a POST Sign Request request body'),
)

export type SignRequestCreateSigner = v.InferOutput<typeof SignRequestCreateSignerSchema>

export const SignRequestSignerInputSchema = v.pipe(
  v.intersect([
    SignRequestPrefillTagSchema,
    v.partial(
      v.object({
        content_type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Content type of input'),
          v.metadata({ examples: ['signature'] }),
        ),
        page_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Index of page that the input is on'),
          v.metadata({ examples: [4] }),
        ),
        type: v.pipe(
          v.picklist(['signature', 'date', 'text', 'checkbox']),
          v.description('Type of input'),
          v.metadata({ examples: ['text'] }),
        ),
      }),
    ),
  ]),
  v.description('Input created by a Signer on a Sign Request'),
)

export type SignRequestSignerInput = v.InferOutput<typeof SignRequestSignerInputSchema>

export const SignRequestSignerSchema = v.pipe(
  v.intersect([
    SignRequestCreateSignerSchema,
    v.partial(
      v.object({
        embed_url: v.pipe(
          v.string(),
          v.description('URL to direct a signer to for signing'),
          v.metadata({ examples: ['https://example.com'], readOnly: true }),
        ),
        has_viewed_document: v.pipe(
          v.boolean(),
          v.description('Set to `true` if the signer views the document'),
          v.metadata({ examples: [true], readOnly: true }),
        ),
        inputs: v.pipe(v.array(SignRequestSignerInputSchema), v.metadata({ readOnly: true })),
        signer_decision: v.pipe(
          v.partial(
            v.object({
              finalized_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date and Time that the decision was made'),
                v.metadata({ examples: ['2021-04-26T08:12:13.982Z'] }),
              ),
              type: v.pipe(
                v.picklist(['signed', 'declined']),
                v.description('Type of decision made by the signer'),
                v.metadata({ examples: ['signed'] }),
              ),
            }),
          ),
          v.description('Final decision made by the signer'),
        ),
      }),
    ),
  ]),
  v.description('The schema for a Signer in a GET Sign Request request body'),
)

export type SignRequestSigner = v.InferOutput<typeof SignRequestSignerSchema>

export const SignRequestSchema = v.pipe(
  v.intersect([
    SignRequestBaseSchema,
    v.partial(
      v.object({
        auto_expire_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'Uses `days_valid` to calculate the date and time, in GMT, the sign request will expire if unsigned.',
          ),
          v.metadata({ examples: ['2021-04-26T08:12:13.982Z'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('Sign request ID'),
          v.metadata({ examples: ['12345'] }),
        ),
        prepare_url: v.pipe(
          v.nullable(v.string()),
          v.description(
            'This URL is returned if `is_document_preparation_needed` is\nset to `true` in the request. It is used to prepare the sign request\nvia UI. The sign request is not sent until preparation is complete.',
          ),
          v.metadata({ examples: ['https://prepareurl.com'] }),
        ),
        sign_files: v.pipe(
          v.partial(
            v.object({
              files: v.array(FileMiniSchema),
              is_ready_for_download: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether the `sign_files` documents are processing\nand the PDFs may be out of date. A change to any document\nrequires processing on all `sign_files`. We\nrecommended waiting until processing is finished\n(and this value is true) before downloading the PDFs.',
                ),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          v.description(
            'List of files that will be signed, which are copies of the original\nsource files. A new version of these files are created as signers sign\nand can be downloaded at any point in the signing process.',
          ),
        ),
        signature_color: v.pipe(
          v.nullable(v.string()),
          v.description('Force a specific color for the signature (blue, black, or red).'),
          v.metadata({ examples: ['blue'] }),
        ),
        signers: v.pipe(
          v.array(SignRequestSignerSchema),
          v.description('Array of signers for the sign request'),
        ),
        signing_log: v.intersect([
          FileMiniSchema,
          v.pipe(
            v.any(),
            v.description(
              'Reference to a file that holds a log of all signer activity for\nthe request',
            ),
          ),
        ]),
        source_files: v.pipe(
          v.array(FileMiniSchema),
          v.description(
            'List of files to create a signing document from. Only the ID and type fields are required for each file. The array will be empty if the `source_files` are deleted.',
          ),
        ),
        status: v.pipe(
          v.picklist([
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
          ]),
          v.description('Describes the status of the sign request'),
          v.metadata({ examples: ['converting'] }),
        ),
        type: v.pipe(
          v.literal('sign-request'),
          v.description('object type'),
          v.metadata({ examples: ['sign-request'] }),
        ),
      }),
    ),
  ]),
  v.description('A Sign Request Object'),
)

export type SignRequest = v.InferOutput<typeof SignRequestSchema>

export const SignRequestCreateRequestSchema = v.pipe(
  v.intersect([
    SignRequestBaseSchema,
    v.partial(
      v.object({
        signature_color: v.pipe(
          v.nullable(v.picklist(['blue', 'black', 'red'])),
          v.description('Force a specific signature color (blue, black, or red).'),
          v.metadata({ examples: ['blue'] }),
        ),
        signers: v.pipe(
          v.array(SignRequestCreateSignerSchema),
          v.description(
            'Array of signers for the sign request. 35 is the\nmax number of signers permitted.',
          ),
        ),
        source_files: v.pipe(
          v.array(FileMiniSchema),
          v.description(
            'List of files to create a signing document from. This is currently\nlimited to 10 files. Only the ID and type fields are required\nfor each file. The array will be empty if the `source_files`\nare deleted.',
          ),
        ),
      }),
    ),
  ]),
  v.description('A request to create a sign request object'),
)

export type SignRequestCreateRequest = v.InferOutput<typeof SignRequestCreateRequestSchema>

export const SignRequestsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(SignRequestSchema) })),
  ]),
  v.description(
    'A standard representation of a sign request, as returned from any Box Sign\nAPI endpoints by default.',
  ),
)

export type SignRequests = v.InferOutput<typeof SignRequestsSchema>

export const SkillCardSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The optional date and time this card was created at.'),
        v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
      ),
    ),
    duration: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
        ),
        v.metadata({ examples: [1000] }),
      ),
    ),
    entries: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                appears: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          end: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The time in seconds when an\nentry should stop appearing on a timeline. For\na `skill_card_type` of `transcript` this value\nis ignored.',
                            ),
                            v.metadata({ examples: [20] }),
                          ),
                          start: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The time in seconds when an\nentry should start appearing on a timeline.',
                            ),
                            v.metadata({ examples: [1] }),
                          ),
                        }),
                      ),
                      v.description('The timestamp for an entry.'),
                    ),
                  ),
                  v.description(
                    'Defines a list of timestamps for an entry. This is\nused with a `skill_card_type` of `transcript` as\nwell as `timeline` to place items on a timeline.\n\nFor a `skill_card_type` of `transcript` there can\nonly be one entry in this list for each item, and\nonly the `start` time is used to place the\ntranscript on the timeline.',
                  ),
                ),
                image_url: v.pipe(
                  v.string(),
                  v.description(
                    'The image to show on a for an entry that appears\non a timeline. This image URL is required for any\n`timeline` cards. The image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
                  ),
                  v.metadata({ examples: ['https://example.com/image1.jpg'] }),
                ),
                text: v.pipe(
                  v.string(),
                  v.description(
                    'The text of the entry. This would be the actual\nkeyword in a `keyword` card, the line of a\ntranscript in a `transcript` card, or the display\nname for an item when using the `timeline` entry.',
                  ),
                  v.metadata({ examples: ['keyword1'] }),
                ),
              }),
            ),
            v.description('An entry in the `entries` attribute of a metadata card'),
          ),
        ),
        v.description(
          'An optional list of entries in the metadata card.\n\nThis field is used with a `skill_card_type` of\n`transcript`, `keyword` or `timeline`.',
        ),
      ),
    ),
    invocation: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          ),
          v.metadata({ examples: ['image-recognition-service-123'] }),
        ),
        type: v.pipe(
          v.literal('skill_invocation'),
          v.description('`skill_invocation`'),
          v.metadata({ examples: ['skill_invocation'] }),
        ),
      }),
      v.description(
        'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      ),
    ),
    skill: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'A custom identifier that represent the service that\napplied this metadata.',
          ),
          v.metadata({ examples: ['image-recognition-service'] }),
        ),
        type: v.pipe(
          v.literal('service'),
          v.description('`service`'),
          v.metadata({ examples: ['service'] }),
        ),
      }),
      v.description('The service that applied this metadata.'),
    ),
    skill_card_title: v.optional(
      v.pipe(
        v.object({
          code: v.optional(
            v.pipe(
              v.string(),
              v.description('An optional identifier for the title.'),
              v.metadata({ examples: ['my_transcripts'] }),
            ),
          ),
          message: v.pipe(
            v.string(),
            v.description('The actual title to show in the UI.'),
            v.metadata({ examples: ['My Transcripts'] }),
          ),
        }),
        v.description('The title of the card.'),
      ),
    ),
    skill_card_type: v.pipe(
      v.picklist(['transcript', 'keyword', 'timeline', 'status']),
      v.description('The type of card to add to the file.'),
      v.metadata({ examples: ['status'] }),
    ),
    status: v.optional(
      v.pipe(
        v.object({
          code: v.pipe(
            v.picklist([
              'invoked',
              'processing',
              'success',
              'transient_failure',
              'permanent_failure',
            ]),
            v.description(
              'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
            ),
            v.metadata({ examples: ['success'] }),
          ),
          message: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
              ),
              v.metadata({ examples: ["We're preparing to process your file. Please hold on!"] }),
            ),
          ),
        }),
        v.description(
          'Used with a card of type `status` to set the status of the skill. This can be used to show a message to the user while the Skill is processing the data.',
        ),
      ),
    ),
    type: v.pipe(
      v.literal('skill_card'),
      v.description('`skill_card`'),
      v.metadata({ examples: ['skill_card'] }),
    ),
  }),
  v.description('A generic Box Skill metadata card.'),
)

export type SkillCard = v.InferOutput<typeof SkillCardSchema>

export const TimelineSkillCardSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The optional date and time this card was created at.'),
        v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
      ),
    ),
    duration: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('An total duration in seconds of the timeline.'),
        v.metadata({ examples: [1000] }),
      ),
    ),
    entries: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              appears: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        end: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The time in seconds when an\nentry should stop appearing on a timeline.',
                          ),
                          v.metadata({ examples: [20] }),
                        ),
                        start: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The time in seconds when an\nentry should start appearing on a timeline.',
                          ),
                          v.metadata({ examples: [1] }),
                        ),
                      }),
                    ),
                    v.description('The timestamp for an entry.'),
                  ),
                ),
                v.description(
                  'Defines a list of timestamps for when this item should appear on the\ntimeline.',
                ),
              ),
              image_url: v.pipe(
                v.string(),
                v.description(
                  'The image to show on a for an entry that appears\non a timeline. This image URL is required for every entry.\n\nThe image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
                ),
                v.metadata({ examples: ['https://example.com/image1.jpg'] }),
              ),
              text: v.pipe(
                v.string(),
                v.description(
                  'The text of the entry. This would be the display\nname for an item being placed on the timeline, for example the name\nof the person who was detected in a video.',
                ),
                v.metadata({ examples: ['John'] }),
              ),
            }),
          ),
          v.description("An single item that's placed on multiple items on the timeline."),
        ),
      ),
      v.description('A list of entries on the timeline.'),
    ),
    invocation: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          ),
          v.metadata({ examples: ['image-recognition-service-123'] }),
        ),
        type: v.pipe(
          v.literal('skill_invocation'),
          v.description('`skill_invocation`'),
          v.metadata({ examples: ['skill_invocation'] }),
        ),
      }),
      v.description(
        'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      ),
    ),
    skill: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'A custom identifier that represent the service that\napplied this metadata.',
          ),
          v.metadata({ examples: ['image-recognition-service'] }),
        ),
        type: v.pipe(
          v.literal('service'),
          v.description('`service`'),
          v.metadata({ examples: ['service'] }),
        ),
      }),
      v.description('The service that applied this metadata.'),
    ),
    skill_card_title: v.optional(
      v.pipe(
        v.object({
          code: v.optional(
            v.pipe(
              v.string(),
              v.description('An optional identifier for the title.'),
              v.metadata({ examples: ['Faces'] }),
            ),
          ),
          message: v.pipe(
            v.string(),
            v.description('The actual title to show in the UI.'),
            v.metadata({ examples: ['Faces'] }),
          ),
        }),
        v.description('The title of the card.'),
      ),
    ),
    skill_card_type: v.pipe(
      v.literal('timeline'),
      v.description('`timeline`'),
      v.metadata({ examples: ['timeline'] }),
    ),
    type: v.pipe(
      v.literal('skill_card'),
      v.description('`skill_card`'),
      v.metadata({ examples: ['skill_card'] }),
    ),
  }),
  v.description('A Box Skill metadata card that places a list of images on a\ntimeline.'),
)

export type TimelineSkillCard = v.InferOutput<typeof TimelineSkillCardSchema>

export const TranscriptSkillCardSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The optional date and time this card was created at.'),
        v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
      ),
    ),
    duration: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
        ),
        v.metadata({ examples: [1000] }),
      ),
    ),
    entries: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              appears: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        start: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The time in seconds when an\nentry should start appearing on a timeline.',
                          ),
                          v.metadata({ examples: [1] }),
                        ),
                      }),
                    ),
                    v.description('The timestamp for an entry.'),
                  ),
                ),
                v.description(
                  'Defines when a transcribed bit of text appears. This only includes a\nstart time and no end time.',
                ),
              ),
              text: v.pipe(
                v.string(),
                v.description(
                  'The text of the entry. This would be the transcribed text assigned\nto the entry on the timeline.',
                ),
                v.metadata({ examples: ['Hi, and welcome to this video...'] }),
              ),
            }),
          ),
          v.description('An entry in the `entries` attribute of a metadata card'),
        ),
      ),
      v.description(
        'An list of entries for the card. This represents the individual entries of\nthe transcription.',
      ),
    ),
    invocation: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          ),
          v.metadata({ examples: ['transciption-service-123'] }),
        ),
        type: v.pipe(
          v.literal('skill_invocation'),
          v.description('`skill_invocation`'),
          v.metadata({ examples: ['skill_invocation'] }),
        ),
      }),
      v.description(
        'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      ),
    ),
    skill: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'A custom identifier that represent the service that\napplied this metadata.',
          ),
          v.metadata({ examples: ['transciption-service'] }),
        ),
        type: v.pipe(
          v.literal('service'),
          v.description('`service`'),
          v.metadata({ examples: ['service'] }),
        ),
      }),
      v.description('The service that applied this metadata.'),
    ),
    skill_card_title: v.optional(
      v.pipe(
        v.object({
          code: v.optional(
            v.pipe(
              v.string(),
              v.description('An optional identifier for the title.'),
              v.metadata({ examples: ['my_transcripts'] }),
            ),
          ),
          message: v.pipe(
            v.string(),
            v.description('The actual title to show in the UI.'),
            v.metadata({ examples: ['My Transcripts'] }),
          ),
        }),
        v.description('The title of the card.'),
      ),
    ),
    skill_card_type: v.pipe(
      v.literal('transcript'),
      v.description('`transcript`'),
      v.metadata({ examples: ['transcript'] }),
    ),
    type: v.pipe(
      v.literal('skill_card'),
      v.description('`skill_card`'),
      v.metadata({ examples: ['skill_card'] }),
    ),
  }),
  v.description('A Box Skill metadata card that adds a transcript to a file.'),
)

export type TranscriptSkillCard = v.InferOutput<typeof TranscriptSkillCardSchema>

export const StatusSkillCardSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The optional date and time this card was created at.'),
        v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
      ),
    ),
    invocation: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          ),
          v.metadata({ examples: ['image-recognition-service-123'] }),
        ),
        type: v.pipe(
          v.literal('skill_invocation'),
          v.description('`skill_invocation`'),
          v.metadata({ examples: ['skill_invocation'] }),
        ),
      }),
      v.description(
        'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      ),
    ),
    skill: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'A custom identifier that represent the service that\napplied this metadata.',
          ),
          v.metadata({ examples: ['image-recognition-service'] }),
        ),
        type: v.pipe(
          v.literal('service'),
          v.description('`service`'),
          v.metadata({ examples: ['service'] }),
        ),
      }),
      v.description('The service that applied this metadata.'),
    ),
    skill_card_title: v.optional(
      v.pipe(
        v.object({
          code: v.optional(
            v.pipe(
              v.string(),
              v.description('An optional identifier for the title.'),
              v.metadata({ examples: ['status'] }),
            ),
          ),
          message: v.pipe(
            v.string(),
            v.description('The actual title to show in the UI.'),
            v.metadata({ examples: ['Status'] }),
          ),
        }),
        v.description('The title of the card.'),
      ),
    ),
    skill_card_type: v.pipe(
      v.literal('status'),
      v.description('`status`'),
      v.metadata({ examples: ['status'] }),
    ),
    status: v.pipe(
      v.object({
        code: v.pipe(
          v.picklist([
            'invoked',
            'processing',
            'success',
            'transient_failure',
            'permanent_failure',
          ]),
          v.description(
            'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
          ),
          v.metadata({ examples: ['success'] }),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
            ),
            v.metadata({ examples: ["We're preparing to process your file. Please hold on!"] }),
          ),
        ),
      }),
      v.description(
        'Sets the status of the skill. This can be used to show a message to the user while the Skill is processing the data, or if it was not able to process the file.',
      ),
    ),
    type: v.pipe(
      v.literal('skill_card'),
      v.description('`skill_card`'),
      v.metadata({ examples: ['skill_card'] }),
    ),
  }),
  v.description('A Box Skill metadata card that puts a status message in the metadata sidebar.'),
)

export type StatusSkillCard = v.InferOutput<typeof StatusSkillCardSchema>

export const SkillCardsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      $canEdit: v.pipe(
        v.boolean(),
        v.description('Whether the user can edit this metadata'),
        v.metadata({ examples: [true] }),
      ),
      $id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.maxCodePoints(36),
        ),
        v.description('A UUID to identify the metadata object'),
        v.metadata({ examples: ['01234500-12f1-1234-aa12-b1d234cb567e'] }),
      ),
      $parent: v.pipe(
        v.string(),
        v.description('An ID for the parent folder'),
        v.metadata({ examples: ['folder_59449484661,'] }),
      ),
      $scope: v.pipe(
        v.string(),
        v.description('An ID for the scope in which this template\nhas been applied'),
        v.metadata({ examples: ['enterprise_27335'] }),
      ),
      $template: v.pipe(
        v.string(),
        v.description('The name of the template'),
        v.metadata({ examples: ['properties'] }),
      ),
      $type: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for the "type" of this instance. This is an internal\nsystem property and should not be used by a client application.',
        ),
        v.metadata({ examples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'] }),
      ),
      $typeVersion: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The last-known version of the template of the object. This is an internal\nsystem property and should not be used by a client application.',
        ),
        v.metadata({ examples: [2] }),
      ),
      $version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the metadata object. Starts at 0 and increases every time\na user-defined property is modified.',
        ),
        v.metadata({ examples: [1] }),
      ),
      cards: v.pipe(
        v.array(
          v.union([
            SkillCardSchema,
            KeywordSkillCardSchema,
            TimelineSkillCardSchema,
            TranscriptSkillCardSchema,
            StatusSkillCardSchema,
          ]),
        ),
        v.description('A list of Box Skill cards that have been applied to this file.'),
      ),
    }),
  ),
  v.description('The metadata assigned to a using for Box skills.'),
)

export type SkillCardsMetadata = v.InferOutput<typeof SkillCardsMetadataSchema>

export const SkillInvocationSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time this invocation was created.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      enterprise: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The unique identifier for this enterprise.'),
                v.metadata({ examples: ['11446498'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the enterprise'),
                v.metadata({ examples: ['Acme Inc.'] }),
              ),
              type: v.pipe(
                v.literal('enterprise'),
                v.description('`enterprise`'),
                v.metadata({ examples: ['enterprise'] }),
              ),
            }),
          ),
          v.description('A representation of a Box enterprise'),
        ),
        v.pipe(v.any(), v.description('The enterprise that this invocation was triggered for')),
      ]),
      event: v.intersect([
        EventSchema,
        v.pipe(v.any(), v.description('The event that triggered this invocation')),
      ]),
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the invocation request.'),
        v.metadata({ examples: ['fd1d2e53-35f5-41fb-9c25-4ba326daf2f9_341016304'] }),
      ),
      skill: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              api_key: v.pipe(
                v.string(),
                v.description('The client ID of the application'),
                v.metadata({ examples: ['hxel2s12wd2h9r8ne103c4gjbqefofih'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The unique identifier for this skill'),
                v.metadata({ examples: ['11446498'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the skill'),
                v.metadata({ examples: ['Hello World Skill'] }),
              ),
              type: v.pipe(
                v.literal('skill'),
                v.description('`skill`'),
                v.metadata({ examples: ['skill'] }),
              ),
            }),
          ),
          v.description('An object representing a skill'),
        ),
        v.pipe(v.any(), v.description('The skill that triggered this invocation')),
      ]),
      source: v.intersect([
        v.union([FileSchema, FolderSchema]),
        v.pipe(v.any(), v.description('The item that caused the invocation to trigger')),
      ]),
      status: v.pipe(
        v.partial(
          v.object({
            additional_info: v.pipe(
              v.string(),
              v.description('Additional status information.'),
              v.metadata({ examples: ['Example'] }),
            ),
            error_code: v.pipe(
              v.string(),
              v.description('Error code information, if error occurred.'),
              v.metadata({ examples: ['400'] }),
            ),
            message: v.pipe(
              v.string(),
              v.description('Status information'),
              v.metadata({ examples: ['Example'] }),
            ),
            state: v.pipe(
              v.picklist([
                'invoked',
                'processing',
                'success',
                'transient_failure',
                'permanent_failure',
              ]),
              v.description(
                'The state of this event.\n\n* `invoked` - Triggered the skill with event details to start\n  applying skill on the file.\n* `processing` - Currently processing.\n* `success` - Completed processing with a success.\n* `transient_failure` - Encountered an issue which can be\n  retried.\n* `permanent_failure` -  Encountered a permanent issue and\n  retry would not help.',
              ),
              v.metadata({ examples: ['invoked'] }),
            ),
          }),
        ),
        v.description('The details status of this event.'),
      ),
      token: v.pipe(
        v.partial(
          v.object({
            read: v.pipe(
              v.partial(
                v.object({
                  access_token: v.pipe(
                    v.string(),
                    v.description('The requested access token.'),
                    v.metadata({
                      examples: [
                        'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
                      ],
                    }),
                  ),
                  expires_in: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'The time in seconds in seconds by which this token will expire.',
                    ),
                    v.metadata({ examples: [3600] }),
                  ),
                  restricted_to: v.pipe(
                    v.string(),
                    v.description(
                      'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                    ),
                    v.metadata({
                      examples: [
                        '[{"scope":"gcm"}, {"scope":"item_upload","object_id":933941692081,"object_type":"file"}, {"scope":"manage_skill_invocations"}]',
                      ],
                    }),
                  ),
                  token_type: v.pipe(
                    v.literal('bearer'),
                    v.description('The type of access token returned.'),
                    v.metadata({ examples: ['bearer'] }),
                  ),
                }),
              ),
              v.description('The basics of an access token'),
            ),
            write: v.pipe(
              v.partial(
                v.object({
                  access_token: v.pipe(
                    v.string(),
                    v.description('The requested access token.'),
                    v.metadata({
                      examples: [
                        'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
                      ],
                    }),
                  ),
                  expires_in: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'The time in seconds in seconds by which this token will expire.',
                    ),
                    v.metadata({ examples: [3600] }),
                  ),
                  restricted_to: v.pipe(
                    v.string(),
                    v.description(
                      'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                    ),
                    v.metadata({
                      examples: [
                        '[{"scope":"gcm"}, {"scope":"item_upload","object_id":933941692081,"object_type":"file"}, {"scope":"manage_skill_invocations"}]',
                      ],
                    }),
                  ),
                  token_type: v.pipe(
                    v.literal('bearer'),
                    v.description('The type of access token returned.'),
                    v.metadata({ examples: ['bearer'] }),
                  ),
                }),
              ),
              v.description('The basics of an access token'),
            ),
          }),
        ),
        v.description('The read-only and read-write access tokens for this item'),
      ),
      trigger: v.pipe(
        v.string(),
        v.description('Action that triggered the invocation'),
        v.metadata({ examples: ['FILE_CONTENT'] }),
      ),
      type: v.pipe(
        v.literal('skill_invocation'),
        v.description('`skill_invocation`'),
        v.metadata({ examples: ['skill_invocation'] }),
      ),
    }),
  ),
  v.description("The payload of a Box skill as sent to a skill's\n`invocation_url`."),
)

export type SkillInvocation = v.InferOutput<typeof SkillInvocationSchema>

export const StoragePolicyMiniSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this storage policy'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('storage_policy'),
        v.description('`storage_policy`'),
        v.metadata({ examples: ['storage_policy'] }),
      ),
    }),
  ),
  v.description('A mini description of a Storage Policy object'),
)

export type StoragePolicyMini = v.InferOutput<typeof StoragePolicyMiniSchema>

export const StoragePolicySchema = v.pipe(
  v.intersect([
    StoragePolicyMiniSchema,
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('A descriptive name of the region'),
          v.metadata({ examples: ['Montreal / Dublin'] }),
        ),
      }),
    ),
  ]),
  v.description('The Storage Policy object describes the storage zone.'),
)

export type StoragePolicy = v.InferOutput<typeof StoragePolicySchema>

export const StoragePoliciesSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(StoragePolicySchema) })),
  ]),
  v.description('A list of storage policies.'),
)

export type StoragePolicies = v.InferOutput<typeof StoragePoliciesSchema>

export const StoragePolicyAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      assigned_to: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The unique identifier for this object'),
                v.metadata({ examples: ['11446498'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('The type for this object'),
                v.metadata({ examples: ['file'] }),
              ),
            }),
          ),
          v.description('The bare basic reference for an object'),
        ),
        v.pipe(v.any(), v.description('The enterprise or use the policy is assigned to')),
      ]),
      storage_policy: v.intersect([
        StoragePolicyMiniSchema,
        v.pipe(v.any(), v.description('The assigned storage policy')),
      ]),
    }),
  ),
  v.description('The assignment of a storage policy to a user or enterprise'),
)

export type StoragePolicyAssignment = v.InferOutput<typeof StoragePolicyAssignmentSchema>

export const StoragePolicyAssignmentsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(StoragePolicyAssignmentSchema) })),
  ]),
  v.description('A list of storage policy assignments.'),
)

export type StoragePolicyAssignments = v.InferOutput<typeof StoragePolicyAssignmentsSchema>

export const TaskAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      assigned_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date at which this task was assigned to the user.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      assigned_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who assigned this task.')),
      ]),
      assigned_to: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user that the task has been assigned to.')),
      ]),
      completed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date at which this task assignment was\ncompleted. This will be `null` if the task is not completed yet.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this task assignment'),
        v.metadata({ examples: ['11446498'] }),
      ),
      item: v.intersect([
        FileMiniSchema,
        v.pipe(v.any(), v.description('The file that the task has been assigned to.')),
      ]),
      message: v.pipe(
        v.string(),
        v.description(
          'A message that will is included with the task\nassignment. This is visible to the assigned user in the web and mobile\nUI.',
        ),
        v.metadata({ examples: ['Please review'] }),
      ),
      reminded_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date at which the assigned user was reminded of this task\nassignment.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      resolution_state: v.pipe(
        v.picklist(['completed', 'incomplete', 'approved', 'rejected']),
        v.description(
          'The current state of the assignment. The available states depend on\nthe `action` value of the task object.',
        ),
        v.metadata({ examples: ['incomplete'] }),
      ),
      type: v.pipe(
        v.literal('task_assignment'),
        v.description('`task_assignment`'),
        v.metadata({ examples: ['task_assignment'] }),
      ),
    }),
  ),
  v.description('A task assignment defines which task is assigned to which user to complete.'),
)

export type TaskAssignment = v.InferOutput<typeof TaskAssignmentSchema>

export const TaskAssignmentsSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.array(TaskAssignmentSchema),
      total_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total number of items in this collection.'),
        v.metadata({ examples: [100] }),
      ),
    }),
  ),
  v.description('A list of task assignments'),
)

export type TaskAssignments = v.InferOutput<typeof TaskAssignmentsSchema>

export const TaskSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.picklist(['review', 'complete']),
        v.description('The type of task the task assignee will be prompted to\nperform.'),
        v.metadata({ examples: ['review'] }),
      ),
      completion_rule: v.pipe(
        v.picklist(['all_assignees', 'any_assignee']),
        v.description(
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
        ),
        v.metadata({ examples: ['all_assignees'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the task object was created'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      created_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who created the task')),
      ]),
      due_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the task is due'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this task'),
        v.metadata({ examples: ['11446498'] }),
      ),
      is_completed: v.pipe(
        v.boolean(),
        v.description('Whether the task has been completed'),
        v.metadata({ examples: [true] }),
      ),
      item: v.intersect([
        FileMiniSchema,
        v.pipe(v.any(), v.description('The file associated with the task')),
      ]),
      message: v.pipe(
        v.string(),
        v.description('A message that will be included with the task'),
        v.metadata({ examples: ['Legal review'] }),
      ),
      task_assignment_collection: v.intersect([
        TaskAssignmentsSchema,
        v.pipe(
          v.any(),
          v.description('A collection of task assignment objects\nassociated with the task'),
        ),
      ]),
      type: v.pipe(v.literal('task'), v.description('`task`'), v.metadata({ examples: ['task'] })),
    }),
  ),
  v.description(
    'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
  ),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const TasksSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.array(TaskSchema),
      total_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.',
        ),
        v.metadata({ examples: [5000] }),
      ),
    }),
  ),
  v.description('A list of tasks'),
)

export type Tasks = v.InferOutput<typeof TasksSchema>

export const TermsOfServiceSchema = v.pipe(
  v.intersect([
    TermsOfServiceBaseSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the legal item was created'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        enterprise: v.intersect([
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The unique identifier for this enterprise.'),
                  v.metadata({ examples: ['11446498'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the enterprise'),
                  v.metadata({ examples: ['Acme Inc.'] }),
                ),
                type: v.pipe(
                  v.literal('enterprise'),
                  v.description('`enterprise`'),
                  v.metadata({ examples: ['enterprise'] }),
                ),
              }),
            ),
            v.description('A representation of a Box enterprise'),
          ),
          v.pipe(v.any(), v.description('The enterprise these terms apply to')),
        ]),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the legal item was modified.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        status: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('Whether these terms are enabled or not'),
          v.metadata({ examples: ['enabled'] }),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The text for your terms and conditions. This text could be\nempty if the `status` is set to `disabled`.',
          ),
          v.metadata({ examples: ['By using this service, you agree to ...'] }),
        ),
        tos_type: v.pipe(
          v.picklist(['managed', 'external']),
          v.description('Whether to apply these terms to managed users or external users'),
          v.metadata({ examples: ['managed'] }),
        ),
      }),
    ),
  ]),
  v.description('The root-level record that is supposed to represent a\nsingle Terms of Service.'),
)

export type TermsOfService = v.InferOutput<typeof TermsOfServiceSchema>

export const TermsOfServiceUserStatusSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the legal item was created'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this terms of service user status'),
        v.metadata({ examples: ['11446498'] }),
      ),
      is_accepted: v.pipe(
        v.boolean(),
        v.description('If the user has accepted the terms of services'),
        v.metadata({ examples: [true] }),
      ),
      modified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the legal item was modified.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      tos: v.intersect([
        TermsOfServiceBaseSchema,
        v.pipe(v.any(), v.description('The terms of service')),
      ]),
      type: v.pipe(
        v.literal('terms_of_service_user_status'),
        v.description('`terms_of_service_user_status`'),
        v.metadata({ examples: ['terms_of_service_user_status'] }),
      ),
      user: v.intersect([UserMiniSchema, v.pipe(v.any(), v.description('The user'))]),
    }),
  ),
  v.description('The association between a Terms of Service and a user'),
)

export type TermsOfServiceUserStatus = v.InferOutput<typeof TermsOfServiceUserStatusSchema>

export const TermsOfServiceUserStatusesSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.array(TermsOfServiceUserStatusSchema),
      total_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total number of objects.'),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
  v.description('A list of terms of service user statuses'),
)

export type TermsOfServiceUserStatuses = v.InferOutput<typeof TermsOfServiceUserStatusesSchema>

export const TermsOfServicesSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.array(TermsOfServiceSchema),
      total_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total number of objects.'),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
  v.description('A list of terms of services'),
)

export type TermsOfServices = v.InferOutput<typeof TermsOfServicesSchema>

export const TrackingCodeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the tracking code, which must be preconfigured in\nthe Admin Console',
        ),
        v.metadata({ examples: ['department'] }),
      ),
      type: v.pipe(
        v.literal('tracking_code'),
        v.description('`tracking_code`'),
        v.metadata({ examples: ['tracking_code'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value of the tracking code'),
        v.metadata({ examples: ['Sales'] }),
      ),
    }),
  ),
  v.description(
    'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
  ),
)

export type TrackingCode = v.InferOutput<typeof TrackingCodeSchema>

export const TrashFileSchema = v.pipe(
  v.object({
    content_created_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    content_modified_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file was created on Box.'),
      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
    ),
    created_by: v.optional(
      v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who created this file')),
      ]),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(256)),
      v.description('The optional description of this file'),
      v.metadata({ examples: ['Contract for Q1 renewal'] }),
    ),
    etag: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    file_version: v.optional(
      v.intersect([
        FileVersionMiniSchema,
        v.pipe(v.any(), v.description('The information about the current version of the file.')),
      ]),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
      ),
      v.metadata({ examples: ['123456789'] }),
    ),
    item_status: v.pipe(
      v.picklist(['active', 'trashed', 'deleted']),
      v.description(
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      ),
      v.metadata({ examples: ['trashed'] }),
    ),
    modified_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file was last updated on Box.'),
      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
    ),
    modified_by: v.intersect([
      UserMiniSchema,
      v.pipe(v.any(), v.description('The user who last modified this file')),
      v.any(),
    ]),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the file'),
        v.metadata({ examples: ['Contract.pdf'] }),
      ),
    ),
    owned_by: v.intersect([
      UserMiniSchema,
      v.pipe(v.any(), v.description('The user who owns this file')),
      v.any(),
    ]),
    parent: v.optional(
      v.nullable(
        v.intersect([
          FolderMiniSchema,
          v.pipe(v.any(), v.description('The folder that this file is located within.')),
        ]),
      ),
    ),
    path_collection: v.intersect([
      v.pipe(
        v.object({
          entries: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    etag: v.pipe(
                      v.nullable(v.string()),
                      v.description('This field is null for the Trash folder'),
                      v.metadata({ examples: [null] }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The unique identifier that represent a folder.'),
                      v.metadata({ examples: ['123456789'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the Trash folder.'),
                      v.metadata({ examples: ['Trash'] }),
                    ),
                    sequence_id: v.pipe(
                      v.nullable(v.string()),
                      v.description('This field is null for the Trash folder'),
                      v.metadata({ examples: [null] }),
                    ),
                    type: v.pipe(
                      v.literal('folder'),
                      v.description('`folder`'),
                      v.metadata({ examples: ['folder'] }),
                    ),
                  }),
                ),
                v.description('The parent folder for this item'),
              ),
            ),
            v.description("Array of folders for this item's path collection"),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of folders in this list.'),
            v.metadata({ examples: [1] }),
          ),
        }),
        v.description('A list of parent folders for an item in the trash.'),
      ),
      v.pipe(
        v.any(),
        v.description('The tree of folders that this file is contained in,\nstarting at the root.'),
      ),
      v.any(),
    ]),
    purged_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The time at which this file is expected to be purged\nfrom the trash.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    sequence_id: v.intersect([
      v.pipe(
        v.string(),
        v.description(
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        ),
        v.metadata({ examples: ['3'] }),
      ),
      v.any(),
    ]),
    sha1: v.pipe(
      v.string(),
      v.description(
        'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
      ),
      v.metadata({ examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'] }),
    ),
    shared_link: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The shared link for this file. This will\nbe `null` if a file has been trashed, since the link will no longer\nbe active.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
      ),
      v.metadata({ examples: [629644] }),
    ),
    trashed_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The time at which this file was put in the trash.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    type: v.pipe(v.literal('file'), v.description('`file`'), v.metadata({ examples: ['file'] })),
  }),
  v.description('Represents a trashed file.'),
)

export type TrashFile = v.InferOutput<typeof TrashFileSchema>

export const TrashFileRestoredSchema = v.pipe(
  v.object({
    content_created_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    content_modified_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file was created on Box.'),
      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
    ),
    created_by: v.optional(
      v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who created this file')),
      ]),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(256)),
      v.description('The optional description of this file'),
      v.metadata({ examples: ['Contract for Q1 renewal'] }),
    ),
    etag: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    file_version: v.optional(
      v.intersect([
        FileVersionMiniSchema,
        v.pipe(v.any(), v.description('The information about the current version of the file.')),
      ]),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
      ),
      v.metadata({ examples: ['123456789'] }),
    ),
    item_status: v.pipe(
      v.picklist(['active', 'trashed', 'deleted']),
      v.description(
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      ),
      v.metadata({ examples: ['active'] }),
    ),
    modified_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file was last updated on Box.'),
      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
    ),
    modified_by: v.intersect([
      UserMiniSchema,
      v.pipe(v.any(), v.description('The user who last modified this file')),
      v.any(),
    ]),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the file'),
        v.metadata({ examples: ['Contract.pdf'] }),
      ),
    ),
    owned_by: v.intersect([
      UserMiniSchema,
      v.pipe(v.any(), v.description('The user who owns this file')),
      v.any(),
    ]),
    parent: v.optional(
      v.nullable(
        v.intersect([
          FolderMiniSchema,
          v.pipe(v.any(), v.description('The folder that this file is located within.')),
        ]),
      ),
    ),
    path_collection: v.intersect([
      v.pipe(
        v.object({
          entries: v.pipe(
            v.array(FolderMiniSchema),
            v.description('The parent folders for this item'),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of folders in this list.'),
            v.metadata({ examples: [1] }),
          ),
        }),
        v.description('A list of parent folders for an item.'),
      ),
      v.pipe(
        v.any(),
        v.description('The tree of folders that this file is contained in,\nstarting at the root.'),
      ),
      v.any(),
    ]),
    purged_at: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The time at which this file is expected to be purged\nfrom the trash  - becomes `null` after restore.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    sequence_id: v.intersect([
      v.pipe(
        v.string(),
        v.description(
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        ),
        v.metadata({ examples: ['3'] }),
      ),
      v.any(),
    ]),
    sha1: v.pipe(
      v.string(),
      v.description(
        'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
      ),
      v.metadata({ examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'] }),
    ),
    shared_link: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The shared link for this file. This will\nbe `null` if a file had been trashed, even though the original shared\nlink does become active again.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
      ),
      v.metadata({ examples: [629644] }),
    ),
    trashed_at: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The time at which this file was put in the\ntrash - becomes `null` after restore.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(v.literal('file'), v.description('`file`'), v.metadata({ examples: ['file'] })),
  }),
  v.description('Represents a file restored from the trash.'),
)

export type TrashFileRestored = v.InferOutput<typeof TrashFileRestoredSchema>

export const TrashFolderSchema = v.pipe(
  v.object({
    content_created_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date and time at which this folder was originally\ncreated.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    content_modified_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date and time at which this folder was last updated.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    created_by: v.intersect([
      UserMiniSchema,
      v.pipe(v.any(), v.description('The user who created this folder')),
      v.any(),
    ]),
    description: v.intersect([
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The optional description of this folder'),
        v.metadata({ examples: ['Legal contracts for the new ACME deal'] }),
      ),
      v.any(),
    ]),
    etag: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    folder_upload_email: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, since the upload will no longer\nwork.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
      ),
      v.metadata({ examples: ['123456789'] }),
    ),
    item_status: v.pipe(
      v.picklist(['active', 'trashed', 'deleted']),
      v.description(
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      ),
      v.metadata({ examples: ['trashed'] }),
    ),
    modified_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    modified_by: v.intersect([
      UserMiniSchema,
      v.pipe(v.any(), v.description('The user who last modified this folder.')),
      v.any(),
    ]),
    name: v.pipe(
      v.string(),
      v.description('The name of the folder.'),
      v.metadata({ examples: ['Contracts'] }),
    ),
    owned_by: v.intersect([
      UserMiniSchema,
      v.pipe(v.any(), v.description('The user who owns this folder.')),
      v.any(),
    ]),
    parent: v.optional(
      v.nullable(
        v.intersect([
          FolderMiniSchema,
          v.pipe(
            v.any(),
            v.description(
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
            ),
          ),
        ]),
      ),
    ),
    path_collection: v.intersect([
      v.pipe(
        v.object({
          entries: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    etag: v.pipe(
                      v.nullable(v.string()),
                      v.description('This field is null for the Trash folder'),
                      v.metadata({ examples: [null] }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The unique identifier that represent a folder.'),
                      v.metadata({ examples: ['123456789'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the Trash folder.'),
                      v.metadata({ examples: ['Trash'] }),
                    ),
                    sequence_id: v.pipe(
                      v.nullable(v.string()),
                      v.description('This field is null for the Trash folder'),
                      v.metadata({ examples: [null] }),
                    ),
                    type: v.pipe(
                      v.literal('folder'),
                      v.description('`folder`'),
                      v.metadata({ examples: ['folder'] }),
                    ),
                  }),
                ),
                v.description('The parent folder for this item'),
              ),
            ),
            v.description("Array of folders for this item's path collection"),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of folders in this list.'),
            v.metadata({ examples: [1] }),
          ),
        }),
        v.description('A list of parent folders for an item in the trash.'),
      ),
      v.pipe(
        v.any(),
        v.description('The tree of folders that this file is contained in,\nstarting at the root.'),
      ),
      v.any(),
    ]),
    purged_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The time at which this folder is expected to be purged\nfrom the trash.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    sequence_id: v.optional(
      v.intersect([
        v.pipe(
          v.string(),
          v.description(
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          ),
          v.metadata({ examples: ['3'] }),
        ),
        v.any(),
      ]),
    ),
    shared_link: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The shared link for this folder. This will\nbe `null` if a folder has been trashed, since the link will no longer\nbe active.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
      ),
      v.metadata({ examples: [629644] }),
    ),
    trashed_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The time at which this folder was put in the trash.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    type: v.pipe(
      v.literal('folder'),
      v.description('`folder`'),
      v.metadata({ examples: ['folder'] }),
    ),
  }),
  v.description('Represents a trashed folder.'),
)

export type TrashFolder = v.InferOutput<typeof TrashFolderSchema>

export const TrashFolderRestoredSchema = v.pipe(
  v.partial(
    v.object({
      content_created_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date and time at which this folder was originally\ncreated.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      content_modified_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date and time at which this folder was last updated.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      created_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      created_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who created this folder')),
        v.any(),
      ]),
      description: v.intersect([
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The optional description of this folder'),
          v.metadata({ examples: ['Legal contracts for the new ACME deal'] }),
        ),
        v.any(),
      ]),
      etag: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      folder_upload_email: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, even though the original upload\nemail does become active again.',
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
        ),
        v.metadata({ examples: ['123456789'] }),
      ),
      item_status: v.pipe(
        v.picklist(['active', 'trashed', 'deleted']),
        v.description(
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        ),
        v.metadata({ examples: ['active'] }),
      ),
      modified_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      modified_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who last modified this folder.')),
        v.any(),
      ]),
      name: v.pipe(
        v.string(),
        v.description('The name of the folder.'),
        v.metadata({ examples: ['Contracts'] }),
      ),
      owned_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who owns this folder.')),
        v.any(),
      ]),
      parent: v.nullable(
        v.intersect([
          FolderMiniSchema,
          v.pipe(
            v.any(),
            v.description(
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
            ),
          ),
        ]),
      ),
      path_collection: v.intersect([
        v.pipe(
          v.object({
            entries: v.pipe(
              v.array(FolderMiniSchema),
              v.description('The parent folders for this item'),
            ),
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The number of folders in this list.'),
              v.metadata({ examples: [1] }),
            ),
          }),
          v.description('A list of parent folders for an item.'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'The tree of folders that this file is contained in,\nstarting at the root.',
          ),
        ),
        v.any(),
      ]),
      purged_at: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The time at which this folder is expected to be purged\nfrom the trash  - becomes `null` after restore.',
        ),
        v.metadata({ examples: [null] }),
      ),
      sequence_id: v.intersect([
        v.pipe(
          v.string(),
          v.description(
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          ),
          v.metadata({ examples: ['3'] }),
        ),
        v.any(),
      ]),
      shared_link: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The shared link for this file. This will\nbe `null` if a folder had been trashed, even though the original shared\nlink does become active again.',
        ),
        v.metadata({ examples: [null] }),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        ),
        v.metadata({ examples: [629644] }),
      ),
      trashed_at: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The time at which this folder was put in the\ntrash - becomes `null` after restore.',
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.literal('folder'),
        v.description('`folder`'),
        v.metadata({ examples: ['folder'] }),
      ),
    }),
  ),
  v.description('Represents a folder restored from the trash.'),
)

export type TrashFolderRestored = v.InferOutput<typeof TrashFolderRestoredSchema>

export const TrashWebLinkSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When this file was created on Box’s servers.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      created_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who created this web link')),
      ]),
      description: v.pipe(
        v.string(),
        v.description(
          'The description accompanying the web link. This is\nvisible within the Box web application.',
        ),
        v.metadata({ examples: ['Example page'] }),
      ),
      etag: v.pipe(
        v.string(),
        v.description('The entity tag of this web link. Used with `If-Match`\nheaders.'),
        v.metadata({ examples: ['1'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this web link'),
        v.metadata({ examples: ['11446498'] }),
      ),
      item_status: v.pipe(
        v.picklist(['active', 'trashed', 'deleted']),
        v.description(
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
        ),
        v.metadata({ examples: ['trashed'] }),
      ),
      modified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When this file was last updated on the Box\nservers.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      modified_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who last modified this web link')),
      ]),
      name: v.pipe(
        v.string(),
        v.description('The name of the web link'),
        v.metadata({ examples: ['My Bookmark'] }),
      ),
      owned_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who owns this web link')),
      ]),
      parent: v.intersect([
        FolderMiniSchema,
        v.pipe(v.any(), v.description('The parent object the web link belongs to')),
      ]),
      path_collection: v.intersect([
        v.pipe(
          v.object({
            entries: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      etag: v.pipe(
                        v.nullable(v.string()),
                        v.description('This field is null for the Trash folder'),
                        v.metadata({ examples: [null] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier that represent a folder.'),
                        v.metadata({ examples: ['123456789'] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('The name of the Trash folder.'),
                        v.metadata({ examples: ['Trash'] }),
                      ),
                      sequence_id: v.pipe(
                        v.nullable(v.string()),
                        v.description('This field is null for the Trash folder'),
                        v.metadata({ examples: [null] }),
                      ),
                      type: v.pipe(
                        v.literal('folder'),
                        v.description('`folder`'),
                        v.metadata({ examples: ['folder'] }),
                      ),
                    }),
                  ),
                  v.description('The parent folder for this item'),
                ),
              ),
              v.description("Array of folders for this item's path collection"),
            ),
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The number of folders in this list.'),
              v.metadata({ examples: [1] }),
            ),
          }),
          v.description('A list of parent folders for an item in the trash.'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'The tree of folders that this web link is contained in,\nstarting at the root.',
          ),
        ),
        v.any(),
      ]),
      purged_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When this file will be permanently deleted.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      sequence_id: v.intersect([
        v.pipe(
          v.string(),
          v.description(
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          ),
          v.metadata({ examples: ['3'] }),
        ),
        v.any(),
      ]),
      shared_link: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The shared link for this bookmark. This will\nbe `null` if a bookmark has been trashed, since the link will no longer\nbe active.',
        ),
        v.metadata({ examples: [null] }),
      ),
      trashed_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When this file was last moved to the trash.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      type: v.pipe(
        v.literal('web_link'),
        v.description('`web_link`'),
        v.metadata({ examples: ['web_link'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URL this web link points to'),
        v.metadata({ examples: ['https://www.example.com/example/1234'] }),
      ),
    }),
  ),
  v.description('Represents a trashed web link.'),
)

export type TrashWebLink = v.InferOutput<typeof TrashWebLinkSchema>

export const TrashWebLinkRestoredSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When this file was created on Box’s servers.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    created_by: v.optional(
      v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who created this web link')),
      ]),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The description accompanying the web link. This is\nvisible within the Box web application.',
        ),
        v.metadata({ examples: ['Example page'] }),
      ),
    ),
    etag: v.optional(
      v.pipe(
        v.string(),
        v.description('The entity tag of this web link. Used with `If-Match`\nheaders.'),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for this web link'),
        v.metadata({ examples: ['11446498'] }),
      ),
    ),
    item_status: v.optional(
      v.pipe(
        v.picklist(['active', 'trashed', 'deleted']),
        v.description(
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted',
        ),
        v.metadata({ examples: ['trashed'] }),
      ),
    ),
    modified_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When this file was last updated on the Box\nservers.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    modified_by: v.optional(
      v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who last modified this web link')),
      ]),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the web link'),
        v.metadata({ examples: ['My Bookmark'] }),
      ),
    ),
    owned_by: v.optional(
      v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who owns this web link')),
      ]),
    ),
    parent: v.optional(
      v.intersect([
        FolderMiniSchema,
        v.pipe(v.any(), v.description('The parent object the web link belongs to')),
      ]),
    ),
    path_collection: v.intersect([
      v.pipe(
        v.object({
          entries: v.pipe(
            v.array(FolderMiniSchema),
            v.description('The parent folders for this item'),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of folders in this list.'),
            v.metadata({ examples: [1] }),
          ),
        }),
        v.description('A list of parent folders for an item.'),
      ),
      v.pipe(
        v.any(),
        v.description(
          'The tree of folders that this web link is contained in,\nstarting at the root.',
        ),
      ),
      v.any(),
    ]),
    purged_at: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The time at which this bookmark will be permanently\ndeleted - becomes `null` after restore.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    sequence_id: v.intersect([
      v.pipe(
        v.string(),
        v.description(
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        ),
        v.metadata({ examples: ['3'] }),
      ),
      v.any(),
    ]),
    shared_link: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The shared link for this bookmark. This will\nbe `null` if a bookmark had been trashed, even though the original shared\nlink does become active again.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    trashed_at: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The time at which this bookmark was put in the\ntrash - becomes `null` after restore.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.literal('web_link'),
        v.description('`web_link`'),
        v.metadata({ examples: ['web_link'] }),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL this web link points to'),
        v.metadata({ examples: ['https://www.example.com/example/1234'] }),
      ),
    ),
  }),
  v.description('Represents a web link restored from the trash.'),
)

export type TrashWebLinkRestored = v.InferOutput<typeof TrashWebLinkRestoredSchema>

export const UploadPartMiniSchema = v.pipe(
  v.partial(
    v.object({
      offset: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
        ),
        v.metadata({ examples: [16777216] }),
      ),
      part_id: v.pipe(
        v.string(),
        v.description('The unique ID of the chunk.'),
        v.metadata({ examples: ['6F2D3486'] }),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The size of the chunk in bytes.'),
        v.metadata({ examples: [3222784] }),
      ),
    }),
  ),
  v.description('The basic representation of an upload\nsession chunk.'),
)

export type UploadPartMini = v.InferOutput<typeof UploadPartMiniSchema>

export const UploadPartSchema = v.pipe(
  v.intersect([
    UploadPartMiniSchema,
    v.partial(
      v.object({
        sha1: v.pipe(
          v.string(),
          v.description('The SHA1 hash of the chunk.'),
          v.metadata({ examples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'] }),
        ),
      }),
    ),
  ]),
  v.description('The representation of an upload\nsession chunk.'),
)

export type UploadPart = v.InferOutput<typeof UploadPartSchema>

export const UploadPartsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          order: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    by: v.pipe(
                      v.string(),
                      v.description('The field to order by'),
                      v.metadata({ examples: ['type'] }),
                    ),
                    direction: v.pipe(
                      v.picklist(['ASC', 'DESC']),
                      v.description('The direction to order by, either ascending or descending'),
                      v.metadata({ examples: ['ASC'] }),
                    ),
                  }),
                ),
                v.description('The order in which a pagination is ordered'),
              ),
            ),
            v.description(
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [5000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes pagination'),
    ),
    v.partial(v.object({ entries: v.array(UploadPartSchema) })),
  ]),
  v.description('A list of uploaded chunks for an upload\nsession.'),
)

export type UploadParts = v.InferOutput<typeof UploadPartsSchema>

export const UploadSessionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this session'),
        v.metadata({ examples: ['F971964745A5CD0C001BBE4E58196BFD'] }),
      ),
      num_parts_processed: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of parts that have been uploaded and processed\nby the server. This starts at `0`.\n\nWhen committing a file files, inspecting this property can\nprovide insight if all parts have been uploaded correctly.',
        ),
        v.metadata({ examples: [455] }),
      ),
      part_size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The  size in bytes that must be used for all parts of of the\nupload.\n\nOnly the last part is allowed to be of a smaller size.',
        ),
        v.metadata({ examples: [1024] }),
      ),
      session_endpoints: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              abort: v.pipe(
                v.string(),
                v.description('The URL for used to abort the session.'),
                v.metadata({
                  examples: [
                    'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                  ],
                }),
              ),
              commit: v.pipe(
                v.string(),
                v.description('The URL used to commit the file'),
                v.metadata({
                  examples: [
                    'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/commit',
                  ],
                }),
              ),
              list_parts: v.pipe(
                v.string(),
                v.description('The URL users to list all parts.'),
                v.metadata({
                  examples: [
                    'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/parts',
                  ],
                }),
              ),
              log_event: v.pipe(
                v.string(),
                v.description('The URL used to get the upload log from.'),
                v.metadata({
                  examples: [
                    'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/log',
                  ],
                }),
              ),
              status: v.pipe(
                v.string(),
                v.description('The URL used to get the status of the upload.'),
                v.metadata({
                  examples: [
                    'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                  ],
                }),
              ),
              upload_part: v.pipe(
                v.string(),
                v.description('The URL to upload parts to'),
                v.metadata({
                  examples: [
                    'https://upload.box.com/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                  ],
                }),
              ),
            }),
          ),
          v.description('A list of endpoints for a chunked upload session.'),
        ),
        v.pipe(v.any(), v.description('A list of endpoints for this session.')),
      ]),
      session_expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this session expires.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      total_parts: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of parts expected in this upload session,\nas determined by the file size and part size.',
        ),
        v.metadata({ examples: [1000] }),
      ),
      type: v.pipe(
        v.literal('upload_session'),
        v.description('`upload_session`'),
        v.metadata({ examples: ['upload_session'] }),
      ),
    }),
  ),
  v.description('An upload session for chunk uploading a file.'),
)

export type UploadSession = v.InferOutput<typeof UploadSessionSchema>

export const UploadUrlSchema = v.pipe(
  v.partial(
    v.object({
      upload_token: v.pipe(
        v.string(),
        v.description('An optional access token to use to upload the file'),
        v.metadata({
          examples: ['Pc3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQP'],
        }),
      ),
      upload_url: v.pipe(
        v.string(),
        v.description('A URL for an upload session that can be used to upload\nthe file.'),
        v.metadata({
          examples: ['https://upload-las.app.box.com/api/2.0/files/content?upload_session_id=1234'],
        }),
      ),
    }),
  ),
  v.description('The details for the upload session for the file.'),
)

export type UploadUrl = v.InferOutput<typeof UploadUrlSchema>

export const UploadedPartSchema = v.pipe(
  v.partial(v.object({ part: UploadPartSchema })),
  v.description(
    'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
  ),
)

export type UploadedPart = v.InferOutput<typeof UploadedPartSchema>

export const UserFullSchema = v.pipe(
  v.intersect([
    UserSchema,
    v.partial(
      v.object({
        can_see_managed_users: v.pipe(
          v.boolean(),
          v.description('Whether the user can see other enterprise users in their contact list'),
          v.metadata({ examples: [true] }),
        ),
        enterprise: v.intersect([
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The unique identifier for this enterprise.'),
                  v.metadata({ examples: ['11446498'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the enterprise'),
                  v.metadata({ examples: ['Acme Inc.'] }),
                ),
                type: v.pipe(
                  v.literal('enterprise'),
                  v.description('`enterprise`'),
                  v.metadata({ examples: ['enterprise'] }),
                ),
              }),
            ),
            v.description('A representation of a Box enterprise'),
          ),
          v.pipe(v.any(), v.description('Representation of the user’s enterprise')),
        ]),
        external_app_user_id: v.pipe(
          v.string(),
          v.description(
            'An external identifier for an app user, which can be used to look up\nthe user. This can be used to tie user IDs from external identity\nproviders to Box users.',
          ),
          v.metadata({ examples: ['my-user-1234'] }),
        ),
        hostname: v.pipe(
          v.string(),
          v.description(
            'The root (protocol, subdomain, domain) of any links that need to be\ngenerated for the user',
          ),
          v.metadata({ examples: ['https://example.app.box.com/'] }),
        ),
        is_exempt_from_device_limits: v.pipe(
          v.boolean(),
          v.description('Whether to exempt the user from Enterprise device limits'),
          v.metadata({ examples: [true] }),
        ),
        is_exempt_from_login_verification: v.pipe(
          v.boolean(),
          v.description('Whether the user must use two-factor authentication'),
          v.metadata({ examples: [true] }),
        ),
        is_external_collab_restricted: v.pipe(
          v.boolean(),
          v.description(
            'Whether the user is allowed to collaborate with users outside their\nenterprise',
          ),
          v.metadata({ examples: [true] }),
        ),
        is_platform_access_only: v.pipe(
          v.boolean(),
          v.description('Whether the user is an App User'),
          v.metadata({ examples: [true] }),
        ),
        is_sync_enabled: v.pipe(
          v.boolean(),
          v.description('Whether the user can use Box Sync'),
          v.metadata({ examples: [true] }),
        ),
        my_tags: v.pipe(
          v.array(v.string()),
          v.description(
            'Tags for all files and folders owned by the user. Values returned\nwill only contain tags that were set by the requester.',
          ),
          v.metadata({ examples: [['important']] }),
        ),
        role: v.pipe(
          v.picklist(['admin', 'coadmin', 'user']),
          v.description('The user’s enterprise role'),
          v.metadata({ examples: ['admin'] }),
        ),
        tracking_codes: v.pipe(
          v.array(TrackingCodeSchema),
          v.description(
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise\nbefore it can be used.',
          ),
        ),
      }),
    ),
  ]),
  v.description('A full representation of a user, as can be returned from any\nuser API endpoint.'),
)

export type UserFull = v.InferOutput<typeof UserFullSchema>

export const UserAvatarSchema = v.pipe(
  v.partial(
    v.object({
      pic_urls: v.pipe(
        v.partial(
          v.object({
            large: v.pipe(
              v.string(),
              v.description('The location of a large-sized avatar.'),
              v.metadata({
                examples: [
                  'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks pac3kv01!lipGQlQQOtCTCoB6zCOArUjVWLFJtLr5tn6aOZMCybhRx0NNuFQbVI36nw jtEk5YjUUz1KVdVuvU2yDhu_ftK_bvxeKP1Ffrx9vKGVvJ-UJc1z32p6n2CmFzzpc gSoX4pnPhFgydAL-u9jDspXUGElr-htDG_HPMiE9DZjqDueOxXHy8xe22wbaPAheC ao1emv8r_fmufaUgSndeMYmyZj-KqOYsLBrBNgdeiK5tZmPOQggAEUmyQPkrd8W92TQ6sSlIp0r',
                ],
              }),
            ),
            preview: v.pipe(
              v.string(),
              v.description('The location of the avatar preview.'),
              v.metadata({
                examples: [
                  'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!8UcNPweOOAWj2DtHk_dCQB4wJpzyPkl7mT5nHj5ZdjY92ejYCBBZc95--403b29CW k-8hSo_uBjh5h9QG42Ihu-cOZ-816sej1kof3SOm5gjn7qjMAx89cHjUaNK-6XasRqSNboenjZ 04laZuV9vSH12BZGAYycIZvvQ5R66Go8xG5GTMARf2nBU84c4H_SL5iws-HeBS4oQJWOJh6FBl sSJDSTI74LGXqeZb3EY_As34VFC95F10uozoTOSubZmPYylPlaKXoKWk2f9wYQso1ZTN7sh-Gc 9Kp43zMLhArIWhok0Im6FlRAuWOQ03KYgL-k4L5EZp4Gw6B7uqVRwcBbsTwMIorWq1g',
                ],
              }),
            ),
            small: v.pipe(
              v.string(),
              v.description('The location of a small-sized avatar.'),
              v.metadata({
                examples: [
                  'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!7B6R5cZLmurEV_xB-KkycPk8Oi7oENUX2O_qUtIuO4342CG IldyCto9hqiQP7uxqYU5V2w63Ft4ln4UVVLDtDZu903OqzkflY2O-Lq00 ubA29xU-RJ6b_KzJEWRYgUhX1zEl3dzWo12g8eWRE2rStf123DF7AYahNqM 1BmLmviL_nODc7SDQHedTXPAjxURUAra5BvtLe7B05AizbNXdPlCNp-LNh _S-eZ_RjDXcGO-MkRWd_3BOMHnvjf450t5BfKoJ15WhEfiMlfXH1tmouHXrsC 66cT6-pzF9E40Iir_zThqSlrFxzP_xcmXzHapr_k-0E2qr2TXp4iC396TSlEw',
                ],
              }),
            ),
          }),
        ),
        v.description('Represents an object with user avatar URLs.'),
      ),
    }),
  ),
  v.description('A resource holding URLs to the\navatar uploaded to a Box application.'),
)

export type UserAvatar = v.InferOutput<typeof UserAvatarSchema>

export const UsersSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          order: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    by: v.pipe(
                      v.string(),
                      v.description('The field to order by'),
                      v.metadata({ examples: ['type'] }),
                    ),
                    direction: v.pipe(
                      v.picklist(['ASC', 'DESC']),
                      v.description('The direction to order by, either ascending or descending'),
                      v.metadata({ examples: ['ASC'] }),
                    ),
                  }),
                ),
                v.description('The order in which a pagination is ordered'),
              ),
            ),
            v.description(
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
          ),
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            ),
            v.metadata({ examples: [5000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes pagination'),
    ),
    v.partial(v.object({ entries: v.array(UserSchema) })),
  ]),
  v.description('A list of users.'),
)

export type Users = v.InferOutput<typeof UsersSchema>

export const WatermarkSchema = v.pipe(
  v.partial(
    v.object({
      watermark: v.partial(
        v.object({
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When this watermark was created'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When this task was modified'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        }),
      ),
    }),
  ),
  v.description(
    "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content",
  ),
)

export type Watermark = v.InferOutput<typeof WatermarkSchema>

export const WebhookMiniSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this webhook.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      target: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the item to trigger a webhook'),
              v.metadata({ examples: ['1231232'] }),
            ),
            type: v.pipe(
              v.picklist(['file', 'folder']),
              v.description('The type of item to trigger a webhook'),
              v.metadata({ examples: ['file'] }),
            ),
          }),
        ),
        v.description('The item that will trigger the webhook'),
      ),
      type: v.pipe(
        v.literal('webhook'),
        v.description('`webhook`'),
        v.metadata({ examples: ['webhook'] }),
      ),
    }),
  ),
  v.description('Represents a configured webhook.'),
)

export type WebhookMini = v.InferOutput<typeof WebhookMiniSchema>

export const WebhookSchema = v.pipe(
  v.intersect([
    WebhookMiniSchema,
    v.partial(
      v.object({
        address: v.pipe(
          v.string(),
          v.description('The URL that is notified by this webhook'),
          v.metadata({ examples: ['https://example.com/webhooks'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('A timestamp identifying the time that\nthe webhook was created.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        created_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created the webhook')),
        ]),
        triggers: v.pipe(
          v.array(
            v.pipe(
              v.picklist([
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
              ]),
              v.description('The event name that triggered this webhook'),
              v.metadata({ examples: ['FILE.UPLOADED'] }),
            ),
          ),
          v.description('An array of event names that this webhook is\nto be triggered for'),
          v.metadata({ examples: [['FILE.UPLOADED']] }),
        ),
      }),
    ),
  ]),
  v.description('Represents a configured webhook.'),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhookInvocationSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp identifying the time that\nthe webhook event was triggered.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      created_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user that triggered this event')),
      ]),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this webhook invocation'),
        v.metadata({ examples: ['11446498'] }),
      ),
      source: v.intersect([
        v.union([FileSchema, FolderSchema]),
        v.pipe(v.any(), v.description('The item that caused the event to trigger')),
      ]),
      trigger: v.intersect([
        v.pipe(
          v.picklist([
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
          ]),
          v.description('The event name that triggered this webhook'),
          v.metadata({ examples: ['FILE.UPLOADED'] }),
        ),
        v.pipe(v.any(), v.description('The event name that triggered this webhook')),
      ]),
      type: v.pipe(
        v.literal('webhook_event'),
        v.description('`webhook_event`'),
        v.metadata({ examples: ['webhook_event'] }),
      ),
      webhook: v.intersect([
        WebhookSchema,
        v.pipe(v.any(), v.description('The webhook object that triggered this event')),
      ]),
    }),
  ),
  v.description('The event that is sent to a webhook address when an event happens.'),
)

export type WebhookInvocation = v.InferOutput<typeof WebhookInvocationSchema>

export const WebhooksSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(WebhookMiniSchema) })),
  ]),
  v.description('A list of webhooks.'),
)

export type Webhooks = v.InferOutput<typeof WebhooksSchema>

export const WorkflowMiniSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('The description for a workflow.'),
        v.metadata({ examples: ['This workflow sets off a new hire approval flow'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the workflow'),
        v.metadata({ examples: ['11446498'] }),
      ),
      is_enabled: v.pipe(
        v.boolean(),
        v.description('Specifies if this workflow is enabled'),
        v.metadata({ examples: [true] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the workflow'),
        v.metadata({ examples: ['New Hire Workflow'] }),
      ),
      type: v.pipe(
        v.literal('workflow'),
        v.description('`workflow`'),
        v.metadata({ examples: ['workflow'] }),
      ),
    }),
  ),
  v.description(
    'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  ),
)

export type WorkflowMini = v.InferOutput<typeof WorkflowMiniSchema>

export const WorkflowSchema = v.pipe(
  v.intersect([
    WorkflowMiniSchema,
    v.partial(
      v.object({
        flows: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('When this flow was created'),
                    v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                  ),
                  created_by: v.intersect([
                    UserBaseSchema,
                    v.pipe(v.any(), v.description('The user who created this flow')),
                  ]),
                  id: v.pipe(
                    v.string(),
                    v.description('The identifier of the flow'),
                    v.metadata({ examples: ['12345'] }),
                  ),
                  outcomes: v.intersect([
                    v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            action_type: v.intersect([
                              v.pipe(
                                v.picklist([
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
                                ]),
                                v.description('The type of outcome'),
                                v.metadata({ examples: ['assign_task'] }),
                              ),
                              v.pipe(v.any(), v.description('The type of outcome')),
                            ]),
                            id: v.pipe(
                              v.string(),
                              v.description('The identifier of the outcome'),
                              v.metadata({ examples: ['12345'] }),
                            ),
                            if_rejected: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    action_type: v.intersect([
                                      v.pipe(
                                        v.picklist([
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
                                        ]),
                                        v.description('The type of outcome'),
                                        v.metadata({ examples: ['assign_task'] }),
                                      ),
                                      v.pipe(v.any(), v.description('The type of outcome')),
                                    ]),
                                    id: v.pipe(
                                      v.string(),
                                      v.description('The identifier of the outcome'),
                                      v.metadata({ examples: ['12345'] }),
                                    ),
                                    name: v.pipe(
                                      v.string(),
                                      v.description('The name of the outcome'),
                                      v.metadata({ examples: ['Approval Rejection Outcome'] }),
                                    ),
                                    type: v.pipe(
                                      v.literal('outcome'),
                                      v.description('The outcomes resource type'),
                                      v.metadata({ examples: ['outcome'] }),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'If `action_type` is `assign_task` and the task is rejected, returns a\nlist of outcomes to complete',
                              ),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('The name of the outcome'),
                              v.metadata({ examples: ['Task Approval Outcome'] }),
                            ),
                            type: v.pipe(
                              v.literal('outcome'),
                              v.description('The outcomes resource type'),
                              v.metadata({ examples: ['outcome'] }),
                            ),
                          }),
                        ),
                        v.description(
                          'List of outcomes to perform once the conditions of trigger are met.',
                        ),
                      ),
                    ),
                    v.pipe(
                      v.any(),
                      v.description('Actions that are completed once the flow is triggered'),
                    ),
                  ]),
                  trigger: v.intersect([
                    v.partial(
                      v.object({
                        scope: v.pipe(
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  object: v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(
                                          v.string(),
                                          v.description('The id of the object'),
                                          v.metadata({ examples: ['12345'] }),
                                        ),
                                        type: v.pipe(
                                          v.literal('folder'),
                                          v.description('The type of the object'),
                                          v.metadata({ examples: ['folder'] }),
                                        ),
                                      }),
                                    ),
                                    v.description('The object the `ref` points to'),
                                  ),
                                  ref: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Indicates the path of the condition value to check',
                                    ),
                                    v.metadata({ examples: ['/event/source/parameters/folder'] }),
                                  ),
                                  type: v.pipe(
                                    v.literal('trigger_scope'),
                                    v.description("The trigger scope's resource type"),
                                    v.metadata({ examples: ['trigger_scope'] }),
                                  ),
                                }),
                              ),
                              v.description(
                                'Object that describes where and how a Trigger condition is met',
                              ),
                            ),
                          ),
                          v.description('List of trigger scopes'),
                        ),
                        trigger_type: v.pipe(
                          v.literal('WORKFLOW_MANUAL_START'),
                          v.description('The type of trigger selected for this flow'),
                          v.metadata({ examples: ['WORKFLOW_MANUAL_START'] }),
                        ),
                        type: v.pipe(
                          v.literal('trigger'),
                          v.description("The trigger's resource type"),
                          v.metadata({ examples: ['trigger'] }),
                        ),
                      }),
                    ),
                    v.pipe(v.any(), v.description('Trigger that initiates flow')),
                  ]),
                  type: v.pipe(
                    v.literal('flow'),
                    v.description("The flow's resource type"),
                    v.metadata({ examples: ['flow'] }),
                  ),
                }),
              ),
              v.description(
                'A step in a Box Relay Workflow. Each flow contains a `Trigger` and\na collection of Outcomes to perform once the conditions of a\n`Trigger` are met',
              ),
            ),
          ),
          v.description('A list of flows assigned to a workflow.'),
        ),
      }),
    ),
  ]),
  v.description(
    'Box Relay Workflows are objects that represent a named collection of flows.\n\nYour application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  ),
)

export type Workflow = v.InferOutput<typeof WorkflowSchema>

export const WorkflowFullSchema = v.pipe(
  v.intersect([
    WorkflowSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the workflow was created on Box'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        created_by: v.intersect([
          UserBaseSchema,
          v.pipe(v.any(), v.description('The user who created this workflow')),
        ]),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the workflow was last updated on Box'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        modified_by: v.intersect([
          UserBaseSchema,
          v.pipe(v.any(), v.description('The user who last modified this workflow')),
        ]),
      }),
    ),
  ]),
  v.description(
    'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  ),
)

export type WorkflowFull = v.InferOutput<typeof WorkflowFullSchema>

export const WorkflowsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: [3000] }),
          ),
          prev_marker: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: [1000] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination'),
    ),
    v.partial(v.object({ entries: v.array(WorkflowSchema) })),
  ]),
  v.description(
    'A list of workflows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  ),
)

export type Workflows = v.InferOutput<typeof WorkflowsSchema>

export const ZipDownloadSchema = v.pipe(
  v.partial(
    v.object({
      download_url: v.pipe(
        v.string(),
        v.description(
          "The URL that can be used to download the `zip` archive. A `Get` request to\nthis URL will start streaming the items requested. By default, this URL\nis only valid for a few seconds, until the `expires_at` time, unless a\ndownload is started after which it is valid for the duration of the\ndownload.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
        ),
        v.metadata({
          examples: [
            'https://dl.boxcloud.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/content',
          ],
        }),
      ),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time and date when this archive will expire. After this time the\n`status_url` and `download_url` will return an error.\n\nBy default, these URLs are only valid for a few seconds, unless a download\nis started after which the `download_url` is valid for the duration of the\ndownload, and the `status_url` is valid for 12 hours from the start of the\ndownload.',
        ),
        v.metadata({ examples: ['2019-08-29T23:59:00-07:00'] }),
      ),
      name_conflicts: v.pipe(
        v.array(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    download_name: v.pipe(
                      v.string(),
                      v.description(
                        'The new name of this item as it will appear in the\ndownloaded `zip` archive.',
                      ),
                      v.metadata({ examples: ['3aa6a7.pdf'] }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The identifier of the item'),
                      v.metadata({ examples: ['12345'] }),
                    ),
                    original_name: v.pipe(
                      v.string(),
                      v.description('The original name of this item'),
                      v.metadata({ examples: ['Report.pdf'] }),
                    ),
                    type: v.pipe(
                      v.picklist(['file', 'folder']),
                      v.description('The type of this item'),
                      v.metadata({ examples: ['file'] }),
                    ),
                  }),
                ),
                v.description(
                  "A file or folder for which a conflict was encountered, This object provides the type and identifier of the original item, as well as a mapping between its original name and it's new name as it will appear in the archive.",
                ),
              ),
            ),
            v.description(
              'An individual conflict that occurred when trying to create the archive.\nThis includes an array of 2 objects, each containing the original name\nand the renamed filename of a file or folder for which the names\nconflicted.',
            ),
          ),
        ),
        v.description(
          "A list of conflicts that occurred when trying to create the archive. This\nwould occur when multiple items have been requested with the\nsame name.\n\nTo solve these conflicts, the API will automatically rename an item\nand return a mapping between the original item's name and its new\nname.\n\nFor every conflict, both files will be renamed and therefore this list\nwill always be a multiple of 2.",
        ),
      ),
      status_url: v.pipe(
        v.string(),
        v.description(
          "The URL that can be used to get the status of the `zip` archive being\ndownloaded. A `Get` request to this URL will return the number of files\nin the archive as well as the number of items already downloaded or\nskipped. By default, this URL is only valid for a few seconds, until the\n`expires_at` time, unless a download is started after which the URL is\nvalid for 12 hours from the start of the download.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
        ),
        v.metadata({
          examples: [
            'https://api.box.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/status',
          ],
        }),
      ),
    }),
  ),
  v.description(
    'Represents a successful request to create a `zip` archive of a list of files\nand folders.',
  ),
  v.metadata({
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
  }),
)

export type ZipDownload = v.InferOutput<typeof ZipDownloadSchema>

export const ZipDownloadRequestSchema = v.pipe(
  v.object({
    download_file_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The optional name of the `zip` archive. This name will be appended by the\n`.zip` file extension, for example `January Financials.zip`.',
        ),
        v.metadata({ examples: ['January Financials'] }),
      ),
    ),
    items: v.pipe(
      v.array(
        v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'The identifier of the item to add to the archive. When this item is\na folder then this can not be the root folder with ID `0`.',
              ),
              v.metadata({ examples: ['12345'] }),
            ),
            type: v.pipe(
              v.picklist(['file', 'folder.']),
              v.description('The type of the item to add to the archive.'),
              v.metadata({ examples: ['file'] }),
            ),
          }),
          v.description('An item to add to the `zip` archive. This can be a file or a folder.'),
        ),
      ),
      v.description('A list of items to add to the `zip` archive. These can\nbe folders or files.'),
    ),
  }),
  v.description('A request to create a `zip` archive to download'),
)

export type ZipDownloadRequest = v.InferOutput<typeof ZipDownloadRequestSchema>

export const ZipDownloadStatusSchema = v.pipe(
  v.object({
    downloaded_file_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The number of files that have already been downloaded.'),
        v.metadata({ examples: [10] }),
      ),
    ),
    skipped_file_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'The number of files that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
        ),
        v.metadata({ examples: [5] }),
      ),
    ),
    skipped_folder_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'The number of folders that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
        ),
        v.metadata({ examples: [5] }),
      ),
    ),
    state: v.pipe(
      v.optional(v.picklist(['in_progress', 'failed', 'success']), 'in_progress'),
      v.description('The state of the archive being downloaded.'),
      v.metadata({ examples: ['success'] }),
    ),
    total_file_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
        v.description('The total number of files in the archive.'),
        v.metadata({ examples: [20] }),
      ),
    ),
  }),
  v.description('The status of a `zip` archive being downloaded.'),
)

export type ZipDownloadStatus = v.InferOutput<typeof ZipDownloadStatusSchema>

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
  query: v.object({
    response_type: v.literal('code'),
    client_id: v.string(),
    redirect_uri: v.optional(v.pipe(v.string(), v.url())),
    state: v.optional(v.string()),
    scope: v.optional(v.string()),
  }),
})

export const getCollaborationWhitelistEntriesHandler = defineHandler({
  query: v.partial(
    v.object({
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  response: CollaborationAllowlistEntriesSchema,
})

export const postCollaborationWhitelistEntriesHandler = defineHandler({
  json: v.object({
    direction: v.pipe(
      v.picklist(['inbound', 'outbound', 'both']),
      v.description('The direction in which to allow collaborations.'),
      v.metadata({ examples: ['inbound'] }),
    ),
    domain: v.pipe(
      v.string(),
      v.description('The domain to add to the list of allowed domains.'),
      v.metadata({ examples: ['example.com'] }),
    ),
  }),
  response: CollaborationAllowlistEntrySchema,
})

export const getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdHandler = defineHandler({
  param: v.object({ collaboration_whitelist_entry_id: v.string() }),
  response: CollaborationAllowlistEntrySchema,
})

export const deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdHandler =
  defineHandler({ param: v.object({ collaboration_whitelist_entry_id: v.string() }) })

export const getCollaborationWhitelistExemptTargetsHandler = defineHandler({
  query: v.partial(
    v.object({
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  response: CollaborationAllowlistExemptTargetsSchema,
})

export const postCollaborationWhitelistExemptTargetsHandler = defineHandler({
  json: v.object({
    user: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the user to exempt.'),
          v.metadata({ examples: ['23522323'] }),
        ),
      }),
      v.description('The user to exempt.'),
    ),
  }),
  response: CollaborationAllowlistExemptTargetSchema,
})

export const getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdHandler =
  defineHandler({
    param: v.object({ collaboration_whitelist_exempt_target_id: v.string() }),
    response: CollaborationAllowlistExemptTargetSchema,
  })

export const deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdHandler =
  defineHandler({ param: v.object({ collaboration_whitelist_exempt_target_id: v.string() }) })

export const getCollaborationsHandler = defineHandler({
  query: v.object({
    status: v.literal('pending'),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  response: CollaborationsSchema,
})

export const postCollaborationsHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      notify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.object({
    accessible_by: v.pipe(
      v.object({
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
            ),
            v.metadata({ examples: ['23522323'] }),
          ),
        ),
        login: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the user to grant access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
            ),
            v.metadata({ examples: ['john@example.com'] }),
          ),
        ),
        type: v.pipe(
          v.picklist(['user', 'group']),
          v.description('The type of collaborator to invite.'),
          v.metadata({ examples: ['user'] }),
        ),
      }),
      v.description('The user or group to give access to the item.'),
    ),
    can_view_path: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Set the expiration date for the collaboration. At this date, the\ncollaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.',
        ),
        v.metadata({ examples: ['2019-08-29T23:59:00-07:00'] }),
      ),
    ),
    item: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the item that will be granted access to'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.picklist(['file', 'folder']),
          v.description('The type of the item that this collaboration will be\ngranted access to'),
          v.metadata({ examples: ['file'] }),
        ),
      }),
      v.description('The item to attach the comment to.'),
    ),
    role: v.pipe(
      v.picklist([
        'editor',
        'viewer',
        'previewer',
        'uploader',
        'previewer uploader',
        'viewer uploader',
        'co-owner',
      ]),
      v.description('The level of access granted.'),
      v.metadata({ examples: ['editor'] }),
    ),
  }),
  response: CollaborationSchema,
})

export const getCollaborationsCollaborationIdHandler = defineHandler({
  param: v.object({ collaboration_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: CollaborationSchema,
})

export const putCollaborationsCollaborationIdHandler = defineHandler({
  param: v.object({ collaboration_id: v.string() }),
  json: v.object({
    can_view_path: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Update the expiration date for the collaboration. At this date,\nthe collaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.\n\nAdditionally, a collaboration can only be given an\nexpiration if it was created after the **Automatically remove\ninvited collaborator** setting was enabled.',
        ),
        v.metadata({ examples: ['2019-08-29T23:59:00-07:00'] }),
      ),
    ),
    role: v.pipe(
      v.picklist([
        'editor',
        'viewer',
        'previewer',
        'uploader',
        'previewer uploader',
        'viewer uploader',
        'co-owner',
        'owner',
      ]),
      v.description('The level of access granted.'),
      v.metadata({ examples: ['editor'] }),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['pending', 'accepted', 'rejected']),
        v.description(
          '<!--alex ignore reject-->\nSet the status of a `pending` collaboration invitation,\neffectively accepting, or rejecting the invite.',
        ),
        v.metadata({ examples: ['accepted'] }),
      ),
    ),
  }),
  response: CollaborationSchema,
})

export const deleteCollaborationsCollaborationIdHandler = defineHandler({
  param: v.object({ collaboration_id: v.string() }),
})

export const getCollectionsHandler = defineHandler({
  query: v.object({
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  response: CollectionsSchema,
})

export const getCollectionsCollectionIdItemsHandler = defineHandler({
  param: v.object({ collection_id: v.string() }),
  query: v.object({
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  response: ItemsSchema,
})

export const postCommentsHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.object({
    item: v.optional(
      v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the item'),
            v.metadata({ examples: ['11446498'] }),
          ),
          type: v.pipe(
            v.picklist(['file', 'comment']),
            v.description('The type of the item that this comment will be placed on.'),
            v.metadata({ examples: ['file'] }),
          ),
        }),
        v.description('The item to attach the comment to.'),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
      ),
      v.metadata({ examples: ['Review completed!'] }),
    ),
    tagged_message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
        ),
        v.metadata({ examples: ['@[1234:John] Review completed!'] }),
      ),
    ),
  }),
  response: CommentSchema,
})

export const getCommentsCommentIdHandler = defineHandler({
  param: v.object({ comment_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: CommentSchema,
})

export const putCommentsCommentIdHandler = defineHandler({
  param: v.object({ comment_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('The text of the comment to update'),
        v.metadata({ examples: ['Review completed!'] }),
      ),
    }),
  ),
  response: CommentSchema,
})

export const deleteCommentsCommentIdHandler = defineHandler({
  param: v.object({ comment_id: v.string() }),
})

export const getDevicePinnersDevicePinnerIdHandler = defineHandler({
  param: v.object({ device_pinner_id: v.string() }),
  response: DevicePinnerSchema,
})

export const deleteDevicePinnersDevicePinnerIdHandler = defineHandler({
  param: v.object({ device_pinner_id: v.string() }),
})

export const getEnterprisesEnterpriseIdDevicePinnersHandler = defineHandler({
  param: v.object({ enterprise_id: v.string() }),
  query: v.partial(
    v.object({
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
      direction: v.picklist(['ASC', 'DESC']),
    }),
  ),
  response: DevicePinnersSchema,
})

export const getEventsHandler = defineHandler({
  query: v.object({
    stream_type: v.optional(
      v.picklist(['all', 'changes', 'sync', 'admin_logs', 'admin_logs_streaming']),
      'all',
    ),
    stream_position: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(500n),
      ),
      '100',
    ),
    event_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('An event type that can be filtered by'),
          ),
        ),
      ),
    ),
    created_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: EventsSchema,
})

export const optionsEventsHandler = defineHandler({ response: RealtimeServersSchema })

export const getFileRequestsFileRequestIdHandler = defineHandler({
  param: v.object({ file_request_id: v.string() }),
  response: FileRequestSchema,
})

export const putFileRequestsFileRequestIdHandler = defineHandler({
  param: v.object({ file_request_id: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
  json: FileRequestUpdateRequestSchema,
  response: FileRequestSchema,
})

export const deleteFileRequestsFileRequestIdHandler = defineHandler({
  param: v.object({ file_request_id: v.string() }),
})

export const postFileRequestsFileRequestIdCopyHandler = defineHandler({
  param: v.object({ file_request_id: v.string() }),
  json: FileRequestCopyRequestSchema,
  response: FileRequestSchema,
})

export const getFileVersionLegalHoldsHandler = defineHandler({
  query: v.object({
    policy_id: v.string(),
    marker: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  response: FileVersionLegalHoldsSchema,
})

export const getFileVersionLegalHoldsFileVersionLegalHoldIdHandler = defineHandler({
  param: v.object({ file_version_legal_hold_id: v.string() }),
  response: FileVersionLegalHoldSchema,
})

export const getFileVersionRetentionsHandler = defineHandler({
  query: v.partial(
    v.object({
      file_id: v.string(),
      file_version_id: v.string(),
      policy_id: v.string(),
      disposition_action: v.picklist(['permanently_delete', 'remove_retention']),
      disposition_before: v.string(),
      disposition_after: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
      marker: v.string(),
    }),
  ),
  response: FileVersionRetentionsSchema,
})

export const getFileVersionRetentionsFileVersionRetentionIdHandler = defineHandler({
  param: v.object({ file_version_retention_id: v.string() }),
  response: FileVersionRetentionSchema,
})

export const postFilesContentHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'content-md5': v.string() })),
  form: v.object({
    attributes: v.pipe(
      v.object({
        content_created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Defines the time the file was originally created at.\n\nIf not set, the upload time will be used.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        ),
        content_modified_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the file'),
          v.metadata({ examples: ['Photo.png'] }),
        ),
        parent: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description("The id of the parent folder. Use\n`0` for the user's root folder."),
              v.metadata({ examples: ['124132'] }),
            ),
          }),
          v.description('The parent folder to upload the file to'),
        ),
      }),
      v.description(
        'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      ),
    ),
    file: v.pipe(
      v.file(),
      v.description(
        'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      ),
    ),
  }),
  response: FilesSchema,
})

export const optionsFilesContentHandler = defineHandler({
  json: v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name for the file'),
        v.metadata({ examples: ['File.mp4'] }),
      ),
      parent: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of parent item'),
                v.metadata({ examples: ['123'] }),
              ),
            }),
          ),
          v.description('The parent for this item'),
        ),
        v.pipe(v.any(), v.description('The parent folder to upload the file to')),
      ]),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The size of the file in bytes'),
        v.metadata({ examples: [1024] }),
      ),
    }),
  ),
  response: UploadUrlSchema,
})

export const postFilesUploadSessionsHandler = defineHandler({
  json: v.object({
    file_name: v.pipe(
      v.string(),
      v.description('The name of new file'),
      v.metadata({ examples: ['Project.mov'] }),
    ),
    file_size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The total number of bytes of the file to be uploaded'),
      v.metadata({ examples: [104857600] }),
    ),
    folder_id: v.pipe(
      v.string(),
      v.description('The ID of the folder to upload the new file to.'),
      v.metadata({ examples: ['0'] }),
    ),
  }),
  response: UploadSessionSchema,
})

export const getFilesUploadSessionsUploadSessionIdHandler = defineHandler({
  param: v.object({ upload_session_id: v.string() }),
  response: UploadSessionSchema,
})

export const putFilesUploadSessionsUploadSessionIdHandler = defineHandler({
  param: v.object({ upload_session_id: v.string() }),
  header: v.object({ digest: v.string(), 'content-range': v.string() }),
  response: UploadedPartSchema,
})

export const deleteFilesUploadSessionsUploadSessionIdHandler = defineHandler({
  param: v.object({ upload_session_id: v.string() }),
})

export const postFilesUploadSessionsUploadSessionIdCommitHandler = defineHandler({
  param: v.object({ upload_session_id: v.string() }),
  header: v.object({
    digest: v.string(),
    'if-match': v.optional(v.string()),
    'if-none-match': v.optional(v.string()),
  }),
  json: v.object({
    parts: v.pipe(
      v.array(UploadPartSchema),
      v.description('The list details for the uploaded parts'),
    ),
  }),
  response: FilesSchema,
})

export const getFilesUploadSessionsUploadSessionIdPartsHandler = defineHandler({
  param: v.object({ upload_session_id: v.string() }),
  query: v.object({
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  response: UploadPartsSchema,
})

export const getFilesFileIdHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.object({
    'if-none-match': v.optional(v.string()),
    boxapi: v.optional(v.string()),
    'x-rep-hints': v.nullable(v.string()),
  }),
  response: FileSchema,
})

export const putFilesFileIdHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'if-match': v.string() })),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description(
          'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
        ),
        v.metadata({ examples: ['The latest reports. Automatically updated'] }),
      ),
      disposition_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      lock: v.pipe(
        v.pipe(
          v.looseObject({
            access: v.optional(
              v.pipe(
                v.literal('lock'),
                v.description('The type of this object.'),
                v.metadata({ examples: ['lock'] }),
              ),
            ),
            expires_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Defines the time at which the lock expires.'),
                v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
              ),
            ),
            is_download_prevented: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Defines if the file can be downloaded while it is locked.'),
                v.metadata({ examples: [true] }),
              ),
            ),
          }),
          v.check((input) => ['type'].every((key) => key in input)),
        ),
        v.description(
          'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'An optional different name for the file. This can be used to\nrename the file.',
        ),
        v.metadata({ examples: ['NewFile.txt'] }),
      ),
      parent: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of parent item'),
                v.metadata({ examples: ['123'] }),
              ),
            }),
          ),
          v.description('The parent for this item'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
          ),
        ),
      ]),
      permissions: v.pipe(
        v.partial(
          v.object({
            can_download: v.pipe(
              v.picklist(['open', 'company']),
              v.description(
                "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
              ),
              v.metadata({ examples: ['open'] }),
            ),
          }),
        ),
        v.description('Defines who can download a file.'),
      ),
      shared_link: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              access: v.pipe(
                v.picklist(['open', 'company', 'collaborators']),
                v.description(
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                ),
                v.metadata({ examples: ['open'] }),
              ),
              password: v.pipe(
                v.string(),
                v.description(
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                ),
                v.metadata({ examples: ['do-not-use-this-password'] }),
              ),
              permissions: v.partial(
                v.object({
                  can_download: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
              unshared_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                ),
                v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
              ),
              vanity_name: v.pipe(
                v.string(),
                v.description(
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                ),
                v.metadata({ examples: ['my-shared-link'] }),
              ),
            }),
          ),
          v.description(
            'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
          ),
        ),
        v.pipe(
          v.any(),
          v.description(
            'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
          ),
        ),
      ]),
      tags: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
        v.description(
          "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
        ),
        v.metadata({ examples: [['approved']] }),
      ),
    }),
  ),
  response: FileSchema,
})

export const postFilesFileIdHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('An optional new name for the file.'),
        v.metadata({ examples: ['Restored.docx'] }),
      ),
      parent: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of parent item'),
                v.metadata({ examples: ['123'] }),
              ),
            }),
          ),
          v.description('The parent for this item'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
          ),
        ),
      ]),
    }),
  ),
  response: TrashFileRestoredSchema,
})

export const deleteFilesFileIdHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const putFilesFileIdAddSharedLinkHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.object({ fields: v.string() }),
  json: v.partial(
    v.object({
      shared_link: v.pipe(
        v.partial(
          v.object({
            access: v.pipe(
              v.picklist(['open', 'company', 'collaborators']),
              v.description(
                'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
              ),
              v.metadata({ examples: ['open'] }),
            ),
            password: v.pipe(
              v.string(),
              v.description(
                'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
              ),
              v.metadata({ examples: ['do-not-use-this-password'] }),
            ),
            permissions: v.partial(
              v.object({
                can_download: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                can_edit: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                can_preview: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            unshared_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
              ),
              v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
            ),
            vanity_name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(12)),
              v.description(
                'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
              ),
              v.metadata({ examples: ['my-shared-link'] }),
            ),
          }),
        ),
        v.description(
          'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
        ),
      ),
    }),
  ),
  response: FileSchema,
})

export const getFilesFileIdGetSharedLinkHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.object({ fields: v.string() }),
  response: FileSchema,
})

export const putFilesFileIdRemoveSharedLinkHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.object({ fields: v.string() }),
  json: v.partial(
    v.object({
      shared_link: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'By setting this value to `null`, the shared link\nis removed from the file.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: FileSchema,
})

export const putFilesFileIdUpdateSharedLinkHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.object({ fields: v.string() }),
  json: v.partial(
    v.object({
      shared_link: v.pipe(
        v.partial(
          v.object({
            access: v.pipe(
              v.picklist(['open', 'company', 'collaborators']),
              v.description(
                'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
              ),
              v.metadata({ examples: ['open'] }),
            ),
            password: v.pipe(
              v.string(),
              v.description(
                'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
              ),
              v.metadata({ examples: ['do-not-use-this-password'] }),
            ),
            permissions: v.partial(
              v.object({
                can_download: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                can_edit: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                can_preview: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            unshared_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
              ),
              v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
            ),
            vanity_name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(12)),
              v.description(
                'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
              ),
              v.metadata({ examples: ['my-shared-link'] }),
            ),
          }),
        ),
        v.description('The settings for the shared link to update.'),
      ),
    }),
  ),
  response: FileSchema,
})

export const getFilesFileIdCollaborationsHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
      marker: v.string(),
    }),
  ),
  response: CollaborationsSchema,
})

export const getFilesFileIdCommentsHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.object({
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: CommentsSchema,
})

export const getFilesFileIdContentHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.partial(v.object({ version: v.string(), access_token: v.string() })),
  header: v.partial(v.object({ range: v.string(), boxapi: v.string() })),
})

export const postFilesFileIdContentHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'if-match': v.string(), 'content-md5': v.string() })),
  form: v.object({
    attributes: v.pipe(
      v.object({
        content_modified_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'An optional new name for the file. If specified, the file\nwill be renamed when the new version is uploaded.',
          ),
          v.metadata({ examples: ['Photo 2.0.png'] }),
        ),
      }),
      v.description(
        'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      ),
    ),
    file: v.pipe(
      v.file(),
      v.description(
        'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      ),
    ),
  }),
  response: FilesSchema,
})

export const postFilesFileIdCopyHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.object({
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
        ),
        v.metadata({ examples: ['FileCopy.txt'] }),
      ),
    ),
    parent: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of folder to copy the file to.'),
          v.metadata({ examples: ['0'] }),
        ),
      }),
      v.description('The destination folder to copy the file to.'),
    ),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description('An optional ID of the specific file version to copy.'),
        v.metadata({ examples: ['0'] }),
      ),
    ),
  }),
  response: FileSchema,
})

export const getFilesFileIdMetadataHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  response: MetadatasSchema,
})

export const getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({ param: v.object({ file_id: v.string() }), response: ClassificationSchema })

export const putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: v.object({ file_id: v.string() }),
    json: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              op: v.pipe(
                v.literal('replace'),
                v.description('`replace`'),
                v.metadata({ examples: ['replace'] }),
              ),
              path: v.pipe(
                v.literal('/Box__Security__Classification__Key'),
                v.description('`/Box__Security__Classification__Key`'),
                v.metadata({ examples: ['/Box__Security__Classification__Key'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description(
                  'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
                ),
                v.metadata({ examples: ['Sensitive'] }),
              ),
            }),
          ),
          v.description(
            'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
          ),
        ),
      ),
      v.description(
        'A list containing the one change to make, to\nupdate the classification label.',
      ),
    ),
    response: ClassificationSchema,
  })

export const postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: v.object({ file_id: v.string() }),
    json: v.partial(
      v.object({
        Box__Security__Classification__Key: v.pipe(
          v.string(),
          v.description(
            'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
          ),
          v.metadata({ examples: ['Sensitive'] }),
        ),
      }),
    ),
    response: ClassificationSchema,
  })

export const deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({ param: v.object({ file_id: v.string() }) })

export const getFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  response: SkillCardsMetadataSchema,
})

export const putFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  json: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            op: v.pipe(
              v.literal('replace'),
              v.description('`replace`'),
              v.metadata({ examples: ['replace'] }),
            ),
            path: v.pipe(
              v.string(),
              v.description(
                'The JSON Path that represents the card to replace. In most cases\nthis will be in the format `/cards/{index}` where `index` is the\nzero-indexed position of the card in the list of cards.',
              ),
              v.metadata({ examples: ['/cards/0'] }),
            ),
            value: v.intersect([
              v.union([
                SkillCardSchema,
                KeywordSkillCardSchema,
                TimelineSkillCardSchema,
                TranscriptSkillCardSchema,
                StatusSkillCardSchema,
              ]),
              v.pipe(
                v.any(),
                v.description(
                  'The card to insert into the list of cards at the\nposition defined by `path`.',
                ),
              ),
            ]),
          }),
        ),
        v.description('An operation that replaces an existing card.'),
      ),
    ),
    v.description(
      'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
    ),
  ),
  response: SkillCardsMetadataSchema,
})

export const postFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  json: v.object({
    cards: v.pipe(
      v.array(
        v.union([
          SkillCardSchema,
          KeywordSkillCardSchema,
          TimelineSkillCardSchema,
          TranscriptSkillCardSchema,
          StatusSkillCardSchema,
        ]),
      ),
      v.description('A list of Box Skill cards to apply to this file.'),
    ),
  }),
  response: SkillCardsMetadataSchema,
})

export const deleteFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
})

export const getFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: v.object({
    file_id: v.string(),
    scope: v.picklist(['global', 'enterprise']),
    template_key: v.string(),
  }),
  response: MetadataSchema,
})

export const putFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: v.object({
    file_id: v.string(),
    scope: v.picklist(['global', 'enterprise']),
    template_key: v.string(),
  }),
  json: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            from: v.pipe(
              v.string(),
              v.description(
                'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
              ),
              v.metadata({ examples: ['/nextState'] }),
            ),
            op: v.pipe(
              v.picklist(['add', 'replace', 'remove', 'test', 'move', 'copy']),
              v.description(
                'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
              ),
              v.metadata({ examples: ['add'] }),
            ),
            path: v.pipe(
              v.string(),
              v.description(
                'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
              ),
              v.metadata({ examples: ['/currentState'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description(
                'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
              ),
              v.metadata({ examples: ['reviewed'] }),
            ),
          }),
        ),
        v.description(
          'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
        ),
      ),
    ),
    v.description(
      'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
    ),
  ),
  response: MetadataSchema,
})

export const postFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: v.object({
    file_id: v.string(),
    scope: v.picklist(['global', 'enterprise']),
    template_key: v.string(),
  }),
  json: v.pipe(
    v.record(
      v.string(),
      v.pipe(
        v.string(),
        v.description(
          'A value for each of the fields that are present on the metadata\ntemplate.\n\nFor the `global.properties` template this can be an a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored on the template.',
        ),
        v.metadata({ examples: ['Aaron Levie'] }),
      ),
    ),
    v.metadata({ examples: [{ name: 'Aaron Levie' }] }),
  ),
  response: MetadataSchema,
})

export const deleteFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: v.object({
    file_id: v.string(),
    scope: v.picklist(['global', 'enterprise']),
    template_key: v.string(),
  }),
})

export const getFilesFileIdTasksHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  response: TasksSchema,
})

export const getFilesFileIdThumbnailExtensionHandler = defineHandler({
  param: v.object({ file_id: v.string(), extension: v.picklist(['png', 'jpg']) }),
  query: v.partial(
    v.object({
      min_height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 32, maximum: 320 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(32),
        v.maxValue(320),
      ),
      min_width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 32, maximum: 320 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(32),
        v.maxValue(320),
      ),
      max_height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 32, maximum: 320 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(32),
        v.maxValue(320),
      ),
      max_width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 32, maximum: 320 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(32),
        v.maxValue(320),
      ),
    }),
  ),
})

export const getFilesFileIdTrashHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: TrashFileSchema,
})

export const deleteFilesFileIdTrashHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
})

export const postFilesFileIdUploadSessionsHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  json: v.object({
    file_name: v.optional(
      v.pipe(
        v.string(),
        v.description('The optional new name of new file'),
        v.metadata({ examples: ['Project.mov'] }),
      ),
    ),
    file_size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The total number of bytes of the file to be uploaded'),
      v.metadata({ examples: [104857600] }),
    ),
  }),
  response: UploadSessionSchema,
})

export const getFilesFileIdVersionsHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.object({
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: FileVersionsSchema,
})

export const postFilesFileIdVersionsCurrentHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The file version ID'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('file_version'),
          v.description('The type to promote'),
          v.metadata({ examples: ['file_version'] }),
        ),
      }),
    ),
    v.description('The file version to promote'),
  ),
  response: FileVersionSchema,
})

export const getFilesFileIdVersionsFileVersionIdHandler = defineHandler({
  param: v.object({ file_id: v.string(), file_version_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: FileVersionSchema,
})

export const putFilesFileIdVersionsFileVersionIdHandler = defineHandler({
  param: v.object({ file_id: v.string(), file_version_id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        trashed_at: v.pipe(
          v.string(),
          v.description('Set this to `null` to clear\nthe date and restore the file.'),
          v.metadata({ examples: ['null'] }),
        ),
      }),
    ),
    v.description('The file version to be\nrestored'),
  ),
  response: FileVersionSchema,
})

export const deleteFilesFileIdVersionsFileVersionIdHandler = defineHandler({
  param: v.object({ file_id: v.string(), file_version_id: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const getFilesFileIdWatermarkHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  response: WatermarkSchema,
})

export const putFilesFileIdWatermarkHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
  json: v.object({
    watermark: v.pipe(
      v.object({
        imprint: v.pipe(
          v.literal('default'),
          v.description('The type of watermark to apply.\n\nCurrently only supports one option.'),
          v.metadata({ examples: ['default'] }),
        ),
      }),
      v.description('The watermark to imprint on the file'),
    ),
  }),
  response: WatermarkSchema,
})

export const deleteFilesFileIdWatermarkHandler = defineHandler({
  param: v.object({ file_id: v.string() }),
})

export const getFolderLocksHandler = defineHandler({
  query: v.object({ folder_id: v.string() }),
  response: FolderLocksSchema,
})

export const postFolderLocksHandler = defineHandler({
  json: v.object({
    folder: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the folder.'),
          v.metadata({ examples: ['1234567890'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The content type the lock is being applied to. Only `folder`\nis supported.',
          ),
          v.metadata({ examples: ['folder'] }),
        ),
      }),
      v.description('The folder to apply the lock to.'),
    ),
    locked_operations: v.optional(
      v.pipe(
        v.object({
          delete: v.pipe(
            v.boolean(),
            v.description('Whether deleting the folder should be locked.'),
            v.metadata({ examples: [true] }),
          ),
          move: v.pipe(
            v.boolean(),
            v.description('Whether moving the folder should be locked.'),
            v.metadata({ examples: [true] }),
          ),
        }),
        v.description(
          'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
        ),
      ),
    ),
  }),
  response: FolderLockSchema,
})

export const deleteFolderLocksFolderLockIdHandler = defineHandler({
  param: v.object({ folder_lock_id: v.string() }),
})

export const postFoldersHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.object({
    folder_upload_email: v.optional(
      v.intersect([
        v.pipe(
          v.partial(
            v.object({
              access: v.pipe(
                v.picklist(['open', 'collaborators']),
                v.description(
                  'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                ),
                v.metadata({ examples: ['open'] }),
              ),
            }),
          ),
          v.description('The Write Folder Upload Email object'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.',
          ),
        ),
      ]),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        'The name for the new folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
      ),
      v.metadata({ examples: ['New Folder'] }),
    ),
    parent: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of parent folder'),
          v.metadata({ examples: ['0'] }),
        ),
      }),
      v.description('The parent folder to create the new folder within.'),
    ),
    sync_state: v.optional(
      v.pipe(
        v.picklist(['synced', 'not_synced', 'partially_synced']),
        v.description(
          "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
        ),
        v.metadata({ examples: ['synced'] }),
      ),
    ),
  }),
  response: FolderSchema,
})

export const getFoldersTrashItemsHandler = defineHandler({
  query: v.object({
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    usemarker: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    marker: v.optional(v.string()),
    direction: v.optional(v.picklist(['ASC', 'DESC'])),
    sort: v.optional(v.picklist(['id', 'name', 'date', 'size'])),
  }),
  response: ItemsSchema,
})

export const getFoldersFolderIdHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'if-none-match': v.string(), boxapi: v.string() })),
  response: FolderSchema,
})

export const putFoldersFolderIdHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'if-match': v.string() })),
  json: v.partial(
    v.object({
      can_non_owners_invite: v.pipe(
        v.boolean(),
        v.description(
          'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
        ),
        v.metadata({ examples: [true] }),
      ),
      can_non_owners_view_collaborators: v.pipe(
        v.boolean(),
        v.description(
          'Restricts collaborators who are not the owner of\nthis folder from viewing other collaborations on\nthis folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.\n\nWhen setting this field to `false`, it is required\nto also set `can_non_owners_invite_collaborators` to\n`false` if it has not already been set.',
        ),
        v.metadata({ examples: [true] }),
      ),
      collections: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The unique identifier for this object'),
                  v.metadata({ examples: ['11446498'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('The type for this object'),
                  v.metadata({ examples: ['file'] }),
                ),
              }),
            ),
            v.description('The bare basic reference for an object'),
          ),
        ),
        v.description(
          'An array of collections to make this folder\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe folder from all collections.\n\n[1]: ../advanced-files-and-folders/#get-collections',
        ),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The optional description of this folder'),
        v.metadata({ examples: ['Legal contracts for the new ACME deal'] }),
      ),
      folder_upload_email: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              access: v.pipe(
                v.picklist(['open', 'collaborators']),
                v.description(
                  'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                ),
                v.metadata({ examples: ['open'] }),
              ),
            }),
          ),
          v.description('The Write Folder Upload Email object'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.\n\nSetting the value to `null` will disable the email address.',
          ),
        ),
      ]),
      is_collaboration_restricted_to_enterprise: v.pipe(
        v.boolean(),
        v.description(
          'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
        ),
        v.metadata({ examples: [true] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The optional new name for this folder.'),
        v.metadata({ examples: ['New Folder'] }),
      ),
      parent: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the new parent folder'),
              v.metadata({ examples: ['0'] }),
            ),
          }),
        ),
        v.description(
          'The parent folder for this folder. Use this to move\nthe folder or to restore it out of the trash.',
        ),
      ),
      shared_link: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              access: v.pipe(
                v.picklist(['open', 'company', 'collaborators']),
                v.description(
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                ),
                v.metadata({ examples: ['open'] }),
              ),
              password: v.pipe(
                v.string(),
                v.description(
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                ),
                v.metadata({ examples: ['do-not-use-this-password'] }),
              ),
              permissions: v.partial(
                v.object({
                  can_download: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
              unshared_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                ),
                v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
              ),
              vanity_name: v.pipe(
                v.string(),
                v.description(
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                ),
                v.metadata({ examples: ['my-shared-link'] }),
              ),
            }),
          ),
          v.description(
            'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
          ),
        ),
        v.pipe(v.any(), v.description('Enables the creation of a shared link for a folder.')),
      ]),
      sync_state: v.pipe(
        v.picklist(['synced', 'not_synced', 'partially_synced']),
        v.description(
          "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
        ),
        v.metadata({ examples: ['synced'] }),
      ),
      tags: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
        v.description(
          "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
        ),
        v.metadata({ examples: [['approved']] }),
      ),
    }),
  ),
  response: FolderSchema,
})

export const postFoldersFolderIdHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('An optional new name for the folder.'),
        v.metadata({ examples: ['Restored Photos'] }),
      ),
      parent: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of parent item'),
                v.metadata({ examples: ['123'] }),
              ),
            }),
          ),
          v.description('The parent for this item'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'Specifies an optional ID of a folder to restore the folder\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the folder to if the original location\nhas been deleted.',
          ),
        ),
      ]),
    }),
  ),
  response: TrashFolderRestoredSchema,
})

export const deleteFoldersFolderIdHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.partial(
    v.object({
      recursive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const putFoldersFolderIdAddSharedLinkHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.object({ fields: v.string() }),
  json: v.partial(
    v.object({
      shared_link: v.pipe(
        v.partial(
          v.object({
            access: v.pipe(
              v.picklist(['open', 'company', 'collaborators']),
              v.description(
                'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
              ),
              v.metadata({ examples: ['open'] }),
            ),
            password: v.pipe(
              v.string(),
              v.description(
                'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
              ),
              v.metadata({ examples: ['do-not-use-this-password'] }),
            ),
            permissions: v.partial(
              v.object({
                can_download: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                can_edit: v.pipe(
                  v.boolean(),
                  v.description(
                    'This value can only be `false` for items\nwith a `type` of `folder`.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                can_preview: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            unshared_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
              ),
              v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
            ),
            vanity_name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(12)),
              v.description(
                'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
              ),
              v.metadata({ examples: ['my-shared-link'] }),
            ),
          }),
        ),
        v.description(
          'The settings for the shared link to create on the folder.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
        ),
      ),
    }),
  ),
  response: FolderSchema,
})

export const getFoldersFolderIdGetSharedLinkHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.object({ fields: v.string() }),
  response: FolderSchema,
})

export const putFoldersFolderIdRemoveSharedLinkHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.object({ fields: v.string() }),
  json: v.partial(
    v.object({
      shared_link: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'By setting this value to `null`, the shared link\nis removed from the folder.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: FolderSchema,
})

export const putFoldersFolderIdUpdateSharedLinkHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.object({ fields: v.string() }),
  json: v.partial(
    v.object({
      shared_link: v.pipe(
        v.partial(
          v.object({
            access: v.pipe(
              v.picklist(['open', 'company', 'collaborators']),
              v.description(
                'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
              ),
              v.metadata({ examples: ['open'] }),
            ),
            password: v.pipe(
              v.string(),
              v.description(
                'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
              ),
              v.metadata({ examples: ['do-not-use-this-password'] }),
            ),
            permissions: v.partial(
              v.object({
                can_download: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                can_edit: v.pipe(
                  v.boolean(),
                  v.description(
                    'This value can only be `false` for items\nwith a `type` of `folder`.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                can_preview: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            unshared_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
              ),
              v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
            ),
            vanity_name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(12)),
              v.description(
                'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
              ),
              v.metadata({ examples: ['my-shared-link'] }),
            ),
          }),
        ),
        v.description('The settings for the shared link to update.'),
      ),
    }),
  ),
  response: FolderSchema,
})

export const getFoldersFolderIdCollaborationsHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: CollaborationsSchema,
})

export const postFoldersFolderIdCopyHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.object({
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'An optional new name for the copied folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
        ),
        v.metadata({ examples: ['New Folder'] }),
      ),
    ),
    parent: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of parent folder'),
          v.metadata({ examples: ['0'] }),
        ),
      }),
      v.description('The destination folder to copy the folder to.'),
    ),
  }),
  response: FolderSchema,
})

export const getFoldersFolderIdItemsHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.object({
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    usemarker: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    marker: v.optional(v.string()),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
    sort: v.optional(v.picklist(['id', 'name', 'date', 'size'])),
    direction: v.optional(v.picklist(['ASC', 'DESC'])),
  }),
  header: v.partial(v.object({ boxapi: v.string() })),
  response: ItemsSchema,
})

export const getFoldersFolderIdMetadataHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  response: MetadatasSchema,
})

export const getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({ param: v.object({ folder_id: v.string() }), response: ClassificationSchema })

export const putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: v.object({ folder_id: v.string() }),
    json: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              op: v.pipe(
                v.literal('replace'),
                v.description('`replace`'),
                v.metadata({ examples: ['replace'] }),
              ),
              path: v.pipe(
                v.literal('/Box__Security__Classification__Key'),
                v.description('`/Box__Security__Classification__Key`'),
                v.metadata({ examples: ['/Box__Security__Classification__Key'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description(
                  'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
                ),
                v.metadata({ examples: ['Sensitive'] }),
              ),
            }),
          ),
          v.description(
            'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
          ),
        ),
      ),
      v.description(
        'A list containing the one change to make, to\nupdate the classification label.',
      ),
    ),
    response: ClassificationSchema,
  })

export const postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: v.object({ folder_id: v.string() }),
    json: v.partial(
      v.object({
        Box__Security__Classification__Key: v.pipe(
          v.string(),
          v.description(
            'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
          ),
          v.metadata({ examples: ['Sensitive'] }),
        ),
      }),
    ),
    response: ClassificationSchema,
  })

export const deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({ param: v.object({ folder_id: v.string() }) })

export const getFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: v.object({
    folder_id: v.string(),
    scope: v.picklist(['global', 'enterprise']),
    template_key: v.string(),
  }),
  response: MetadataSchema,
})

export const putFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: v.object({
    folder_id: v.string(),
    scope: v.picklist(['global', 'enterprise']),
    template_key: v.string(),
  }),
  json: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            from: v.pipe(
              v.string(),
              v.description(
                'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
              ),
              v.metadata({ examples: ['/nextState'] }),
            ),
            op: v.pipe(
              v.picklist(['add', 'replace', 'remove', 'test', 'move', 'copy']),
              v.description(
                'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
              ),
              v.metadata({ examples: ['add'] }),
            ),
            path: v.pipe(
              v.string(),
              v.description(
                'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
              ),
              v.metadata({ examples: ['/currentState'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description(
                'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
              ),
              v.metadata({ examples: ['reviewed'] }),
            ),
          }),
        ),
        v.description(
          'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
        ),
      ),
    ),
    v.description(
      'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
    ),
  ),
  response: MetadataSchema,
})

export const postFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: v.object({
    folder_id: v.string(),
    scope: v.picklist(['global', 'enterprise']),
    template_key: v.string(),
  }),
  json: v.pipe(
    v.record(
      v.string(),
      v.pipe(
        v.string(),
        v.description(
          'A value for each of the fields that are present on the metadata\ntemplate.\n\nFor the `global.properties` template this can be an a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored on the template.',
        ),
        v.metadata({ examples: ['Aaron Levie'] }),
      ),
    ),
    v.metadata({ examples: [{ name: 'Aaron Levie' }] }),
  ),
  response: MetadataSchema,
})

export const deleteFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: v.object({
    folder_id: v.string(),
    scope: v.picklist(['global', 'enterprise']),
    template_key: v.string(),
  }),
})

export const getFoldersFolderIdTrashHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: TrashFolderSchema,
})

export const deleteFoldersFolderIdTrashHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
})

export const getFoldersFolderIdWatermarkHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  response: WatermarkSchema,
})

export const putFoldersFolderIdWatermarkHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
  json: v.object({
    watermark: v.pipe(
      v.object({
        imprint: v.pipe(
          v.literal('default'),
          v.description('The type of watermark to apply.\n\nCurrently only supports one option.'),
          v.metadata({ examples: ['default'] }),
        ),
      }),
      v.description('The watermark to imprint on the folder'),
    ),
  }),
  response: WatermarkSchema,
})

export const deleteFoldersFolderIdWatermarkHandler = defineHandler({
  param: v.object({ folder_id: v.string() }),
})

export const postGroupMembershipsHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.object({
    configurable_permissions: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.boolean(),
            v.description('A key value pair of custom permissions.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        v.description(
          'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
        ),
        v.metadata({ examples: [{ can_run_reports: true }] }),
      ),
    ),
    group: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the group to add the user to'),
          v.metadata({ examples: ['4545523'] }),
        ),
      }),
      v.description('The group to add the user to.'),
    ),
    role: v.optional(
      v.pipe(
        v.picklist(['member', 'admin']),
        v.description('The role of the user in the group.'),
        v.metadata({ examples: ['member'] }),
      ),
    ),
    user: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the user to add to the group'),
          v.metadata({ examples: ['1434325'] }),
        ),
      }),
      v.description('The user to add to the group.'),
    ),
  }),
  response: GroupMembershipSchema,
})

export const getGroupMembershipsGroupMembershipIdHandler = defineHandler({
  param: v.object({ group_membership_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GroupMembershipSchema,
})

export const putGroupMembershipsGroupMembershipIdHandler = defineHandler({
  param: v.object({ group_membership_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      configurable_permissions: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.boolean(),
            v.description('A key value pair of custom permissions.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        v.description(
          'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of "null" for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
        ),
        v.metadata({ examples: [{ can_run_reports: true }] }),
      ),
      role: v.pipe(
        v.picklist(['member', 'admin']),
        v.description('The role of the user in the group.'),
        v.metadata({ examples: ['member'] }),
      ),
    }),
  ),
  response: GroupMembershipSchema,
})

export const deleteGroupMembershipsGroupMembershipIdHandler = defineHandler({
  param: v.object({ group_membership_id: v.string() }),
})

export const getGroupsHandler = defineHandler({
  query: v.object({
    filter_term: v.optional(v.string()),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: GroupsSchema,
})

export const postGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.object({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('A human readable description of the group.'),
        v.metadata({ examples: ['"Customer Support Group - as imported from Active Directory"'] }),
      ),
    ),
    external_sync_identifier: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
        ),
        v.metadata({ examples: ['AD:123456'] }),
      ),
    ),
    invitability_level: v.optional(
      v.pipe(
        v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
        v.description(
          "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
        ),
        v.metadata({ examples: ['admins_only'] }),
      ),
    ),
    member_viewability_level: v.optional(
      v.pipe(
        v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
        v.description(
          "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
        ),
        v.metadata({ examples: ['admins_only'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
      ),
      v.metadata({ examples: ['Customer Support'] }),
    ),
    provenance: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
        ),
        v.metadata({ examples: ['Active Directory'] }),
      ),
    ),
  }),
  response: GroupSchema,
})

export const postGroupsTerminateSessionsHandler = defineHandler({
  json: v.object({
    group_ids: v.pipe(
      v.array(v.string()),
      v.description('A list of group IDs'),
      v.metadata({ examples: [['123456', '456789']] }),
    ),
  }),
  response: SessionTerminationMessageSchema,
})

export const getGroupsGroupIdHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GroupSchema,
})

export const putGroupsGroupIdHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('A human readable description of the group.'),
        v.metadata({ examples: ['"Customer Support Group - as imported from Active Directory"'] }),
      ),
      external_sync_identifier: v.pipe(
        v.string(),
        v.description(
          'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
        ),
        v.metadata({ examples: ['AD:123456'] }),
      ),
      invitability_level: v.pipe(
        v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
        v.description(
          "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
        ),
        v.metadata({ examples: ['admins_only'] }),
      ),
      member_viewability_level: v.pipe(
        v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
        v.description(
          "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin\n* `admins_and_members` - all admins and group members\n* `all_managed_users` - all managed users in the\n  enterprise",
        ),
        v.metadata({ examples: ['admins_only'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the new group to be created. Must be unique within the\nenterprise.',
        ),
        v.metadata({ examples: ['Customer Support'] }),
      ),
      provenance: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
        ),
        v.metadata({ examples: ['Active Directory'] }),
      ),
    }),
  ),
  response: GroupSchema,
})

export const deleteGroupsGroupIdHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
})

export const getGroupsGroupIdCollaborationsHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: CollaborationsSchema,
})

export const getGroupsGroupIdMembershipsHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: GroupMembershipsSchema,
})

export const postInvitesHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.object({
    actionable_by: v.pipe(
      v.pipe(
        v.looseObject({
          login: v.optional(
            v.pipe(
              v.string(),
              v.description('The login of the invited user'),
              v.metadata({ examples: ['john@example.com'] }),
            ),
          ),
        }),
        v.check((input) => ['id'].every((key) => key in input)),
      ),
      v.description('The user to invite'),
    ),
    enterprise: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the enterprise'),
          v.metadata({ examples: ['1232234'] }),
        ),
      }),
      v.description('The enterprise to invite the user to'),
    ),
  }),
  response: InviteSchema,
})

export const getInvitesInviteIdHandler = defineHandler({
  param: v.object({ invite_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: InviteSchema,
})

export const getLegalHoldPoliciesHandler = defineHandler({
  query: v.partial(
    v.object({
      policy_name: v.string(),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  response: LegalHoldPoliciesSchema,
})

export const postLegalHoldPoliciesHandler = defineHandler({
  json: v.object({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('A description for the policy.'),
        v.metadata({ examples: ['A custom policy for the sales team'] }),
      ),
    ),
    filter_ended_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(500),
        ),
        v.description(
          'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
        ),
        v.metadata({ examples: ['2012-12-18T10:53:43-08:00'] }),
      ),
    ),
    filter_started_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(500),
        ),
        v.description(
          'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    is_ongoing: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    policy_name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(254)),
      v.description('The name of the policy.'),
      v.metadata({ examples: ['Sales Policy'] }),
    ),
  }),
  response: LegalHoldPolicySchema,
})

export const getLegalHoldPoliciesLegalHoldPolicyIdHandler = defineHandler({
  param: v.object({ legal_hold_policy_id: v.string() }),
  response: LegalHoldPolicySchema,
})

export const putLegalHoldPoliciesLegalHoldPolicyIdHandler = defineHandler({
  param: v.object({ legal_hold_policy_id: v.string() }),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('A description for the policy.'),
        v.metadata({ examples: ['A custom policy for the sales team'] }),
      ),
      policy_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(254)),
        v.description('The name of the policy.'),
        v.metadata({ examples: ['Sales Policy'] }),
      ),
      release_notes: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('Notes around why the policy was released.'),
        v.metadata({ examples: ['Required for GDPR'] }),
      ),
    }),
  ),
  response: LegalHoldPolicySchema,
})

export const deleteLegalHoldPoliciesLegalHoldPolicyIdHandler = defineHandler({
  param: v.object({ legal_hold_policy_id: v.string() }),
})

export const getLegalHoldPolicyAssignmentsHandler = defineHandler({
  query: v.object({
    policy_id: v.string(),
    assign_to_type: v.optional(v.picklist(['file', 'file_version', 'folder', 'user'])),
    assign_to_id: v.optional(v.string()),
    marker: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: LegalHoldPolicyAssignmentsSchema,
})

export const postLegalHoldPolicyAssignmentsHandler = defineHandler({
  json: v.object({
    assign_to: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of item to assign the policy to'),
          v.metadata({ examples: ['6564564'] }),
        ),
        type: v.pipe(
          v.picklist(['file', 'file_version', 'folder', 'user']),
          v.description('The type of item to assign the policy to'),
          v.metadata({ examples: ['folder'] }),
        ),
      }),
      v.description('The item to assign the policy to'),
    ),
    policy_id: v.pipe(
      v.string(),
      v.description('The ID of the policy to assign.'),
      v.metadata({ examples: ['123244'] }),
    ),
  }),
  response: LegalHoldPolicyAssignmentSchema,
})

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdHandler = defineHandler({
  param: v.object({ legal_hold_policy_assignment_id: v.string() }),
  response: LegalHoldPolicyAssignmentSchema,
})

export const deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdHandler = defineHandler({
  param: v.object({ legal_hold_policy_assignment_id: v.string() }),
})

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldHandler =
  defineHandler({
    param: v.object({ legal_hold_policy_assignment_id: v.string() }),
    query: v.partial(
      v.object({
        marker: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
        fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    response: FileVersionLegalHoldsSchema,
  })

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldHandler =
  defineHandler({
    param: v.object({ legal_hold_policy_assignment_id: v.string() }),
    query: v.partial(
      v.object({
        marker: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
        fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    response: FileVersionLegalHoldsSchema,
  })

export const getMetadataCascadePoliciesHandler = defineHandler({
  query: v.object({
    folder_id: v.string(),
    owner_enterprise_id: v.optional(v.string()),
    marker: v.optional(v.string()),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: MetadataCascadePoliciesSchema,
})

export const postMetadataCascadePoliciesHandler = defineHandler({
  json: v.object({
    folder_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
      ),
      v.metadata({ examples: ['1234567'] }),
    ),
    scope: v.pipe(
      v.picklist(['global', 'enterprise']),
      v.description(
        'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
      ),
      v.metadata({ examples: ['enterprise'] }),
    ),
    templateKey: v.pipe(
      v.string(),
      v.description(
        "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
      ),
      v.metadata({ examples: ['productInfo'] }),
    ),
  }),
  response: MetadataCascadePolicySchema,
})

export const getMetadataCascadePoliciesMetadataCascadePolicyIdHandler = defineHandler({
  param: v.object({ metadata_cascade_policy_id: v.string() }),
  response: MetadataCascadePolicySchema,
})

export const deleteMetadataCascadePoliciesMetadataCascadePolicyIdHandler = defineHandler({
  param: v.object({ metadata_cascade_policy_id: v.string() }),
})

export const postMetadataCascadePoliciesMetadataCascadePolicyIdApplyHandler = defineHandler({
  param: v.object({ metadata_cascade_policy_id: v.string() }),
  json: v.object({
    conflict_resolution: v.pipe(
      v.picklist(['none', 'overwrite']),
      v.description(
        'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
      ),
      v.metadata({ examples: ['none'] }),
    ),
  }),
})

export const postMetadataQueriesExecuteReadHandler = defineHandler({
  json: MetadataQuerySchema,
  response: MetadataQueryResultsSchema,
})

export const getMetadataQueryIndicesHandler = defineHandler({
  query: v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }),
  response: MetadataQueryIndicesSchema,
})

export const getMetadataTemplatesHandler = defineHandler({
  query: v.object({
    metadata_instance_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: MetadataTemplatesSchema,
})

export const getMetadataTemplatesEnterpriseHandler = defineHandler({
  query: v.partial(
    v.object({
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  response: MetadataTemplatesSchema,
})

export const getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaHandler =
  defineHandler({ response: ClassificationTemplateSchema })

export const deleteMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaHandler =
  defineHandler({})

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddHandler =
  defineHandler({
    json: v.pipe(
      v.array(
        v.pipe(
          v.object({
            data: v.pipe(
              v.object({
                classification: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        classificationDefinition: v.pipe(
                          v.string(),
                          v.description('A longer description of the classification.'),
                          v.metadata({
                            examples: ['Sensitive information that must not be shared.'],
                          }),
                        ),
                        colorID: v.pipe(
                          v.number(),
                          v.description(
                            'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                          ),
                          v.metadata({ examples: [4] }),
                        ),
                      }),
                    ),
                    v.description('Additional details for the classification.'),
                  ),
                ),
                key: v.pipe(
                  v.string(),
                  v.description(
                    'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
                  ),
                  v.metadata({ examples: ['Sensitive'] }),
                ),
              }),
              v.description('The details of the classification to add.'),
            ),
            fieldKey: v.pipe(
              v.string(),
              v.description('`Box__Security__Classification__Key`'),
              v.metadata({ examples: ['Box__Security__Classification__Key'] }),
            ),
            op: v.pipe(
              v.string(),
              v.description('`addEnumOption`'),
              v.metadata({ examples: ['addEnumOption'] }),
            ),
          }),
          v.description('A single classification to add to the enterprise.'),
        ),
      ),
      v.description(
        "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
      ),
    ),
    response: ClassificationTemplateSchema,
  })

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaDeleteHandler =
  defineHandler({
    json: v.pipe(
      v.array(
        v.pipe(
          v.object({
            enumOptionKey: v.pipe(
              v.string(),
              v.description('The label of the classification to remove.'),
              v.metadata({ examples: ['Sensitive'] }),
            ),
            fieldKey: v.pipe(
              v.string(),
              v.description('`Box__Security__Classification__Key`'),
              v.metadata({ examples: ['Box__Security__Classification__Key'] }),
            ),
            op: v.pipe(
              v.string(),
              v.description('`removeEnumOption`'),
              v.metadata({ examples: ['removeEnumOption'] }),
            ),
          }),
          v.description('A single classification to remove.'),
        ),
      ),
      v.description('An array that contains one or more classifications to remove.'),
    ),
    response: ClassificationTemplateSchema,
  })

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateHandler =
  defineHandler({
    json: v.pipe(
      v.array(
        v.pipe(
          v.object({
            data: v.pipe(
              v.object({
                classification: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        classificationDefinition: v.pipe(
                          v.string(),
                          v.description('A longer description of the classification.'),
                          v.metadata({
                            examples: ['Sensitive information that must not be shared.'],
                          }),
                        ),
                        colorID: v.pipe(
                          v.number(),
                          v.description(
                            'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                          ),
                          v.metadata({ examples: [4] }),
                        ),
                      }),
                    ),
                    v.description('Additional details for the classification.'),
                  ),
                ),
                key: v.pipe(
                  v.string(),
                  v.description(
                    'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
                  ),
                  v.metadata({ examples: ['Very Sensitive'] }),
                ),
              }),
              v.description('The details of the updated classification.'),
            ),
            enumOptionKey: v.pipe(
              v.string(),
              v.description('The original label of the classification to change.'),
              v.metadata({ examples: ['Sensitive'] }),
            ),
            fieldKey: v.pipe(
              v.string(),
              v.description('`Box__Security__Classification__Key`'),
              v.metadata({ examples: ['Box__Security__Classification__Key'] }),
            ),
            op: v.pipe(
              v.string(),
              v.description('`editEnumOption`'),
              v.metadata({ examples: ['editEnumOption'] }),
            ),
          }),
          v.description('A single classification to update.'),
        ),
      ),
      v.description('An array that contains one or more classifications to update.'),
    ),
    response: ClassificationTemplateSchema,
  })

export const getMetadataTemplatesGlobalHandler = defineHandler({
  query: v.partial(
    v.object({
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  response: MetadataTemplatesSchema,
})

export const postMetadataTemplatesSchemaHandler = defineHandler({
  json: v.object({
    copyInstanceOnItemCopy: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
      ),
      v.metadata({ examples: [true] }),
    ),
    displayName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(4096)),
      v.description('The display name of the template.'),
      v.metadata({ examples: ['Product Info'] }),
    ),
    fields: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              description: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(4096)),
                  v.description('A description of the field. This is not shown to the user.'),
                  v.metadata({ examples: ['The category'] }),
                ),
              ),
              displayName: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(4096)),
                v.description(
                  'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                ),
                v.metadata({ examples: ['Category'] }),
              ),
              hidden: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              ),
              key: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(256)),
                v.description(
                  'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                ),
                v.metadata({ examples: ['category'] }),
              ),
              options: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        key: v.pipe(
                          v.string(),
                          v.description(
                            'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                          ),
                          v.metadata({ examples: ['Category 1'] }),
                        ),
                      }),
                      v.description(
                        'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                      ),
                    ),
                  ),
                  v.description(
                    'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                  ),
                ),
              ),
              type: v.pipe(
                v.picklist(['string', 'float', 'date', 'enum', 'multiSelect']),
                v.description(
                  'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
                ),
                v.metadata({ examples: ['string'] }),
              ),
            }),
            v.description(
              'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
            ),
          ),
        ),
        v.description(
          'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
        ),
      ),
    ),
    hidden: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
      ),
      v.metadata({ examples: [true] }),
    ),
    scope: v.pipe(
      v.string(),
      v.description(
        "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
      ),
      v.metadata({ examples: ['enterprise'] }),
    ),
    templateKey: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/), v.maxCodePoints(64)),
        v.description(
          'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
        ),
        v.metadata({ examples: ['productInfo'] }),
      ),
    ),
  }),
  response: MetadataTemplateSchema,
})

export const postMetadataTemplatesSchemaClassificationsHandler = defineHandler({
  json: v.object({
    copyInstanceOnItemCopy: v.optional(
      v.pipe(v.boolean(), v.description('`false`'), v.metadata({ examples: [false] })),
    ),
    displayName: v.pipe(
      v.literal('Classification'),
      v.description('`Classification`'),
      v.metadata({ examples: ['Classification'] }),
    ),
    fields: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                displayName: v.pipe(
                  v.literal('Classification'),
                  v.description('`Classification`'),
                  v.metadata({ examples: ['Classification'] }),
                ),
                hidden: v.pipe(
                  v.boolean(),
                  v.description('`false`'),
                  v.metadata({ examples: [false] }),
                ),
                key: v.pipe(
                  v.literal('Box__Security__Classification__Key'),
                  v.description('`Box__Security__Classification__Key`'),
                  v.metadata({ examples: ['Box__Security__Classification__Key'] }),
                ),
                options: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          key: v.pipe(
                            v.string(),
                            v.description(
                              'The display name and key this classification. This\nwill be show in the Box UI.',
                            ),
                            v.metadata({ examples: ['Sensitive'] }),
                          ),
                          staticConfig: v.pipe(
                            v.partial(
                              v.object({
                                classification: v.pipe(
                                  v.partial(
                                    v.object({
                                      classificationDefinition: v.pipe(
                                        v.string(),
                                        v.description(
                                          'A longer description of the classification.',
                                        ),
                                        v.metadata({ examples: ['Sensitive information'] }),
                                      ),
                                      colorID: v.pipe(
                                        v.number(),
                                        v.description(
                                          'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                                        ),
                                        v.metadata({ examples: [4] }),
                                      ),
                                    }),
                                  ),
                                  v.description('Additional information about the classification.'),
                                ),
                              }),
                            ),
                            v.description('Additional information about the classification.'),
                          ),
                        }),
                      ),
                      v.description('An individual classification.'),
                    ),
                  ),
                  v.description(
                    'The actual list of classifications that are present on\nthis template.',
                  ),
                ),
                type: v.pipe(
                  v.literal('enum'),
                  v.description('`enum`'),
                  v.metadata({ examples: ['enum'] }),
                ),
              }),
            ),
            v.description('The `enum` field which holds all the valid classification\nvalues.'),
          ),
        ),
        v.description(
          'The classification template holds one field, which holds\nall the valid classification values.',
        ),
      ),
    ),
    hidden: v.optional(
      v.pipe(v.boolean(), v.description('`false`'), v.metadata({ examples: [false] })),
    ),
    scope: v.pipe(
      v.literal('enterprise'),
      v.description(
        'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
      ),
      v.metadata({ examples: ['enterprise'] }),
    ),
    templateKey: v.optional(
      v.pipe(
        v.literal('securityClassification-6VMVochwUWo'),
        v.description('`securityClassification-6VMVochwUWo`'),
        v.metadata({ examples: ['securityClassification-6VMVochwUWo'] }),
      ),
    ),
  }),
  response: ClassificationTemplateSchema,
})

export const getMetadataTemplatesScopeTemplateKeySchemaHandler = defineHandler({
  param: v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }),
  response: MetadataTemplateSchema,
})

export const putMetadataTemplatesScopeTemplateKeySchemaHandler = defineHandler({
  param: v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }),
  json: v.pipe(
    v.array(
      v.pipe(
        v.object({
          data: v.optional(
            v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.string(),
                  v.description('The value of a custom data entry.'),
                  v.metadata({ examples: ['Aaron Levie'] }),
                ),
              ),
              v.description(
                'The data for the operation. This will vary depending on the\noperation being performed.',
              ),
              v.metadata({ examples: [{ name: 'Aaron Levie' }] }),
            ),
          ),
          enumOptionKey: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
              ),
              v.metadata({ examples: ['option1'] }),
            ),
          ),
          enumOptionKeys: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
              ),
              v.metadata({ examples: [['option1', 'option2', 'option3']] }),
            ),
          ),
          fieldKey: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'For operations that affect a single field this defines the key of\nthe field that is affected.',
              ),
              v.metadata({ examples: ['category'] }),
            ),
          ),
          fieldKeys: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
              ),
              v.metadata({ examples: [['category', 'name']] }),
            ),
          ),
          multiSelectOptionKey: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
              ),
              v.metadata({ examples: ['option1'] }),
            ),
          ),
          multiSelectOptionKeys: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
              ),
              v.metadata({ examples: [['option1', 'option2', 'option3']] }),
            ),
          ),
          op: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
            ),
            v.metadata({ examples: ['addEnumOption'] }),
          ),
        }),
        v.description(
          'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
        ),
      ),
    ),
    v.description(
      'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
    ),
  ),
  response: MetadataTemplateSchema,
})

export const deleteMetadataTemplatesScopeTemplateKeySchemaHandler = defineHandler({
  param: v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }),
})

export const getMetadataTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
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
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
      marker: v.string(),
    }),
  ),
  response: RecentItemsSchema,
})

export const getRetentionPoliciesHandler = defineHandler({
  query: v.partial(
    v.object({
      policy_name: v.string(),
      policy_type: v.picklist(['finite', 'indefinite']),
      created_by_user_id: v.string(),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
      marker: v.string(),
    }),
  ),
  response: RetentionPoliciesSchema,
})

export const postRetentionPoliciesHandler = defineHandler({
  json: v.object({
    are_owners_notified: v.optional(
      v.pipe(
        v.union([v.literal(true), v.literal(false)]),
        v.description(
          'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    can_owner_extend_retention: v.optional(
      v.pipe(
        v.union([v.literal(true), v.literal(false)]),
        v.description('Whether the owner of a file will be allowed to\nextend the retention.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    custom_notification_recipients: v.optional(
      v.pipe(
        v.array(UserMiniSchema),
        v.description(
          'A list of users notified when\nthe retention policy duration is about to end.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The additional text description of the retention policy.'),
        v.metadata({ examples: ['Policy to retain all reports for at least one month'] }),
      ),
    ),
    disposition_action: v.pipe(
      v.picklist(['permanently_delete', 'remove_retention']),
      v.description(
        'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
      ),
      v.metadata({ examples: ['permanently_delete'] }),
    ),
    policy_name: v.pipe(
      v.string(),
      v.description('The name for the retention policy'),
      v.metadata({ examples: ['Some Policy Name'] }),
    ),
    policy_type: v.pipe(
      v.picklist(['finite', 'indefinite']),
      v.description(
        'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
      ),
      v.metadata({ examples: ['finite'] }),
    ),
    retention_length: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
        ),
        v.metadata({ examples: ['365'] }),
      ),
    ),
    retention_type: v.optional(
      v.pipe(
        v.picklist(['modifiable', 'non-modifiable']),
        v.description(
          'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
        ),
        v.metadata({ examples: ['modifiable'] }),
      ),
    ),
  }),
  response: RetentionPolicySchema,
})

export const getRetentionPoliciesRetentionPolicyIdHandler = defineHandler({
  param: v.object({ retention_policy_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: RetentionPolicySchema,
})

export const putRetentionPoliciesRetentionPolicyIdHandler = defineHandler({
  param: v.object({ retention_policy_id: v.string() }),
  json: v.partial(
    v.object({
      are_owners_notified: v.pipe(
        v.union([v.literal(true), v.literal(false)]),
        v.description(
          'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
        ),
        v.metadata({ examples: [false] }),
      ),
      can_owner_extend_retention: v.pipe(
        v.boolean(),
        v.description(
          'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
        ),
        v.metadata({ examples: [false] }),
      ),
      custom_notification_recipients: v.pipe(
        v.array(UserMiniSchema),
        v.description('A list of users notified when the retention duration is about to end.'),
      ),
      description: v.pipe(
        v.string(),
        v.description('The additional text description of the retention policy.'),
        v.metadata({ examples: ['Policy to retain all reports for at least one month'] }),
      ),
      disposition_action: v.pipe(
        v.picklist(['permanently_delete', 'remove_retention']),
        v.description(
          'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
        ),
        v.metadata({ examples: ['permanently_delete'] }),
      ),
      policy_name: v.pipe(
        v.string(),
        v.description('The name for the retention policy'),
        v.metadata({ examples: ['Some Policy Name'] }),
      ),
      retention_length: v.pipe(
        v.string(),
        v.description(
          'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
        ),
        v.metadata({ examples: ['365'] }),
      ),
      retention_type: v.pipe(
        v.string(),
        v.description(
          'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
        ),
        v.metadata({ examples: ['non-modifiable'] }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
        ),
        v.metadata({ examples: ['retired'] }),
      ),
    }),
  ),
  response: RetentionPolicySchema,
})

export const deleteRetentionPoliciesRetentionPolicyIdHandler = defineHandler({
  param: v.object({ retention_policy_id: v.string() }),
})

export const getRetentionPoliciesRetentionPolicyIdAssignmentsHandler = defineHandler({
  param: v.object({ retention_policy_id: v.string() }),
  query: v.partial(
    v.object({
      type: v.picklist(['folder', 'enterprise', 'metadata_template']),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  response: RetentionPolicyAssignmentsSchema,
})

export const postRetentionPolicyAssignmentsHandler = defineHandler({
  json: v.object({
    assign_to: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
          ),
          v.metadata({ examples: ['6564564'] }),
        ),
        type: v.pipe(
          v.picklist(['enterprise', 'folder', 'metadata_template']),
          v.description('The type of item to assign the policy to.'),
          v.metadata({ examples: ['metadata_template'] }),
        ),
      }),
      v.description('The item to assign the policy to'),
    ),
    filter_fields: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              field: v.pipe(
                v.string(),
                v.description('The metadata attribute key id.'),
                v.metadata({ examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description(
                  'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                ),
                v.metadata({ examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'] }),
              ),
            }),
          ),
        ),
        v.description(
          'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
        ),
      ),
    ),
    policy_id: v.pipe(
      v.string(),
      v.description('The ID of the retention policy to assign'),
      v.metadata({ examples: ['173463'] }),
    ),
    start_date_field: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
        ),
        v.metadata({ examples: ['upload_date'] }),
      ),
    ),
  }),
  response: RetentionPolicyAssignmentSchema,
})

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdHandler = defineHandler({
  param: v.object({ retention_policy_assignment_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: RetentionPolicyAssignmentSchema,
})

export const deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdHandler = defineHandler({
  param: v.object({ retention_policy_assignment_id: v.string() }),
})

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionHandler =
  defineHandler({
    param: v.object({ retention_policy_assignment_id: v.string() }),
    query: v.partial(
      v.object({
        marker: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      }),
    ),
    response: FilesUnderRetentionSchema,
  })

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionHandler =
  defineHandler({
    param: v.object({ retention_policy_assignment_id: v.string() }),
    query: v.partial(
      v.object({
        marker: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      }),
    ),
    response: FilesUnderRetentionSchema,
  })

export const getSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    scope: v.optional(v.picklist(['user_content', 'enterprise_content']), 'user_content'),
    file_extensions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    created_at_range: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    updated_at_range: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    size_range: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    ),
    owner_user_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    recent_updater_user_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ancestor_folder_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    content_types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['name', 'description', 'file_content', 'comments', 'tag'])),
      ),
    ),
    type: v.optional(v.picklist(['file', 'folder', 'web_link'])),
    trash_content: v.optional(v.picklist(['non_trashed_only', 'trashed_only']), 'non_trashed_only'),
    mdfilters: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  filters: v.intersect([
                    v.union([
                      MetadataFieldFilterStringSchema,
                      v.pipe(
                        v.record(
                          v.string(),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            v.description(
                              'A mapping between a metadata `float` field key and\nthe value to match search results on.',
                            ),
                            v.metadata({ examples: [10000] }),
                          ),
                        ),
                        v.description(
                          'Specifies which `float` field on the template to filter the search\nresults by.',
                        ),
                        v.metadata({ examples: [{ contractValue: 10000 }] }),
                      ),
                      v.pipe(
                        v.record(
                          v.string(),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            v.description(
                              'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                            ),
                            v.metadata({ examples: [['online', 'enterprise']] }),
                          ),
                        ),
                        v.description(
                          'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                        ),
                        v.metadata({ examples: [{ category: ['online', 'enterprise'] }] }),
                      ),
                      v.pipe(
                        v.record(
                          v.string(),
                          v.pipe(
                            v.partial(
                              v.object({
                                gt: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
                                  ),
                                  v.metadata({ examples: [100000] }),
                                ),
                                lt: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
                                  ),
                                  v.metadata({ examples: [200000] }),
                                ),
                              }),
                            ),
                            v.description(
                              'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                            ),
                            v.metadata({ examples: [{ gt: 100000, lt: 200000 }] }),
                          ),
                        ),
                        v.description(
                          'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                        ),
                        v.metadata({ examples: [{ contractValue: { gt: 100000, lt: 200000 } }] }),
                      ),
                      MetadataFieldFilterDateRangeSchema,
                    ]),
                    v.pipe(
                      v.any(),
                      v.description(
                        'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
                      ),
                    ),
                    v.pipe(
                      v.any(),
                      v.metadata({ examples: [{ category: 'online', contractValue: 1000000 }] }),
                    ),
                  ]),
                  scope: v.pipe(
                    v.picklist(['global', 'enterprise', 'enterprise_{enterprise_id}']),
                    v.description(
                      'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
                    ),
                    v.metadata({ examples: ['enterprise'] }),
                  ),
                  templateKey: v.pipe(
                    v.string(),
                    v.description(
                      "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
                    ),
                    v.metadata({ examples: ['contract'] }),
                  ),
                }),
              ),
              v.description('A metadata template to filter the search results by.'),
            ),
          ),
          v.length(1),
        ),
        v.description(
          'A list of metadata templates to filter the search results by.\n\nRequired unless `query` parameter is defined.',
        ),
      ),
    ),
    sort: v.optional(v.picklist(['modified_at', 'relevance']), 'relevance'),
    direction: v.optional(v.picklist(['DESC', 'ASC']), 'DESC'),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(200n),
      ),
      '30',
    ),
    include_recent_shared_links: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: v.union([SearchResultsSchema, SearchResultsWithSharedLinksSchema]),
})

export const getSharedItemsHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.object({ 'if-none-match': v.optional(v.string()), boxapi: v.string() }),
  response: FileSchema,
})

export const getSharedItemsFoldersHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.object({ 'if-none-match': v.optional(v.string()), boxapi: v.string() }),
  response: FolderSchema,
})

export const getSharedItemsWebLinksHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.object({ 'if-none-match': v.optional(v.string()), boxapi: v.string() }),
  response: WebLinkSchema,
})

export const getShieldInformationBarrierReportsHandler = defineHandler({
  query: v.object({
    shield_information_barrier_id: v.string(),
    marker: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      entries: v.pipe(
        v.array(ShieldInformationBarrierReportSchema),
        v.description('A list of shield barrier reports.'),
      ),
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
        v.metadata({ examples: [1000] }),
      ),
      next_marker: v.pipe(
        v.string(),
        v.description('The marker for the start of the next page of results.'),
        v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
      ),
    }),
  ),
})

export const postShieldInformationBarrierReportsHandler = defineHandler({
  json: ShieldInformationBarrierReferenceSchema,
  response: ShieldInformationBarrierReportSchema,
})

export const getShieldInformationBarrierReportsShieldInformationBarrierReportIdHandler =
  defineHandler({
    param: v.object({ shield_information_barrier_report_id: v.string() }),
    response: ShieldInformationBarrierReportSchema,
  })

export const getShieldInformationBarrierSegmentMembersHandler = defineHandler({
  query: v.object({
    shield_information_barrier_segment_id: v.string(),
    marker: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      entries: v.array(ShieldInformationBarrierSegmentMemberSchema),
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that value\nexceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
        v.metadata({ examples: [1000] }),
      ),
      next_marker: v.pipe(
        v.string(),
        v.description('The marker for the start of the next page of results.'),
        v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
      ),
    }),
  ),
})

export const postShieldInformationBarrierSegmentMembersHandler = defineHandler({
  json: v.object({
    shield_information_barrier: v.optional(ShieldInformationBarrierBaseSchema),
    shield_information_barrier_segment: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'The ID reference of the\nrequesting shield information barrier segment.',
            ),
            v.metadata({ examples: ['432554'] }),
          ),
          type: v.pipe(
            v.literal('shield_information_barrier_segment'),
            v.description('The type of the shield barrier segment for this member.'),
            v.metadata({ examples: ['shield_information_barrier_segment'] }),
          ),
        }),
      ),
      v.description('The `type` and `id` of the\nrequested shield information barrier segment.'),
    ),
    type: v.optional(
      v.pipe(
        v.literal('shield_information_barrier_segment_member'),
        v.description('-| A type of the shield barrier segment member.'),
        v.metadata({ examples: ['shield_information_barrier_segment_member'] }),
      ),
    ),
    user: v.intersect([
      UserBaseSchema,
      v.pipe(
        v.any(),
        v.description(
          'The `type` and `id` of the requested shield information barrier segment Member.',
        ),
      ),
    ]),
  }),
  response: ShieldInformationBarrierSegmentMemberSchema,
})

export const getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdHandler =
  defineHandler({
    param: v.object({ shield_information_barrier_segment_member_id: v.string() }),
    response: ShieldInformationBarrierSegmentMemberSchema,
  })

export const deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdHandler =
  defineHandler({ param: v.object({ shield_information_barrier_segment_member_id: v.string() }) })

export const getShieldInformationBarrierSegmentRestrictionsHandler = defineHandler({
  query: v.object({
    shield_information_barrier_segment_id: v.string(),
    marker: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      entries: v.array(ShieldInformationBarrierSegmentRestrictionSchema),
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
        v.metadata({ examples: [1000] }),
      ),
      next_marker: v.pipe(
        v.string(),
        v.description('The marker for the start of the next page of results.'),
        v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
      ),
    }),
  ),
})

export const postShieldInformationBarrierSegmentRestrictionsHandler = defineHandler({
  json: v.object({
    restricted_segment: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'The ID reference of the restricted\nshield information barrier segment.',
            ),
            v.metadata({ examples: ['1910967'] }),
          ),
          type: v.pipe(
            v.literal('shield_information_barrier_segment'),
            v.description('The type of the restricted shield\ninformation barrier segment.'),
            v.metadata({ examples: ['shield_information_barrier_segment'] }),
          ),
        }),
      ),
      v.description('The `type` and `id` of the restricted\nshield information barrier segment.'),
    ),
    shield_information_barrier: v.optional(ShieldInformationBarrierBaseSchema),
    shield_information_barrier_segment: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'The ID reference of the requesting\nshield information barrier segment.',
            ),
            v.metadata({ examples: ['1910967'] }),
          ),
          type: v.pipe(
            v.literal('shield_information_barrier_segment'),
            v.description('The type of the shield barrier segment for this member.'),
            v.metadata({ examples: ['shield_information_barrier_segment'] }),
          ),
        }),
      ),
      v.description('The `type` and `id` of the requested\nshield information barrier segment.'),
    ),
    type: v.pipe(
      v.literal('shield_information_barrier_segment_restriction'),
      v.description('The type of the shield barrier segment\nrestriction for this member.'),
      v.metadata({ examples: ['shield_information_barrier_segment_restriction'] }),
    ),
  }),
  response: ShieldInformationBarrierSegmentRestrictionSchema,
})

export const getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdHandler =
  defineHandler({
    param: v.object({ shield_information_barrier_segment_restriction_id: v.string() }),
    response: ShieldInformationBarrierSegmentRestrictionSchema,
  })

export const deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdHandler =
  defineHandler({
    param: v.object({ shield_information_barrier_segment_restriction_id: v.string() }),
  })

export const getShieldInformationBarrierSegmentsHandler = defineHandler({
  query: v.object({
    shield_information_barrier_id: v.string(),
    marker: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      entries: v.array(ShieldInformationBarrierSegmentSchema),
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
        v.metadata({ examples: [1000] }),
      ),
      next_marker: v.pipe(
        v.string(),
        v.description('The marker for the start of the next page of results.'),
        v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
      ),
    }),
  ),
})

export const postShieldInformationBarrierSegmentsHandler = defineHandler({
  json: v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of the shield information barrier segment'),
        v.metadata({
          examples: [
            "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
          ],
        }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the shield information barrier segment'),
      v.metadata({ examples: ['Investment Banking'] }),
    ),
    shield_information_barrier: ShieldInformationBarrierBaseSchema,
  }),
  response: ShieldInformationBarrierSegmentSchema,
})

export const getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler =
  defineHandler({
    param: v.object({ shield_information_barrier_segment_id: v.string() }),
    response: ShieldInformationBarrierSegmentSchema,
  })

export const putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler =
  defineHandler({
    param: v.object({ shield_information_barrier_segment_id: v.string() }),
    json: v.pipe(
      v.partial(
        v.object({
          description: v.pipe(
            v.nullable(v.string()),
            v.description('The updated description for\nthe shield information barrier segment.'),
            v.metadata({
              examples: [
                "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.regex(/\S+/)),
            v.description('The updated name for the shield information barrier segment.'),
            v.metadata({ examples: ['Investment Banking'] }),
          ),
        }),
      ),
      v.description(
        "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
      ),
    ),
    response: ShieldInformationBarrierSegmentSchema,
  })

export const deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler =
  defineHandler({ param: v.object({ shield_information_barrier_segment_id: v.string() }) })

export const getShieldInformationBarriersHandler = defineHandler({
  query: v.partial(
    v.object({
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      entries: v.array(ShieldInformationBarrierSchema),
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
        v.metadata({ examples: [1000] }),
      ),
      next_marker: v.pipe(
        v.string(),
        v.description('The marker for the start of the next page of results.'),
        v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
      ),
    }),
  ),
})

export const postShieldInformationBarriersHandler = defineHandler({
  json: ShieldInformationBarrierSchema,
  response: ShieldInformationBarrierSchema,
})

export const postShieldInformationBarriersChangeStatusHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the shield information barrier.'),
      v.metadata({ examples: ['1910967'] }),
    ),
    status: v.pipe(
      v.picklist(['pending', 'disabled']),
      v.description('The desired status for the shield information barrier.'),
      v.metadata({ examples: ['pending'] }),
    ),
  }),
  response: ShieldInformationBarrierSchema,
})

export const getShieldInformationBarriersShieldInformationBarrierIdHandler = defineHandler({
  param: v.object({ shield_information_barrier_id: v.string() }),
  response: ShieldInformationBarrierSchema,
})

export const getSignRequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  response: SignRequestsSchema,
})

export const postSignRequestsHandler = defineHandler({
  json: SignRequestCreateRequestSchema,
  response: SignRequestSchema,
})

export const getSignRequestsSignRequestIdHandler = defineHandler({
  param: v.object({ sign_request_id: v.string() }),
  response: SignRequestSchema,
})

export const postSignRequestsSignRequestIdCancelHandler = defineHandler({
  param: v.object({ sign_request_id: v.string() }),
  response: SignRequestSchema,
})

export const postSignRequestsSignRequestIdResendHandler = defineHandler({
  param: v.object({ sign_request_id: v.string() }),
})

export const putSkillInvocationsSkillIdHandler = defineHandler({
  param: v.object({ skill_id: v.string() }),
  json: v.object({
    file: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the file'),
            v.metadata({ examples: ['3243244'] }),
          ),
          type: v.pipe(
            v.literal('file'),
            v.description('`file`'),
            v.metadata({ examples: ['file'] }),
          ),
        }),
      ),
      v.description('The file to assign the cards to.'),
    ),
    file_version: v.optional(
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the file version'),
              v.metadata({ examples: ['731381601045'] }),
            ),
            type: v.pipe(
              v.literal('file_version'),
              v.description('`file_version`'),
              v.metadata({ examples: ['file_version'] }),
            ),
          }),
        ),
        v.description('The optional file version to assign the cards to.'),
      ),
    ),
    metadata: v.pipe(
      v.partial(
        v.object({
          cards: v.pipe(
            v.array(
              v.union([
                SkillCardSchema,
                KeywordSkillCardSchema,
                TimelineSkillCardSchema,
                TranscriptSkillCardSchema,
                StatusSkillCardSchema,
              ]),
            ),
            v.description('A list of Box Skill cards to apply to this file.'),
          ),
        }),
      ),
      v.description(
        'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
      ),
    ),
    status: v.pipe(
      v.picklist(['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure']),
      v.description(
        'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
      ),
      v.metadata({ examples: ['success'] }),
    ),
    usage: v.optional(
      v.pipe(
        v.partial(
          v.object({
            unit: v.pipe(v.string(), v.description('`file`'), v.metadata({ examples: ['file'] })),
            value: v.pipe(v.number(), v.description('`1`'), v.metadata({ examples: [1] })),
          }),
        ),
        v.description(
          'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
        ),
      ),
    ),
  }),
})

export const getStoragePoliciesHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  response: StoragePoliciesSchema,
})

export const getStoragePoliciesStoragePolicyIdHandler = defineHandler({
  param: v.object({ storage_policy_id: v.string() }),
  response: StoragePolicySchema,
})

export const getStoragePolicyAssignmentsHandler = defineHandler({
  query: v.object({
    marker: v.optional(v.string()),
    resolved_for_type: v.picklist(['user', 'enterprise']),
    resolved_for_id: v.string(),
  }),
  response: StoragePolicyAssignmentsSchema,
})

export const postStoragePolicyAssignmentsHandler = defineHandler({
  json: v.object({
    assigned_to: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the user or enterprise'),
          v.metadata({ examples: ['9987987'] }),
        ),
        type: v.pipe(
          v.picklist(['user', 'enterprise']),
          v.description('The type to assign the policy to.'),
          v.metadata({ examples: ['user'] }),
        ),
      }),
      v.description('The user or enterprise to assign the storage\npolicy to.'),
    ),
    storage_policy: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the storage policy to assign.'),
          v.metadata({ examples: ['1434325'] }),
        ),
        type: v.pipe(
          v.literal('storage_policy'),
          v.description('The type to assign.'),
          v.metadata({ examples: ['storage_policy'] }),
        ),
      }),
      v.description('The storage policy to assign to the user or\nenterprise'),
    ),
  }),
  response: StoragePolicyAssignmentSchema,
})

export const getStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler = defineHandler({
  param: v.object({ storage_policy_assignment_id: v.string() }),
  response: StoragePolicyAssignmentSchema,
})

export const putStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler = defineHandler({
  param: v.object({ storage_policy_assignment_id: v.string() }),
  json: v.object({
    storage_policy: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the storage policy to assign.'),
          v.metadata({ examples: ['1434325'] }),
        ),
        type: v.pipe(
          v.literal('storage_policy'),
          v.description('The type to assign.'),
          v.metadata({ examples: ['storage_policy'] }),
        ),
      }),
      v.description('The storage policy to assign to the user or\nenterprise'),
    ),
  }),
  response: StoragePolicyAssignmentSchema,
})

export const deleteStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler = defineHandler({
  param: v.object({ storage_policy_assignment_id: v.string() }),
})

export const postTaskAssignmentsHandler = defineHandler({
  json: v.object({
    assign_to: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
            ),
            v.metadata({ examples: ['3242343'] }),
          ),
          login: v.pipe(
            v.string(),
            v.description(
              'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
            ),
            v.metadata({ examples: ['john@example.com'] }),
          ),
        }),
      ),
      v.description('The user to assign the task to.'),
    ),
    task: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the task'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('task'),
          v.description('The type of the item to assign.'),
          v.metadata({ examples: ['task'] }),
        ),
      }),
      v.description('The task to assign to a user.'),
    ),
  }),
  response: TaskAssignmentSchema,
})

export const getTaskAssignmentsTaskAssignmentIdHandler = defineHandler({
  param: v.object({ task_assignment_id: v.string() }),
  response: TaskAssignmentSchema,
})

export const putTaskAssignmentsTaskAssignmentIdHandler = defineHandler({
  param: v.object({ task_assignment_id: v.string() }),
  json: v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('An optional message by the assignee that can be added to the task.'),
        v.metadata({ examples: ['Looks good to me'] }),
      ),
      resolution_state: v.pipe(
        v.picklist(['completed', 'incomplete', 'approved', 'rejected']),
        v.description(
          'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
        ),
        v.metadata({ examples: ['completed'] }),
      ),
    }),
  ),
  response: TaskAssignmentSchema,
})

export const deleteTaskAssignmentsTaskAssignmentIdHandler = defineHandler({
  param: v.object({ task_assignment_id: v.string() }),
})

export const postTasksHandler = defineHandler({
  json: v.object({
    action: v.pipe(
      v.optional(v.picklist(['review', 'complete']), 'review'),
      v.description(
        'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected\n* `complete` defines a general task which can be completed',
      ),
      v.metadata({ examples: ['review'] }),
    ),
    completion_rule: v.pipe(
      v.optional(v.picklist(['all_assignees', 'any_assignee']), 'all_assignees'),
      v.description(
        'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
      ),
      v.metadata({ examples: ['all_assignees'] }),
    ),
    due_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Defines when the task is due. Defaults to `null` if not\nprovided.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    ),
    item: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the file'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('file'),
          v.description('`file`'),
          v.metadata({ examples: ['file'] }),
        ),
      }),
      v.description('The file to attach the task to.'),
    ),
    message: v.pipe(
      v.optional(v.string(), ''),
      v.description('An optional message to include with the task.'),
      v.metadata({ examples: ['Please review'] }),
    ),
  }),
  response: TaskSchema,
})

export const getTasksTaskIdHandler = defineHandler({
  param: v.object({ task_id: v.string() }),
  response: TaskSchema,
})

export const putTasksTaskIdHandler = defineHandler({
  param: v.object({ task_id: v.string() }),
  json: v.partial(
    v.object({
      action: v.pipe(
        v.picklist(['review', 'complete']),
        v.description(
          'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected\n* `complete` defines a general task which can be completed',
        ),
        v.metadata({ examples: ['review'] }),
      ),
      completion_rule: v.pipe(
        v.picklist(['all_assignees', 'any_assignee']),
        v.description(
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
        ),
        v.metadata({ examples: ['all_assignees'] }),
      ),
      due_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the task is due at.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('The message included with the task.'),
        v.metadata({ examples: ['Please review'] }),
      ),
    }),
  ),
  response: TaskSchema,
})

export const deleteTasksTaskIdHandler = defineHandler({ param: v.object({ task_id: v.string() }) })

export const getTasksTaskIdAssignmentsHandler = defineHandler({
  param: v.object({ task_id: v.string() }),
  response: TaskAssignmentsSchema,
})

export const getTermsOfServiceUserStatusesHandler = defineHandler({
  query: v.object({ tos_id: v.string(), user_id: v.optional(v.string()) }),
  response: TermsOfServiceUserStatusesSchema,
})

export const postTermsOfServiceUserStatusesHandler = defineHandler({
  json: v.object({
    is_accepted: v.pipe(
      v.boolean(),
      v.description('Whether the user has accepted the terms.'),
      v.metadata({ examples: [true] }),
    ),
    tos: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of terms of service'),
          v.metadata({ examples: ['1232132'] }),
        ),
        type: v.pipe(
          v.literal('terms_of_service'),
          v.description('The type of object.'),
          v.metadata({ examples: ['terms_of_service'] }),
        ),
      }),
      v.description('The terms of service to set the status for.'),
    ),
    user: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of user'),
          v.metadata({ examples: ['3423423'] }),
        ),
        type: v.pipe(
          v.literal('user'),
          v.description('The type of object.'),
          v.metadata({ examples: ['user'] }),
        ),
      }),
      v.description('The user to set the status for.'),
    ),
  }),
  response: TermsOfServiceUserStatusSchema,
})

export const putTermsOfServiceUserStatusesTermsOfServiceUserStatusIdHandler = defineHandler({
  param: v.object({ terms_of_service_user_status_id: v.string() }),
  json: v.object({
    is_accepted: v.pipe(
      v.boolean(),
      v.description('Whether the user has accepted the terms.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: TermsOfServiceUserStatusSchema,
})

export const getTermsOfServicesHandler = defineHandler({
  query: v.partial(v.object({ tos_type: v.picklist(['external', 'managed']) })),
  response: TermsOfServicesSchema,
})

export const postTermsOfServicesHandler = defineHandler({
  json: v.object({
    status: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Whether this terms of service is active.'),
      v.metadata({ examples: ['enabled'] }),
    ),
    text: v.pipe(
      v.string(),
      v.description(
        'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
      ),
      v.metadata({ examples: ['By collaborating on this file you are accepting...'] }),
    ),
    tos_type: v.optional(
      v.pipe(
        v.picklist(['external', 'managed']),
        v.description('The type of user to set the terms of\nservice for.'),
        v.metadata({ examples: ['managed'] }),
      ),
    ),
  }),
  response: TaskSchema,
})

export const getTermsOfServicesTermsOfServiceIdHandler = defineHandler({
  param: v.object({ terms_of_service_id: v.string() }),
  response: TermsOfServiceSchema,
})

export const putTermsOfServicesTermsOfServiceIdHandler = defineHandler({
  param: v.object({ terms_of_service_id: v.string() }),
  json: v.object({
    status: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Whether this terms of service is active.'),
      v.metadata({ examples: ['enabled'] }),
    ),
    text: v.pipe(
      v.string(),
      v.description(
        'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
      ),
      v.metadata({ examples: ['By collaborating on this file you are accepting...'] }),
    ),
  }),
  response: TermsOfServiceSchema,
})

export const getUsersHandler = defineHandler({
  query: v.object({
    filter_term: v.optional(v.string()),
    user_type: v.optional(v.picklist(['all', 'managed', 'external'])),
    external_app_user_id: v.optional(v.string()),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
    usemarker: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    marker: v.optional(v.string()),
  }),
  response: UsersSchema,
})

export const postUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.object({
    address: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The user’s address'),
        v.metadata({ examples: ['900 Jefferson Ave, Redwood City, CA 94063'] }),
      ),
    ),
    can_see_managed_users: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the user can see other enterprise users in their\ncontact list'),
        v.metadata({ examples: [true] }),
      ),
    ),
    external_app_user_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
        ),
        v.metadata({ examples: ['my-user-1234'] }),
      ),
    ),
    is_exempt_from_device_limits: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to exempt the user from enterprise device limits'),
        v.metadata({ examples: [true] }),
      ),
    ),
    is_exempt_from_login_verification: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the user must use two-factor authentication'),
        v.metadata({ examples: [true] }),
      ),
    ),
    is_external_collab_restricted: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the user is allowed to collaborate with users outside\ntheir enterprise',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    is_platform_access_only: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Specifies that the user is an app user.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    is_sync_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the user can use Box Sync'),
        v.metadata({ examples: [true] }),
      ),
    ),
    job_title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The user’s job title'),
        v.metadata({ examples: ['CEO'] }),
      ),
    ),
    language: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The language of the user, formatted in modified version of the\n[ISO 639-1](/guides/api-calls/language-codes) format.',
        ),
        v.metadata({ examples: ['en'] }),
      ),
    ),
    login: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
        ),
        v.metadata({ examples: ['boss@box.com'] }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('The name of the user'),
      v.metadata({ examples: ['Aaron Levie'] }),
    ),
    phone: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The user’s phone number'),
        v.metadata({ examples: ['6509241374'] }),
      ),
    ),
    role: v.optional(
      v.pipe(
        v.picklist(['coadmin', 'user']),
        v.description('The user’s enterprise role'),
        v.metadata({ examples: ['user'] }),
      ),
    ),
    space_amount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
        ),
        v.metadata({ examples: [11345156112] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload']),
        v.description("The user's account status"),
        v.metadata({ examples: ['active'] }),
      ),
    ),
    timezone: v.optional(
      v.pipe(
        v.string(),
        v.description("The user's timezone"),
        v.metadata({ examples: ['Africa/Bujumbura'] }),
      ),
    ),
    tracking_codes: v.optional(
      v.pipe(
        v.array(TrackingCodeSchema),
        v.description(
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
        ),
      ),
    ),
  }),
  response: UserSchema,
})

export const getUsersMeHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: UserSchema,
})

export const postUsersTerminateSessionsHandler = defineHandler({
  json: v.object({
    user_ids: v.pipe(
      v.array(v.string()),
      v.description('A list of user IDs'),
      v.metadata({ examples: [['123456', '456789']] }),
    ),
    user_logins: v.pipe(
      v.array(v.string()),
      v.description('A list of user logins'),
      v.metadata({ examples: [['user@sample.com', 'user2@sample.com']] }),
    ),
  }),
  response: SessionTerminationMessageSchema,
})

export const getUsersUserIdHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: UserSchema,
})

export const putUsersUserIdHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      address: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The user’s address'),
        v.metadata({ examples: ['900 Jefferson Ave, Redwood City, CA 94063'] }),
      ),
      can_see_managed_users: v.pipe(
        v.boolean(),
        v.description('Whether the user can see other enterprise users in their\ncontact list'),
        v.metadata({ examples: [true] }),
      ),
      enterprise: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Set this to `null` to roll the user out of the enterprise\nand make them a free user',
        ),
        v.metadata({ examples: [null] }),
      ),
      external_app_user_id: v.pipe(
        v.string(),
        v.description(
          'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
        ),
        v.metadata({ examples: ['my-user-1234'] }),
      ),
      is_exempt_from_device_limits: v.pipe(
        v.boolean(),
        v.description('Whether to exempt the user from enterprise device limits'),
        v.metadata({ examples: [true] }),
      ),
      is_exempt_from_login_verification: v.pipe(
        v.boolean(),
        v.description('Whether the user must use two-factor authentication'),
        v.metadata({ examples: [true] }),
      ),
      is_external_collab_restricted: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user is allowed to collaborate with users outside\ntheir enterprise',
        ),
        v.metadata({ examples: [true] }),
      ),
      is_password_reset_required: v.pipe(
        v.boolean(),
        v.description('Whether the user is required to reset their password'),
        v.metadata({ examples: [true] }),
      ),
      is_sync_enabled: v.pipe(
        v.boolean(),
        v.description('Whether the user can use Box Sync'),
        v.metadata({ examples: [true] }),
      ),
      job_title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The user’s job title'),
        v.metadata({ examples: ['CEO'] }),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'The language of the user, formatted in modified version of the\n[ISO 639-1](/guides/api-calls/language-codes) format.',
        ),
        v.metadata({ examples: ['en'] }),
      ),
      login: v.pipe(
        v.string(),
        v.description(
          "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
        ),
        v.metadata({ examples: ['somename@box.com'] }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('The name of the user'),
        v.metadata({ examples: ['Aaron Levie'] }),
      ),
      notification_email: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              email: v.pipe(
                v.string(),
                v.description('The email address to send the notifications to.'),
                v.metadata({ examples: ['notifications@example.com'] }),
              ),
            }),
          ),
        ),
        v.description(
          "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
        ),
      ),
      notify: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user should receive an email when they\nare rolled out of an enterprise',
        ),
        v.metadata({ examples: [true] }),
      ),
      phone: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The user’s phone number'),
        v.metadata({ examples: ['6509241374'] }),
      ),
      role: v.pipe(
        v.picklist(['coadmin', 'user']),
        v.description('The user’s enterprise role'),
        v.metadata({ examples: ['user'] }),
      ),
      space_amount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
        ),
        v.metadata({ examples: [11345156112] }),
      ),
      status: v.pipe(
        v.picklist(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload']),
        v.description("The user's account status"),
        v.metadata({ examples: ['active'] }),
      ),
      timezone: v.pipe(
        v.string(),
        v.description("The user's timezone"),
        v.metadata({ examples: ['Africa/Bujumbura'] }),
      ),
      tracking_codes: v.pipe(
        v.array(TrackingCodeSchema),
        v.description(
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
        ),
      ),
    }),
  ),
  response: UserSchema,
})

export const deleteUsersUserIdHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  query: v.partial(
    v.object({
      notify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getUsersUserIdAvatarHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
})

export const postUsersUserIdAvatarHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  form: v.object({
    pic: v.pipe(
      v.file(),
      v.description(
        'The image file to be uploaded to Box.\nAccepted file extensions are `.jpg` or `.png`.\nThe maximum file size is 1MB.',
      ),
    ),
  }),
  response: UserAvatarSchema,
})

export const deleteUsersUserIdAvatarHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
})

export const getUsersUserIdEmailAliasesHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: EmailAliasesSchema,
})

export const postUsersUserIdEmailAliasesHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: v.object({
    email: v.pipe(
      v.string(),
      v.description(
        'The email address to add to the account as an alias.\n\nNote: The domain of the email alias needs to be registered\n to your enterprise.\nSee the [domain verification guide](\n  https://support.box.com/hc/en-us/articles/4408619650579-Domain-Verification\n  ) for steps to add a new domain.',
      ),
      v.metadata({ examples: ['alias@example.com'] }),
    ),
  }),
  response: EmailAliasSchema,
})

export const deleteUsersUserIdEmailAliasesEmailAliasIdHandler = defineHandler({
  param: v.object({ user_id: v.string(), email_alias_id: v.string() }),
})

export const putUsersUserIdFolders0Handler = defineHandler({
  param: v.object({ user_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      notify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.object({
    owned_by: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the user who the folder will be\ntransferred to'),
          v.metadata({ examples: ['1232234'] }),
        ),
      }),
      v.description('The user who the folder will be transferred to'),
    ),
  }),
  response: FolderSchema,
})

export const getUsersUserIdMembershipsHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: GroupMembershipsSchema,
})

export const postWebLinksHandler = defineHandler({
  json: v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of the web link.'),
        v.metadata({ examples: ['Cloud Content Management'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the web link. Defaults to the URL if not set.'),
        v.metadata({ examples: ['Box Website'] }),
      ),
    ),
    parent: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of parent folder'),
          v.metadata({ examples: ['0'] }),
        ),
      }),
      v.description('The parent folder to create the web link within.'),
    ),
    shared_link: v.optional(
      v.pipe(
        v.partial(
          v.object({
            access: v.pipe(
              v.picklist(['open', 'company', 'collaborators']),
              v.description(
                'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
              ),
              v.metadata({ examples: ['open'] }),
            ),
            password: v.pipe(
              v.string(),
              v.description(
                'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
              ),
              v.metadata({ examples: ['do-not-use-this-password'] }),
            ),
            unshared_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
              ),
              v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
            ),
            vanity_name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(12)),
              v.description(
                'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
              ),
              v.metadata({ examples: ['my-shared-link'] }),
            ),
          }),
        ),
        v.description('The settings for the shared link to update.'),
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'The URL that this web link links to. Must start with\n`"http://"` or `"https://"`.',
      ),
      v.metadata({ examples: ['https://box.com'] }),
    ),
  }),
  response: WebLinkSchema,
})

export const getWebLinksWebLinkIdHandler = defineHandler({
  param: v.object({ web_link_id: v.string() }),
  header: v.partial(v.object({ boxapi: v.string() })),
  response: WebLinkSchema,
})

export const putWebLinksWebLinkIdHandler = defineHandler({
  param: v.object({ web_link_id: v.string() }),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('A new description of the web link.'),
        v.metadata({ examples: ['Cloud Content Management'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('A new name for the web link. Defaults to the URL if not set.'),
        v.metadata({ examples: ['Box Website'] }),
      ),
      parent: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of parent item'),
                v.metadata({ examples: ['123'] }),
              ),
            }),
          ),
          v.description('The parent for this item'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'The new parent folder to put the web link in.\nUse this to move the web link to a different folder.',
          ),
        ),
      ]),
      shared_link: v.pipe(
        v.partial(
          v.object({
            access: v.pipe(
              v.picklist(['open', 'company', 'collaborators']),
              v.description(
                'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
              ),
              v.metadata({ examples: ['open'] }),
            ),
            password: v.pipe(
              v.string(),
              v.description(
                'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
              ),
              v.metadata({ examples: ['do-not-use-this-password'] }),
            ),
            unshared_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
              ),
              v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
            ),
            vanity_name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(12)),
              v.description(
                'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
              ),
              v.metadata({ examples: ['my-shared-link'] }),
            ),
          }),
        ),
        v.description('The settings for the shared link to update.'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
        ),
        v.metadata({ examples: ['https://box.com'] }),
      ),
    }),
  ),
  response: WebLinkSchema,
})

export const postWebLinksWebLinkIdHandler = defineHandler({
  param: v.object({ web_link_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('An optional new name for the web link.'),
        v.metadata({ examples: ['Restored.docx'] }),
      ),
      parent: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of parent item'),
                v.metadata({ examples: ['123'] }),
              ),
            }),
          ),
          v.description('The parent for this item'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'Specifies an optional ID of a folder to restore the web link\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the web link to if the original location\nhas been deleted.',
          ),
        ),
      ]),
    }),
  ),
  response: TrashWebLinkRestoredSchema,
})

export const deleteWebLinksWebLinkIdHandler = defineHandler({
  param: v.object({ web_link_id: v.string() }),
})

export const putWebLinksWebLinkIdAddSharedLinkHandler = defineHandler({
  param: v.object({ web_link_id: v.string() }),
  query: v.object({ fields: v.string() }),
  json: v.partial(
    v.object({
      shared_link: v.pipe(
        v.partial(
          v.object({
            access: v.pipe(
              v.picklist(['open', 'company', 'collaborators']),
              v.description(
                'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
              ),
              v.metadata({ examples: ['open'] }),
            ),
            password: v.pipe(
              v.string(),
              v.description(
                'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
              ),
              v.metadata({ examples: ['do-not-use-this-password'] }),
            ),
            permissions: v.partial(
              v.object({
                can_download: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                can_edit: v.pipe(
                  v.boolean(),
                  v.description('This value can only be `true` is `type` is `file`.'),
                  v.metadata({ examples: [false] }),
                ),
                can_preview: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            unshared_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
              ),
              v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
            ),
            vanity_name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(12)),
              v.description(
                'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
              ),
              v.metadata({ examples: ['my-shared-link'] }),
            ),
          }),
        ),
        v.description(
          'The settings for the shared link to create on the web link.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
        ),
      ),
    }),
  ),
  response: WebLinkSchema,
})

export const getWebLinksWebLinkIdGetSharedLinkHandler = defineHandler({
  param: v.object({ web_link_id: v.string() }),
  query: v.object({ fields: v.string() }),
  response: WebLinkSchema,
})

export const putWebLinksWebLinkIdRemoveSharedLinkHandler = defineHandler({
  param: v.object({ web_link_id: v.string() }),
  query: v.object({ fields: v.string() }),
  json: v.partial(
    v.object({
      shared_link: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'By setting this value to `null`, the shared link\nis removed from the web link.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: WebLinkSchema,
})

export const putWebLinksWebLinkIdUpdateSharedLinkHandler = defineHandler({
  param: v.object({ web_link_id: v.string() }),
  query: v.object({ fields: v.string() }),
  json: v.partial(
    v.object({
      shared_link: v.pipe(
        v.partial(
          v.object({
            access: v.pipe(
              v.picklist(['open', 'company', 'collaborators']),
              v.description(
                'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
              ),
              v.metadata({ examples: ['open'] }),
            ),
            password: v.pipe(
              v.string(),
              v.description(
                'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
              ),
              v.metadata({ examples: ['do-not-use-this-password'] }),
            ),
            permissions: v.partial(
              v.object({
                can_download: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                can_edit: v.pipe(
                  v.boolean(),
                  v.description('This value can only be `true` is `type` is `file`.'),
                  v.metadata({ examples: [true] }),
                ),
                can_preview: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            unshared_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
              ),
              v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
            ),
            vanity_name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(12)),
              v.description(
                'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
              ),
              v.metadata({ examples: ['my-shared-link'] }),
            ),
          }),
        ),
        v.description('The settings for the shared link to update.'),
      ),
    }),
  ),
  response: WebLinkSchema,
})

export const getWebLinksWebLinkIdTrashHandler = defineHandler({
  param: v.object({ web_link_id: v.string() }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: TrashWebLinkSchema,
})

export const deleteWebLinksWebLinkIdTrashHandler = defineHandler({
  param: v.object({ web_link_id: v.string() }),
})

export const getWebhooksHandler = defineHandler({
  query: v.partial(
    v.object({
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  response: WebhooksSchema,
})

export const postWebhooksHandler = defineHandler({
  json: v.object({
    address: v.pipe(
      v.string(),
      v.description('The URL that is notified by this webhook'),
      v.metadata({ examples: ['https://example.com/webhooks'] }),
    ),
    target: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the item to trigger a webhook'),
            v.metadata({ examples: ['1231232'] }),
          ),
          type: v.pipe(
            v.picklist(['file', 'folder']),
            v.description('The type of item to trigger a webhook'),
            v.metadata({ examples: ['file'] }),
          ),
        }),
      ),
      v.description('The item that will trigger the webhook'),
    ),
    triggers: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('The event name that triggered this webhook'),
          v.metadata({ examples: ['FILE.UPLOADED'] }),
        ),
      ),
      v.description('An array of event names that this webhook is\nto be triggered for'),
      v.metadata({ examples: [['FILE.UPLOADED']] }),
    ),
  }),
  response: WebhookSchema,
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhook_id: v.string() }),
  response: WebhookSchema,
})

export const putWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhook_id: v.string() }),
  json: v.partial(
    v.object({
      address: v.pipe(
        v.string(),
        v.description('The URL that is notified by this webhook'),
        v.metadata({ examples: ['https://example.com/webhooks'] }),
      ),
      target: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the item to trigger a webhook'),
              v.metadata({ examples: ['1231232'] }),
            ),
            type: v.pipe(
              v.picklist(['file', 'folder']),
              v.description('The type of item to trigger a webhook'),
              v.metadata({ examples: ['file'] }),
            ),
          }),
        ),
        v.description('The item that will trigger the webhook'),
      ),
      triggers: v.pipe(
        v.array(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('The event name that triggered this webhook'),
            v.metadata({ examples: ['FILE.UPLOADED'] }),
          ),
        ),
        v.description('An array of event names that this webhook is\nto be triggered for'),
        v.metadata({ examples: [['FILE.UPLOADED']] }),
      ),
    }),
  ),
  response: WebhookSchema,
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhook_id: v.string() }),
})

export const getWorkflowsHandler = defineHandler({
  query: v.object({
    folder_id: v.string(),
    trigger_type: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
    marker: v.optional(v.string()),
  }),
  response: WorkflowsSchema,
})

export const postWorkflowsWorkflowIdStartHandler = defineHandler({
  param: v.object({ workflow_id: v.string() }),
  json: v.object({
    files: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The id of the file'),
                v.metadata({ examples: ['12345678'] }),
              ),
              type: v.pipe(
                v.literal('file'),
                v.description('The type of the file object'),
                v.metadata({ examples: ['file'] }),
              ),
            }),
          ),
          v.description('A file the workflow should start for'),
        ),
      ),
      v.description(
        "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
      ),
    ),
    flow: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The id of the flow'),
            v.metadata({ examples: ['123456789'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The type of the flow object'),
            v.metadata({ examples: ['flow'] }),
          ),
        }),
      ),
      v.description('The flow that will be triggered'),
    ),
    folder: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The id of the folder'),
            v.metadata({ examples: ['87654321'] }),
          ),
          type: v.pipe(
            v.literal('folder'),
            v.description('The type of the folder object'),
            v.metadata({ examples: ['folder'] }),
          ),
        }),
      ),
      v.description('The folder object for which the workflow is configured.'),
    ),
    outcomes: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The id of the outcome'),
                  v.metadata({ examples: ['890375782'] }),
                ),
                parameter: v.pipe(
                  v.string(),
                  v.description(
                    'This is a placeholder example for various objects that\ncan be passed in - refer to the guides section to find\nout more information.',
                  ),
                  v.metadata({ examples: ['placeholder'] }),
                ),
                type: v.pipe(
                  v.literal('outcome'),
                  v.description('The type of the outcome object'),
                  v.metadata({ examples: ['outcome'] }),
                ),
              }),
            ),
            v.description(
              'A configurable outcome the workflow should complete. If you\nhave a `task_completion_rule`, you may input `all_assignees` or\n`any_assignee` in the `variable_value` field. Similarly, if you\nhave a `collaborator_role`, you may input `editor`, `viewer`,\n`previewer`, `uploader`, `previewer uploader`, `viewer uploader`\n, `co-owner` in the `variable_value` field.',
            ),
          ),
        ),
        v.description('A list of outcomes required to be configured at start time.'),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.literal('workflow_parameters'),
        v.description('The type of the parameters object'),
        v.metadata({ examples: ['workflow_parameters'] }),
      ),
    ),
  }),
})

export const postZipDownloadsHandler = defineHandler({
  json: ZipDownloadRequestSchema,
  response: ZipDownloadSchema,
})

export const getZipDownloadsZipDownloadIdContentHandler = defineHandler({
  param: v.object({ zip_download_id: v.string() }),
})

export const getZipDownloadsZipDownloadIdStatusHandler = defineHandler({
  param: v.object({ zip_download_id: v.string() }),
  response: ZipDownloadStatusSchema,
})
