import { t, type UnwrapSchema } from 'elysia'

export const DistributionsModel = {
  GetDistributionsQuery: t.Object({ surveyId: t.String() }),
  RetrievedistributionlinksParams: t.Object({ DistributionId: t.String() }),
  RetrievedistributionlinksQuery: t.Object({ surveyId: t.String() }),
} as const

export type DistributionsModel = {
  [k in keyof typeof DistributionsModel]: UnwrapSchema<(typeof DistributionsModel)[k]>
}
