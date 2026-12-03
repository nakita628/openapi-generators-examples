import { t, type UnwrapSchema } from 'elysia'

export const AttorneyModel = {
  getAttorneyByIdParams: t.Object({ attorneyId: t.String({ minLength: 18, maxLength: 18 }) }),
  getAttorneyAssociatedPartiesParams: t.Object({
    attorneyId: t.String({ minLength: 18, maxLength: 18, example: 'ATTYgu01be2e4de654' }),
  }),
  getAttorneyAssociatedPartiesQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type AttorneyModel = {
  [k in keyof typeof AttorneyModel]: UnwrapSchema<(typeof AttorneyModel)[k]>
}
