import { t, type UnwrapSchema } from 'elysia'

export const OntologyModel = {
  getOntDagsUsingGETParams: t.Object({ accId: t.String() }),
  isDescendantOfUsingGETParams: t.Object({ accId1: t.String(), accId2: t.String() }),
  getTermUsingGETParams: t.Object({ accId1: t.String() }),
} as const

export type OntologyModel = {
  [k in keyof typeof OntologyModel]: UnwrapSchema<(typeof OntologyModel)[k]>
}
