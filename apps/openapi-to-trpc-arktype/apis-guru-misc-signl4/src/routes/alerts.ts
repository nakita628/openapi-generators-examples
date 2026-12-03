import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AlertAnnotationInfoSchema,
  AlertAttachmentInfoSchema,
  AlertInfoSchema,
  AlertNotificationInfoSchema,
  AlertReportSchema,
  AlertStatusCodesSchema,
  ChangeAlertStatusMultipleInfoSchema,
  OverviewAlertPagedResultsPublicSchema,
  OverviewAlertSchema,
  PagedResultsPublicContinuationTokenSchema,
  RaiseAlertInfoSchema,
  StatusChangeScopeSchema,
} from '../components'

const t = initTRPC.create()

export const alertsRouter = t.router({
  postAlerts: t.procedure
    .input(RaiseAlertInfoSchema)
    .output(AlertInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAcknowledgeAll: t.procedure
    .input(
      type({
        'userId?': 'string',
        'categoryIds?': 'string[] | null',
        'maxDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'minDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'scope?': StatusChangeScopeSchema,
        'teamIds?': 'string[] | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAcknowledgeMultiple: t.procedure
    .input(ChangeAlertStatusMultipleInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsCloseAll: t.procedure
    .input(
      type({
        'userId?': 'string',
        'categoryIds?': 'string[] | null',
        'maxDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'minDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'scope?': StatusChangeScopeSchema,
        'teamIds?': 'string[] | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsCloseMultiple: t.procedure.input(ChangeAlertStatusMultipleInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAlertsPaged: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userId?': 'string',
        'alertIds?': 'string[] | null',
        'alertsAfterId?': 'string | null',
        'categoryIds?': 'string[] | null',
        'continuationToken?': PagedResultsPublicContinuationTokenSchema,
        'maxCreationDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'minCreationDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'modifiedSince?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'showPersonalHiddenCategories?': 'boolean',
        'statusCodes?': AlertStatusCodesSchema,
        'teamId?': 'string | null',
        'textToSearch?': 'string | null',
      }),
    )
    .output(OverviewAlertPagedResultsPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsReport: t.procedure
    .input(type({ 'userId?': 'string' }))
    .output(AlertReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsUndoAcknowledgeMultiple: t.procedure
    .input(ChangeAlertStatusMultipleInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsUndoCloseMultiple: t.procedure
    .input(ChangeAlertStatusMultipleInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertId: t.procedure
    .input(type({ alertId: 'string' }))
    .output(AlertInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdAcknowledge: t.procedure
    .input(type({ alertId: 'string', 'description?': 'string | null', 'userId?': 'string | null' }))
    .output(AlertInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdAnnotate: t.procedure
    .input(
      type({
        alertId: 'string',
        'annotationType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'string | null',
        'text?': 'string | null',
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'userId?': 'string | null',
      }),
    )
    .output(AlertAnnotationInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAnnotations: t.procedure
    .input(type({ alertId: 'string' }))
    .output(type(AlertAnnotationInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAttachments: t.procedure
    .input(type({ alertId: 'string' }))
    .output(type(AlertAttachmentInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAttachmentsAttachmentId: t.procedure
    .input(
      type({
        alertId: 'string',
        attachmentId: 'string',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'scale?': 'boolean',
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdClose: t.procedure
    .input(type({ alertId: 'string', 'description?': 'string | null', 'userId?': 'string | null' }))
    .output(AlertInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdNotifications: t.procedure
    .input(type({ alertId: 'string' }))
    .output(type(AlertNotificationInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdOverview: t.procedure
    .input(type({ alertId: 'string' }))
    .output(OverviewAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdUndoAcknowledge: t.procedure
    .input(type({ alertId: 'string', 'description?': 'string | null', 'userId?': 'string | null' }))
    .output(OverviewAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdUndoClose: t.procedure
    .input(type({ alertId: 'string', 'description?': 'string | null', 'userId?': 'string | null' }))
    .output(OverviewAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
