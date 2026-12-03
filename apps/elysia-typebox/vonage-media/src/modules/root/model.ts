import { t, type UnwrapSchema } from 'elysia'
import { MediaSchema } from '../../components/schemas'

export const RootModel = {
  listAndSearchMediaItemsQuery: t.Object({
    order: t.Optional(
      t.UnionEnum(['ascending', 'descending'], { example: 'ascending', default: 'descending' }),
    ),
    page_index: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, example: 50, default: 20 })),
    start_time: t.Optional(
      t.String({ example: '2020-01-01T14:00:00.000Z', default: '1 week ago' }),
    ),
    end_time: t.Optional(t.String({ example: '2020-01-01T14:00:00.000Z' })),
  }),
  listAndSearchMediaItemsResponse200: t.Object({
    _embedded: t.Optional(
      t.Object(
        { media: t.Optional(t.Array(MediaSchema)) },
        {
          description:
            'A collection of media items. See [retrieve a media item](#retrieve-a-media-item) for a description of the returned fields',
        },
      ),
    ),
    _links: t.Optional(
      t.Object({
        first: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example: '/v3/media?page_size=20&account_id=abcd1234&order=descending',
                default: '',
              }),
            ),
          }),
        ),
        last: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example: '/v3/media?page_size=20&account_id=abcd1234&order=descending',
                default: '',
              }),
            ),
          }),
        ),
        self: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example: '/v3/media?page_size=20&account_id=abcd1234&order=descending',
                default: '',
              }),
            ),
          }),
        ),
      }),
    ),
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of records returned by your request.',
        default: 0,
      }),
    ),
    page_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The `page_index` used in your request.',
        default: 0,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 20,
        description: 'The amount of records returned in this response.',
        default: 0,
      }),
    ),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
