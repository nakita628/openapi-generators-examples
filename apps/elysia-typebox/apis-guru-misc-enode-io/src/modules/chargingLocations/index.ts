import { Elysia, t } from 'elysia'
import { ChargingLocationsModel } from './model'

export const chargingLocations = new Elysia()
  .get('/charging-locations', () => { throw new Error('Not implemented') }, {
    response: { 200: ChargingLocationsModel.getCharginglocationsResponse200 },
    detail: {
      tags: ['Charging Locations'],
      summary: 'List Charging Locations',
      description: 'Returns a list of Charging Locations registered to the User',
      operationId: 'getCharginglocations',
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['charging_location'] }],
    },
  })
  .post('/charging-locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ChargingLocationsModel.postCharginglocationsBody,
    response: { 201: ChargingLocationsModel.postCharginglocationsResponse201 },
    detail: {
      tags: ['Charging Locations'],
      summary: 'Create Charging Location',
      operationId: 'postCharginglocations',
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['charging_location'] }],
    },
  })
  .get('/charging-locations/:chargingLocationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChargingLocationsModel.getCharginglocationsCharginglocationidParams,
    response: { 200: ChargingLocationsModel.getCharginglocationsCharginglocationidResponse200 },
    detail: {
      tags: ['Charging Locations'],
      summary: 'Get Charging Location',
      operationId: 'getCharginglocationsCharginglocationid',
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['charging_location'] }],
    },
  })
  .put('/charging-locations/:chargingLocationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChargingLocationsModel.putCharginglocationsCharginglocationidParams,
    body: ChargingLocationsModel.putCharginglocationsCharginglocationidBody,
    response: { 200: ChargingLocationsModel.putCharginglocationsCharginglocationidResponse200 },
    detail: {
      tags: ['Charging Locations'],
      summary: 'Update Charging Location',
      description: 'Updates a charging location with new configuration',
      operationId: 'putCharginglocationsCharginglocationid',
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['charging_location'] }],
    },
  })
  .delete('/charging-locations/:chargingLocationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChargingLocationsModel.deleteCharginglocationsCharginglocationidParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Charging Locations'],
      summary: 'Delete Charging Location',
      description: 'Delete a Charging Location',
      operationId: 'deleteCharginglocationsCharginglocationid',
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['charging_location'] }],
    },
  })
