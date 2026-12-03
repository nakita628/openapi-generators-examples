import { Elysia } from 'elysia'
import { DealerSchema, DealersResponseSchema, ErrorSchema } from '../../components/schemas'
import { DealersModel } from './model'

export const dealers = new Elysia()
  .model({ Dealer: DealerSchema, DealersResponse: DealersResponseSchema, Error: ErrorSchema })
  .get('/dealers/car', ({ query }) => { throw new Error('Not implemented') }, {
    query: DealersModel.dealerSearchQuery,
    response: { 200: 'DealersResponse', default: 'Error' },
    detail: {
      tags: ['Dealer API'],
      summary: 'Find car dealers around',
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      operationId: 'dealerSearch',
    },
  })
  .get('/dealers/car/uk', ({ query }) => { throw new Error('Not implemented') }, {
    query: DealersModel.getDealersCarUkQuery,
    response: { 200: 'DealersResponse', default: 'Error' },
    detail: {
      tags: ['Dealer API'],
      summary: 'Find car dealers around',
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      operationId: 'getDealersCarUk',
    },
  })
  .get('/dealers/heavy-equipment', ({ query }) => { throw new Error('Not implemented') }, {
    query: DealersModel.getDealersHeavyEquipmentQuery,
    response: { 200: 'DealersResponse', default: 'Error' },
    detail: {
      tags: ['Dealer API'],
      summary: 'Find car dealers around',
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      operationId: 'getDealersHeavyEquipment',
    },
  })
  .get('/dealers/motorcycle', ({ query }) => { throw new Error('Not implemented') }, {
    query: DealersModel.getDealersMotorcycleQuery,
    response: { 200: 'DealersResponse', default: 'Error' },
    detail: {
      tags: ['Dealer API'],
      summary: 'Find car dealers around',
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      operationId: 'getDealersMotorcycle',
    },
  })
  .get('/dealers/rv', ({ query }) => { throw new Error('Not implemented') }, {
    query: DealersModel.getDealersRvQuery,
    response: { 200: 'DealersResponse', default: 'Error' },
    detail: {
      tags: ['Dealer API'],
      summary: 'Find car dealers around',
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      operationId: 'getDealersRv',
    },
  })
