import { Elysia } from 'elysia'
import { DealerSchema, ErrorSchema } from '../../components/schemas'
import { DealerModel } from './model'

export const dealer = new Elysia()
  .model({ Dealer: DealerSchema, Error: ErrorSchema })
  .get('/dealer/car/uk/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DealerModel.getDealerCarUkByIdParams,
    query: DealerModel.getDealerCarUkByIdQuery,
    response: { 200: 'Dealer', default: 'Error' },
    detail: {
      tags: ['Dealer API'],
      summary: 'Dealer by id',
      description: "Get a particular dealer's information by its id",
      operationId: 'getDealerCarUkById',
    },
  })
  .get('/dealer/car/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DealerModel.getDealerParams,
    query: DealerModel.getDealerQuery,
    response: { 200: 'Dealer', default: 'Error' },
    detail: {
      tags: ['Dealer API'],
      summary: 'Dealer by id',
      description: "Get a particular dealer's information by its id",
      operationId: 'getDealer',
    },
  })
  .get('/dealer/heavy-equipment/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DealerModel.getDealerHeavyEquipmentByIdParams,
    query: DealerModel.getDealerHeavyEquipmentByIdQuery,
    response: { 200: 'Dealer', default: 'Error' },
    detail: {
      tags: ['Dealer API'],
      summary: 'Dealer by id',
      description: "Get a particular dealer's information by its id",
      operationId: 'getDealerHeavyEquipmentById',
    },
  })
  .get('/dealer/motorcycle/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DealerModel.getDealerMotorcycleByIdParams,
    query: DealerModel.getDealerMotorcycleByIdQuery,
    response: { 200: 'Dealer', default: 'Error' },
    detail: {
      tags: ['Dealer API'],
      summary: 'Dealer by id',
      description: "Get a particular dealer's information by its id",
      operationId: 'getDealerMotorcycleById',
    },
  })
  .get('/dealer/rv/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DealerModel.getDealerRvByIdParams,
    query: DealerModel.getDealerRvByIdQuery,
    response: { 200: 'Dealer', default: 'Error' },
    detail: {
      tags: ['Dealer API'],
      summary: 'Dealer by id',
      description: "Get a particular dealer's information by its id",
      operationId: 'getDealerRvById',
    },
  })
