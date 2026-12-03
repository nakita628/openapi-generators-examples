import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionPurchasereservedcachenodesofferingModel } from './model'

export const actionPurchasereservedcachenodesoffering = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=PurchaseReservedCacheNodesOffering', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionPurchasereservedcachenodesofferingModel.GET_PurchaseReservedCacheNodesOfferingQuery,
    headers:
      ActionPurchasereservedcachenodesofferingModel.GET_PurchaseReservedCacheNodesOfferingHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Redis or <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Memcached.',
      operationId: 'GET_PurchaseReservedCacheNodesOffering',
    },
  })
  .post('/#Action=PurchaseReservedCacheNodesOffering', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionPurchasereservedcachenodesofferingModel.POST_PurchaseReservedCacheNodesOfferingQuery,
    headers:
      ActionPurchasereservedcachenodesofferingModel.POST_PurchaseReservedCacheNodesOfferingHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Redis or <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Memcached.',
      operationId: 'POST_PurchaseReservedCacheNodesOffering',
    },
  })
