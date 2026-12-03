import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CalloutAuthSchema,
  CalloutMergeFieldsSchema,
  FilterRuleParameterDefinitionsSchema,
  FilterRuleParameterValuesSchema,
  GETPublicEmailTemplateResponseSchema,
  GETPublicNotificationDefinitionResponseSchema,
  POSTPublicEmailTemplateRequestSchema,
  POSTPublicNotificationDefinitionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotificationsEmailTemplates: t.procedure
    .input(
      type({
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'eventTypeName?': 'string',
        'name?': 'string',
      }),
    )
    .output(
      type({
        'data?': type(GETPublicEmailTemplateResponseSchema).array(),
        'next?': type('string').describe(
          "The URI to query the next page of data, e.g. '/notification-definitions?start=1&limit=10'. The start equals request's start+limit, and the limit equals the request's limit. If the current page is the last page, this value is null.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsEmailTemplates: t.procedure
    .input(POSTPublicEmailTemplateRequestSchema)
    .output(GETPublicEmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsEmailTemplatesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GETPublicEmailTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsEmailTemplatesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'active?': type('boolean').describe('The status of the email template.'),
        'bccEmailAddress?': type('string.email').describe('Email bcc address.'),
        'ccEmailAddress?': type('string').describe('Email cc address.'),
        'ccEmailType?': type(
          "'BillToContact' | 'SoldToContact' | 'SpecificEmails' | 'TenantAdmin' | 'BillToAndSoldToContacts' | 'RunOwner' | 'AllContacts' | 'InvoiceOwnerBillToContact' | 'InvoiceOwnerSoldToContact' | 'InvoiceOwnerBillToAndSoldToContacts' | 'InvoiceOwnerAllContacts'",
        ).describe(
          "Email cc type.\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is associated to Account, ccEmailType can be ALL values in enum. \n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is not associated to Account, ccEmailType MUST be TenantAdmin, RunOwner or SpecificEmail.\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is EMPTY, ccEmailType MUST be TenantAdmin, RunOwner or SpecificEmail.",
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The description of the email template.'),
        'emailBody?': type('string').describe(
          "The email body. You can add merge fields in the email object using angle brackets. \nUser can also embed html tags if 'isHtml' is true.",
        ),
        'emailSubject?': type('string').describe(
          'The email subject. You can add merge fields in the email subject using angle brackets.',
        ),
        'encodingType?': type(
          "'UTF8' | 'Shift_JIS' | 'ISO_2022_JP' | 'EUC_JP' | 'X_SJIS_0213'",
        ).describe('The endcode type of the email body.'),
        'fromEmailAddress?': type('string').describe(
          'If fromEmailType is SpecificEmail, this field is required',
        ),
        'fromEmailType?': type("'TenantEmail' | 'SpecificEmail'").describe(
          'The type of fromEmail.',
        ),
        'fromName?': type('string').describe('The name of email sender.'),
        'isHtml?': type('boolean').describe('Specifies whether the style of email body is HTML.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the email template.'),
        'replyToEmailAddress?': type('string').describe(
          'If replyToEmailType is SpecificEmail, this field is required.',
        ),
        'replyToEmailType?': type("'TenantEmail' | 'SpecificEmail'").describe(
          'The type of the reply email.',
        ),
        'toEmailAddress?': type('string').describe(
          'If toEmailType is SpecificEmail, this field is required.',
        ),
        'toEmailType?': type(
          "'BillToContact' | 'SoldToContact' | 'SpecificEmails' | 'TenantAdmin' | 'BillToAndSoldToContacts' | 'RunOwner' | 'AllContacts' | 'InvoiceOwnerBillToContact' | 'InvoiceOwnerSoldToContact' | 'InvoiceOwnerBillToAndSoldToContacts' | 'InvoiceOwnerAllContacts'",
        ).describe(
          "Email receive type.\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is associated to Account, toEmailType can be ALL values in enum. \n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is not associated to Account, toEmailType MUST be TenantAdmin, RunOwner or SpecificEmail. \n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is EMPTY, toEmailType MUST be TenantAdmin, RunOwner or SpecificEmail.",
        ),
      }),
    )
    .output(GETPublicEmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsEmailTemplatesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsHistory: t.procedure.input(type({ accountId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsHistoryTasksId: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsNotificationDefinitions: t.procedure
    .input(
      type({
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'profileId?': 'string.uuid',
        'eventTypeName?': 'string',
        'emailTemplateId?': 'string.uuid',
      }),
    )
    .output(
      type({
        'data?': type(GETPublicNotificationDefinitionResponseSchema).array(),
        'next?': type('string').describe(
          "The URI to query the next page of data, e.g. '/notification-definitions?start=1&limit=10'. The start equals request's start+limit, and the limit equals the request's limit. If the current page is the last page, this value is null.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsNotificationDefinitions: t.procedure
    .input(POSTPublicNotificationDefinitionRequestSchema)
    .output(GETPublicNotificationDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsNotificationDefinitionsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GETPublicNotificationDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsNotificationDefinitionsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'active?': type('boolean').describe(
          'The status of the notification definition. The default value is true.',
        ),
        'callout?': type({
          'active?': type('boolean').describe('The status of the callout. The default is true.'),
          'calloutAuth?': CalloutAuthSchema,
          calloutBaseurl: type('string.url')
            .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
            .describe("The callout URL. It must start with 'https://'"),
          'calloutParams?': CalloutMergeFieldsSchema,
          'calloutRetry?': type('boolean').describe(
            'Specified whether to retry the callout when the callout fails. The default is true.',
          ),
          'description?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Description for the callout.'),
          httpMethod: type("'GET' | 'PUT' | 'POST' | 'DELETE'").describe(
            'The HTTP method of the callout.',
          ),
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('The name of the created callout.'),
          requiredAuth: type('boolean').describe('Specifies whether the callout requires auth.'),
          eventTypeName: 'unknown',
        }),
        'calloutActive?': type('boolean').describe(
          'The status of the callout action. The default value is false.',
        ),
        'communicationProfileId?': type('string.uuid').describe(
          "The profile that notification definition belongs to. If you want to\nupdate the notification to a system notification, you should pass\n'SystemNotification'. '\n\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is associated to Account, comunicationProfileId can be 'SystemNotification'/Empty/UUID. \n\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is not  associated to Account, comunicationProfileId can be 'SystemNotification'/Empty. \n\n* When EventType is CDC/External and 'ReferenceObjectType' in EventType is EMPTY, comunicationProfileId can be 'SystemNotification'/Empty.\n",
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The description of the notification definition.'),
        'emailActive?': type('boolean').describe(
          'The status of the email action. The default is false.',
        ),
        'emailTemplateId?': type('string.uuid').describe(
          'The ID of the email template. If emailActive is updated from\nfalse to true, an email template is required, and the EventType of\nthe email template MUST be the same as the EventType of the notification definition.\n',
        ),
        'filterRule?': type({
          condition: type('string').describe(
            "The filter rule conditions, written in [JEXL](http://commons.apache.org/proper/commons-jexl/).\nThe rule might contain event context merge fields and data source merge fields. Data source merge fields must be from [the base object of the event or from the joined objects of the base object](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL#Data_Sources_and_Objects). Notifications with invalid merge fields will fail to evaluate, thus will not be invoked. For example, to trigger an event when an invoice is posted with the amount over 1000, you would define the following condition on the `Invoice` object:\n\n```changeType == 'UPDATE' && Invoice.Status == 'Posted' && Invoice.Status_old != 'Posted' && Invoice.Amount > 1000```\n\nThere are conventions and keywords you need to be aware of. For example:\n\n* `changeType` is a keyword to specify what kind of change happened to the object. Allowed values are `INSERT`, `UPDATE` or `DELETE`.\n\n* `Invoice.Status` refers to field `Status` of the Zuora object `Invoice`.\n\n* A variable with the `_old` suffix means it’s a previous value of the corresponding object field. The \"_old\" fields are only available on the base objects.\n",
          ),
          'description?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('The description of the filter rule.'),
          parameters: FilterRuleParameterDefinitionsSchema,
          eventTypeName: 'unknown',
        }).describe(''),
        'filterRuleParams?': FilterRuleParameterValuesSchema,
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the notification definition, which is unique in the profile.'),
      }),
    )
    .output(GETPublicNotificationDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsNotificationDefinitionsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
