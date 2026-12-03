import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const TagsModel = {
  listTagsQuery: t.Object({
    nameContains: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['name', 'usage', 'relevance'], { default: 'usage' })),
    attachedBy: t.Optional(t.UnionEnum(['ai', 'human', 'none'], { default: undefined })),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  listTagsResponse200: t.Object({
    tags: t.Array(TagSchema),
    nextCursor: t.Union([
      t.String({ description: 'Cursor for the next page, or null if no more results.' }),
      t.Null(),
    ]),
  }),
  createTagBody: t.Object({ name: t.String() }),
  createTagResponse201: t.Object({ id: t.String(), name: t.String() }),
  getTagParams: t.Object({
    tagId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the tag.',
    }),
  }),
  deleteTagParams: t.Object({
    tagId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the tag.',
    }),
  }),
  updateTagParams: t.Object({
    tagId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the tag.',
    }),
  }),
  updateTagBody: t.Object({ name: t.Optional(t.String()) }),
  updateTagResponse200: t.Object({ id: t.String(), name: t.String() }),
  getTagBookmarksParams: t.Object({
    tagId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the tag.',
    }),
  }),
  getTagBookmarksQuery: t.Object({
    sortOrder: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: "Sort order by creation date. Defaults to 'desc'.",
        default: 'desc',
      }),
    ),
    limit: t.Optional(t.Number({ description: 'Maximum number of items to return per page.' })),
    cursor: t.Optional(
      t.String({ description: 'Cursor from a previous response to fetch the next page.' }),
    ),
    includeContent: t.Optional(
      t.Boolean({
        description:
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        default: false,
      }),
    ),
  }),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
