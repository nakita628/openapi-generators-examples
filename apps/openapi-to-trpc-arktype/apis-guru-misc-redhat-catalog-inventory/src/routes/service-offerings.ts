import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IDSchema,
  ServiceInstancesCollectionSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlansCollectionSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const serviceOfferingsRouter = t.router({
  getServiceOfferings: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    )
    .output(ServiceOfferingsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsId: t.procedure
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(ServiceOfferingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceOfferingsIdAppliedInventoriesTags: t.procedure
    .input(
      type({
        id: type('string').and(/^\d+$/),
        'service_parameters?': type({}).describe(
          'The provider specific parameters needed to compute list of used service inventories',
        ),
      }),
    )
    .output(type(TagSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceOfferingsIdOrder: t.procedure
    .input(
      type({
        id: type('string').and(/^\d+$/),
        'provider_control_parameters?': type({}).describe(
          'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
        ),
        'service_parameters?': type({}).describe('JSON object with provisioning parameters'),
        'service_plan_id?': IDSchema,
      }),
    )
    .output(type({ 'task_id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsIdServiceInstances: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': type({}),
        'sort_by?': type({}),
        id: type('string').and(/^\d+$/),
      }),
    )
    .output(ServiceInstancesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsIdServiceOfferingNodes: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': type({}),
        'sort_by?': type({}),
        id: type('string').and(/^\d+$/),
      }),
    )
    .output(ServiceOfferingNodesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsIdServicePlans: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': type({}),
        'sort_by?': type({}),
        id: type('string').and(/^\d+$/),
      }),
    )
    .output(ServicePlansCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
