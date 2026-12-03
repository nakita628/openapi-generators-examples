import { t, type UnwrapSchema } from 'elysia'

export const GetpathwayModel = {
  getGetPathwayQuery: t.Object({
    pwId: t.String(),
    revision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetpathwayModel = {
  [k in keyof typeof GetpathwayModel]: UnwrapSchema<(typeof GetpathwayModel)[k]>
}
