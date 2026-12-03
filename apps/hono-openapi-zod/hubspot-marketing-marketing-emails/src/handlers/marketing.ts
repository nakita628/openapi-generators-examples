import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AbTestCreateRequestVNextSchema,
  AggregateEmailStatisticsSchema,
  CollectionResponseWithTotalEmailStatisticIntervalSchema,
  CollectionResponseWithTotalPublicEmailSchema,
  CollectionResponseWithTotalPublicEmailVersionSchema,
  EmailCloneRequestVNextSchema,
  EmailCreateRequestSchema,
  EmailUpdateRequestSchema,
  PublicEmailSchema,
  PublicEmailVersionSchema,
  ErrorResponse,
} from '../components'

export const marketingHandler = new Hono()
  .get(
    '/marketing/emails/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List Emails',
      description:
        'Retrieve a list of marketing emails from your HubSpot account. This endpoint allows you to filter emails based on various criteria such as publication date, creation date, update date, and more. You can also control the number of results per page and include additional statistics or properties in the response.',
      operationId: 'get-/marketing/emails/2026-09_/marketing/emails/v3',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponseWithTotalPublicEmailSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        campaign: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        includedProperties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        includeStats: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        isPublished: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        marketingCampaignNames: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        publishedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        publishedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        publishedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        type: z
          .enum([
            'AB_EMAIL',
            'AUTOMATED_AB_EMAIL',
            'AUTOMATED_EMAIL',
            'BATCH_EMAIL',
            'BLOG_EMAIL',
            'BLOG_EMAIL_CHILD',
            'FEEDBACK_CES_EMAIL',
            'FEEDBACK_CUSTOM_EMAIL',
            'FEEDBACK_CUSTOM_SURVEY_EMAIL',
            'FEEDBACK_NPS_EMAIL',
            'FOLLOWUP_EMAIL',
            'LEADFLOW_EMAIL',
            'LOCALTIME_EMAIL',
            'MANAGE_PREFERENCES_EMAIL',
            'MARKETING_SINGLE_SEND_API',
            'MEMBERSHIP_EMAIL_VERIFICATION_EMAIL',
            'MEMBERSHIP_FOLLOW_UP_EMAIL',
            'MEMBERSHIP_OTP_LOGIN_EMAIL',
            'MEMBERSHIP_PASSWORD_RESET_EMAIL',
            'MEMBERSHIP_PASSWORD_SAVED_EMAIL',
            'MEMBERSHIP_PASSWORDLESS_AUTH_EMAIL',
            'MEMBERSHIP_REGISTRATION_EMAIL',
            'MEMBERSHIP_REGISTRATION_FOLLOW_UP_EMAIL',
            'MEMBERSHIP_VERIFICATION_EMAIL',
            'OPTIN_EMAIL',
            'OPTIN_FOLLOWUP_EMAIL',
            'RESUBSCRIBE_EMAIL',
            'RSS_EMAIL',
            'RSS_EMAIL_CHILD',
            'SINGLE_SEND_API',
            'SMTP_TOKEN',
            'TICKET_EMAIL',
          ])
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        variantStats: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        workflowNames: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/emails/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create Email',
      description:
        'Create a new marketing email in your HubSpot account using the specified parameters. This endpoint allows you to define the content, settings, and other details of the email. Upon successful creation, the URL of the newly created email resource is returned.',
      operationId: 'post-/marketing/emails/2026-09_/marketing/emails/v3',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: { 'application/json': { schema: resolver(PublicEmailSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator('json', EmailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/emails/2026-09/ab-test/create-variation',
    describeRoute({
      tags: ['Emails'],
      summary: 'Create an A/B test variation of a marketing email',
      description:
        "Create a variation of a marketing email for an A/B test. The new variation will be created as a draft. If an active variation already exists, a new one won't be created.",
      operationId: 'post-/marketing/emails/2026-09/ab-test/create-variation_createAbTestVariation',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: { 'application/json': { schema: resolver(PublicEmailSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator('json', AbTestCreateRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/emails/2026-09/clone',
    describeRoute({
      tags: ['Emails'],
      summary: 'Clone a marketing email',
      description:
        'This will create a duplicate email with the same properties as the original, with the exception of a unique ID.',
      operationId: 'post-/marketing/emails/2026-09/clone_clone',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PublicEmailSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator('json', EmailCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/emails/2026-09/statistics/histogram',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get aggregated statistic intervals',
      description:
        'Get aggregated statistics in intervals for a specified time span. Each interval contains aggregated statistics of the emails that were sent in that time.',
      operationId: 'get-/marketing/emails/2026-09/statistics/histogram_getHistogram',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponseWithTotalEmailStatisticIntervalSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator(
      'query',
      z.object({
        emailIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        endTimestamp: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        interval: z
          .enum([
            'DAY',
            'HOUR',
            'MINUTE',
            'MONTH',
            'QUARTER',
            'QUARTER_HOUR',
            'SECOND',
            'WEEK',
            'YEAR',
          ])
          .meta({ examples: [null] })
          .exactOptional(),
        startTimestamp: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/emails/2026-09/statistics/list',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get aggregated statistics',
      description:
        'Use this endpoint to get aggregated statistics of emails sent in a specified time span. It also returns the list of emails that were sent during the time span.',
      operationId: 'get-/marketing/emails/2026-09/statistics/list_getEmailsList',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(AggregateEmailStatisticsSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator(
      'query',
      z.object({
        emailIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        endTimestamp: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        startTimestamp: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/emails/2026-09/:emailId',
    describeRoute({
      tags: ['Emails'],
      summary: 'Get the details of a specified marketing email',
      description: 'Get the details for a marketing email.',
      operationId: 'get-/marketing/emails/2026-09/{emailId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PublicEmailSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    validator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        includedProperties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        includeStats: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        marketingCampaignNames: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        variantStats: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        workflowNames: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/emails/2026-09/:emailId',
    describeRoute({
      tags: ['Emails'],
      summary: 'Delete a marketing email',
      description: 'Delete a marketing email by its ID',
      operationId: 'delete-/marketing/emails/2026-09/{emailId}_archive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    validator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/emails/2026-09/:emailId',
    describeRoute({
      tags: ['Emails'],
      summary: 'Update a marketing email',
      description: 'Change properties of a marketing email.',
      operationId: 'patch-/marketing/emails/2026-09/{emailId}_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PublicEmailSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    validator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    validator('json', EmailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/emails/2026-09/:emailId/ab-test/get-variation',
    describeRoute({
      tags: ['Emails'],
      summary: 'Get the variation of a an A/B marketing email',
      description:
        'This endpoint lets you obtain the variation of an A/B marketing email. If the email is variation A (master) it will return variation B (variant) and vice versa.',
      operationId:
        'get-/marketing/emails/2026-09/{emailId}/ab-test/get-variation_getAbTestVariation',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PublicEmailSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    validator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        includedProperties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        includeStats: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        marketingCampaignNames: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        variantStats: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        workflowNames: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/emails/2026-09/:emailId/draft',
    describeRoute({
      tags: ['Emails'],
      summary: 'Get draft version of a marketing email',
      description:
        'Get the draft version of an email (if it exists). If no draft version exists, the published email is returned.',
      operationId: 'get-/marketing/emails/2026-09/{emailId}/draft_getDraft',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PublicEmailSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/emails/2026-09/:emailId/draft',
    describeRoute({
      tags: ['Emails'],
      summary: 'Create or update draft version',
      description:
        'Create or update the draft version of a marketing email. If no draft exists, the system creates a draft from the current “live” email then applies the request body to that draft. The draft version only lives on the buffer—the email is not cloned.',
      operationId: 'patch-/marketing/emails/2026-09/{emailId}/draft_upsertDraft',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PublicEmailSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    validator('json', EmailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/emails/2026-09/:emailId/draft/reset',
    describeRoute({
      tags: ['Emails'],
      summary: 'Reset the draft version',
      description: 'Resets the draft back to a copy of the live object.',
      operationId: 'post-/marketing/emails/2026-09/{emailId}/draft/reset_resetDraft',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/emails/2026-09/:emailId/publish',
    describeRoute({
      tags: ['Emails'],
      summary: 'Publish or send a marketing email',
      description:
        'If you have a Marketing Hub Enterprise account or the Transactional Email Add-On, you can use this endpoint to publish an automated email or send/schedule a regular email.',
      operationId: 'post-/marketing/emails/2026-09/{emailId}/publish_publishOrSend',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['marketing-email'] }, { oauth2: ['transactional-email'] }],
    }),
    validator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/emails/2026-09/:emailId/revisions',
    describeRoute({
      tags: ['Emails'],
      summary: 'Get revisions of a marketing email',
      description:
        'Get a list of all versions of a marketing email, with each entry including the full state of that particular version. To view the most recent version, sort by the updatedAt parameter. ',
      operationId: 'get-/marketing/emails/2026-09/{emailId}/revisions_getRevisions',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponseWithTotalPublicEmailVersionSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    validator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/emails/2026-09/:emailId/revisions/:revisionId',
    describeRoute({
      tags: ['Emails'],
      summary: 'Get a revision of a marketing email',
      description: 'Get a specific revision of a marketing email.',
      operationId: 'get-/marketing/emails/2026-09/{emailId}/revisions/{revisionId}_getRevisionById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PublicEmailVersionSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator(
      'param',
      z.object({
        emailId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/emails/2026-09/:emailId/revisions/:revisionId/restore',
    describeRoute({
      tags: ['Emails'],
      summary: 'Restore a revision of a marketing email',
      description:
        'Restores a previous revision of a marketing email. The current revision becomes old, and the restored revision is given a new version number.',
      operationId:
        'post-/marketing/emails/2026-09/{emailId}/revisions/{revisionId}/restore_restoreRevision',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator(
      'param',
      z.object({
        emailId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/emails/2026-09/:emailId/revisions/:revisionId/restore-to-draft',
    describeRoute({
      tags: ['Emails'],
      summary: 'Restore a revision of a marketing email to DRAFT state',
      description:
        'Restores a previous revision of a marketing email to DRAFT state. If there is currently something in the draft for that object, it is overwritten. ',
      operationId:
        'post-/marketing/emails/2026-09/{emailId}/revisions/{revisionId}/restore-to-draft_restoreDraftRevision',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PublicEmailSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.email.read'] },
        { oauth2: ['marketing.email.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator(
      'param',
      z.object({
        emailId: z.string().meta({ examples: [null] }),
        revisionId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/emails/2026-09/:emailId/unpublish',
    describeRoute({
      tags: ['Emails'],
      summary: 'Unpublish or cancel a marketing email',
      description:
        'If you have a Marketing Hub Enterprise account or the Transactional Email Add-On, you can use this endpoint to unpublish an automated email or cancel a regular email. If the email is already in the process of being sent, canceling might not be possible.',
      operationId: 'post-/marketing/emails/2026-09/{emailId}/unpublish_unpublishOrCancel',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['marketing-email'] }, { oauth2: ['transactional-email'] }],
    }),
    validator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
