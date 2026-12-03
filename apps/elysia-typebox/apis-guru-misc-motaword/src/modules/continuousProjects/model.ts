import { t, type UnwrapSchema } from 'elysia'

export const ContinuousProjectsModel = {
  getContinuousProjectsQuery: t.Object({
    type: t.Optional(t.Union([t.Literal('active', { default: 'active' }), t.Null()])),
  }),
  getContinuousProjectParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateContinuousProjectParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteContinuousProjectParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAnalyticsTokenParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  collectAnalyticsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  completeParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getQuoteForDocumentsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  completeContinuousDocumentParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getQuoteForDocumentParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getQuoteForLanguagesParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  completeLanguageParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    targetLanguage: t.String(),
  }),
  getQuoteForLanguageParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    targetLanguage: t.String(),
  }),
  getSubscriptionParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateSubscriptionParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createSubscriptionParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteSubscriptionParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateSubscriptionPaymentMethodParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  translateParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    targetLanguage: t.String(),
  }),
  getContinuousProjectDocumentsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContinuousProjectDocumentsQuery: t.Object({ filterByLanguage: t.Optional(t.String()) }),
  addDocumentParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postContinuousProjectDocumentProgressParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postContinuousProjectFileStringsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContinuousProjectDocumentParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateDocumentParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContinuousProjectDocumentProgressParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContinuousProjectDocumentProgressQuery: t.Object({ filterByLanguage: t.Optional(t.String()) }),
  getContinuousProjectFileStringsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContinuousProjectInvoicesParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContinuousProjectProgressParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContinuousProjectProgressQuery: t.Object({ filterByLanguage: t.Optional(t.String()) }),
  getContinuousProjectStringsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getTranslationCacheParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getTranslationCacheQuery: t.Object({ flatten: t.Optional(t.Boolean({ default: 1 })) }),
  clearTranslationCacheParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  clearTranslationCacheQuery: t.Object({
    locale: t.Optional(t.String()),
    file_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  recacheTranslationsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  recacheTranslationsQuery: t.Object({
    locale: t.Optional(t.String()),
    file_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getActiveWidgetsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createActiveWidgetParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getActiveWidgetParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    widgetId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateActiveWidgetParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    widgetId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteActiveWidgetParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    widgetId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  resetActiveWidgetTokenParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    widgetId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type ContinuousProjectsModel = {
  [k in keyof typeof ContinuousProjectsModel]: UnwrapSchema<(typeof ContinuousProjectsModel)[k]>
}
