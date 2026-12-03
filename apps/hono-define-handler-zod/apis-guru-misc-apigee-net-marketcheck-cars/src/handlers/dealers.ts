import { Hono } from 'hono'
import {
  getDealersCarHandler,
  getDealersCarUkHandler,
  getDealersHeavyEquipmentHandler,
  getDealersMotorcycleHandler,
  getDealersRvHandler,
} from '../routes'

export const dealersHandler = new Hono()
  .get(
    '/dealers/car',
    getDealersCarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dealers/car/uk',
    getDealersCarUkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dealers/heavy-equipment',
    getDealersHeavyEquipmentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dealers/motorcycle',
    getDealersMotorcycleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dealers/rv',
    getDealersRvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
