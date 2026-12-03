import { Elysia, t } from 'elysia'
import { IntegerSchema, PurchaseRequestSchema, StringSchema } from '../../components/schemas'
import { ActionPurchasescheduledinstancesModel } from './model'

export const actionPurchasescheduledinstances = new Elysia()
  .model({ Integer: IntegerSchema, PurchaseRequest: PurchaseRequestSchema, String: StringSchema })
  .get('/#Action=PurchaseScheduledInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPurchasescheduledinstancesModel.GET_PurchaseScheduledInstancesQuery,
    headers: ActionPurchasescheduledinstancesModel.GET_PurchaseScheduledInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<note> <p>You can no longer purchase Scheduled Instances.</p> </note> <p>Purchases the Scheduled Instances with the specified schedule.</p> <p>Scheduled Instances enable you to purchase Amazon EC2 compute capacity by the hour for a one-year term. Before you can purchase a Scheduled Instance, you must call <a>DescribeScheduledInstanceAvailability</a> to check for available schedules and obtain a purchase token. After you purchase a Scheduled Instance, you must call <a>RunScheduledInstances</a> during each scheduled time period.</p> <p>After you purchase a Scheduled Instance, you can't cancel, modify, or resell your purchase.</p>",
      operationId: 'GET_PurchaseScheduledInstances',
    },
  })
  .post('/#Action=PurchaseScheduledInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPurchasescheduledinstancesModel.POST_PurchaseScheduledInstancesQuery,
    headers: ActionPurchasescheduledinstancesModel.POST_PurchaseScheduledInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<note> <p>You can no longer purchase Scheduled Instances.</p> </note> <p>Purchases the Scheduled Instances with the specified schedule.</p> <p>Scheduled Instances enable you to purchase Amazon EC2 compute capacity by the hour for a one-year term. Before you can purchase a Scheduled Instance, you must call <a>DescribeScheduledInstanceAvailability</a> to check for available schedules and obtain a purchase token. After you purchase a Scheduled Instance, you must call <a>RunScheduledInstances</a> during each scheduled time period.</p> <p>After you purchase a Scheduled Instance, you can't cancel, modify, or resell your purchase.</p>",
      operationId: 'POST_PurchaseScheduledInstances',
    },
  })
