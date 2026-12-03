import { t, type UnwrapSchema } from 'elysia'

export const QuoteModel = {
  getQuoteQuery: t.Object({ id: t.Optional(t.String()) }),
  putQuoteQuery: t.Object({
    quote: t.String(),
    author: t.Optional(t.String()),
    tags: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en' })),
  }),
  postQuoteQuery: t.Object({
    quote: t.String(),
    author: t.Optional(t.String()),
    tags: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en' })),
  }),
  deleteQuoteQuery: t.Object({ id: t.String() }),
  patchQuoteQuery: t.Object({
    id: t.String(),
    quote: t.Optional(t.String()),
    author: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en' })),
    tags: t.Optional(t.String()),
  }),
  getQuoteAuthorsPopularQuery: t.Object({
    language: t.Optional(t.String({ default: 'en' })),
    detailed: t.Optional(t.Boolean({ format: 'boolean', default: false })),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
  }),
  getQuoteAuthorsSearchQuery: t.Object({
    query: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en' })),
    detailed: t.Optional(t.Boolean({ format: 'boolean', default: false })),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getQuoteCategoriesPopularQuery: t.Object({
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
  }),
  getQuoteCategoriesSearchQuery: t.Object({
    query: t.Optional(t.String({ default: 0 })),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 2 }),
    ),
  }),
  putQuoteDislikeQuery: t.Object({ quote_id: t.String() }),
  postQuoteDislikeQuery: t.Object({ quote_id: t.String() }),
  deleteQuoteDislikeQuery: t.Object({ quote_id: t.String() }),
  getQuoteImageQuery: t.Object({
    id: t.String(),
    binary: t.Optional(t.Boolean({ format: 'boolean', default: true })),
  }),
  putQuoteImageQuery: t.Object({
    quote_id: t.String(),
    bgimage_id: t.Optional(t.String({ default: 'theysaidso_default_background_image' })),
    bg_color: t.Optional(t.String()),
    font_id: t.Optional(t.String({ default: 'theysaidso_default_font' })),
    text_color: t.Optional(t.String()),
    text_size: t.Optional(t.String()),
    halign: t.Optional(t.String({ default: 'center' })),
    valign: t.Optional(t.String({ default: 'center' })),
    width: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
    height: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
    branding: t.Optional(t.Boolean({ format: 'boolean', default: false })),
    include_transparent_layer: t.Optional(t.Boolean({ format: 'boolean', default: true })),
  }),
  deleteQuoteImageQuery: t.Object({ id: t.String() }),
  postQuoteImageBackgroundBody: t.Form({
    image: t.File({
      description: 'Image file to add to your collection (png/jpg/gif are supported)',
    }),
    tags: t.Optional(t.String({ description: 'Optional comma separated tags' })),
  }),
  deleteQuoteImageBackgroundQuery: t.Object({ id: t.String() }),
  getQuoteImageBackgroundListQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getQuoteImageBackgroundSearchQuery: t.Object({ query: t.Optional(t.String()) }),
  postQuoteImageBackgroundTagsAddQuery: t.Object({ id: t.String(), tags: t.String() }),
  postQuoteImageBackgroundTagsRemoveQuery: t.Object({ id: t.String(), tags: t.String() }),
  postQuoteImageFontBody: t.Form({
    font: t.File({ description: 'Font file to add to your collection (ttf/otf are supported)' }),
    tags: t.Optional(t.String({ description: 'Optional comma separated tags' })),
  }),
  deleteQuoteImageFontQuery: t.Object({ id: t.String() }),
  getQuoteImageFontListQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getQuoteImageFontSearchQuery: t.Object({ query: t.Optional(t.String()) }),
  postQuoteImageFontTagsAddQuery: t.Object({ id: t.String(), tags: t.String() }),
  postQuoteImageFontTagsRemoveQuery: t.Object({ id: t.String(), tags: t.String() }),
  getQuoteImageSearchQuery: t.Object({
    category: t.Optional(t.String()),
    author: t.Optional(t.String()),
    private: t.Optional(t.Boolean({ format: 'boolean', default: false })),
  }),
  putQuoteLikeQuery: t.Object({ quote_id: t.String() }),
  postQuoteLikeQuery: t.Object({ quote_id: t.String() }),
  deleteQuoteLikeQuery: t.Object({ quote_id: t.String() }),
  getQuoteListQuery: t.Object({
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
  }),
  getQuoteRandomQuery: t.Object({
    language: t.Optional(t.String({ default: 'en' })),
    limit: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991, default: 1 })),
  }),
  getQuoteSearchQuery: t.Object({
    category: t.Optional(t.String()),
    author: t.Optional(t.String()),
    minlength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    maxlength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 300 }),
    ),
    query: t.Optional(t.String()),
    private: t.Optional(t.Boolean({ format: 'boolean', default: false })),
    language: t.Optional(t.String({ default: 'en' })),
    limit: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991, default: 1 })),
    sfw: t.Optional(t.Boolean({ format: 'boolean', default: false })),
  }),
  postQuoteTagsAddQuery: t.Object({ id: t.String(), tags: t.String() }),
  postQuoteTagsRemoveQuery: t.Object({ id: t.String(), tags: t.String() }),
} as const

export type QuoteModel = { [k in keyof typeof QuoteModel]: UnwrapSchema<(typeof QuoteModel)[k]> }
