import { t, type UnwrapSchema } from 'elysia'

export const PublicModel = {
  postPublicApiVersioningTest202609WidgetsBody: t.String({ example: null }),
  postPublicApiVersioningTest202609WidgetsResponse200: t.String({ example: null }),
  getPublicApiVersioningTest202609WidgetsWidgetIdParams: t.Object({
    widgetId: t.String({ example: null }),
  }),
  getPublicApiVersioningTest202609WidgetsWidgetIdResponse200: t.String({ example: null }),
  putPublicApiVersioningTest202609WidgetsWidgetIdParams: t.Object({
    widgetId: t.String({ example: null }),
  }),
  putPublicApiVersioningTest202609WidgetsWidgetIdBody: t.String({ example: null }),
  putPublicApiVersioningTest202609WidgetsWidgetIdResponse200: t.String({ example: null }),
  deletePublicApiVersioningTest202609WidgetsWidgetIdParams: t.Object({
    widgetId: t.String({ example: null }),
  }),
} as const

export type PublicModel = { [k in keyof typeof PublicModel]: UnwrapSchema<(typeof PublicModel)[k]> }
