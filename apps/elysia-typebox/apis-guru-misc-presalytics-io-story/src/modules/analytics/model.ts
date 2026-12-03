import { t, type UnwrapSchema } from 'elysia'

export const AnalyticsModel = {
  story_id_analyticsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_analyticsResponse200: t.String({
    title: 'reveal.js presenation with analytics data',
    description: 'html document with reveal.js presenation of story',
  }),
} as const

export type AnalyticsModel = {
  [k in keyof typeof AnalyticsModel]: UnwrapSchema<(typeof AnalyticsModel)[k]>
}
