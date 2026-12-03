import { t, type UnwrapSchema } from 'elysia'
import {
  KeywordSkillCardSchema,
  SkillCardSchema,
  StatusSkillCardSchema,
  TimelineSkillCardSchema,
  TranscriptSkillCardSchema,
  UploadPartSchema,
} from '../../components/schemas'

export const FilesModel = {
  post_files_contentQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_files_contentHeaders: t.Object({ 'content-md5': t.Optional(t.String()) }),
  post_files_contentBody: t.Form({
    attributes: t.Form(
      {
        content_created_at: t.Optional(
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description:
              'Defines the time the file was originally created at.\n\nIf not set, the upload time will be used.',
          }),
        ),
        content_modified_at: t.Optional(
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description:
              'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
          }),
        ),
        name: t.String({ example: 'Photo.png', description: 'The name of the file' }),
        parent: t.Form(
          {
            id: t.String({
              example: '124132',
              description: "The id of the parent folder. Use\n`0` for the user's root folder.",
            }),
          },
          { description: 'The parent folder to upload the file to' },
        ),
      },
      {
        description:
          'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      },
    ),
    file: t.File({
      description:
        'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
    }),
  }),
  options_files_contentBody: t.Object({
    name: t.Optional(t.String({ example: 'File.mp4', description: 'The name for the file' })),
    parent: t.Optional(
      t.Intersect([
        t.Object(
          { id: t.Optional(t.String({ example: '123', description: 'The ID of parent item' })) },
          { description: 'The parent for this item' },
        ),
        t.Unknown(),
      ]),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1024,
        description: 'The size of the file in bytes',
      }),
    ),
  }),
  post_files_upload_sessionsBody: t.Object({
    file_name: t.String({ example: 'Project.mov', description: 'The name of new file' }),
    file_size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 104857600,
      description: 'The total number of bytes of the file to be uploaded',
    }),
    folder_id: t.String({
      example: '0',
      description: 'The ID of the folder to upload the new file to.',
    }),
  }),
  get_files_upload_sessions_idParams: t.Object({ upload_session_id: t.String() }),
  put_files_upload_sessions_idParams: t.Object({ upload_session_id: t.String() }),
  put_files_upload_sessions_idHeaders: t.Object({
    digest: t.String(),
    'content-range': t.String(),
  }),
  put_files_upload_sessions_idBody: t.Uint8Array({ description: 'The binary content of the file' }),
  delete_files_upload_sessions_idParams: t.Object({ upload_session_id: t.String() }),
  post_files_upload_sessions_id_commitParams: t.Object({ upload_session_id: t.String() }),
  post_files_upload_sessions_id_commitHeaders: t.Object({
    digest: t.String(),
    'if-match': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
  post_files_upload_sessions_id_commitBody: t.Object({
    parts: t.Array(UploadPartSchema, { description: 'The list details for the uploaded parts' }),
  }),
  get_files_upload_sessions_id_partsParams: t.Object({ upload_session_id: t.String() }),
  get_files_upload_sessions_id_partsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_files_idParams: t.Object({ file_id: t.String() }),
  get_files_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  get_files_idHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
    boxapi: t.Optional(t.String()),
    'x-rep-hints': t.Union([t.String(), t.Null()]),
  }),
  put_files_idParams: t.Object({ file_id: t.String() }),
  put_files_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_files_idHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  put_files_idBody: t.Object({
    description: t.Optional(
      t.String({
        maxLength: 256,
        example: 'The latest reports. Automatically updated',
        description:
          'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
      }),
    ),
    disposition_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description:
          'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
      }),
    ),
    lock: t.Optional(
      t.Object(
        {
          access: t.Optional(
            t.Literal('lock', { example: 'lock', description: 'The type of this object.' }),
          ),
          expires_at: t.Optional(
            t.Date({
              example: '2012-12-12T10:53:43-08:00',
              description: 'Defines the time at which the lock expires.',
            }),
          ),
          is_download_prevented: t.Optional(
            t.Boolean({
              example: true,
              description: 'Defines if the file can be downloaded while it is locked.',
            }),
          ),
        },
        {
          description:
            'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
        },
      ),
    ),
    name: t.Optional(
      t.String({
        example: 'NewFile.txt',
        description:
          'An optional different name for the file. This can be used to\nrename the file.',
      }),
    ),
    parent: t.Optional(
      t.Intersect([
        t.Object(
          { id: t.Optional(t.String({ example: '123', description: 'The ID of parent item' })) },
          { description: 'The parent for this item' },
        ),
        t.Unknown(),
      ]),
    ),
    permissions: t.Optional(
      t.Object(
        {
          can_download: t.Optional(
            t.UnionEnum(['open', 'company'], {
              example: 'open',
              description:
                "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
              default: undefined,
            }),
          ),
        },
        { description: 'Defines who can download a file.' },
      ),
    ),
    shared_link: t.Optional(
      t.Intersect([
        t.Object(
          {
            access: t.Optional(
              t.UnionEnum(['open', 'company', 'collaborators'], {
                example: 'open',
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                default: undefined,
              }),
            ),
            password: t.Optional(
              t.String({
                example: 'do-not-use-this-password',
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
              }),
            ),
            permissions: t.Optional(
              t.Object({
                can_download: t.Optional(
                  t.Boolean({
                    example: true,
                    description:
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                  }),
                ),
              }),
            ),
            unshared_at: t.Optional(
              t.Date({
                example: '2012-12-12T10:53:43-08:00',
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
              }),
            ),
            vanity_name: t.Optional(
              t.String({
                example: 'my-shared-link',
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
              }),
            ),
          },
          {
            description:
              'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
          },
        ),
        t.Unknown(),
      ]),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        minItems: 1,
        maxItems: 100,
        example: ['approved'],
        description:
          "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
      }),
    ),
  }),
  post_files_idParams: t.Object({ file_id: t.String() }),
  post_files_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_files_idBody: t.Object({
    name: t.Optional(
      t.String({ example: 'Restored.docx', description: 'An optional new name for the file.' }),
    ),
    parent: t.Optional(
      t.Intersect([
        t.Object(
          { id: t.Optional(t.String({ example: '123', description: 'The ID of parent item' })) },
          { description: 'The parent for this item' },
        ),
        t.Unknown(),
      ]),
    ),
  }),
  delete_files_idParams: t.Object({ file_id: t.String() }),
  delete_files_idHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  get_files_id_collaborationsParams: t.Object({ file_id: t.String() }),
  get_files_id_collaborationsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    marker: t.Optional(t.String()),
  }),
  get_files_id_commentsParams: t.Object({ file_id: t.String() }),
  get_files_id_commentsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  get_files_id_contentParams: t.Object({ file_id: t.String() }),
  get_files_id_contentQuery: t.Object({
    version: t.Optional(t.String()),
    access_token: t.Optional(t.String()),
  }),
  get_files_id_contentHeaders: t.Object({
    range: t.Optional(t.String()),
    boxapi: t.Optional(t.String()),
  }),
  post_files_id_contentParams: t.Object({ file_id: t.String() }),
  post_files_id_contentQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_files_id_contentHeaders: t.Object({
    'if-match': t.Optional(t.String()),
    'content-md5': t.Optional(t.String()),
  }),
  post_files_id_contentBody: t.Form({
    attributes: t.Form(
      {
        content_modified_at: t.Optional(
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description:
              'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
          }),
        ),
        name: t.String({
          example: 'Photo 2.0.png',
          description:
            'An optional new name for the file. If specified, the file\nwill be renamed when the new version is uploaded.',
        }),
      },
      {
        description:
          'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      },
    ),
    file: t.File({
      description:
        'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
    }),
  }),
  post_files_id_copyParams: t.Object({ file_id: t.String() }),
  post_files_id_copyQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_files_id_copyBody: t.Object({
    name: t.Optional(
      t.String({
        maxLength: 255,
        example: 'FileCopy.txt',
        description:
          'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
      }),
    ),
    parent: t.Object(
      { id: t.String({ example: '0', description: 'The ID of folder to copy the file to.' }) },
      { description: 'The destination folder to copy the file to.' },
    ),
    version: t.Optional(
      t.String({
        example: '0',
        description: 'An optional ID of the specific file version to copy.',
      }),
    ),
  }),
  get_files_id_metadataParams: t.Object({ file_id: t.String() }),
  getFilesIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams: t.Object({
    file_id: t.String(),
  }),
  putFilesIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams: t.Object({
    file_id: t.String(),
  }),
  postFilesIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams: t.Object({
    file_id: t.String(),
  }),
  postFilesIdMetadataEnterpriseSecurityClassification6VMVochwUWoBody: t.Object({
    Box__Security__Classification__Key: t.Optional(
      t.String({
        example: 'Sensitive',
        description:
          'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
      }),
    ),
  }),
  deleteFilesIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams: t.Object({
    file_id: t.String(),
  }),
  get_files_id_metadata_global_boxSkillsCardsParams: t.Object({ file_id: t.String() }),
  put_files_id_metadata_global_boxSkillsCardsParams: t.Object({ file_id: t.String() }),
  post_files_id_metadata_global_boxSkillsCardsParams: t.Object({ file_id: t.String() }),
  post_files_id_metadata_global_boxSkillsCardsBody: t.Object({
    cards: t.Array(
      t.Union([
        SkillCardSchema,
        KeywordSkillCardSchema,
        TimelineSkillCardSchema,
        TranscriptSkillCardSchema,
        StatusSkillCardSchema,
      ]),
      { description: 'A list of Box Skill cards to apply to this file.' },
    ),
  }),
  delete_files_id_metadata_global_boxSkillsCardsParams: t.Object({ file_id: t.String() }),
  get_files_id_metadata_id_idParams: t.Object({
    file_id: t.String(),
    scope: t.UnionEnum(['global', 'enterprise'], { default: undefined }),
    template_key: t.String(),
  }),
  put_files_id_metadata_id_idParams: t.Object({
    file_id: t.String(),
    scope: t.UnionEnum(['global', 'enterprise'], { default: undefined }),
    template_key: t.String(),
  }),
  post_files_id_metadata_id_idParams: t.Object({
    file_id: t.String(),
    scope: t.UnionEnum(['global', 'enterprise'], { default: undefined }),
    template_key: t.String(),
  }),
  post_files_id_metadata_id_idBody: t.Record(
    t.String(),
    t.String({
      example: 'Aaron Levie',
      description:
        'A value for each of the fields that are present on the metadata\ntemplate.\n\nFor the `global.properties` template this can be an a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored on the template.',
    }),
    { example: { name: 'Aaron Levie' } },
  ),
  delete_files_id_metadata_id_idParams: t.Object({
    file_id: t.String(),
    scope: t.UnionEnum(['global', 'enterprise'], { default: undefined }),
    template_key: t.String(),
  }),
  get_files_id_tasksParams: t.Object({ file_id: t.String() }),
  get_files_id_thumbnail_idParams: t.Object({
    file_id: t.String(),
    extension: t.UnionEnum(['png', 'jpg'], { default: undefined }),
  }),
  get_files_id_thumbnail_idQuery: t.Object({
    min_height: t.Optional(t.Integer({ minimum: 32, maximum: 320 })),
    min_width: t.Optional(t.Integer({ minimum: 32, maximum: 320 })),
    max_height: t.Optional(t.Integer({ minimum: 32, maximum: 320 })),
    max_width: t.Optional(t.Integer({ minimum: 32, maximum: 320 })),
  }),
  get_files_id_trashParams: t.Object({ file_id: t.String() }),
  get_files_id_trashQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  delete_files_id_trashParams: t.Object({ file_id: t.String() }),
  post_files_id_upload_sessionsParams: t.Object({ file_id: t.String() }),
  post_files_id_upload_sessionsBody: t.Object({
    file_name: t.Optional(
      t.String({ example: 'Project.mov', description: 'The optional new name of new file' }),
    ),
    file_size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 104857600,
      description: 'The total number of bytes of the file to be uploaded',
    }),
  }),
  get_files_id_versionsParams: t.Object({ file_id: t.String() }),
  get_files_id_versionsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  post_files_id_versions_currentParams: t.Object({ file_id: t.String() }),
  post_files_id_versions_currentQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_files_id_versions_currentBody: t.Object(
    {
      id: t.Optional(t.String({ example: '11446498', description: 'The file version ID' })),
      type: t.Optional(
        t.Literal('file_version', { example: 'file_version', description: 'The type to promote' }),
      ),
    },
    { description: 'The file version to promote' },
  ),
  get_files_id_versions_idParams: t.Object({ file_id: t.String(), file_version_id: t.String() }),
  get_files_id_versions_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_files_id_versions_idParams: t.Object({ file_id: t.String(), file_version_id: t.String() }),
  put_files_id_versions_idBody: t.Object(
    {
      trashed_at: t.Optional(
        t.String({
          example: 'null',
          description: 'Set this to `null` to clear\nthe date and restore the file.',
        }),
      ),
    },
    { description: 'The file version to be\nrestored' },
  ),
  delete_files_id_versions_idParams: t.Object({ file_id: t.String(), file_version_id: t.String() }),
  delete_files_id_versions_idHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  get_files_id_watermarkParams: t.Object({ file_id: t.String() }),
  put_files_id_watermarkParams: t.Object({ file_id: t.String() }),
  put_files_id_watermarkBody: t.Object({
    watermark: t.Object(
      {
        imprint: t.Literal('default', {
          example: 'default',
          description: 'The type of watermark to apply.\n\nCurrently only supports one option.',
        }),
      },
      { description: 'The watermark to imprint on the file' },
    ),
  }),
  delete_files_id_watermarkParams: t.Object({ file_id: t.String() }),
} as const

export type FilesModel = { [k in keyof typeof FilesModel]: UnwrapSchema<(typeof FilesModel)[k]> }
