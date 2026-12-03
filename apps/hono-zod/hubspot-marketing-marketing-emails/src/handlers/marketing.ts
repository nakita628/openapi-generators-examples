import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AbTestCreateRequestVNextSchema,
  EmailCloneRequestVNextSchema,
  EmailCreateRequestSchema,
  EmailUpdateRequestSchema,
} from '../components'

export const marketingHandler = new Hono()
  .get(
    '/marketing/emails/2026-09',
    sValidator(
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
  .post('/marketing/emails/2026-09', sValidator('json', EmailCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/emails/2026-09/ab-test/create-variation',
    sValidator('json', AbTestCreateRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/emails/2026-09/clone',
    sValidator('json', EmailCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/emails/2026-09/statistics/histogram',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    sValidator(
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
    sValidator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    sValidator(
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
    sValidator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', EmailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/emails/2026-09/:emailId/ab-test/get-variation',
    sValidator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    sValidator(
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
    sValidator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/emails/2026-09/:emailId/draft',
    sValidator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    sValidator('json', EmailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/emails/2026-09/:emailId/draft/reset',
    sValidator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/emails/2026-09/:emailId/publish',
    sValidator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/emails/2026-09/:emailId/revisions',
    sValidator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ emailId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
