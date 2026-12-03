import { t, type UnwrapSchema } from 'elysia'
import { FolderSchema, PagesLinkSchema } from '../../components/schemas'

export const FoldersModel = {
  listFoldersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 50 })),
    parent_folder_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listFoldersHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  listFoldersResponse200: t.Object({
    type: t.Optional(t.Literal('list', { example: 'list' })),
    data: t.Optional(
      t.Array(FolderSchema, {
        description:
          'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
      }),
    ),
    total_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 2, description: 'Total number of folders' }),
    ),
    pages: t.Optional(PagesLinkSchema),
  }),
  createFolderHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  createFolderBody: t.Object({
    folder: t.Object({
      name: t.String({ example: 'Product Documentation', description: 'The name of the folder' }),
      description: t.Optional(
        t.String({
          example: 'Internal product documentation',
          description: 'The description of the folder',
        }),
      ),
      emoji: t.Optional(t.String({ example: '📚', description: 'An emoji for the folder' })),
      parent_folder_id: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: null,
            description: 'The ID of the parent folder',
          }),
          t.Null(),
        ]),
      ),
    }),
  }),
  retrieveFolderParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  retrieveFolderHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  updateFolderParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateFolderHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  updateFolderBody: t.Object({
    folder: t.Object({
      name: t.Optional(
        t.String({
          example: 'Updated Product Documentation',
          description: 'The name of the folder',
        }),
      ),
      description: t.Optional(
        t.String({
          example: 'Updated internal product documentation',
          description: 'The description of the folder',
        }),
      ),
      emoji: t.Optional(t.String({ example: '📖', description: 'An emoji for the folder' })),
      parent_folder_id: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: null,
            description:
              'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
          }),
          t.Null(),
        ]),
      ),
    }),
  }),
  deleteFolderParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteFolderHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
} as const

export type FoldersModel = {
  [k in keyof typeof FoldersModel]: UnwrapSchema<(typeof FoldersModel)[k]>
}
