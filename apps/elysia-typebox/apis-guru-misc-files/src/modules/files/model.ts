import { t, type UnwrapSchema } from 'elysia'

export const FilesModel = {
  FileDownloadParams: t.Object({ path: t.String() }),
  FileDownloadQuery: t.Object({
    action: t.Optional(t.String()),
    preview_size: t.Optional(t.String()),
    with_previews: t.Optional(t.Boolean()),
    with_priority_color: t.Optional(t.Boolean()),
  }),
  PostFilesPathParams: t.Object({ path: t.String() }),
  PostFilesPathBody: t.Form({
    action: t.Optional(
      t.String({
        description:
          'The action to perform.  Can be `append`, `attachment`, `end`, `upload`, `put`, or may not exist',
      }),
    ),
    'etags[etag]': t.ArrayQuery(t.String(), { description: 'etag identifier.' }),
    'etags[part]': t.ArrayQuery(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      { description: 'Part number.' },
    ),
    length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Length of file.',
      }),
    ),
    mkdir_parents: t.Optional(
      t.BooleanString({ description: 'Create parent directories if they do not exist?' }),
    ),
    part: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Part if uploading a part.',
      }),
    ),
    parts: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How many parts to fetch?',
      }),
    ),
    provided_mtime: t.Optional(t.Date({ description: 'User provided modification time.' })),
    ref: t.Optional(t.String()),
    restart: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'File byte offset to restart from.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Size of file.',
      }),
    ),
    structure: t.Optional(t.String({ description: 'If copying folder, copy just the structure?' })),
    with_rename: t.Optional(
      t.BooleanString({ description: 'Allow file rename instead of overwrite?' }),
    ),
  }),
  DeleteFilesPathParams: t.Object({ path: t.String() }),
  DeleteFilesPathQuery: t.Object({ recursive: t.Optional(t.Boolean()) }),
  PatchFilesPathParams: t.Object({ path: t.String() }),
  PatchFilesPathBody: t.Form({
    priority_color: t.Optional(
      t.String({ example: 'red', description: 'Priority/Bookmark color of file.' }),
    ),
    provided_mtime: t.Optional(t.Date({ description: 'Modified time of file.' })),
  }),
} as const

export type FilesModel = { [k in keyof typeof FilesModel]: UnwrapSchema<(typeof FilesModel)[k]> }
