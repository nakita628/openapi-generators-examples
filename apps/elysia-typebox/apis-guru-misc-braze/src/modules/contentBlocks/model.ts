import { t, type UnwrapSchema } from 'elysia'

export const ContentBlocksModel = {
  seeContentBlockInformationQuery: t.Object({
    content_block_id: t.Optional(t.String({ example: '{{content_block_id}}' })),
    include_inclusion_data: t.Optional(t.String({ example: 'No' })),
  }),
  listAvailableContentBlocksQuery: t.Object({
    modified_after: t.Optional(t.String({ example: '2020-01-01T01:01:01.000000' })),
    modified_before: t.Optional(t.String({ example: '2020-02-01T01:01:01.000000' })),
    limit: t.Optional(t.String({ example: '100' })),
    offset: t.Optional(t.String({ example: '1' })),
  }),
} as const

export type ContentBlocksModel = {
  [k in keyof typeof ContentBlocksModel]: UnwrapSchema<(typeof ContentBlocksModel)[k]>
}
