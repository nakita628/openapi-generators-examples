import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionPurchasehostreservationModel } from './model'

export const actionPurchasehostreservation = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=PurchaseHostReservation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPurchasehostreservationModel.GET_PurchaseHostReservationQuery,
    headers: ActionPurchasehostreservationModel.GET_PurchaseHostReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Purchase a reservation with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation. This action results in the specified reservation being purchased and charged to your account.',
      operationId: 'GET_PurchaseHostReservation',
    },
  })
  .post('/#Action=PurchaseHostReservation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPurchasehostreservationModel.POST_PurchaseHostReservationQuery,
    headers: ActionPurchasehostreservationModel.POST_PurchaseHostReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Purchase a reservation with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation. This action results in the specified reservation being purchased and charged to your account.',
      operationId: 'POST_PurchaseHostReservation',
    },
  })
