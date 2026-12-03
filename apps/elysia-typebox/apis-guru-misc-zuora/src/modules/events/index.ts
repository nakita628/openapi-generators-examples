import { Elysia, t } from 'elysia'
import { EventsModel } from './model'

export const events = new Elysia()
  .get('/events/event-triggers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EventsModel.GET_EventTriggersQuery,
    headers: EventsModel.GET_EventTriggersHeaders,
    response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Event Triggers'],
      summary: 'List event triggers',
      operationId: 'GET_EventTriggers',
    },
  })
  .post('/events/event-triggers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EventsModel.POST_EventTriggerHeaders,
    response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Event Triggers'],
      summary: 'Create an event trigger',
      description:
        "When you create an event trigger, you must specify the base object and define the trigger condition.\n\n### Specify the base object\nUse `baseObject` field to specify which object to define a trigger on. You can define an event trigger on any of the following objects:\n\n  * Account\n  * AccountingCode\n  * AccountingPeriod\n  * Amendment\n  * BillingRun\n  * Contact\n  * CreditBalanceAdjustment\n  * CreditMemo\n  * CreditMemoApplication\n  * CreditMemoApplicationItem\n  * CreditMemoItem\n  * DebitMemo\n  * DebitMemoItem\n  * Feature\n  * Invoice\n  * InvoiceAdjustment\n  * InvoiceItem\n  * InvoiceItemAdjustment\n  * JournalEntry\n  * JournalEntryItem\n  * Order\n  * OrderAction\n  * Payment\n  * PaymentApplication\n  * PaymentMethod\n  * PaymentPart\n  * Product\n  * ProductFeature\n  * ProductRatePlan\n  * ProductRatePlanCharge\n  * RatePlan\n  * RatePlanCharge\n  * Refund\n  * RefundApplication\n  * RevenueEvent\n  * RevenueEventItem\n  * RevenueSchedule\n  * RevenueScheduleItem\n  * Subscription\n  * SubscriptionProductFeature\n  * TaxationItem\n  * Usage\n\n#### Tenant level base objects and tenant level event triggers\nZuora identifies the following base objects as the tenant level base objects:\n\n  * AccountingCode\n  * AccountingPeriod\n  * BillingRun\n  * Feature\n  * JournalEntry\n  * JournalEntryItem\n  * Product\n  * ProductFeature\n  * ProductRatePlan\n  * ProductRatePlanCharge\n\nEvent triggers defined on tenant level base objects are tenant level event triggers. Notifications associated with tenant level events are system notifications. \n\n**Note:** Tenant level event triggers and system notifications are only available in the default profile.        \n\n### Define the trigger condition\nThe `condition` field is a [JEXL](http://commons.apache.org/proper/commons-jexl/) expression that specifies when to trigger events. The expression can contain fields from the object that the trigger is defined on.\n\n**Note:** The condition cannot contain fields from [data source](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL) objects that are joined to the object that the trigger is defined on.\n\nFor example, the following condition causes an event to be triggered whenever an invoice is posted with an amount greater than 1000:\n\n```changeType == 'UPDATE' && Invoice.Status == 'Posted' && Invoice.Status_old != 'Posted' && Invoice.Amount > 1000```\n\nWhere:\n\n  * `changeType` is a keyword that specifies the type of change that occurred to the Invoice object. For all objects, the supported values of `changeType` are `INSERT`, `UPDATE`,  and `DELETE`.\n  * `Invoice.Status` is the value of the Invoice object's `Status` field after the change occurred.\n  * `Invoice.Status_old` is the value of the Invoice object's `Status` field before the change occurred.\n\nIn the above example, the value of `baseObject` is `Invoice`.\n\n### Limitations \n\nThis event trigger has the following limitations:\n\n* The maximum number of event triggers is 20. If you want to increase the limit, submit a request at [Zuora Global Support](https://support.zuora.com).\n\n* The INSERT change type is not supported on RatePlan base objects.\n\n* The INSERT change type is not supported on SubscriptionProductFeature base objects.\n",
      operationId: 'POST_EventTrigger',
    },
  })
  .get('/events/event-triggers/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventsModel.GET_EventTriggerParams,
    headers: EventsModel.GET_EventTriggerHeaders,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Event Triggers'],
      summary: 'Retrieve an event trigger',
      operationId: 'GET_EventTrigger',
    },
  })
  .put('/events/event-triggers/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventsModel.PUT_EventTriggerParams,
    headers: EventsModel.PUT_EventTriggerHeaders,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Event Triggers'],
      summary: 'Update an event trigger',
      operationId: 'PUT_EventTrigger',
    },
  })
  .delete('/events/event-triggers/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventsModel.DELETE_EventTriggerParams,
    headers: EventsModel.DELETE_EventTriggerHeaders,
    response: { 204: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Event Triggers'],
      summary: 'Delete an event trigger',
      operationId: 'DELETE_EventTrigger',
    },
  })
