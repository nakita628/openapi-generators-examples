import { Elysia } from 'elysia'
import {
  BuildSchema,
  ErrorSchema,
  HeavyEquipmentsListingSchema,
  ListingSchema,
  ListingExtraAttributesSchema,
  ListingFinanceSchema,
  ListingLeaseSchema,
  ListingMediaSchema,
  ListingNestExtraAttributesSchema,
  ListingNestMediaSchema,
  MotorcycleBuildSchema,
  MotorcycleListingSchema,
  NestDealerSchema,
  RVBuildSchema,
  RVListingSchema,
} from '../../components/schemas'
import { ListingModel } from './model'

export const listing = new Elysia()
  .model({
    Build: BuildSchema,
    Error: ErrorSchema,
    HeavyEquipmentsListing: HeavyEquipmentsListingSchema,
    Listing: ListingSchema,
    ListingExtraAttributes: ListingExtraAttributesSchema,
    ListingFinance: ListingFinanceSchema,
    ListingLease: ListingLeaseSchema,
    ListingMedia: ListingMediaSchema,
    ListingNestExtraAttributes: ListingNestExtraAttributesSchema,
    ListingNestMedia: ListingNestMediaSchema,
    MotorcycleBuild: MotorcycleBuildSchema,
    MotorcycleListing: MotorcycleListingSchema,
    NestDealer: NestDealerSchema,
    RVBuild: RVBuildSchema,
    RVListing: RVListingSchema,
  })
  .get('/listing/car/auction/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingCarAuctionByIdParams,
    query: ListingModel.getListingCarAuctionByIdQuery,
    response: { 200: 'Listing', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Listing by id',
      description: 'Get a particular auction listing by its id',
      operationId: 'getListingCarAuctionById',
    },
  })
  .get('/listing/car/auction/:id/extra', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingCarAuctionByIdExtraParams,
    query: ListingModel.getListingCarAuctionByIdExtraQuery,
    response: { 200: 'ListingExtraAttributes', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Long text Listings attributes for Listing with the given id',
      description: 'Get listing options, features, seller comments',
      operationId: 'getListingCarAuctionByIdExtra',
    },
  })
  .get('/listing/car/auction/:id/media', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingCarAuctionByIdMediaParams,
    query: ListingModel.getListingCarAuctionByIdMediaQuery,
    response: { 200: 'ListingMedia', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      operationId: 'getListingCarAuctionByIdMedia',
    },
  })
  .get('/listing/car/fsbo/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingCarFsboByIdParams,
    query: ListingModel.getListingCarFsboByIdQuery,
    response: { 200: 'Listing', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Listing by id',
      description: 'Get a particular private party listing by its id',
      operationId: 'getListingCarFsboById',
    },
  })
  .get('/listing/car/fsbo/:id/extra', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingCarFsboByIdExtraParams,
    query: ListingModel.getListingCarFsboByIdExtraQuery,
    response: { 200: 'ListingExtraAttributes', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Long text Listings attributes for Listing with the given id',
      description: 'Get listing options, features, seller comments',
      operationId: 'getListingCarFsboByIdExtra',
    },
  })
  .get('/listing/car/fsbo/:id/media', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingCarFsboByIdMediaParams,
    query: ListingModel.getListingCarFsboByIdMediaQuery,
    response: { 200: 'ListingMedia', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      operationId: 'getListingCarFsboByIdMedia',
    },
  })
  .get('/listing/car/uk/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingCarUkByIdParams,
    query: ListingModel.getListingCarUkByIdQuery,
    response: { 200: 'Listing', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Listing by id',
      description: 'Get a particular dealer listing by its id',
      operationId: 'getListingCarUkById',
    },
  })
  .get('/listing/car/uk/:id/extra', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingCarUkByIdExtraParams,
    query: ListingModel.getListingCarUkByIdExtraQuery,
    response: { 200: 'ListingExtraAttributes', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Long text Listings attributes for Listing with the given id',
      description: 'Get listing options, features, seller comments',
      operationId: 'getListingCarUkByIdExtra',
    },
  })
  .get('/listing/car/uk/:id/media', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingCarUkByIdMediaParams,
    query: ListingModel.getListingCarUkByIdMediaQuery,
    response: { 200: 'ListingMedia', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      operationId: 'getListingCarUkByIdMedia',
    },
  })
  .get('/listing/car/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingParams,
    query: ListingModel.getListingQuery,
    response: { 200: 'Listing', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Listing by id',
      description: 'Get a particular dealer listing by its id',
      operationId: 'getListing',
    },
  })
  .get('/listing/car/:id/extra', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingCarByIdExtraParams,
    query: ListingModel.getListingCarByIdExtraQuery,
    response: { 200: 'ListingExtraAttributes', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Long text Listings attributes for Listing with the given id',
      description: 'Get listing options, features, seller comments',
      operationId: 'getListingCarByIdExtra',
    },
  })
  .get('/listing/car/:id/media', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingCarByIdMediaParams,
    query: ListingModel.getListingCarByIdMediaQuery,
    response: { 200: 'ListingMedia', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      operationId: 'getListingCarByIdMedia',
    },
  })
  .get('/listing/heavy-equipment/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingHeavyEquipmentByIdParams,
    query: ListingModel.getListingHeavyEquipmentByIdQuery,
    response: { 200: 'HeavyEquipmentsListing', default: 'Error' },
    detail: {
      tags: ['Heavy Equipment Search'],
      summary: 'Heavy equipment listing by id',
      description: 'Get a particular Heavy equipment listing by its id',
      operationId: 'getListingHeavyEquipmentById',
    },
  })
  .get('/listing/heavy-equipment/:id/extra', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingHeavyEquipmentByIdExtraParams,
    query: ListingModel.getListingHeavyEquipmentByIdExtraQuery,
    response: { 200: 'ListingExtraAttributes', default: 'Error' },
    detail: {
      tags: ['Heavy Equipment Search'],
      summary: 'Long text Heavy equipment Listings attributes for Listing with the given id',
      description: 'Get Heavy equipment listing options, features, seller comments',
      operationId: 'getListingHeavyEquipmentByIdExtra',
    },
  })
  .get('/listing/heavy-equipment/:id/media', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingHeavyEquipmentByIdMediaParams,
    query: ListingModel.getListingHeavyEquipmentByIdMediaQuery,
    response: { 200: 'ListingMedia', default: 'Error' },
    detail: {
      tags: ['Heavy Equipment Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      operationId: 'getListingHeavyEquipmentByIdMedia',
    },
  })
  .get('/listing/motorcycle/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingMotorcycleByIdParams,
    query: ListingModel.getListingMotorcycleByIdQuery,
    response: { 200: 'MotorcycleListing', default: 'Error' },
    detail: {
      tags: ['Motorcycle Search'],
      summary: 'Motorcycle listing by id',
      description: 'Get a particular Motorcycle listing by its id',
      operationId: 'getListingMotorcycleById',
    },
  })
  .get('/listing/motorcycle/:id/extra', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingMotorcycleByIdExtraParams,
    query: ListingModel.getListingMotorcycleByIdExtraQuery,
    response: { 200: 'ListingExtraAttributes', default: 'Error' },
    detail: {
      tags: ['Motorcycle Search'],
      summary: 'Long text Motorcycle Listings attributes for Listing with the given id',
      description: 'Get Motorcycle listing options, features, seller comments',
      operationId: 'getListingMotorcycleByIdExtra',
    },
  })
  .get('/listing/motorcycle/:id/media', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingMotorcycleByIdMediaParams,
    query: ListingModel.getListingMotorcycleByIdMediaQuery,
    response: { 200: 'ListingMedia', default: 'Error' },
    detail: {
      tags: ['Motorcycle Search'],
      summary: 'Motorcycle listing media by id',
      description: 'Get Motorcycle listing media (photo, photos) by id',
      operationId: 'getListingMotorcycleByIdMedia',
    },
  })
  .get('/listing/rv/uk/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingRvUkByIdParams,
    query: ListingModel.getListingRvUkByIdQuery,
    response: { 200: 'RVListing', default: 'Error' },
    detail: {
      tags: ['RV Search'],
      summary: 'RV listing by id',
      description: 'Get a particular RV listing by its id',
      operationId: 'getListingRvUkById',
    },
  })
  .get('/listing/rv/uk/:id/extra', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingRvUkByIdExtraParams,
    query: ListingModel.getListingRvUkByIdExtraQuery,
    response: { 200: 'ListingExtraAttributes', default: 'Error' },
    detail: {
      tags: ['RV Search'],
      summary: 'Long text RV Listings attributes for Listing with the given id',
      description: 'Get RV listing options, features, seller comments',
      operationId: 'getListingRvUkByIdExtra',
    },
  })
  .get('/listing/rv/uk/:id/media', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingRvUkByIdMediaParams,
    query: ListingModel.getListingRvUkByIdMediaQuery,
    response: { 200: 'ListingMedia', default: 'Error' },
    detail: {
      tags: ['RV Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      operationId: 'getListingRvUkByIdMedia',
    },
  })
  .get('/listing/rv/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingRvByIdParams,
    query: ListingModel.getListingRvByIdQuery,
    response: { 200: 'RVListing', default: 'Error' },
    detail: {
      tags: ['RV Search'],
      summary: 'RV listing by id',
      description: 'Get a particular RV listing by its id',
      operationId: 'getListingRvById',
    },
  })
  .get('/listing/rv/:id/extra', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingRvByIdExtraParams,
    query: ListingModel.getListingRvByIdExtraQuery,
    response: { 200: 'ListingExtraAttributes', default: 'Error' },
    detail: {
      tags: ['RV Search'],
      summary: 'Long text RV Listings attributes for Listing with the given id',
      description: 'Get RV listing options, features, seller comments',
      operationId: 'getListingRvByIdExtra',
    },
  })
  .get('/listing/rv/:id/media', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListingModel.getListingRvByIdMediaParams,
    query: ListingModel.getListingRvByIdMediaQuery,
    response: { 200: 'ListingMedia', default: 'Error' },
    detail: {
      tags: ['RV Search'],
      summary: 'Listing media by id',
      description: 'Get listing media (photo, photos) by id',
      operationId: 'getListingRvByIdMedia',
    },
  })
