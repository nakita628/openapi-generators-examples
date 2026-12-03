import { t, type UnwrapSchema } from 'elysia'

export const GetontologytermsbypathwayModel = {
  getGetOntologyTermsByPathwayQuery: t.Object({
    pwId: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetontologytermsbypathwayModel = {
  [k in keyof typeof GetontologytermsbypathwayModel]: UnwrapSchema<
    (typeof GetontologytermsbypathwayModel)[k]
  >
}
