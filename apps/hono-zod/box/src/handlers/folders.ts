import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MetadataInstanceValueSchema, SharedLinkOtpWritableSchema } from '../components'

export const foldersHandler = new Hono()
  .get(
    '/folders/:folder_id',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.enum(['id', 'name', 'date', 'size']).exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'if-none-match': z.string().exactOptional(), boxapi: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'The optional new name for this folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
            examples: ['New Folder'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(256)
          .meta({
            description: 'The optional description of this folder.',
            examples: ['Legal contracts for the new ACME deal'],
          })
          .exactOptional(),
        sync_state: z
          .enum(['synced', 'not_synced', 'partially_synced'])
          .meta({
            description:
              "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
            examples: ['synced'],
          })
          .exactOptional(),
        can_non_owners_invite: z
          .boolean()
          .meta({
            description:
              'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
            examples: [true],
          })
          .exactOptional(),
        parent: z
          .intersection(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The ID of parent item.', examples: ['123'] })
                  .exactOptional(),
                user_id: z
                  .string()
                  .meta({
                    description:
                      'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                    examples: ['12346930'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The parent for this item.' }),
            z
              .any()
              .meta({
                description:
                  'The parent folder for this folder. Use this to move\nthe folder or to restore it out of the trash.',
              }),
          )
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
                  .nullable()
                  .meta({
                    description:
                      'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                    examples: ['do-n8t-use-this-Password'],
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
                unshared_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                    examples: ['2012-12-12T10:53:43-08:00'],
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
                one_time_passcode: z
                  .intersection(
                    SharedLinkOtpWritableSchema,
                    z
                      .any()
                      .meta({
                        description: 'One-time-passcode (OTP) settings for the shared link.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
              }),
            z.any().meta({ description: 'Enables the creation of a shared link for a folder.' }),
          )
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
              .meta({ description: 'The Write Folder Upload Email object.' }),
            z
              .any()
              .meta({
                description:
                  'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.\n\nSetting the value to `null` will disable the email address.',
              }),
          )
          .nullable()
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
        is_collaboration_restricted_to_enterprise: z
          .boolean()
          .meta({
            description:
              'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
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
                    description: 'The unique identifier for this object.',
                    examples: ['11446498'],
                  })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({ description: 'The type for this object.', examples: ['file'] })
                  .exactOptional(),
              })
              .meta({ description: 'The bare basic reference for an object.' }),
          )
          .nullable()
          .meta({
            description:
              'An array of collections to make this folder\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe folder from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description: 'An optional new name for the folder.',
            examples: ['Restored Photos'],
          })
          .exactOptional(),
        parent: z
          .intersection(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The ID of parent item.', examples: ['123'] })
                  .exactOptional(),
              })
              .meta({ description: 'The parent for this item.' }),
            z
              .any()
              .meta({
                description:
                  'Specifies an optional ID of a folder to restore the folder\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the folder to if the original location\nhas been deleted.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator('query', z.object({ recursive: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/app_item_associations',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        marker: z.string().exactOptional(),
        application_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/items',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator(
      'query',
      z.object({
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
    ),
    sValidator('header', z.object({ boxapi: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'The name for the new folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
            examples: ['New Folder'],
          }),
        parent: z
          .object({
            id: z.string().meta({ description: 'The ID of parent folder.', examples: ['0'] }),
          })
          .meta({ description: 'The parent folder to create the new folder within.' }),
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
              .meta({ description: 'The Write Folder Upload Email object.' }),
            z
              .any()
              .meta({
                description:
                  'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.',
              }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/copy',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
          .object({
            id: z.string().meta({ description: 'The ID of parent folder.', examples: ['0'] }),
          })
          .meta({ description: 'The destination folder to copy the folder to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/collaborations',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        marker: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/trash',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id/trash',
    sValidator('param', z.object({ folder_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/metadata',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator('query', z.object({ view: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', z.object({ folder_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator(
      'json',
      z
        .array(
          z
            .object({
              op: z
                .literal('replace')
                .meta({
                  description: 'The value will always be `replace`.',
                  examples: ['replace'],
                }),
              path: z
                .literal('/Box__Security__Classification__Key')
                .meta({
                  description: 'Defines classifications\navailable in the enterprise.',
                  examples: ['/Box__Security__Classification__Key'],
                }),
              value: z
                .string()
                .meta({
                  description:
                    'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
                  examples: ['Sensitive'],
                }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator(
      'json',
      z.object({
        Box__Security__Classification__Key: z
          .string()
          .meta({
            description:
              'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
            examples: ['Sensitive'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    sValidator('param', z.object({ folder_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      z.object({
        folder_id: z.string(),
        scope: z.enum(['global', 'enterprise']),
        template_key: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      z.object({
        folder_id: z.string(),
        scope: z.enum(['global', 'enterprise']),
        template_key: z.string(),
      }),
    ),
    sValidator(
      'json',
      z
        .array(
          z
            .object({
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
              value: MetadataInstanceValueSchema.exactOptional(),
              from: z
                .string()
                .meta({
                  description:
                    'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
                  examples: ['/nextState'],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      z.object({
        folder_id: z.string(),
        scope: z.enum(['global', 'enterprise']),
        template_key: z.string(),
      }),
    ),
    sValidator(
      'json',
      z
        .record(
          z.string(),
          z.intersection(
            z.intersection(z.any(), z.any().meta({ examples: ['Aaron Levie'] })),
            z
              .any()
              .meta({
                description:
                  'A value for each of the fields that are present on the metadata\ntemplate.\nFor the `global.properties` template this can be a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a\nsingle node identifier.',
              }),
          ),
        )
        .meta({ examples: [{ name: 'Aaron Levie' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id/metadata/:scope/:template_key',
    sValidator(
      'param',
      z.object({
        folder_id: z.string(),
        scope: z.enum(['global', 'enterprise']),
        template_key: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/trash/items',
    sValidator(
      'query',
      z.object({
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
        sort: z.enum(['name', 'date', 'size']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/watermark',
    sValidator('param', z.object({ folder_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id/watermark',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator(
      'json',
      z.object({
        watermark: z
          .object({
            imprint: z
              .literal('default')
              .meta({
                description:
                  'The type of watermark to apply.\n\nCurrently only supports one option.',
                examples: ['default'],
              }),
          })
          .meta({ description: 'The watermark to imprint on the folder.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id/watermark',
    sValidator('param', z.object({ folder_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id#get_shared_link',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator('query', z.object({ fields: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id#add_shared_link',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator('query', z.object({ fields: z.string() })),
    sValidator(
      'json',
      z.object({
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
              .nullable()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                examples: ['do-n8t-use-this-Password'],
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
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                examples: ['2012-12-12T10:53:43-08:00'],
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
                can_preview: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                    examples: [true],
                  })
                  .exactOptional(),
                can_edit: z
                  .boolean()
                  .meta({
                    description:
                      'This value can only be `false` for items\nwith a `type` of `folder`.',
                    examples: [false],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            one_time_passcode: z
              .intersection(
                SharedLinkOtpWritableSchema,
                z
                  .any()
                  .meta({ description: 'One-time-passcode (OTP) settings for the shared link.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The settings for the shared link to create on the folder.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id#update_shared_link',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator('query', z.object({ fields: z.string() })),
    sValidator(
      'json',
      z.object({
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
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                examples: ['do-n8t-use-this-Password'],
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
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                examples: ['2012-12-12T10:53:43-08:00'],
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
                can_preview: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                    examples: [true],
                  })
                  .exactOptional(),
                can_edit: z
                  .boolean()
                  .meta({
                    description:
                      'This value can only be `false` for items\nwith a `type` of `folder`.',
                    examples: [false],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            one_time_passcode: z
              .intersection(
                SharedLinkOtpWritableSchema,
                z
                  .any()
                  .meta({ description: 'One-time-passcode (OTP) settings for the shared link.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The settings for the shared link to update.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id#remove_shared_link',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator('query', z.object({ fields: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
