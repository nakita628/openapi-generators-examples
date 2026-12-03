import { Elysia, t } from 'elysia'
import { ActionPurchasereservednodeofferingModel } from './model'

export const actionPurchasereservednodeoffering = new Elysia()
  .get('/#Action=PurchaseReservedNodeOffering', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPurchasereservednodeofferingModel.GET_PurchaseReservedNodeOfferingQuery,
    headers: ActionPurchasereservednodeofferingModel.GET_PurchaseReservedNodeOfferingHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Allows you to purchase reserved nodes. Amazon Redshift offers a predefined set of reserved node offerings. You can purchase one or more of the offerings. You can call the <a>DescribeReservedNodeOfferings</a> API to obtain the available reserved node offerings. You can call this API by providing a specific reserved node offering and the number of nodes you want to reserve. </p> <p> For more information about reserved node offerings, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html">Purchasing Reserved Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_PurchaseReservedNodeOffering',
    },
  })
  .post('/#Action=PurchaseReservedNodeOffering', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPurchasereservednodeofferingModel.POST_PurchaseReservedNodeOfferingQuery,
    headers: ActionPurchasereservednodeofferingModel.POST_PurchaseReservedNodeOfferingHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Allows you to purchase reserved nodes. Amazon Redshift offers a predefined set of reserved node offerings. You can purchase one or more of the offerings. You can call the <a>DescribeReservedNodeOfferings</a> API to obtain the available reserved node offerings. You can call this API by providing a specific reserved node offering and the number of nodes you want to reserve. </p> <p> For more information about reserved node offerings, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html">Purchasing Reserved Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_PurchaseReservedNodeOffering',
    },
  })
