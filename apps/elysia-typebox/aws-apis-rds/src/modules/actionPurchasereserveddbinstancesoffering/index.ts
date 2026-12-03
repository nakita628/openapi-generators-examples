import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionPurchasereserveddbinstancesofferingModel } from './model'

export const actionPurchasereserveddbinstancesoffering = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=PurchaseReservedDBInstancesOffering', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionPurchasereserveddbinstancesofferingModel.GET_PurchaseReservedDBInstancesOfferingQuery,
    headers:
      ActionPurchasereserveddbinstancesofferingModel.GET_PurchaseReservedDBInstancesOfferingHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Purchases a reserved DB instance offering.',
      operationId: 'GET_PurchaseReservedDBInstancesOffering',
    },
  })
  .post('/#Action=PurchaseReservedDBInstancesOffering', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionPurchasereserveddbinstancesofferingModel.POST_PurchaseReservedDBInstancesOfferingQuery,
    headers:
      ActionPurchasereserveddbinstancesofferingModel.POST_PurchaseReservedDBInstancesOfferingHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Purchases a reserved DB instance offering.',
      operationId: 'POST_PurchaseReservedDBInstancesOffering',
    },
  })
