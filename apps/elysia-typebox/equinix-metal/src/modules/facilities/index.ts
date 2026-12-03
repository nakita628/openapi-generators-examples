import { Elysia } from 'elysia'
import {
  AddressSchema,
  CoordinatesSchema,
  DeviceMetroSchema,
  ErrorSchema,
  FacilitySchema,
  FacilityListSchema,
  FacilityFeaturesInnerSchema,
  MetroSchema,
} from '../../components/schemas'
import { FacilitiesModel } from './model'

export const facilities = new Elysia()
  .model({
    Address: AddressSchema,
    Coordinates: CoordinatesSchema,
    DeviceMetro: DeviceMetroSchema,
    Error: ErrorSchema,
    Facility: FacilitySchema,
    FacilityList: FacilityListSchema,
    FacilityFeaturesInner: FacilityFeaturesInnerSchema,
    Metro: MetroSchema,
  })
  .get('/facilities', ({ query }) => { throw new Error('Not implemented') }, {
    query: FacilitiesModel.findFacilitiesQuery,
    response: { 200: 'FacilityList', 401: 'Error' },
    detail: {
      tags: ['Facilities'],
      summary: 'Retrieve all facilities',
      description:
        'Provides a listing of available datacenters where you can provision Packet devices.',
      operationId: 'findFacilities',
    },
  })
