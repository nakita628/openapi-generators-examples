import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  GetQuery: t.Object({
    startIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum number of records to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    userId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "Optional. Supply a user id to search within a user's library or omit to search all.",
        }),
        t.Null(),
      ]),
    ),
    searchTerm: t.String({ description: 'The search term to filter on.' }),
    includeItemTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'If specified, only results with the specified item types are returned. This allows multiple, comma delimeted.',
        }),
        t.Null(),
      ]),
    ),
    excludeItemTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'If specified, results with these item types are filtered out. This allows multiple, comma delimeted.',
        }),
        t.Null(),
      ]),
    ),
    mediaTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'If specified, only results with the specified media types are returned. This allows multiple, comma delimeted.',
        }),
        t.Null(),
      ]),
    ),
    parentId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'If specified, only children of the parent are returned.',
        }),
        t.Null(),
      ]),
    ),
    isMovie: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional filter for movies.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isSeries: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional filter for series.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isNews: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional filter for news.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isKids: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional filter for kids.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isSports: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional filter for sports.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    includePeople: t.Optional(
      t.Boolean({ description: 'Optional filter whether to include people.', default: true }),
    ),
    includeMedia: t.Optional(
      t.Boolean({ description: 'Optional filter whether to include media.', default: true }),
    ),
    includeGenres: t.Optional(
      t.Boolean({ description: 'Optional filter whether to include genres.', default: true }),
    ),
    includeStudios: t.Optional(
      t.Boolean({ description: 'Optional filter whether to include studios.', default: true }),
    ),
    includeArtists: t.Optional(
      t.Boolean({ description: 'Optional filter whether to include artists.', default: true }),
    ),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
