import { t, type UnwrapSchema } from 'elysia'

export const BookModel = {
  getBookQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getBookSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postBookSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postBookSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Book title' })),
    publishedYearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year the book was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year the book was published',
      }),
    ),
    numberOfPagesFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal number of pages',
      }),
    ),
    numberOfPagesTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal number of pages',
      }),
    ),
    stardateFrom: t.Optional(
      t.Numeric({ format: 'float', description: 'Starting stardate of book story' }),
    ),
    stardateTo: t.Optional(
      t.Numeric({ format: 'float', description: 'Ending stardate of book story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year of book story',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year of book story',
      }),
    ),
    novel: t.Optional(t.BooleanString({ description: 'Whether it should be a novel' })),
    referenceBook: t.Optional(
      t.BooleanString({ description: 'Whether it should be a reference book' }),
    ),
    biographyBook: t.Optional(
      t.BooleanString({ description: 'Whether it should be a biography book' }),
    ),
    rolePlayingBook: t.Optional(
      t.BooleanString({ description: 'Whether it should be a role playing book' }),
    ),
    eBook: t.Optional(t.BooleanString({ description: 'Whether it should be an e-book' })),
    anthology: t.Optional(t.BooleanString({ description: 'Whether it should be an anthology' })),
    novelization: t.Optional(t.BooleanString({ description: 'Whether it should be novelization' })),
    audiobook: t.Optional(t.BooleanString({ description: 'Whether it should be an audiobook' })),
    audiobookAbridged: t.Optional(
      t.BooleanString({ description: 'Whether it should be an audiobook, abridged' }),
    ),
    audiobookPublishedYearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year the audiobook was published',
      }),
    ),
    audiobookPublishedYearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year the audiobook was published',
      }),
    ),
    audiobookRunTimeFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal audiobook run time, in minutes',
      }),
    ),
    audiobookRunTimeTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal audiobook run time, in minutes',
      }),
    ),
  }),
} as const

export type BookModel = { [k in keyof typeof BookModel]: UnwrapSchema<(typeof BookModel)[k]> }
