import { t, type UnwrapSchema } from 'elysia'

export const UpdatepathwayModel = {
  getUpdatePathwayQuery: t.Object({
    pwId: t.String(),
    description: t.String(),
    gpml: t.String(),
    revision: t.Integer({ maximum: 9007199254740991 }),
    auth: t.String(),
    username: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type UpdatepathwayModel = {
  [k in keyof typeof UpdatepathwayModel]: UnwrapSchema<(typeof UpdatepathwayModel)[k]>
}
