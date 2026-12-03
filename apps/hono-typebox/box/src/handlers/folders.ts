import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MetadataInstanceValueSchema, SharedLinkOtpWritableSchema } from '../components'

export const foldersHandler = new Hono()
  .get(
    '/folders/:folder_id',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('name'),
            Type.Literal('date'),
            Type.Literal('size'),
          ]),
        ),
        direction: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'if-none-match': Type.Optional(Type.String()),
        boxapi: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description:
              'The optional new name for this folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
            examples: ['New Folder'],
          }),
        ),
        description: Type.Optional(
          Type.String({
            maxLength: 256,
            description: 'The optional description of this folder.',
            examples: ['Legal contracts for the new ACME deal'],
          }),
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
        can_non_owners_invite: Type.Optional(
          Type.Boolean({
            description:
              'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
            examples: [true],
          }),
        ),
        parent: Type.Optional(
          Type.Intersect([
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({ description: 'The ID of parent item.', examples: ['123'] }),
                ),
                user_id: Type.Optional(
                  Type.String({
                    description:
                      'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                    examples: ['12346930'],
                  }),
                ),
              },
              { description: 'The parent for this item.' },
            ),
            Type.Any({
              description:
                'The parent folder for this folder. Use this to move\nthe folder or to restore it out of the trash.',
            }),
          ]),
        ),
        shared_link: Type.Optional(
          Type.Intersect([
            Type.Object(
              {
                access: Type.Optional(
                  Type.Union(
                    [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                    {
                      description:
                        'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                      examples: ['open'],
                    },
                  ),
                ),
                password: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                      examples: ['do-n8t-use-this-Password'],
                    }),
                    Type.Null(),
                  ]),
                ),
                vanity_name: Type.Optional(
                  Type.String({
                    description:
                      'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                    examples: ['my-shared-link'],
                  }),
                ),
                unshared_at: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                    examples: ['2012-12-12T10:53:43-08:00'],
                  }),
                ),
                permissions: Type.Optional(
                  Type.Object({
                    can_download: Type.Optional(
                      Type.Boolean({
                        description:
                          'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                        examples: [true],
                      }),
                    ),
                  }),
                ),
                one_time_passcode: Type.Optional(
                  Type.Intersect([
                    SharedLinkOtpWritableSchema,
                    Type.Any({
                      description: 'One-time-passcode (OTP) settings for the shared link.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
              },
            ),
            Type.Any({ description: 'Enables the creation of a shared link for a folder.' }),
          ]),
        ),
        folder_upload_email: Type.Optional(
          Type.Union([
            Type.Intersect([
              Type.Object(
                {
                  access: Type.Optional(
                    Type.Union([Type.Literal('open'), Type.Literal('collaborators')], {
                      description:
                        'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                      examples: ['open'],
                    }),
                  ),
                },
                { description: 'The Write Folder Upload Email object.' },
              ),
              Type.Any({
                description:
                  'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.\n\nSetting the value to `null` will disable the email address.',
              }),
            ]),
            Type.Null(),
          ]),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 100,
            description:
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            examples: [['approved']],
          }),
        ),
        is_collaboration_restricted_to_enterprise: Type.Optional(
          Type.Boolean({
            description:
              'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
            examples: [true],
          }),
        ),
        collections: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      description: 'The unique identifier for this object.',
                      examples: ['11446498'],
                    }),
                  ),
                  type: Type.Optional(
                    Type.String({ description: 'The type for this object.', examples: ['file'] }),
                  ),
                },
                { description: 'The bare basic reference for an object.' },
              ),
              {
                description:
                  'An array of collections to make this folder\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe folder from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
              },
            ),
            Type.Null(),
          ]),
        ),
        can_non_owners_view_collaborators: Type.Optional(
          Type.Boolean({
            description:
              'Restricts collaborators who are not the owner of\nthis folder from viewing other collaborations on\nthis folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.\n\nWhen setting this field to `false`, it is required\nto also set `can_non_owners_invite_collaborators` to\n`false` if it has not already been set.',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description: 'An optional new name for the folder.',
            examples: ['Restored Photos'],
          }),
        ),
        parent: Type.Optional(
          Type.Intersect([
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({ description: 'The ID of parent item.', examples: ['123'] }),
                ),
              },
              { description: 'The parent for this item.' },
            ),
            Type.Any({
              description:
                'Specifies an optional ID of a folder to restore the folder\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the folder to if the original location\nhas been deleted.',
            }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        recursive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/app_item_associations',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        marker: Type.Optional(Type.String()),
        application_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/items',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        usemarker: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        marker: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('name'),
            Type.Literal('date'),
            Type.Literal('size'),
          ]),
        ),
        direction: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
      }),
    ),
    tbValidator('header', Type.Object({ boxapi: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          minLength: 1,
          maxLength: 255,
          description:
            'The name for the new folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
          examples: ['New Folder'],
        }),
        parent: Type.Object(
          { id: Type.String({ description: 'The ID of parent folder.', examples: ['0'] }) },
          { description: 'The parent folder to create the new folder within.' },
        ),
        folder_upload_email: Type.Optional(
          Type.Intersect([
            Type.Object(
              {
                access: Type.Optional(
                  Type.Union([Type.Literal('open'), Type.Literal('collaborators')], {
                    description:
                      'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                    examples: ['open'],
                  }),
                ),
              },
              { description: 'The Write Folder Upload Email object.' },
            ),
            Type.Any({
              description:
                'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.',
            }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/copy',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description:
              'An optional new name for the copied folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
            examples: ['New Folder'],
          }),
        ),
        parent: Type.Object(
          { id: Type.String({ description: 'The ID of parent folder.', examples: ['0'] }) },
          { description: 'The destination folder to copy the folder to.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/collaborations',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        marker: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/trash',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id/trash',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/metadata',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator('query', Type.Object({ view: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            op: Type.Literal('replace', {
              description: 'The value will always be `replace`.',
              examples: ['replace'],
            }),
            path: Type.Literal('/Box__Security__Classification__Key', {
              description: 'Defines classifications\navailable in the enterprise.',
              examples: ['/Box__Security__Classification__Key'],
            }),
            value: Type.String({
              description:
                'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
              examples: ['Sensitive'],
            }),
          },
          {
            description:
              'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
          },
        ),
        {
          description:
            'A list containing the one change to make, to\nupdate the classification label.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        Box__Security__Classification__Key: Type.Optional(
          Type.String({
            description:
              'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
            examples: ['Sensitive'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/metadata/:scope/:template_key',
    tbValidator(
      'param',
      Type.Object({
        folder_id: Type.String(),
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
        template_key: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id/metadata/:scope/:template_key',
    tbValidator(
      'param',
      Type.Object({
        folder_id: Type.String(),
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
        template_key: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            op: Type.Optional(
              Type.Union(
                [
                  Type.Literal('add'),
                  Type.Literal('replace'),
                  Type.Literal('remove'),
                  Type.Literal('test'),
                  Type.Literal('move'),
                  Type.Literal('copy'),
                ],
                {
                  description:
                    'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                  examples: ['add'],
                },
              ),
            ),
            path: Type.Optional(
              Type.String({
                description:
                  'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
                examples: ['/currentState'],
              }),
            ),
            value: Type.Optional(MetadataInstanceValueSchema),
            from: Type.Optional(
              Type.String({
                description:
                  'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
                examples: ['/nextState'],
              }),
            ),
          },
          {
            description:
              'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
          },
        ),
        {
          description:
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/metadata/:scope/:template_key',
    tbValidator(
      'param',
      Type.Object({
        folder_id: Type.String(),
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
        template_key: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Record(
        Type.String(),
        Type.Intersect([
          Type.Any(),
          Type.Any({ examples: ['Aaron Levie'] }),
          Type.Any({
            description:
              'A value for each of the fields that are present on the metadata\ntemplate.\nFor the `global.properties` template this can be a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a\nsingle node identifier.',
          }),
        ]),
        { examples: [{ name: 'Aaron Levie' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id/metadata/:scope/:template_key',
    tbValidator(
      'param',
      Type.Object({
        folder_id: Type.String(),
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
        template_key: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/trash/items',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        usemarker: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        marker: Type.Optional(Type.String()),
        direction: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        sort: Type.Optional(
          Type.Union([Type.Literal('name'), Type.Literal('date'), Type.Literal('size')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id/watermark',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id/watermark',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        watermark: Type.Object(
          {
            imprint: Type.Literal('default', {
              description: 'The type of watermark to apply.\n\nCurrently only supports one option.',
              examples: ['default'],
            }),
          },
          { description: 'The watermark to imprint on the folder.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id/watermark',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:folder_id#get_shared_link',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id#add_shared_link',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        shared_link: Type.Optional(
          Type.Object(
            {
              access: Type.Optional(
                Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                    examples: ['open'],
                  },
                ),
              ),
              password: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                    examples: ['do-n8t-use-this-Password'],
                  }),
                  Type.Null(),
                ]),
              ),
              vanity_name: Type.Optional(
                Type.String({
                  minLength: 12,
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  examples: ['my-shared-link'],
                }),
              ),
              unshared_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              permissions: Type.Optional(
                Type.Object({
                  can_download: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      examples: [true],
                    }),
                  ),
                  can_preview: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      examples: [true],
                    }),
                  ),
                  can_edit: Type.Optional(
                    Type.Boolean({
                      description:
                        'This value can only be `false` for items\nwith a `type` of `folder`.',
                      examples: [false],
                    }),
                  ),
                }),
              ),
              one_time_passcode: Type.Optional(
                Type.Intersect([
                  SharedLinkOtpWritableSchema,
                  Type.Any({
                    description: 'One-time-passcode (OTP) settings for the shared link.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The settings for the shared link to create on the folder.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id#update_shared_link',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        shared_link: Type.Optional(
          Type.Object(
            {
              access: Type.Optional(
                Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                    examples: ['open'],
                  },
                ),
              ),
              password: Type.Optional(
                Type.String({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  examples: ['do-n8t-use-this-Password'],
                }),
              ),
              vanity_name: Type.Optional(
                Type.String({
                  minLength: 12,
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  examples: ['my-shared-link'],
                }),
              ),
              unshared_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              permissions: Type.Optional(
                Type.Object({
                  can_download: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      examples: [true],
                    }),
                  ),
                  can_preview: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      examples: [true],
                    }),
                  ),
                  can_edit: Type.Optional(
                    Type.Boolean({
                      description:
                        'This value can only be `false` for items\nwith a `type` of `folder`.',
                      examples: [false],
                    }),
                  ),
                }),
              ),
              one_time_passcode: Type.Optional(
                Type.Intersect([
                  SharedLinkOtpWritableSchema,
                  Type.Any({
                    description: 'One-time-passcode (OTP) settings for the shared link.',
                  }),
                ]),
              ),
            },
            { description: 'The settings for the shared link to update.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:folder_id#remove_shared_link',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        shared_link: Type.Optional(
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  'By setting this value to `null`, the shared link\nis removed from the folder.',
                examples: [null],
              },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
