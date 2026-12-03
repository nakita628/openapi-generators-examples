import { Hono } from 'hono'
import {
  getListingCarAuctionIdHandler,
  getListingCarAuctionIdExtraHandler,
  getListingCarAuctionIdMediaHandler,
  getListingCarFsboIdHandler,
  getListingCarFsboIdExtraHandler,
  getListingCarFsboIdMediaHandler,
  getListingCarUkIdHandler,
  getListingCarUkIdExtraHandler,
  getListingCarUkIdMediaHandler,
  getListingCarIdHandler,
  getListingCarIdExtraHandler,
  getListingCarIdMediaHandler,
  getListingHeavyEquipmentIdHandler,
  getListingHeavyEquipmentIdExtraHandler,
  getListingHeavyEquipmentIdMediaHandler,
  getListingMotorcycleIdHandler,
  getListingMotorcycleIdExtraHandler,
  getListingMotorcycleIdMediaHandler,
  getListingRvUkIdHandler,
  getListingRvUkIdExtraHandler,
  getListingRvUkIdMediaHandler,
  getListingRvIdHandler,
  getListingRvIdExtraHandler,
  getListingRvIdMediaHandler,
} from '../routes'

export const listingHandler = new Hono()
  .get(
    '/listing/car/auction/:id',
    getListingCarAuctionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/car/auction/:id/extra',
    getListingCarAuctionIdExtraHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/car/auction/:id/media',
    getListingCarAuctionIdMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/car/fsbo/:id',
    getListingCarFsboIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/car/fsbo/:id/extra',
    getListingCarFsboIdExtraHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/car/fsbo/:id/media',
    getListingCarFsboIdMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/car/uk/:id',
    getListingCarUkIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/car/uk/:id/extra',
    getListingCarUkIdExtraHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/car/uk/:id/media',
    getListingCarUkIdMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/car/:id',
    getListingCarIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/car/:id/extra',
    getListingCarIdExtraHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/car/:id/media',
    getListingCarIdMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/heavy-equipment/:id',
    getListingHeavyEquipmentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/heavy-equipment/:id/extra',
    getListingHeavyEquipmentIdExtraHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/heavy-equipment/:id/media',
    getListingHeavyEquipmentIdMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/motorcycle/:id',
    getListingMotorcycleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/motorcycle/:id/extra',
    getListingMotorcycleIdExtraHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/motorcycle/:id/media',
    getListingMotorcycleIdMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/rv/uk/:id',
    getListingRvUkIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/rv/uk/:id/extra',
    getListingRvUkIdExtraHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/rv/uk/:id/media',
    getListingRvUkIdMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/rv/:id',
    getListingRvIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/rv/:id/extra',
    getListingRvIdExtraHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listing/rv/:id/media',
    getListingRvIdMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
