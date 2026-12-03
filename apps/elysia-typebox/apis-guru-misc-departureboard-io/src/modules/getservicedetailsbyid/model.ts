import { t, type UnwrapSchema } from 'elysia'

export const GetservicedetailsbyidModel = {
  getServiceDetailsByIDParams: t.Object({ serviceID: t.String() }),
  getServiceDetailsByIDQuery: t.Object({ apiKey: t.String() }),
} as const

export type GetservicedetailsbyidModel = {
  [k in keyof typeof GetservicedetailsbyidModel]: UnwrapSchema<
    (typeof GetservicedetailsbyidModel)[k]
  >
}
