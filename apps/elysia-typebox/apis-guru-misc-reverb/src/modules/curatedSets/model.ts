import { t, type UnwrapSchema } from 'elysia'

export const CuratedSetsModel = {
  getCurated_setsBySlugParams: t.Object({ slug: t.String() }),
} as const

export type CuratedSetsModel = {
  [k in keyof typeof CuratedSetsModel]: UnwrapSchema<(typeof CuratedSetsModel)[k]>
}
