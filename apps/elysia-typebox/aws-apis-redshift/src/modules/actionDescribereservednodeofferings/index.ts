import { Elysia, t } from 'elysia'
import { ActionDescribereservednodeofferingsModel } from './model'

export const actionDescribereservednodeofferings = new Elysia()
  .get('/#Action=DescribeReservedNodeOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereservednodeofferingsModel.GET_DescribeReservedNodeOfferingsQuery,
    headers: ActionDescribereservednodeofferingsModel.GET_DescribeReservedNodeOfferingsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of the available reserved node offerings by Amazon Redshift with their descriptions including the node type, the fixed and recurring costs of reserving the node and duration the node will be reserved for you. These descriptions help you determine which reserve node offering you want to purchase. You then use the unique offering ID in you call to <a>PurchaseReservedNodeOffering</a> to reserve one or more nodes for your Amazon Redshift cluster. </p> <p> For more information about reserved node offerings, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html">Purchasing Reserved Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_DescribeReservedNodeOfferings',
    },
  })
  .post('/#Action=DescribeReservedNodeOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereservednodeofferingsModel.POST_DescribeReservedNodeOfferingsQuery,
    headers: ActionDescribereservednodeofferingsModel.POST_DescribeReservedNodeOfferingsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of the available reserved node offerings by Amazon Redshift with their descriptions including the node type, the fixed and recurring costs of reserving the node and duration the node will be reserved for you. These descriptions help you determine which reserve node offering you want to purchase. You then use the unique offering ID in you call to <a>PurchaseReservedNodeOffering</a> to reserve one or more nodes for your Amazon Redshift cluster. </p> <p> For more information about reserved node offerings, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html">Purchasing Reserved Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_DescribeReservedNodeOfferings',
    },
  })
