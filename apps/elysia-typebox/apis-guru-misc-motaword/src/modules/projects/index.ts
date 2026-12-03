import { Elysia, t } from 'elysia'
import {
  ActivitySchema,
  ActivityLinksSchema,
  ActivityListSchema,
  AddressSchema,
  AsyncOperationStatusSchema,
  AsyncOperationStatusEnumSchema,
  BillingAddressSchema,
  CMSchema,
  CallbackResultSchema,
  CancelProjectRequestSchema,
  CommentSchema,
  CommentLinksSchema,
  CommentListSchema,
  DocumentSchema,
  DocumentLinksSchema,
  DocumentListSchema,
  DocumentUpdatesSchema,
  DocumentUploadRequestSchema,
  ErrorSchema,
  GlossarySchema,
  GlossaryListSchema,
  GlossaryUploadRequestSchema,
  HrefSchema,
  InvoiceSchema,
  InvoiceLinksSchema,
  LanguagePairSchema,
  LanguageScoreSchema,
  LinkedSourceDocumentSchema,
  LinksMetaSchema,
  ManualFileSchema,
  NewProjectSchema,
  NewSalesActivitySchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
  PackageSchema,
  PackageStatusSchema,
  PackageStatusEnumSchema,
  PagingLinksMetaSchema,
  PagingMetaSchema,
  ProfileSurveySchema,
  ProgressSchema,
  ProgressLinkSchema,
  ProgressSubSchema,
  ProjectSchema,
  ProjectIdSchema,
  ProjectLaunchResponseSchema,
  ProjectLaunchResponseEnumSchema,
  ProjectLinksSchema,
  ProjectListSchema,
  ProjectPaymentSchema,
  ProjectSourceSchema,
  ProjectStatusSchema,
  ProjectUpdateSchema,
  ReportContentSchema,
  SalesActivitiesSchema,
  SalesActivitySchema,
  SingleStringSchema,
  SocialMediaSchema,
  StringListSchema,
  StringTranslationSchema,
  StringTranslationStateSchema,
  StringWithTranslationsSchema,
  StyleGuideSchema,
  StyleGuideListSchema,
  StyleGuideUploadRequestSchema,
  TagSchema,
  UserSchema,
  UserGroupSchema,
  UserLinksSchema,
  UserListSchema,
  VendorProjectPairSchema,
  VendorProjectRoleSchema,
  WebhookSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    Activity: ActivitySchema,
    ActivityLinks: ActivityLinksSchema,
    ActivityList: ActivityListSchema,
    Address: AddressSchema,
    AsyncOperationStatus: AsyncOperationStatusSchema,
    AsyncOperationStatusEnum: AsyncOperationStatusEnumSchema,
    BillingAddress: BillingAddressSchema,
    CM: CMSchema,
    CallbackResult: CallbackResultSchema,
    CancelProjectRequest: CancelProjectRequestSchema,
    Comment: CommentSchema,
    CommentLinks: CommentLinksSchema,
    CommentList: CommentListSchema,
    Document: DocumentSchema,
    DocumentLinks: DocumentLinksSchema,
    DocumentList: DocumentListSchema,
    DocumentUpdates: DocumentUpdatesSchema,
    DocumentUploadRequest: DocumentUploadRequestSchema,
    Error: ErrorSchema,
    Glossary: GlossarySchema,
    GlossaryList: GlossaryListSchema,
    GlossaryUploadRequest: GlossaryUploadRequestSchema,
    Href: HrefSchema,
    Invoice: InvoiceSchema,
    InvoiceLinks: InvoiceLinksSchema,
    LanguagePair: LanguagePairSchema,
    LanguageScore: LanguageScoreSchema,
    LinkedSourceDocument: LinkedSourceDocumentSchema,
    LinksMeta: LinksMetaSchema,
    ManualFile: ManualFileSchema,
    NewProject: NewProjectSchema,
    NewSalesActivity: NewSalesActivitySchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
    Package: PackageSchema,
    PackageStatus: PackageStatusSchema,
    PackageStatusEnum: PackageStatusEnumSchema,
    PagingLinksMeta: PagingLinksMetaSchema,
    PagingMeta: PagingMetaSchema,
    ProfileSurvey: ProfileSurveySchema,
    Progress: ProgressSchema,
    ProgressLink: ProgressLinkSchema,
    ProgressSub: ProgressSubSchema,
    Project: ProjectSchema,
    ProjectId: ProjectIdSchema,
    ProjectLaunchResponse: ProjectLaunchResponseSchema,
    ProjectLaunchResponseEnum: ProjectLaunchResponseEnumSchema,
    ProjectLinks: ProjectLinksSchema,
    ProjectList: ProjectListSchema,
    ProjectPayment: ProjectPaymentSchema,
    ProjectSource: ProjectSourceSchema,
    ProjectStatus: ProjectStatusSchema,
    ProjectUpdate: ProjectUpdateSchema,
    ReportContent: ReportContentSchema,
    SalesActivities: SalesActivitiesSchema,
    SalesActivity: SalesActivitySchema,
    SingleString: SingleStringSchema,
    SocialMedia: SocialMediaSchema,
    StringList: StringListSchema,
    StringTranslation: StringTranslationSchema,
    StringTranslationState: StringTranslationStateSchema,
    StringWithTranslations: StringWithTranslationsSchema,
    StyleGuide: StyleGuideSchema,
    StyleGuideList: StyleGuideListSchema,
    StyleGuideUploadRequest: StyleGuideUploadRequestSchema,
    Tag: TagSchema,
    User: UserSchema,
    UserGroup: UserGroupSchema,
    UserLinks: UserLinksSchema,
    UserList: UserListSchema,
    VendorProjectPair: VendorProjectPairSchema,
    VendorProjectRole: VendorProjectRoleSchema,
    Webhook: WebhookSchema,
  })
  .get('/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.getProjectsQuery,
    response: { 200: 'ProjectList' },
    detail: {
      tags: ['Project'],
      summary: 'View your translation projects',
      description:
        'View the translation projects ordered in your account. If you have the related permission (configured by your account administrator), you can view the projects of your colleagues under the same company account.',
      operationId: 'getProjects',
    },
  })
  .post('/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewProject',
    response: { 200: 'Project', 400: 'Error', 405: 'Error', 406: 'Error', 500: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Create a new project',
      description:
        'Create a new translation project. Projects are not launched (you are not charged) until you `/launch` the created project.',
      operationId: 'createProject',
    },
  })
  .get('/projects/from-internal-id/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getQuoteIdFromInternalIdParams,
    response: { 200: 'ProjectId', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Get Quote Id',
      description: 'Get Quote Id',
      operationId: 'getQuoteIdFromInternalId',
    },
  })
  .get('/projects/vendor', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.getVendorProjectsQuery,
    response: { 200: 'ProjectList', 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'List projects as a vendor',
      description:
        'Get a list of projects that are available to you to work on as a vendor. This is not a list of projects that you ordered as a customer.',
      operationId: 'getVendorProjects',
    },
  })
  .get('/projects/:projectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectParams,
    query: ProjectsModel.getProjectQuery,
    response: { 200: 'Project', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'View a translation project',
      description: 'View the details of a translation project in your account.',
      operationId: 'getProject',
    },
  })
  .put('/projects/:projectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateProjectParams,
    body: 'ProjectUpdate',
    response: { 200: 'Project', 404: 'Error', 406: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Update project info and settings',
      operationId: 'updateProject',
    },
  })
  .delete('/projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteProjectParams,
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Delete your translation project',
      description:
        "If you haven't launched your translation project yet, we will delete it. If MotaWord already started working on your project, we will cancel the project and refund the volume that we haven't worked on yet.",
      operationId: 'deleteProject',
    },
  })
  .post('/projects/:projectId/assign-cm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.assignCMParams,
    body: 'CM',
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: { tags: ['Project'], summary: 'Assign a CM to the project', operationId: 'assignCM' },
  })
  .get('/projects/:projectId/callback/:actionType', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.triggerCallbackParams,
    response: { 200: 'CallbackResult', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Trigger a call to your callback URL related to this project.',
      description: 'Trigger a call to your callback URL related to this project.',
      operationId: 'triggerCallback',
    },
  })
  .post('/projects/:projectId/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.cancelProjectParams,
    body: 'CancelProjectRequest',
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Cancel your translation project',
      description:
        "If you haven't launched your translation project yet, we will delete it. If MotaWord already started working on your project, we will cancel the project and refund the volume that we haven't worked on yet.",
      operationId: 'cancelProject',
    },
  })
  .post('/projects/:projectId/deliver', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deliverProjectParams,
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Deliver project',
      description:
        'Deliver project to the owner of the project. You can also download your translations in `/package` and `/download` endpoints.',
      operationId: 'deliverProject',
    },
  })
  .get('/projects/:projectId/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.downloadParams,
    response: { 200: t.Void(), 402: 'Error', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Download your translated project',
      description:
        "Download the latest translation package. You must have requested a `/package` call beforehand and wait until the packaging status is 'completed'.",
      operationId: 'download',
    },
  })
  .get('/projects/:projectId/download/:language', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.downloadLanguageParams,
    response: { 200: t.Void(), 402: 'Error', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Download your translated project language',
      description:
        "Download the latest translation package for your target language. You must have requested a `/package` call beforehand and wait until the packaging status is 'completed'.",
      operationId: 'downloadLanguage',
    },
  })
  .post('/projects/:projectId/email-quote', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.sendQuoteEmailParams,
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Send a quote email',
      description: 'Send a quote email',
      operationId: 'sendQuoteEmail',
    },
  })
  .get('/projects/:projectId/invoice', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getInvoiceParams,
    response: { 200: 'Invoice', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'View project invoice',
      description: 'View your invoice details for your translation project.',
      operationId: 'getInvoice',
    },
  })
  .get('/projects/:projectId/invoice.html', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.downloadHtmlInvoiceParams,
    response: { 200: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Download project invoice (HTML)',
      description:
        'Download your project invoice as HTML. This is useful when you want to show your users the invoice in a webpage.',
      operationId: 'downloadHtmlInvoice',
    },
  })
  .get('/projects/:projectId/invoice.pdf', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.downloadPdfInvoiceParams,
    response: { 200: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Download project invoice (PDF)',
      description:
        'Download your project invoice as PDF. Your invoice may be in "unpaid" status, in which case youn can see the payment instructions in the PDF file.',
      operationId: 'downloadPdfInvoice',
    },
  })
  .post('/projects/:projectId/launch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.launchProjectParams,
    body: 'ProjectPayment',
    response: { 200: 'ProjectLaunchResponse', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Launch your translation project',
      description:
        'Launch your translation project so MotaWord can actually start working on your translation.',
      operationId: 'launchProject',
    },
  })
  .post('/projects/:projectId/package', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.packageModuleParams,
    query: ProjectsModel.packageModuleQuery,
    response: { 200: t.Void(), 402: 'Error', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Package your translated project',
      description:
        'Package the translations in your project, prepare translated documents and make it ready to be downloaded. Once packaged, you can download your translated project.',
      operationId: 'package',
    },
  })
  .get('/projects/:projectId/package/check', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.trackPackageParams,
    query: ProjectsModel.trackPackageQuery,
    response: { 200: 'PackageStatus', 402: 'Error', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Track translation packaging status',
      description:
        'Track the packaging status of your translations, by using the `key` from packaging request. Once packaging is completed, you can download your translations via `/download` endpoints.',
      operationId: 'trackPackage',
    },
  })
  .post('/projects/:projectId/package/:language', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.packageLanguageParams,
    query: ProjectsModel.packageLanguageQuery,
    response: { 200: 'Package', 402: 'Error', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Package your translated project language',
      description:
        'Package the translations in your project for a specific target language, prepare translated documents and make it ready to be downloaded. Once packaged, you can download your translated project in this target language.',
      operationId: 'packageLanguage',
    },
  })
  .get('/projects/:projectId/progress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProgressParams,
    query: ProjectsModel.getProgressQuery,
    response: { 200: 'Progress', 402: 'Error', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'View progress of a project',
      description: 'Monitor the translation progress of an already launched project in real-time.',
      operationId: 'getProgress',
    },
  })
  .post('/projects/:projectId/recreate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.recreateProjectParams,
    response: { 200: 'OperationStatus', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary:
        'Recreate your translation project from scratch. This is a risky action, you will lose current translations.',
      operationId: 'recreateProject',
    },
  })
  .post('/projects/:projectId/reports', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.submitProjectReportsParams,
    body: 'ReportContent',
    response: { 200: 'OperationStatus', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Submit feedback report for a project',
      operationId: 'submitProjectReports',
    },
  })
  .get('/projects/:projectId/sales/activities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getSalesActivitiesParams,
    query: ProjectsModel.getSalesActivitiesQuery,
    response: { 200: 'SalesActivities', 404: 'Error' },
    detail: {
      tags: ['Activity'],
      summary: 'Get sales activities for a project',
      operationId: 'getSalesActivities',
    },
  })
  .post('/projects/:projectId/sales/activities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.insertSalesActivityParams,
    body: 'NewSalesActivity',
    response: { 200: 'OperationStatus', 400: 'Error' },
    detail: {
      tags: ['Activity'],
      summary: 'Insert sales activity for a project',
      operationId: 'insertSalesActivity',
    },
  })
  .get('/projects/:projectId/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectWebhooksParams,
    response: { 200: 'Project', 404: 'Error' },
    detail: {
      tags: ['Project Webhooks'],
      summary: 'View project webhooks',
      description:
        'This endpoint returns Project entity which contains `callback_url` field for webhook URL. Currently projects can have only 1 webhook registered.',
      operationId: 'getProjectWebhooks',
    },
  })
  .put('/projects/:projectId/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateProjectWebhookParams,
    body: 'Webhook',
    response: { 200: 'Project', 404: 'Error' },
    detail: {
      tags: ['Project Webhooks'],
      summary: 'Update project webhook',
      description: 'Update project webhook URL',
      operationId: 'updateProjectWebhook',
    },
  })
  .post('/projects/:projectId/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.postProjectWebhookParams,
    body: 'Webhook',
    response: { 200: 'Project', 404: 'Error' },
    detail: {
      tags: ['Project Webhooks'],
      summary: 'Update project webhook',
      description: 'Update project webhook URL',
      operationId: 'postProjectWebhook',
    },
  })
  .delete('/projects/:projectId/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteProjectWebhookParams,
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['Project Webhooks'],
      summary: 'Delete project webhooks',
      description:
        'Delete project webhooks. Projects currently support registering only 1 webhook. This endpoint deletes the previously registered webhook.',
      operationId: 'deleteProjectWebhook',
    },
  })
  .get('/projects/:projectId/activities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getActivitiesParams,
    query: ProjectsModel.getActivitiesQuery,
    response: { 200: 'ActivityList', 404: 'Error' },
    detail: {
      tags: ['Activity'],
      summary: 'Monitor project activities',
      description:
        'Get a list of real-time activities in the project, such as translation suggestion and translation approval.',
      operationId: 'getActivities',
    },
  })
  .get('/projects/:projectId/activities/:activityId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getActivityParams,
    response: { 200: 'Activity', 404: 'Error' },
    detail: {
      tags: ['Activity'],
      summary: 'View an activity',
      description: 'View the details of an activity in the project.',
      operationId: 'getActivity',
    },
  })
  .post('/projects/:projectId/activities/:activityId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.submitCommentParams,
    body: 'Comment',
    response: { 200: 'Comment', 404: 'Error' },
    detail: {
      tags: ['Activity'],
      summary: 'Submit comment to an activity',
      description:
        'Submit a comment to an activity in the project, such as translation or editing.',
      operationId: 'submitComment',
    },
  })
  .get('/projects/:projectId/activities/:activityId/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getActivityCommentsParams,
    response: { 200: 'CommentList', 404: 'Error' },
    detail: {
      tags: ['Activity'],
      summary: 'View activity comments',
      description: 'View a list of comments added to this activity.',
      operationId: 'getActivityComments',
    },
  })
  .get('/projects/:projectId/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getCommentsParams,
    query: ProjectsModel.getCommentsQuery,
    response: { 200: 'CommentList', 404: 'Error' },
    detail: {
      tags: ['Activity'],
      summary: 'View all project comments',
      description: 'View a list of activity comments in the project.',
      operationId: 'getComments',
    },
  })
  .get('/projects/:projectId/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectDocumentsParams,
    query: ProjectsModel.getProjectDocumentsQuery,
    response: { 200: 'DocumentList', 404: 'Error' },
    detail: {
      tags: ['Project Document'],
      summary: 'View project source documents',
      description: 'Get a list of source files you uploaded to be translated in your project.',
      operationId: 'getProjectDocuments',
    },
  })
  .post('/projects/:projectId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createProjectDocumentParams,
    body: 'DocumentUpdates',
    response: {
      200: 'DocumentList',
      400: 'Error',
      404: 'Error',
      405: 'Error',
      406: 'Error',
      409: 'Error',
    },
    detail: {
      tags: ['Project Document'],
      summary: 'Upload a new document',
      description: 'Upload a new document',
      operationId: 'createProjectDocument',
    },
  })
  .get('/projects/:projectId/documents/:documentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectDocumentParams,
    query: ProjectsModel.getProjectDocumentQuery,
    response: { 200: 'Document', 404: 'Error' },
    detail: {
      tags: ['Project Document'],
      summary: 'View a project source document',
      description:
        'View the details of a source file you uploaded to be translated in your project.',
      operationId: 'getProjectDocument',
    },
  })
  .post('/projects/:projectId/documents/:documentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateProjectDocumentParams,
    body: 'DocumentUploadRequest',
    response: {
      200: 'Document',
      400: 'Error',
      404: 'Error',
      405: 'Error',
      406: 'Error',
      409: 'Error',
    },
    detail: {
      tags: ['Project Document'],
      summary: 'Update the document.',
      description: 'Update the document. File name and contents will replaced with the new one.',
      operationId: 'updateProjectDocument',
    },
  })
  .delete('/projects/:projectId/documents/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteProjectDocumentParams,
    response: { 200: 'OperationStatus', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Project Document'],
      summary: 'Delete the document',
      description: 'Delete the document',
      operationId: 'deleteProjectDocument',
    },
  })
  .get('/projects/:projectId/documents/:documentId/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.downloadProjectDocumentParams,
    response: { 200: ProjectsModel.downloadProjectDocumentResponse200, 404: 'Error' },
    detail: {
      tags: ['Project Document'],
      summary: 'Download a project source document',
      description: 'Download an actual source file you uploaded to be translated in your project.',
      operationId: 'downloadProjectDocument',
    },
  })
  .get('/projects/:projectId/documents/:documentId/translations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getDocumentTranslationsParams,
    response: { 200: 'StringList' },
    detail: {
      tags: ['Strings'],
      summary: 'View strings and translations of a document',
      description:
        'View the strings and their translations in your translation project for the specified source document. The list of translations is live if your project is not completed yet. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      operationId: 'getDocumentTranslations',
    },
  })
  .get(
    '/projects/:projectId/documents/:documentId/translations/download/:language',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.downloadTranslatedDocumentForLanguageParams,
      query: ProjectsModel.downloadTranslatedDocumentForLanguageQuery,
      response: { 200: t.Void(), 404: 'Error' },
      detail: {
        tags: ['Project Document'],
        summary: 'Download translated document',
        description: 'Download translated document in the given target language.',
        operationId: 'downloadTranslatedDocumentForLanguage',
      },
    },
  )
  .get('/projects/:projectId/documents/:documentId/translations/:language', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getDocumentTranslationsForLanguageParams,
    response: { 200: 'StringList' },
    detail: {
      tags: ['Strings'],
      summary: 'View strings and translations of a document for target language',
      description:
        'View the strings and their translations in the given target language for the specified source document. The list of translations is live if your project is not completed yet. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      operationId: 'getDocumentTranslationsForLanguage',
    },
  })
  .get('/projects/:projectId/glossaries', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getGlossariesParams,
    response: { 200: 'GlossaryList', 404: 'Error' },
    detail: {
      tags: ['Glossary'],
      summary: 'View glossaries',
      description: 'View a list of glossaries previously uploaded to the project.',
      operationId: 'getGlossaries',
    },
  })
  .post('/projects/:projectId/glossaries', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createGlossaryParams,
    body: 'GlossaryUploadRequest',
    response: {
      200: 'Glossary',
      400: 'Error',
      404: 'Error',
      405: 'Error',
      406: 'Error',
      409: 'Error',
    },
    detail: {
      tags: ['Glossary'],
      summary: 'Upload a glossary file',
      description:
        'Upload a new glossary file to your project to be used during translation. Glossaries can be CSV or TBX files.',
      operationId: 'createGlossary',
    },
  })
  .get('/projects/:projectId/glossaries/:glossaryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getGlossaryParams,
    response: { 200: 'Glossary', 404: 'Error' },
    detail: {
      tags: ['Glossary'],
      summary: 'View a glossary',
      description: 'View the details of a glossary file uploaded to a project.',
      operationId: 'getGlossary',
    },
  })
  .put('/projects/:projectId/glossaries/:glossaryId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateGlossaryParams,
    body: 'GlossaryUploadRequest',
    response: { 200: 'Glossary', 400: 'Error', 404: 'Error', 405: 'Error', 409: 'Error' },
    detail: {
      tags: ['Glossary'],
      summary: 'Update a glossary',
      description:
        'Update the existing glossary file in the project. Public users are allowed to have only 1 glossary per project and file name and contents will replaced with the new glossary file that you are uploading via this endpoint.',
      operationId: 'updateGlossary',
    },
  })
  .delete('/projects/:projectId/glossaries/:glossaryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteGlossaryParams,
    response: { 200: 'OperationStatus', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Glossary'],
      summary: 'Delete a glossary',
      description: 'Delete the existing glossary from the project.',
      operationId: 'deleteGlossary',
    },
  })
  .get('/projects/:projectId/glossaries/:glossaryId/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.downloadGlossaryParams,
    response: { 200: ProjectsModel.downloadGlossaryResponse200, 404: 'Error' },
    detail: {
      tags: ['Glossary'],
      summary: 'Download a glossary',
      description: 'Download a previously uploaded glossary file.',
      operationId: 'downloadGlossary',
    },
  })
  .get('/projects/:projectId/strings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectStringsParams,
    response: { 200: 'StringList' },
    detail: {
      tags: ['Strings'],
      summary: 'View project strings and translations',
      description:
        'View the strings and their translations in your translation project, for all target languages. The list of translations is live if your project is not completed yet. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      operationId: 'getProjectStrings',
    },
  })
  .post('/projects/:projectId/strings/package', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.packageProjectTranslationMemoryParams,
    query: ProjectsModel.packageProjectTranslationMemoryQuery,
    response: { 200: 'AsyncOperationStatus' },
    detail: {
      tags: ['Strings'],
      summary: 'Download project translation memory',
      description: 'Package and download project translation memory in TMX format',
      operationId: 'packageProjectTranslationMemory',
    },
  })
  .get('/projects/:projectId/strings/package/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.packageProjectTranslationMemoryStatusParams,
    query: ProjectsModel.packageProjectTranslationMemoryStatusQuery,
    response: { 200: 'AsyncOperationStatus' },
    detail: {
      tags: ['Strings'],
      summary: 'Check translation memory packaging status',
      description:
        'Check translation memory packaging status for async packaging requests, using the key returned from strings/package call.',
      operationId: 'packageProjectTranslationMemoryStatus',
    },
  })
  .post('/projects/:projectId/strings/:languageCode/package', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.packageProjectTranslationMemoryForLanguageParams,
    query: ProjectsModel.packageProjectTranslationMemoryForLanguageQuery,
    response: { 200: 'AsyncOperationStatus' },
    detail: {
      tags: ['Strings'],
      summary: 'Download language-specific project translation memory',
      description:
        'Package and download project translation memory in TMX format for a specific target language.',
      operationId: 'packageProjectTranslationMemoryForLanguage',
    },
  })
  .get('/projects/:projectId/strings/:languageCode/package/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.packageProjectTranslationMemoryForLanguageStatusParams,
    query: ProjectsModel.packageProjectTranslationMemoryForLanguageStatusQuery,
    response: { 200: 'AsyncOperationStatus' },
    detail: {
      tags: ['Strings'],
      summary: 'Check language-specific translation memory packaging status',
      description:
        'Check translation memory packaging status for async packaging requests, using the key returned from strings/package call.',
      operationId: 'packageProjectTranslationMemoryForLanguageStatus',
    },
  })
  .get('/projects/:projectId/strings/:languageCode', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectStringsForLanguageParams,
    response: { 200: 'StringList' },
    detail: {
      tags: ['Strings'],
      summary: 'View strings and translations for target language',
      description:
        'View the strings and their translations in your translation project for the specified target language. The list of translations is live if your project is not completed yet. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      operationId: 'getProjectStringsForLanguage',
    },
  })
  .get('/projects/:projectId/styleguides', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getStyleGuidesParams,
    query: ProjectsModel.getStyleGuidesQuery,
    response: { 200: 'StyleGuideList', 404: 'Error' },
    detail: {
      tags: ['Style Guide'],
      summary: 'View style guides',
      description: 'View a list of style guides in your project.',
      operationId: 'getStyleGuides',
    },
  })
  .post('/projects/:projectId/styleguides', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createStyleGuideParams,
    body: 'StyleGuideUploadRequest',
    response: { 200: 'StyleGuideList', 400: 'Error', 404: 'Error', 405: 'Error', 409: 'Error' },
    detail: {
      tags: ['Style Guide'],
      summary: 'Upload a new style guide',
      description: 'Upload a new style guide',
      operationId: 'createStyleGuide',
    },
  })
  .get('/projects/:projectId/styleguides/:styleGuideId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getStyleGuideParams,
    query: ProjectsModel.getStyleGuideQuery,
    response: { 200: 'StyleGuide', 404: 'Error' },
    detail: {
      tags: ['Style Guide'],
      summary: 'View a style guide',
      description: 'View the details of a style guide uploaded to a project',
      operationId: 'getStyleGuide',
    },
  })
  .put('/projects/:projectId/styleguides/:styleGuideId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateStyleGuideParams,
    body: 'StyleGuideUploadRequest',
    response: { 200: 'StyleGuide', 400: 'Error', 404: 'Error', 405: 'Error', 409: 'Error' },
    detail: {
      tags: ['Style Guide'],
      summary: 'Update a style guide',
      description:
        'Update the existing style guide in the project. Public users are allowed to have only 1 style guide per project and file name and contents will replaced with the new style guide that you are uploading via this endpoint.',
      operationId: 'updateStyleGuide',
    },
  })
  .delete('/projects/:projectId/styleguides/:styleGuideId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteStyleGuideParams,
    response: { 200: 'OperationStatus', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Style Guide'],
      summary: 'Delete a style guide',
      description: 'Delete the existing style guide from the project.',
      operationId: 'deleteStyleGuide',
    },
  })
  .get('/projects/:projectId/styleguides/:styleGuideId/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.downloadStyleGuideParams,
    response: { 200: ProjectsModel.downloadStyleGuideResponse200, 404: 'Error' },
    detail: {
      tags: ['Style Guide'],
      summary: 'Download a style guide',
      description: 'Download a previously uploaded style guide file.',
      operationId: 'downloadStyleGuide',
    },
  })
  .get('/projects/:projectId/translations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectTranslationsParams,
    response: { 200: 'StringList' },
    detail: {
      tags: ['Strings'],
      summary: 'Deprecated. Use /projects/{projectId}/strings instead.',
      operationId: 'getProjectTranslations',
    },
  })
  .get('/projects/:projectId/translations/:language', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectTranslationsForLanguageParams,
    response: { 200: 'StringList' },
    detail: {
      tags: ['Strings'],
      summary: 'Deprecated. use /projects/{projectId}/strings/{language} instead.',
      operationId: 'getProjectTranslationsForLanguage',
    },
  })
  .get('/projects/:projectId/vendors', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectVendorsParams,
    response: { 200: 'UserList', 402: 'Error', 404: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Get a list of vendors.',
      description: 'Get a list of vendors.',
      operationId: 'getProjectVendors',
    },
  })
  .get('/:userId/projects/vendor', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getVendorProjectsByUserIdParams,
    query: ProjectsModel.getVendorProjectsByUserIdQuery,
    response: { 200: 'ProjectList', 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Get a list of user/vendor projects',
      description: 'Get a list of user/vendor projects',
      operationId: 'getVendorProjectsByUserId',
    },
  })
