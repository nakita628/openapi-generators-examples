import { Elysia } from 'elysia'
import {
  ActiveWidgetSchema,
  ActiveWidgetListSchema,
  AddOrUpdateDocumentRequestSchema,
  AddressSchema,
  AnalyticsCollectionSchema,
  AnalyticsTokenSchema,
  BillingAddressSchema,
  ContinuousProjectSchema,
  ContinuousProjectCacheSchema,
  ContinuousProjectCachedStringsSchema,
  ContinuousProjectCostsSchema,
  ContinuousProjectDocumentSchema,
  ContinuousProjectDocumentListSchema,
  ContinuousProjectDocumentProgressBodySchema,
  ContinuousProjectDocumentStringsBodySchema,
  ContinuousProjectInvoicesSchema,
  ContinuousProjectLanguageSchema,
  ContinuousProjectLanguageCacheSchema,
  ContinuousProjectLinksSchema,
  ContinuousProjectProgressSchema,
  ContinuousProjectUpdateContentSchema,
  ContinuousProjectWordCountsSchema,
  ContinuousProjectsListSchema,
  DocumentLinksSchema,
  ErrorSchema,
  FileAsDataSchema,
  GetQuotesForDocumentsBodySchema,
  GetQuotesForLanguagesBodySchema,
  HrefSchema,
  InstantContentsTranslationResultSchema,
  InstantFilesTranslationResultSchema,
  InstantTranslationFilterSchema,
  InstantTranslationRequestSchema,
  InstantTranslationResultSchema,
  InvoiceSchema,
  InvoiceLinksSchema,
  LanguagePairSchema,
  LanguageScoreSchema,
  LinksMetaSchema,
  MonetarySchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
  PagingLinksMetaSchema,
  PagingMetaSchema,
  ProfileSurveySchema,
  ProgressSchema,
  ProgressLinkSchema,
  ProgressSubSchema,
  ProjectSchema,
  ProjectLinksSchema,
  ProjectListSchema,
  ProjectSourceSchema,
  ProjectStatusSchema,
  SingleStringSchema,
  SocialMediaSchema,
  StringListSchema,
  StringTranslationSchema,
  StringTranslationStateSchema,
  StringWithTranslationsSchema,
  SubscriptionSchema,
  TagSchema,
  UserSchema,
  UserGroupSchema,
  UserLinksSchema,
  VendorProjectPairSchema,
  VendorProjectRoleSchema,
} from '../../components/schemas'
import { ContinuousProjectsModel } from './model'

export const continuousProjects = new Elysia()
  .model({
    ActiveWidget: ActiveWidgetSchema,
    ActiveWidgetList: ActiveWidgetListSchema,
    AddOrUpdateDocumentRequest: AddOrUpdateDocumentRequestSchema,
    Address: AddressSchema,
    AnalyticsCollection: AnalyticsCollectionSchema,
    AnalyticsToken: AnalyticsTokenSchema,
    BillingAddress: BillingAddressSchema,
    ContinuousProject: ContinuousProjectSchema,
    ContinuousProjectCache: ContinuousProjectCacheSchema,
    ContinuousProjectCachedStrings: ContinuousProjectCachedStringsSchema,
    ContinuousProjectCosts: ContinuousProjectCostsSchema,
    ContinuousProjectDocument: ContinuousProjectDocumentSchema,
    ContinuousProjectDocumentList: ContinuousProjectDocumentListSchema,
    ContinuousProjectDocumentProgressBody: ContinuousProjectDocumentProgressBodySchema,
    ContinuousProjectDocumentStringsBody: ContinuousProjectDocumentStringsBodySchema,
    ContinuousProjectInvoices: ContinuousProjectInvoicesSchema,
    ContinuousProjectLanguage: ContinuousProjectLanguageSchema,
    ContinuousProjectLanguageCache: ContinuousProjectLanguageCacheSchema,
    ContinuousProjectLinks: ContinuousProjectLinksSchema,
    ContinuousProjectProgress: ContinuousProjectProgressSchema,
    ContinuousProjectUpdateContent: ContinuousProjectUpdateContentSchema,
    ContinuousProjectWordCounts: ContinuousProjectWordCountsSchema,
    ContinuousProjectsList: ContinuousProjectsListSchema,
    DocumentLinks: DocumentLinksSchema,
    Error: ErrorSchema,
    FileAsData: FileAsDataSchema,
    GetQuotesForDocumentsBody: GetQuotesForDocumentsBodySchema,
    GetQuotesForLanguagesBody: GetQuotesForLanguagesBodySchema,
    Href: HrefSchema,
    InstantContentsTranslationResult: InstantContentsTranslationResultSchema,
    InstantFilesTranslationResult: InstantFilesTranslationResultSchema,
    InstantTranslationFilter: InstantTranslationFilterSchema,
    InstantTranslationRequest: InstantTranslationRequestSchema,
    InstantTranslationResult: InstantTranslationResultSchema,
    Invoice: InvoiceSchema,
    InvoiceLinks: InvoiceLinksSchema,
    LanguagePair: LanguagePairSchema,
    LanguageScore: LanguageScoreSchema,
    LinksMeta: LinksMetaSchema,
    Monetary: MonetarySchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
    PagingLinksMeta: PagingLinksMetaSchema,
    PagingMeta: PagingMetaSchema,
    ProfileSurvey: ProfileSurveySchema,
    Progress: ProgressSchema,
    ProgressLink: ProgressLinkSchema,
    ProgressSub: ProgressSubSchema,
    Project: ProjectSchema,
    ProjectLinks: ProjectLinksSchema,
    ProjectList: ProjectListSchema,
    ProjectSource: ProjectSourceSchema,
    ProjectStatus: ProjectStatusSchema,
    SingleString: SingleStringSchema,
    SocialMedia: SocialMediaSchema,
    StringList: StringListSchema,
    StringTranslation: StringTranslationSchema,
    StringTranslationState: StringTranslationStateSchema,
    StringWithTranslations: StringWithTranslationsSchema,
    Subscription: SubscriptionSchema,
    Tag: TagSchema,
    User: UserSchema,
    UserGroup: UserGroupSchema,
    UserLinks: UserLinksSchema,
    VendorProjectPair: VendorProjectPairSchema,
    VendorProjectRole: VendorProjectRoleSchema,
  })
  .get('/continuous_projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContinuousProjectsModel.getContinuousProjectsQuery,
    response: { 200: 'ContinuousProjectsList' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'View continuous projects',
      description:
        'View a list of continuous projects under your account. Continuous projects are those that are constantly updated, such as a CI/CD project, software project, website translation and such.',
      operationId: 'getContinuousProjects',
    },
  })
  .post('/continuous_projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContinuousProject',
    response: { 200: 'ContinuousProject' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Create a continuous project',
      description:
        'Create a new continuous project for your software, website, CI/CD translation needs.',
      operationId: 'createContinuousProject',
    },
  })
  .get('/continuous_projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getContinuousProjectParams,
    response: { 200: 'ContinuousProject', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'View a continuous project',
      description: 'View the details of a continuous project.',
      operationId: 'getContinuousProject',
    },
  })
  .post('/continuous_projects/:projectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.updateContinuousProjectParams,
    body: 'ContinuousProjectUpdateContent',
    response: { 200: 'ContinuousProject', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Update a continuous project',
      description: 'Update the details and settings of continuous project.',
      operationId: 'updateContinuousProject',
    },
  })
  .delete('/continuous_projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.deleteContinuousProjectParams,
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Delete a continuous project',
      description:
        'Delete an existing continuous project. Your project will be cancelled, and you will still be charged for the amount of translations we have done for you so far.',
      operationId: 'deleteContinuousProject',
    },
  })
  .get('/continuous_projects/:projectId/analytics-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getAnalyticsTokenParams,
    response: { 200: 'AnalyticsToken' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Get JWT token to be used in analytics dashboards',
      description: 'Get JWT token to be used in analytics dashboards',
      operationId: 'getAnalyticsToken',
    },
  })
  .post('/continuous_projects/:projectId/collect-analytics', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.collectAnalyticsParams,
    body: 'AnalyticsCollection',
    response: { 200: 'OperationStatus' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Save/collect analytics data from Active widget',
      description: 'Save/collect analytics data from Active widget',
      operationId: 'collectAnalytics',
    },
  })
  .post('/continuous_projects/:projectId/complete', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.completeParams,
    response: { 200: 'OperationStatus' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Complete continuous project',
      description: 'Complete continuous project',
      operationId: 'complete',
    },
  })
  .post('/continuous_projects/:projectId/documents/quote', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getQuoteForDocumentsParams,
    body: 'GetQuotesForDocumentsBody',
    response: { 200: 'ProjectList', 400: 'Error', 405: 'Error', 406: 'Error', 500: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Get quote for documents',
      description: 'Get a new quote for provided documents in continuous project',
      operationId: 'getQuoteForDocuments',
    },
  })
  .post('/continuous_projects/:projectId/documents/:documentId/complete', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.completeContinuousDocumentParams,
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Complete a continuous project document',
      description:
        'Complete a continuous project document. Per your project settings, a continuous project document can be target language-specific or project-wide for all target languages of the project.',
      operationId: 'completeContinuousDocument',
    },
  })
  .post('/continuous_projects/:projectId/documents/:documentId/quote', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getQuoteForDocumentParams,
    response: { 200: 'ProjectList', 400: 'Error', 405: 'Error', 406: 'Error', 500: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Get a quote for a continuous project document',
      description:
        'Get a new quote for provided document in continuous project. Per your project settings, a continuous project document can be target language-specific or project-wide for all target languages of the project.',
      operationId: 'getQuoteForDocument',
    },
  })
  .post('/continuous_projects/:projectId/languages/quote', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getQuoteForLanguagesParams,
    body: 'GetQuotesForLanguagesBody',
    response: { 200: 'ProjectList', 400: 'Error', 405: 'Error', 406: 'Error', 500: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Get quote for languages',
      description: 'Get a new quote for provided target languages in continuous project',
      operationId: 'getQuoteForLanguages',
    },
  })
  .post('/continuous_projects/:projectId/languages/:targetLanguage/complete', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.completeLanguageParams,
    response: { 200: 'OperationStatus' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Complete continuous project language',
      description: 'Complete continuous project language',
      operationId: 'completeLanguage',
    },
  })
  .post('/continuous_projects/:projectId/languages/:targetLanguage/quote', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getQuoteForLanguageParams,
    response: { 200: 'ProjectList', 400: 'Error', 405: 'Error', 406: 'Error', 500: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Get quote for language',
      description: 'Get a new quote for provided target language in continuous project',
      operationId: 'getQuoteForLanguage',
    },
  })
  .get('/continuous_projects/:projectId/subscription', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getSubscriptionParams,
    response: { 200: 'Subscription', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Get subscription for continuous project',
      description: 'Get subscription for continuous project',
      operationId: 'getSubscription',
    },
  })
  .put('/continuous_projects/:projectId/subscription', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.updateSubscriptionParams,
    body: 'Subscription',
    response: { 200: 'Subscription', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Update subscription for continuous project',
      description: 'Update subscription for continuous project',
      operationId: 'updateSubscription',
    },
  })
  .post('/continuous_projects/:projectId/subscription', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.createSubscriptionParams,
    body: 'Subscription',
    response: { 200: 'Subscription', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Create subscription for continuous project',
      description: 'Create subscription for continuous project',
      operationId: 'createSubscription',
    },
  })
  .delete('/continuous_projects/:projectId/subscription', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.deleteSubscriptionParams,
    response: { 200: 'Subscription', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Delete subscription for continuous project',
      description: 'Delete subscription for continuous project',
      operationId: 'deleteSubscription',
    },
  })
  .put('/continuous_projects/:projectId/subscription/payment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.updateSubscriptionPaymentMethodParams,
    body: 'Subscription',
    response: { 200: 'Subscription', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Update subscription payment method for continuous project',
      description: 'Update subscription payment method for continuous project',
      operationId: 'updateSubscriptionPaymentMethod',
    },
  })
  .post('/continuous_projects/:projectId/translate/:targetLanguage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.translateParams,
    body: 'InstantTranslationRequest',
    response: { 200: 'InstantTranslationResult' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Instantly translate your content',
      description:
        'Instantly translate your content with your existing TM and MT resources. This is the primary endpoint to translate your files and content on the fly, especially in CI/CD environments. This is a complex endpoint that is configured in your Active or Continuous Project dashboards. For instance, you can configure whether to use your TM, or translate missing strings via MT and then post-edit those new translations. There are various scenarios you can establish via a set of configurations.',
      operationId: 'translate',
    },
  })
  .get('/continuous_projects/:projectId/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getContinuousProjectDocumentsParams,
    query: ContinuousProjectsModel.getContinuousProjectDocumentsQuery,
    response: { 200: 'ContinuousProjectDocumentList', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'View continuous documents',
      description: 'View the documents under this continuous project',
      operationId: 'getContinuousProjectDocuments',
    },
  })
  .post('/continuous_projects/:projectId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.addDocumentParams,
    body: 'AddOrUpdateDocumentRequest',
    response: { 200: 'ContinuousProjectDocument' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Add a new document to your continuous project',
      description:
        'Add a new document to your continuous project. If the name already exists, it will update the existing document. In most scenarios, this operation will also trigger auto-translation of your document, via MT and/or TM.',
      operationId: 'addDocument',
    },
  })
  .post('/continuous_projects/:projectId/documents/progress', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.postContinuousProjectDocumentProgressParams,
    body: 'ContinuousProjectDocumentProgressBody',
    response: { 200: 'Progress', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Get continuous project document progress for multiple IDs',
      description: 'Get continuous project document progress for multiple IDs',
      operationId: 'postContinuousProjectDocumentProgress',
    },
  })
  .post('/continuous_projects/:projectId/documents/strings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.postContinuousProjectFileStringsParams,
    body: 'ContinuousProjectDocumentStringsBody',
    response: { 200: 'StringList' },
    detail: {
      tags: ['Strings'],
      summary: 'Get a list of strings and its translations in the project.',
      operationId: 'postContinuousProjectFileStrings',
    },
  })
  .get('/continuous_projects/:projectId/documents/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getContinuousProjectDocumentParams,
    response: { 200: 'ContinuousProjectDocument', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'View a continuous document',
      description: 'View the details of a source document in continuous translation project.',
      operationId: 'getContinuousProjectDocument',
    },
  })
  .post('/continuous_projects/:projectId/documents/:documentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.updateDocumentParams,
    body: 'AddOrUpdateDocumentRequest',
    response: { 200: 'ContinuousProjectDocument' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Update the document',
      description:
        'Update source document in your continuous project. In most scenarios, this operation will also trigger auto-translation of your document, via MT and/or TM.',
      operationId: 'updateDocument',
    },
  })
  .get(
    '/continuous_projects/:projectId/documents/:documentId/progress',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ContinuousProjectsModel.getContinuousProjectDocumentProgressParams,
      query: ContinuousProjectsModel.getContinuousProjectDocumentProgressQuery,
      response: { 200: 'Progress', 404: 'Error' },
      detail: {
        tags: ['ContinuousProject'],
        summary: 'Monitor progress of a continuous document',
        description:
          'Monitor the translation progress of a document in a continuous project in real-time.',
        operationId: 'getContinuousProjectDocumentProgress',
      },
    },
  )
  .get('/continuous_projects/:projectId/documents/:documentId/strings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getContinuousProjectFileStringsParams,
    response: { 200: 'StringList' },
    detail: {
      tags: ['Strings'],
      summary: 'View strings their translations in a continuous document',
      description:
        'View the strings from a document and their translations in your continuous translation project, for all target languages. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      operationId: 'getContinuousProjectFileStrings',
    },
  })
  .get('/continuous_projects/:projectId/invoices', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getContinuousProjectInvoicesParams,
    response: { 200: 'ContinuousProjectInvoices', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Invoices of a continuous project',
      description: "Get real-time access to a continuous project's invoices.",
      operationId: 'getContinuousProjectInvoices',
    },
  })
  .get('/continuous_projects/:projectId/progress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getContinuousProjectProgressParams,
    query: ContinuousProjectsModel.getContinuousProjectProgressQuery,
    response: { 200: 'ContinuousProjectProgress', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Monitor progress and status of a continous project',
      description:
        'Monitor the translation progress of an ongoing continuous project in real-time.',
      operationId: 'getContinuousProjectProgress',
    },
  })
  .get('/continuous_projects/:projectId/strings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getContinuousProjectStringsParams,
    response: { 200: 'StringList' },
    detail: {
      tags: ['Strings'],
      summary: 'View strings and translations in continuous project',
      description:
        'View the strings and their translations in your continuous translation project, for all target languages. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      operationId: 'getContinuousProjectStrings',
    },
  })
  .get('/continuous_projects/:projectId/strings/cached', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getTranslationCacheParams,
    query: ContinuousProjectsModel.getTranslationCacheQuery,
    response: { 200: 'ContinuousProjectCache' },
    detail: {
      tags: ['Strings'],
      summary: 'View cached strings translations in continuous project',
      description:
        'MotaWord caches your account intensively (and in a smart way) in real-time translation environments. This endpoint will return the currently cached strings and translations in your continuous translation project.',
      operationId: 'getTranslationCache',
    },
  })
  .delete('/continuous_projects/:projectId/strings/cached', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.clearTranslationCacheParams,
    query: ContinuousProjectsModel.clearTranslationCacheQuery,
    response: { 200: 'OperationStatus' },
    detail: {
      tags: ['Strings'],
      summary: 'Clear translation cache',
      description: 'Clear/delete continuous project translation cache.',
      operationId: 'clearTranslationCache',
    },
  })
  .post('/continuous_projects/:projectId/strings/recache-tms', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.recacheTranslationsParams,
    query: ContinuousProjectsModel.recacheTranslationsQuery,
    response: { 200: 'OperationStatus' },
    detail: {
      tags: ['Strings'],
      summary: 'Recache translations',
      description: 'Recache translations for the continuous project.',
      operationId: 'recacheTranslations',
    },
  })
  .get('/continuous_projects/:projectId/widgets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getActiveWidgetsParams,
    response: { 200: 'ActiveWidgetList', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'View Active widgets',
      description:
        'View a list of widgets in your Active project to be used in your website. Most website-specific configuration is provided via widgets.',
      operationId: 'getActiveWidgets',
    },
  })
  .post('/continuous_projects/:projectId/widgets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.createActiveWidgetParams,
    body: 'ActiveWidget',
    response: { 200: 'ActiveWidget', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Create a new Active widget',
      description:
        'Create a new widget for your Active project to be used in your website. Most website-specific configuration is provided via widgets. This does not create a new Active project, just a separate widget.',
      operationId: 'createActiveWidget',
    },
  })
  .get('/continuous_projects/:projectId/widgets/:widgetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.getActiveWidgetParams,
    response: { 200: 'ActiveWidget', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'View an Active widget',
      description:
        'View the details of an Active widget to be used in your website. Most website-specific configuration is provided via widgets.',
      operationId: 'getActiveWidget',
    },
  })
  .post('/continuous_projects/:projectId/widgets/:widgetId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.updateActiveWidgetParams,
    body: 'ActiveWidget',
    response: { 200: 'ActiveWidget', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Update Active widget settings.',
      description: 'Update Active widget settings.',
      operationId: 'updateActiveWidget',
    },
  })
  .delete('/continuous_projects/:projectId/widgets/:widgetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.deleteActiveWidgetParams,
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Delete a single widget for this Active project',
      description: 'Delete a single widget for this Active project',
      operationId: 'deleteActiveWidget',
    },
  })
  .post('/continuous_projects/:projectId/widgets/:widgetId/reset-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContinuousProjectsModel.resetActiveWidgetTokenParams,
    response: { 200: 'ActiveWidget', 404: 'Error' },
    detail: {
      tags: ['ContinuousProject'],
      summary: 'Reset Active widget token',
      description:
        'Reset the public token used with your Active widget. This token is used when communicating from your environment to MotaWord systems for translation, analytics and meta.',
      operationId: 'resetActiveWidgetToken',
    },
  })
