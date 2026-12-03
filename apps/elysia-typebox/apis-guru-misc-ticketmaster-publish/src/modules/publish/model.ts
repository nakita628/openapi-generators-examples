import { t, type UnwrapSchema } from 'elysia'

export const PublishModel = {
  publishAttractionHeaders: t.Object({ 'tmps-correlation-id': t.String({ default: '' }) }),
  patchAttractionParams: t.Object({ id: t.String() }),
  patchAttractionHeaders: t.Object({ 'tmps-correlation-id': t.String({ default: '' }) }),
  publishAttractionVideosParams: t.Object({ id: t.String() }),
  publishAttractionVideosHeaders: t.Object({ 'tmps-correlation-id': t.String({ default: '' }) }),
  publishEntitlementsHeaders: t.Object({ 'tmps-correlation-id': t.String({ default: '' }) }),
  publishEventHeaders: t.Object({ 'tmps-correlation-id': t.String({ default: '' }) }),
  patchEventParams: t.Object({ id: t.String() }),
  patchEventHeaders: t.Object({ 'tmps-correlation-id': t.String({ default: '' }) }),
  publishEventVideosParams: t.Object({ id: t.String() }),
  publishEventVideosHeaders: t.Object({ 'tmps-correlation-id': t.String({ default: '' }) }),
  publishExtensionHeaders: t.Object({ 'tmps-correlation-id': t.String({ default: '' }) }),
  publishVenueHeaders: t.Object({ 'tmps-correlation-id': t.String({ default: '' }) }),
  patchVenueParams: t.Object({ id: t.String() }),
  patchVenueHeaders: t.Object({ 'tmps-correlation-id': t.String({ default: '' }) }),
} as const

export type PublishModel = {
  [k in keyof typeof PublishModel]: UnwrapSchema<(typeof PublishModel)[k]>
}
