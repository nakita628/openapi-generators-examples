import { t, type UnwrapSchema } from 'elysia'

export const BaggageModel = {
  BaggageTripAndContactParams: t.Object({ searchID: t.String() }),
  BaggageTripAndContactHeaders: t.Object({ accept: t.String() }),
  BaggageTripAndContactResponse200: t.String(),
} as const

export type BaggageModel = {
  [k in keyof typeof BaggageModel]: UnwrapSchema<(typeof BaggageModel)[k]>
}
