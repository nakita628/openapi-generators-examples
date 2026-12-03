import { t, type UnwrapSchema } from 'elysia'

export const ParameterexamplesModel = {
  getParameterExamplesByParam1ByParam2Params: t.Object({ param1: t.String(), param2: t.String() }),
  putParameterExamplesByParam1ByParam2Params: t.Object({ param1: t.String(), param2: t.String() }),
  patchParameterExamplesByParam1ByParam2Params: t.Object({
    param1: t.String(),
    param2: t.String(),
  }),
  patchParameterExamplesByParam1ByParam2Query: t.Object({
    param3: t.Optional(t.String()),
    param4: t.Optional(t.String()),
  }),
  patchParameterExamplesByParam1ByParam2Headers: t.Object({
    param5: t.String(),
    param6: t.Optional(t.String()),
  }),
} as const

export type ParameterexamplesModel = {
  [k in keyof typeof ParameterexamplesModel]: UnwrapSchema<(typeof ParameterexamplesModel)[k]>
}
