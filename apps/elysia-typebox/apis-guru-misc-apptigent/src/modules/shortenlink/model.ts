import { t, type UnwrapSchema } from 'elysia'

export const ShortenlinkModel = {
  ShortenLinkBody: t.Object(
    { source: t.String({ description: 'String variable or text value' }) },
    { example: { source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' } },
  ),
} as const

export type ShortenlinkModel = {
  [k in keyof typeof ShortenlinkModel]: UnwrapSchema<(typeof ShortenlinkModel)[k]>
}
