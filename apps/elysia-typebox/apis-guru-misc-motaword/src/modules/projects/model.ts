import { t, type UnwrapSchema } from 'elysia'

export const ProjectsModel = {
  getProjectsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
    'status[]': t.Optional(
      t.Array(
        t.UnionEnum(['pending', 'started', 'completed', 'translated', 'proofread'], {
          description:
            'progress-related project status enums are not supported, such as "translated", "proofread".',
          default: undefined,
        }),
      ),
    ),
    with_pending: t.Optional(t.Boolean({ default: true })),
    with_started: t.Optional(t.Boolean({ default: true })),
    with_completed: t.Optional(t.Boolean({ default: true })),
    order_by: t.Optional(t.UnionEnum(['id', 'status', 'delivery', 'price'], { default: 'id' })),
    order_type: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    'with[]': t.Optional(t.Array(t.UnionEnum(['client', 'vendor'], { default: undefined }))),
  }),
  getQuoteIdFromInternalIdParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getVendorProjectsQuery: t.Object({
    joined: t.Optional(t.Boolean()),
    completed: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
  }),
  getProjectParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectQuery: t.Object({
    'with[]': t.Optional(
      t.Array(t.UnionEnum(['client', 'vendor', 'score'], { default: undefined })),
    ),
  }),
  updateProjectParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteProjectParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  assignCMParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  triggerCallbackParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    actionType: t.UnionEnum(['translated', 'proofread', 'completed'], { default: undefined }),
  }),
  cancelProjectParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deliverProjectParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  downloadParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  downloadLanguageParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    language: t.String(),
  }),
  sendQuoteEmailParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getInvoiceParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  downloadHtmlInvoiceParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  downloadPdfInvoiceParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  launchProjectParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  packageModuleParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  packageModuleQuery: t.Object({
    async: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  trackPackageParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  trackPackageQuery: t.Object({ key: t.Optional(t.String()) }),
  packageLanguageParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    language: t.String(),
  }),
  packageLanguageQuery: t.Object({
    async: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  getProgressParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProgressQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  recreateProjectParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  submitProjectReportsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSalesActivitiesParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSalesActivitiesQuery: t.Object({
    excludeOwner: t.Optional(t.String()),
    type: t.Optional(
      t.UnionEnum(['EMAIL', 'NOTE', 'INCOMING_EMAIL', 'TASK'], { default: undefined }),
    ),
  }),
  insertSalesActivityParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectWebhooksParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateProjectWebhookParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postProjectWebhookParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteProjectWebhookParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getActivitiesParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getActivitiesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
  }),
  getActivityParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    activityId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  submitCommentParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    activityId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getActivityCommentsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    activityId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCommentsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCommentsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
  }),
  getProjectDocumentsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectDocumentsQuery: t.Object({
    'with[]': t.Optional(t.Array(t.UnionEnum(['preview', 'editors'], { default: undefined }))),
  }),
  createProjectDocumentParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectDocumentParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectDocumentQuery: t.Object({
    'with[]': t.Optional(t.Array(t.UnionEnum(['preview', 'editors'], { default: undefined }))),
  }),
  updateProjectDocumentParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteProjectDocumentParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  downloadProjectDocumentParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  downloadProjectDocumentResponse200: t.String(),
  getDocumentTranslationsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  downloadTranslatedDocumentForLanguageParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    language: t.String(),
  }),
  downloadTranslatedDocumentForLanguageQuery: t.Object({
    certified: t.Optional(t.Boolean({ default: 0 })),
  }),
  getDocumentTranslationsForLanguageParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    language: t.String(),
  }),
  getGlossariesParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createGlossaryParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getGlossaryParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    glossaryId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateGlossaryParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    glossaryId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteGlossaryParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    glossaryId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  downloadGlossaryParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    glossaryId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  downloadGlossaryResponse200: t.String(),
  getProjectStringsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  packageProjectTranslationMemoryParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  packageProjectTranslationMemoryQuery: t.Object({
    async: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    format: t.Optional(t.String({ default: 'tmx' })),
  }),
  packageProjectTranslationMemoryStatusParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  packageProjectTranslationMemoryStatusQuery: t.Object({ async_request_key: t.String() }),
  packageProjectTranslationMemoryForLanguageParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    languageCode: t.String(),
  }),
  packageProjectTranslationMemoryForLanguageQuery: t.Object({
    async: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    format: t.Optional(t.String({ default: 'tmx' })),
  }),
  packageProjectTranslationMemoryForLanguageStatusParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    languageCode: t.String(),
  }),
  packageProjectTranslationMemoryForLanguageStatusQuery: t.Object({
    async_request_key: t.String(),
  }),
  getProjectStringsForLanguageParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    languageCode: t.String(),
  }),
  getStyleGuidesParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getStyleGuidesQuery: t.Object({ 'with[]': t.Optional(t.Array(t.Literal('preview'))) }),
  createStyleGuideParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getStyleGuideParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    styleGuideId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getStyleGuideQuery: t.Object({ 'with[]': t.Optional(t.Array(t.Literal('preview'))) }),
  updateStyleGuideParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    styleGuideId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteStyleGuideParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    styleGuideId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  downloadStyleGuideParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    styleGuideId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  downloadStyleGuideResponse200: t.String(),
  getProjectTranslationsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectTranslationsForLanguageParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    language: t.String(),
  }),
  getProjectVendorsParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getVendorProjectsByUserIdParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getVendorProjectsByUserIdQuery: t.Object({
    joined: t.Optional(t.Boolean()),
    completed: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
  }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
