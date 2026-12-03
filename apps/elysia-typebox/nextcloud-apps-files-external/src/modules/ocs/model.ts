import { t, type UnwrapSchema } from 'elysia'
import { MountSchema, OCSMetaSchema } from '../../components/schemas'

export const OcsModel = {
  apiGetUserMountsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiGetUserMountsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(MountSchema) }),
  }),
  apiGetUserMountsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
