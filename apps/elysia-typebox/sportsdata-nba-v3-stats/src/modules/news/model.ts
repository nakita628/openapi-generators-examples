import { t, type UnwrapSchema } from 'elysia'
import { NewsSchema } from '../../components/schemas'

export const NewsModel = {
  NewsParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  NewsResponse200: t.Array(NewsSchema),
} as const

export type NewsModel = { [k in keyof typeof NewsModel]: UnwrapSchema<(typeof NewsModel)[k]> }
