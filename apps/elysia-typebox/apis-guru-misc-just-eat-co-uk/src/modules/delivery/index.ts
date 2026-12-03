import { Elysia, t } from 'elysia'
import {
  CreateDeliveryPoolSchema,
  DeliveryPoolHoursSchema,
  DeliveryRestaurantslistSchema,
  EstimatedDeliveryTimeSchema,
  EstimatedTimeSchema,
  PatchDeliveryPoolSchema,
} from '../../components/schemas'
import { DeliveryModel } from './model'

export const delivery = new Elysia()
  .model({
    CreateDeliveryPool: CreateDeliveryPoolSchema,
    DeliveryPoolHours: DeliveryPoolHoursSchema,
    DeliveryRestaurantslist: DeliveryRestaurantslistSchema,
    EstimatedDeliveryTime: EstimatedDeliveryTimeSchema,
    EstimatedTime: EstimatedTimeSchema,
    PatchDeliveryPool: PatchDeliveryPoolSchema,
  })
  .get('/delivery/estimate', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeliveryModel.getDeliveryEstimateQuery,
    response: { 200: 'EstimatedDeliveryTime' },
    detail: {
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Get delivery estimate',
      description: 'Get delivery estimate',
      operationId: 'getDeliveryEstimate',
    },
  })
  .get('/delivery/pools', () => { throw new Error('Not implemented') }, {
    response: { 200: DeliveryModel.getDeliveryPoolsResponse200, 500: t.Void() },
    detail: {
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Get your delivery pools',
      description:
        'A delivery pool is a named group of drivers which deliver food for a set of restaurants.',
      operationId: 'getDeliveryPools',
    },
  })
  .post('/delivery/pools', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDeliveryPool',
    response: { 201: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Create a new delivery pool',
      description:
        'A delivery pool is a named group of drivers which deliver food for a set of restaurants.',
      operationId: 'postDeliveryPools',
    },
  })
  .get('/delivery/pools/:deliveryPoolId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeliveryModel.getDeliveryPoolsByDeliveryPoolIdParams,
    response: {
      200: DeliveryModel.getDeliveryPoolsByDeliveryPoolIdResponse200,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Get an individual delivery pool',
      description:
        'A delivery pool is a named group of drivers which deliver food for a set of restaurants.',
      operationId: 'getDeliveryPoolsByDeliveryPoolId',
    },
  })
  .put('/delivery/pools/:deliveryPoolId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeliveryModel.putDeliveryPoolsByDeliveryPoolIdParams,
    body: 'CreateDeliveryPool',
    response: {
      202: DeliveryModel.putDeliveryPoolsByDeliveryPoolIdResponse202,
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Replace an existing delivery pool',
      description: 'Replace an existing delivery pool changing all of its properties',
      operationId: 'putDeliveryPoolsByDeliveryPoolId',
    },
  })
  .delete('/delivery/pools/:deliveryPoolId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeliveryModel.deleteDeliveryPoolsByDeliveryPoolIdParams,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Delete a delivery pool',
      description: 'The restaurants will no longer be associated with the pool.',
      operationId: 'deleteDeliveryPoolsByDeliveryPoolId',
    },
  })
  .patch('/delivery/pools/:deliveryPoolId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeliveryModel.patchDeliveryPoolsByDeliveryPoolIdParams,
    body: 'PatchDeliveryPool',
    response: {
      202: DeliveryModel.patchDeliveryPoolsByDeliveryPoolIdResponse202,
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Modify a delivery pool',
      description: 'Modify a delivery pool, changing its name, restaurants or both',
      operationId: 'patchDeliveryPoolsByDeliveryPoolId',
    },
  })
  .get('/delivery/pools/:deliveryPoolId/availability/relative', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeliveryModel.getDeliveryPoolsByDeliveryPoolIdAvailabilityRelativeParams,
    response: {
      200: DeliveryModel.getDeliveryPoolsByDeliveryPoolIdAvailabilityRelativeResponse200,
      404: t.Void(),
    },
    detail: {
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Get availability for pickup',
      description:
        'Get the current amount of time it will take a driver to collect a new order from a restaurant in the pool.',
      operationId: 'getDeliveryPoolsByDeliveryPoolIdAvailabilityRelative',
    },
  })
  .put('/delivery/pools/:deliveryPoolId/availability/relative', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeliveryModel.putDeliveryPoolsByDeliveryPoolIdAvailabilityRelativeParams,
    body: 'EstimatedTime',
    response: { 202: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Set availability for pickup',
      description:
        'Set the average amount of time it will take a driver to collect a new order from a restaurant in the pool.',
      operationId: 'putDeliveryPoolsByDeliveryPoolIdAvailabilityRelative',
    },
  })
  .put('/delivery/pools/:deliveryPoolId/hours', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeliveryModel.putDeliveryPoolsByDeliveryPoolIdHoursParams,
    body: 'DeliveryPoolHours',
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Set the delivery pools daily start and end times',
      description:
        'Set the daily start and end times for a pool or set closed flag if the pool does not operate on that day. Start and end times for all days must be provided. Though the API accepts array of start and end times for each day, multiple start and end time for a day are not accepted. If the end time for a day is equal to or before start time, end time will be considered as time for the next day.',
      operationId: 'putDeliveryPoolsByDeliveryPoolIdHours',
    },
  })
  .put('/delivery/pools/:deliveryPoolId/restaurants', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeliveryModel.putDeliveryPoolsByDeliveryPoolIdRestaurantsParams,
    response: { 200: 'DeliveryRestaurantslist', 400: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Add restaurants to an existing delivery pool',
      description: 'Add additional restaurants to a delivery pool',
      operationId: 'putDeliveryPoolsByDeliveryPoolIdRestaurants',
    },
  })
  .delete('/delivery/pools/:deliveryPoolId/restaurants', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeliveryModel.deleteDeliveryPoolsByDeliveryPoolIdRestaurantsParams,
    body: DeliveryModel.deleteDeliveryPoolsByDeliveryPoolIdRestaurantsBody,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Remove restaurants from a delivery pool',
      description: 'Remove restaurants from a delivery pool',
      operationId: 'deleteDeliveryPoolsByDeliveryPoolIdRestaurants',
    },
  })
