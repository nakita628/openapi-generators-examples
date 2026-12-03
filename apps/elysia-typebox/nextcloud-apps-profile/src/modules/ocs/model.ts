import { t, type UnwrapSchema } from 'elysia'
import { OCSMetaSchema, SharedResourceSchema } from '../../components/schemas'

export const OcsModel = {
  profileApiGetResourcesParams: t.Object({ userId: t.String() }),
  profileApiGetResourcesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  profileApiGetResourcesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(SharedResourceSchema) }),
  }),
  profileApiGetResourcesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  profileApiGetResourcesResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
