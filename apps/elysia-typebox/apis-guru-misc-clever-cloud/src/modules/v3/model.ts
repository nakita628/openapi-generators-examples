import { t, type UnwrapSchema } from 'elysia'

export const V3Model = {
  getV3LogsByAppIdParams: t.Object({ appId: t.String() }),
  getV3LogsByAppIdDrainsParams: t.Object({ appId: t.String() }),
  postV3LogsByAppIdDrainsParams: t.Object({ appId: t.String() }),
  getV3LogsByAppIdDrainsIdOrUrlParams: t.Object({ appId: t.String() }),
  deleteV3LogsByAppIdDrainsIdOrUrlParams: t.Object({ appId: t.String() }),
  getV3LogsByAppIdLogsChunkedParams: t.Object({ appId: t.String() }),
  getV3LogsByAppIdLogsSocketParams: t.Object({ appId: t.String() }),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
