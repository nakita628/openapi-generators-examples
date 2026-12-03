import { Elysia, t } from 'elysia'
import {
  AssigneeProximityEnumSchema,
  LocationSchema,
  LocationTypeEnumSchema,
  NestedAddressSchema,
  NestedContactSchema,
  OrderSerializerV2Schema,
  PatchedOrderSerializerV2Schema,
  TaskCategoryEnumSchema,
  TaskSerializerV2Schema,
  TaskStateEnumSchema,
} from '../../components/schemas'
import { OrdersModel } from './model'

export const orders = new Elysia()
  .model({
    AssigneeProximityEnum: AssigneeProximityEnumSchema,
    Location: LocationSchema,
    LocationTypeEnum: LocationTypeEnumSchema,
    NestedAddress: NestedAddressSchema,
    NestedContact: NestedContactSchema,
    OrderSerializerV2: OrderSerializerV2Schema,
    PatchedOrderSerializerV2: PatchedOrderSerializerV2Schema,
    TaskCategoryEnum: TaskCategoryEnumSchema,
    TaskSerializerV2: TaskSerializerV2Schema,
    TaskStateEnum: TaskStateEnumSchema,
  })
  .get('/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrdersModel.orders_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['orders'], operationId: 'orders_list', security: [{ tokenAuth: [] }] },
  })
  .post('/orders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderSerializerV2',
    response: { 201: t.Void() },
    detail: { tags: ['orders'], operationId: 'orders_create', security: [{ tokenAuth: [] }] },
  })
  .get('/orders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.orders_retrieveParams,
    response: { 200: t.Void() },
    detail: { tags: ['orders'], operationId: 'orders_retrieve', security: [{ tokenAuth: [] }] },
  })
  .put('/orders/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.orders_updateParams,
    body: 'OrderSerializerV2',
    response: { 200: t.Void() },
    detail: { tags: ['orders'], operationId: 'orders_update', security: [{ tokenAuth: [] }] },
  })
  .patch('/orders/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.orders_partial_updateParams,
    body: 'PatchedOrderSerializerV2',
    response: { 200: t.Void() },
    detail: {
      tags: ['orders'],
      operationId: 'orders_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
