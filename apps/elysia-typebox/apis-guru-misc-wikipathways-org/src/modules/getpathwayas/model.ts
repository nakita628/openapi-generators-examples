import { t, type UnwrapSchema } from 'elysia'

export const GetpathwayasModel = {
  getGetPathwayAsQuery: t.Object({
    fileType: t.String(),
    pwId: t.String(),
    revision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetpathwayasModel = {
  [k in keyof typeof GetpathwayasModel]: UnwrapSchema<(typeof GetpathwayasModel)[k]>
}
