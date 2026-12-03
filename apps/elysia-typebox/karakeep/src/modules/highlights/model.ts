import { t, type UnwrapSchema } from 'elysia'

export const HighlightsModel = {
  listHighlightsQuery: t.Object({
    limit: t.Optional(t.Number({ description: 'Maximum number of items to return per page.' })),
    cursor: t.Optional(
      t.String({ description: 'Cursor from a previous response to fetch the next page.' }),
    ),
  }),
  createHighlightBody: t.Object({
    bookmarkId: t.String(),
    startOffset: t.Number(),
    endOffset: t.Number(),
    color: t.Optional(t.UnionEnum(['yellow', 'red', 'green', 'blue'], { default: 'yellow' })),
    text: t.Union([t.String(), t.Null()]),
    prefix: t.Optional(t.Union([t.String(), t.Null()])),
    suffix: t.Optional(t.Union([t.String(), t.Null()])),
    note: t.Union([t.String(), t.Null()]),
  }),
  getHighlightParams: t.Object({
    highlightId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the highlight.',
    }),
  }),
  deleteHighlightParams: t.Object({
    highlightId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the highlight.',
    }),
  }),
  updateHighlightParams: t.Object({
    highlightId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the highlight.',
    }),
  }),
  updateHighlightBody: t.Object({
    color: t.Optional(t.UnionEnum(['yellow', 'red', 'green', 'blue'], { default: undefined })),
    note: t.Optional(t.Union([t.String(), t.Null()])),
  }),
} as const

export type HighlightsModel = {
  [k in keyof typeof HighlightsModel]: UnwrapSchema<(typeof HighlightsModel)[k]>
}
