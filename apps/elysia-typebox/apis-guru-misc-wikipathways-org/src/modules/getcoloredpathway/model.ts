import { t, type UnwrapSchema } from 'elysia'

export const GetcoloredpathwayModel = {
  getGetColoredPathwayQuery: t.Object({
    pwId: t.String(),
    revision: t.String(),
    graphId: t.Array(t.Unknown()),
    color: t.Array(t.Unknown()),
    fileType: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetcoloredpathwayModel = {
  [k in keyof typeof GetcoloredpathwayModel]: UnwrapSchema<(typeof GetcoloredpathwayModel)[k]>
}
