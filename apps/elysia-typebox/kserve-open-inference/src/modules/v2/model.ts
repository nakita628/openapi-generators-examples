import { t, type UnwrapSchema } from 'elysia'

export const V2Model = {
  getV2ModelsModelNameVersionsModelVersionReadyParams: t.Object({
    MODEL_NAME: t.String(),
    MODEL_VERSION: t.String(),
  }),
  getV2ModelsModelNameVersionsModelVersionParams: t.Object({
    MODEL_NAME: t.String(),
    MODEL_VERSION: t.String(),
  }),
  postV2ModelsMODELNAMEVersionsMODELVERSIONInferParams: t.Object({
    MODEL_NAME: t.String(),
    MODEL_VERSION: t.String(),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
