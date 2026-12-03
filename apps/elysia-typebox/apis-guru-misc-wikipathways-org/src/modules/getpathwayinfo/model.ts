import { t, type UnwrapSchema } from 'elysia'

export const GetpathwayinfoModel = {
  getGetPathwayInfoQuery: t.Object({
    pwId: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetpathwayinfoModel = {
  [k in keyof typeof GetpathwayinfoModel]: UnwrapSchema<(typeof GetpathwayinfoModel)[k]>
}
