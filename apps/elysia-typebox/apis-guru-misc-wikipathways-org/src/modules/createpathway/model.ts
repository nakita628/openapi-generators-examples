import { t, type UnwrapSchema } from 'elysia'

export const CreatepathwayModel = {
  postCreatePathwayQuery: t.Object({
    gpml: t.String(),
    auth: t.String(),
    username: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type CreatepathwayModel = {
  [k in keyof typeof CreatepathwayModel]: UnwrapSchema<(typeof CreatepathwayModel)[k]>
}
