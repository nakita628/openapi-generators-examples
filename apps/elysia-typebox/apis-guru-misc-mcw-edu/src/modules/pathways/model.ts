import { t, type UnwrapSchema } from 'elysia'

export const PathwaysModel = {
  searchPathwaysUsingGETParams: t.Object({ searchString: t.String() }),
  getPathwaysWithDiagramsForCategoryUsingGETParams: t.Object({ category: t.String() }),
} as const

export type PathwaysModel = {
  [k in keyof typeof PathwaysModel]: UnwrapSchema<(typeof PathwaysModel)[k]>
}
