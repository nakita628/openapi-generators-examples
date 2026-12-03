import { t, type UnwrapSchema } from 'elysia'

export const SourcesModel = {
  GetSourcesQuery: t.Object({ org: t.Optional(t.String()) }),
  GetSourcesHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostSourcesHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetSourcesIDParams: t.Object({ sourceID: t.String() }),
  GetSourcesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteSourcesIDParams: t.Object({ sourceID: t.String() }),
  DeleteSourcesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchSourcesIDParams: t.Object({ sourceID: t.String() }),
  PatchSourcesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetSourcesIDBucketsParams: t.Object({ sourceID: t.String() }),
  GetSourcesIDBucketsQuery: t.Object({ org: t.Optional(t.String()) }),
  GetSourcesIDBucketsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetSourcesIDHealthParams: t.Object({ sourceID: t.String() }),
  GetSourcesIDHealthHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type SourcesModel = {
  [k in keyof typeof SourcesModel]: UnwrapSchema<(typeof SourcesModel)[k]>
}
