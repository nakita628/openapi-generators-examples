import { Hono } from 'hono'
import {
  getDealerCarUkIdHandler,
  getDealerCarIdHandler,
  getDealerHeavyEquipmentIdHandler,
  getDealerMotorcycleIdHandler,
  getDealerRvIdHandler,
} from '../routes'

export const dealerHandler = new Hono()
  .get(
    '/dealer/car/uk/:id',
    getDealerCarUkIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dealer/car/:id',
    getDealerCarIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dealer/heavy-equipment/:id',
    getDealerHeavyEquipmentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dealer/motorcycle/:id',
    getDealerMotorcycleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dealer/rv/:id',
    getDealerRvIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
