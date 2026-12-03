import { Elysia, t } from 'elysia'
import {
  AbTestCreateRequestVNextSchema,
  AggregateEmailStatisticsSchema,
  CollectionResponseWithTotalEmailStatisticIntervalSchema,
  CollectionResponseWithTotalPublicEmailSchema,
  CollectionResponseWithTotalPublicEmailVersionSchema,
  EmailCloneRequestVNextSchema,
  EmailCreateRequestSchema,
  EmailStatisticIntervalSchema,
  EmailStatisticsDataSchema,
  EmailUpdateRequestSchema,
  IntervalSchema,
  NextPageSchema,
  PagingSchema,
  PreviousPageSchema,
  PublicButtonStyleSettingsSchema,
  PublicDividerStyleSettingsSchema,
  PublicEmailSchema,
  PublicEmailContentSchema,
  PublicEmailFromDetailsSchema,
  PublicEmailRecipientsSchema,
  PublicEmailStyleSettingsSchema,
  PublicEmailSubscriptionDetailsSchema,
  PublicEmailTestingDetailsSchema,
  PublicEmailToDetailsSchema,
  PublicEmailVersionSchema,
  PublicFontStyleSchema,
  PublicRssEmailDetailsSchema,
  PublicWebversionDetailsSchema,
  SmartEmailFieldSchema,
  VersionPublicEmailSchema,
  VersionUserSchema,
} from '../../components/schemas'
import { MarketingModel } from './model'

export const marketing = new Elysia()
  .model({
    AbTestCreateRequestVNext: AbTestCreateRequestVNextSchema,
    AggregateEmailStatistics: AggregateEmailStatisticsSchema,
    CollectionResponseWithTotalEmailStatisticInterval:
      CollectionResponseWithTotalEmailStatisticIntervalSchema,
    CollectionResponseWithTotalPublicEmail: CollectionResponseWithTotalPublicEmailSchema,
    CollectionResponseWithTotalPublicEmailVersion:
      CollectionResponseWithTotalPublicEmailVersionSchema,
    EmailCloneRequestVNext: EmailCloneRequestVNextSchema,
    EmailCreateRequest: EmailCreateRequestSchema,
    EmailStatisticInterval: EmailStatisticIntervalSchema,
    EmailStatisticsData: EmailStatisticsDataSchema,
    EmailUpdateRequest: EmailUpdateRequestSchema,
    Interval: IntervalSchema,
    NextPage: NextPageSchema,
    Paging: PagingSchema,
    PreviousPage: PreviousPageSchema,
    PublicButtonStyleSettings: PublicButtonStyleSettingsSchema,
    PublicDividerStyleSettings: PublicDividerStyleSettingsSchema,
    PublicEmail: PublicEmailSchema,
    PublicEmailContent: PublicEmailContentSchema,
    PublicEmailFromDetails: PublicEmailFromDetailsSchema,
    PublicEmailRecipients: PublicEmailRecipientsSchema,
    PublicEmailStyleSettings: PublicEmailStyleSettingsSchema,
    PublicEmailSubscriptionDetails: PublicEmailSubscriptionDetailsSchema,
    PublicEmailTestingDetails: PublicEmailTestingDetailsSchema,
    PublicEmailToDetails: PublicEmailToDetailsSchema,
    PublicEmailVersion: PublicEmailVersionSchema,
    PublicFontStyle: PublicFontStyleSchema,
    PublicRssEmailDetails: PublicRssEmailDetailsSchema,
    PublicWebversionDetails: PublicWebversionDetailsSchema,
    SmartEmailField: SmartEmailFieldSchema,
    VersionPublicEmail: VersionPublicEmailSchema,
    VersionUser: VersionUserSchema,
  })
  .get('/marketing/emails/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.getMarketingEmails202609MarketingEmailsV3Query,
    response: { 200: 'CollectionResponseWithTotalPublicEmail', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List Emails',
      description:
        'Retrieve a list of marketing emails from your HubSpot account. This endpoint allows you to filter emails based on various criteria such as publication date, creation date, update date, and more. You can also control the number of results per page and include additional statistics or properties in the response.',
      operationId: 'get-/marketing/emails/2026-09_/marketing/emails/v3',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .post('/marketing/emails/2026-09', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailCreateRequest',
    response: { 201: 'PublicEmail', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create Email',
      description:
        'Create a new marketing email in your HubSpot account using the specified parameters. This endpoint allows you to define the content, settings, and other details of the email. Upon successful creation, the URL of the newly created email resource is returned.',
      operationId: 'post-/marketing/emails/2026-09_/marketing/emails/v3',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .post('/marketing/emails/2026-09/ab-test/create-variation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AbTestCreateRequestVNext',
    response: { 201: 'PublicEmail', default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Create an A/B test variation of a marketing email',
      description:
        "Create a variation of a marketing email for an A/B test. The new variation will be created as a draft. If an active variation already exists, a new one won't be created.",
      operationId: 'post-/marketing/emails/2026-09/ab-test/create-variation_createAbTestVariation',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .post('/marketing/emails/2026-09/clone', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailCloneRequestVNext',
    response: { 200: 'PublicEmail', default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Clone a marketing email',
      description:
        'This will create a duplicate email with the same properties as the original, with the exception of a unique ID.',
      operationId: 'post-/marketing/emails/2026-09/clone_clone',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .get('/marketing/emails/2026-09/statistics/histogram', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.getMarketingEmails202609StatisticsHistogramGetHistogramQuery,
    response: { 200: 'CollectionResponseWithTotalEmailStatisticInterval', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get aggregated statistic intervals',
      description:
        'Get aggregated statistics in intervals for a specified time span. Each interval contains aggregated statistics of the emails that were sent in that time.',
      operationId: 'get-/marketing/emails/2026-09/statistics/histogram_getHistogram',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .get('/marketing/emails/2026-09/statistics/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.getMarketingEmails202609StatisticsListGetEmailsListQuery,
    response: { 200: 'AggregateEmailStatistics', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get aggregated statistics',
      description:
        'Use this endpoint to get aggregated statistics of emails sent in a specified time span. It also returns the list of emails that were sent during the time span.',
      operationId: 'get-/marketing/emails/2026-09/statistics/list_getEmailsList',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .get('/marketing/emails/2026-09/:emailId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingEmails202609EmailIdGetByIdParams,
    query: MarketingModel.getMarketingEmails202609EmailIdGetByIdQuery,
    response: { 200: 'PublicEmail', default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Get the details of a specified marketing email',
      description: 'Get the details for a marketing email.',
      operationId: 'get-/marketing/emails/2026-09/{emailId}_getById',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .delete('/marketing/emails/2026-09/:emailId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.deleteMarketingEmails202609EmailIdArchiveParams,
    query: MarketingModel.deleteMarketingEmails202609EmailIdArchiveQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Delete a marketing email',
      description: 'Delete a marketing email by its ID',
      operationId: 'delete-/marketing/emails/2026-09/{emailId}_archive',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .patch('/marketing/emails/2026-09/:emailId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.patchMarketingEmails202609EmailIdUpdateParams,
    query: MarketingModel.patchMarketingEmails202609EmailIdUpdateQuery,
    body: 'EmailUpdateRequest',
    response: { 200: 'PublicEmail', default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Update a marketing email',
      description: 'Change properties of a marketing email.',
      operationId: 'patch-/marketing/emails/2026-09/{emailId}_update',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .get('/marketing/emails/2026-09/:emailId/ab-test/get-variation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      MarketingModel.getMarketingEmails202609EmailIdAbTestGetVariationGetAbTestVariationParams,
    query: MarketingModel.getMarketingEmails202609EmailIdAbTestGetVariationGetAbTestVariationQuery,
    response: { 200: 'PublicEmail', default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Get the variation of a an A/B marketing email',
      description:
        'This endpoint lets you obtain the variation of an A/B marketing email. If the email is variation A (master) it will return variation B (variant) and vice versa.',
      operationId:
        'get-/marketing/emails/2026-09/{emailId}/ab-test/get-variation_getAbTestVariation',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .get('/marketing/emails/2026-09/:emailId/draft', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingEmails202609EmailIdDraftGetDraftParams,
    response: { 200: 'PublicEmail', default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Get draft version of a marketing email',
      description:
        'Get the draft version of an email (if it exists). If no draft version exists, the published email is returned.',
      operationId: 'get-/marketing/emails/2026-09/{emailId}/draft_getDraft',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .patch('/marketing/emails/2026-09/:emailId/draft', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.patchMarketingEmails202609EmailIdDraftUpsertDraftParams,
    body: 'EmailUpdateRequest',
    response: { 200: 'PublicEmail', default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Create or update draft version',
      description:
        'Create or update the draft version of a marketing email. If no draft exists, the system creates a draft from the current “live” email then applies the request body to that draft. The draft version only lives on the buffer—the email is not cloned.',
      operationId: 'patch-/marketing/emails/2026-09/{emailId}/draft_upsertDraft',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .post('/marketing/emails/2026-09/:emailId/draft/reset', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.postMarketingEmails202609EmailIdDraftResetResetDraftParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Reset the draft version',
      description: 'Resets the draft back to a copy of the live object.',
      operationId: 'post-/marketing/emails/2026-09/{emailId}/draft/reset_resetDraft',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .post('/marketing/emails/2026-09/:emailId/publish', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.postMarketingEmails202609EmailIdPublishPublishOrSendParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Publish or send a marketing email',
      description:
        'If you have a Marketing Hub Enterprise account or the Transactional Email Add-On, you can use this endpoint to publish an automated email or send/schedule a regular email.',
      operationId: 'post-/marketing/emails/2026-09/{emailId}/publish_publishOrSend',
      security: [{ oauth2: ['marketing-email'] }, { oauth2: ['transactional-email'] }],
    },
  })
  .get('/marketing/emails/2026-09/:emailId/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingEmails202609EmailIdRevisionsGetRevisionsParams,
    query: MarketingModel.getMarketingEmails202609EmailIdRevisionsGetRevisionsQuery,
    response: { 200: 'CollectionResponseWithTotalPublicEmailVersion', default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Get revisions of a marketing email',
      description:
        'Get a list of all versions of a marketing email, with each entry including the full state of that particular version. To view the most recent version, sort by the updatedAt parameter. ',
      operationId: 'get-/marketing/emails/2026-09/{emailId}/revisions_getRevisions',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .get('/marketing/emails/2026-09/:emailId/revisions/:revisionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingEmails202609EmailIdRevisionsRevisionIdGetRevisionByIdParams,
    response: { 200: 'PublicEmailVersion', default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Get a revision of a marketing email',
      description: 'Get a specific revision of a marketing email.',
      operationId: 'get-/marketing/emails/2026-09/{emailId}/revisions/{revisionId}_getRevisionById',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .post('/marketing/emails/2026-09/:emailId/revisions/:revisionId/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      MarketingModel.postMarketingEmails202609EmailIdRevisionsRevisionIdRestoreRestoreRevisionParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Restore a revision of a marketing email',
      description:
        'Restores a previous revision of a marketing email. The current revision becomes old, and the restored revision is given a new version number.',
      operationId:
        'post-/marketing/emails/2026-09/{emailId}/revisions/{revisionId}/restore_restoreRevision',
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .post(
    '/marketing/emails/2026-09/:emailId/revisions/:revisionId/restore-to-draft',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.postMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraftRestoreDraftRevisionParams,
      response: { 200: 'PublicEmail', default: t.Void() },
      detail: {
        tags: ['Emails'],
        summary: 'Restore a revision of a marketing email to DRAFT state',
        description:
          'Restores a previous revision of a marketing email to DRAFT state. If there is currently something in the draft for that object, it is overwritten. ',
        operationId:
          'post-/marketing/emails/2026-09/{emailId}/revisions/{revisionId}/restore-to-draft_restoreDraftRevision',
        security: [
          { oauth2: ['marketing.email.read'] },
          { oauth2: ['marketing.email.write'] },
          { oauth2: ['marketplace_validation'] },
          { oauth2: ['content'] },
        ],
      },
    },
  )
  .post('/marketing/emails/2026-09/:emailId/unpublish', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.postMarketingEmails202609EmailIdUnpublishUnpublishOrCancelParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Emails'],
      summary: 'Unpublish or cancel a marketing email',
      description:
        'If you have a Marketing Hub Enterprise account or the Transactional Email Add-On, you can use this endpoint to unpublish an automated email or cancel a regular email. If the email is already in the process of being sent, canceling might not be possible.',
      operationId: 'post-/marketing/emails/2026-09/{emailId}/unpublish_unpublishOrCancel',
      security: [{ oauth2: ['marketing-email'] }, { oauth2: ['transactional-email'] }],
    },
  })
