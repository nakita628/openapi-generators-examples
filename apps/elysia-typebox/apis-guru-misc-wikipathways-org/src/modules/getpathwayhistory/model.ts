import { t, type UnwrapSchema } from 'elysia'

export const GetpathwayhistoryModel = {
  getGetPathwayHistoryQuery: t.Object({
    pwId: t.String(),
    timestamp: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetpathwayhistoryModel = {
  [k in keyof typeof GetpathwayhistoryModel]: UnwrapSchema<(typeof GetpathwayhistoryModel)[k]>
}
