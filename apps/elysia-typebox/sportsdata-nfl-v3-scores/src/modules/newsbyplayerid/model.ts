import { t, type UnwrapSchema } from 'elysia'
import { NewsSchema } from '../../components/schemas'

export const NewsbyplayeridModel = {
  NewsByPlayerParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    playerid: t.String(),
  }),
  NewsByPlayerResponse200: t.Array(NewsSchema),
} as const

export type NewsbyplayeridModel = {
  [k in keyof typeof NewsbyplayeridModel]: UnwrapSchema<(typeof NewsbyplayeridModel)[k]>
}
