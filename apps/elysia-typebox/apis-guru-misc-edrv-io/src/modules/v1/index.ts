import { Elysia, t } from 'elysia'
import { Schema1Schema } from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({ Schema1: Schema1Schema })
  .get('/v1/chargestations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getChargeStationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Charge Stations'],
      description: 'List all Chargestations',
      operationId: 'getChargeStations',
    },
  })
  .post('/v1/chargestations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Schema1',
    response: { 201: V1Model.postChargeStationsResponse201, 400: t.Void() },
    detail: {
      tags: ['Charge Stations'],
      description: 'Create a new charge station',
      operationId: 'postChargeStations',
    },
  })
  .get('/v1/chargestations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getChargeStationParams,
    query: V1Model.getChargeStationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Charge Stations'],
      description: "Get a single charge station's data",
      operationId: 'getChargeStation',
    },
  })
  .delete('/v1/chargestations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteChargeStationParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Charge Stations'],
      description: 'Use to delete a charge station',
      operationId: 'deleteChargeStation',
    },
  })
  .patch('/v1/chargestations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchChargeStationParams,
    body: 'Schema1',
    response: { 200: V1Model.patchChargeStationResponse200, 400: t.Void() },
    detail: {
      tags: ['Charge Stations'],
      description: "Update a charge station's data",
      operationId: 'patchChargeStation',
    },
  })
  .get('/v1/chargestations/:id/connectors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getChargeStationConnectorsParams,
    query: V1Model.getChargeStationConnectorsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Charge Stations'],
      description: 'List connectors for a chargestation',
      operationId: 'getChargeStationConnectors',
    },
  })
  .get('/v1/commands', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getCommandsQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Commands'], description: 'Get Commands data', operationId: 'getCommands' },
  })
  .post('/v1/commands/cancelreservation', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.cancelreservationBody,
    response: { 201: V1Model.cancelreservationResponse201, 400: t.Void() },
    detail: {
      tags: ['Commands'],
      description:
        'Use to request a delete an existing reservation. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'cancelreservation',
    },
  })
  .post('/v1/commands/chargingschedule', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.setchargingscheduleBody,
    response: { 201: V1Model.setchargingscheduleResponse201, 400: t.Void() },
    detail: {
      tags: ['Smart Charging'],
      description: 'Set one of charging power or current of a specific chargestation connector',
      operationId: 'setchargingschedule',
    },
  })
  .delete('/v1/commands/chargingschedule', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.deletechargingscheduleBody,
    response: { 201: V1Model.deletechargingscheduleResponse201, 400: t.Void() },
    detail: {
      tags: ['Smart Charging'],
      description: 'Delete a smart charging schedule',
      operationId: 'deletechargingschedule',
    },
  })
  .post('/v1/commands/remotestart', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.remotestartBody,
    response: { 201: V1Model.remotestartResponse201, 400: t.Void() },
    detail: {
      tags: ['Commands'],
      description:
        'Use to request a remote start command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'remotestart',
    },
  })
  .post('/v1/commands/remotestop', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.remotestopBody,
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Commands'],
      description:
        'Use to request a remote stop command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'remotestop',
    },
  })
  .post('/v1/commands/reserve', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.reserveBody,
    response: { 201: V1Model.reserveResponse201, 400: t.Void() },
    detail: {
      tags: ['Commands'],
      description:
        'Use to request a reserve command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'reserve',
    },
  })
  .post('/v1/commands/reset', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.resetBody,
    response: { 201: V1Model.resetResponse201, 400: t.Void() },
    detail: {
      tags: ['Commands'],
      description:
        'Use to request a reset command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'reset',
    },
  })
  .post('/v1/commands/unlockconnector', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.unlockconnectorBody,
    response: { 201: V1Model.unlockconnectorResponse201, 400: t.Void() },
    detail: {
      tags: ['Commands'],
      description:
        'Use to request an unlock command for a connector. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'unlockconnector',
    },
  })
  .get('/v1/commands/:id/variables', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getVariablesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Commands'],
      description: "Get a charge station's config variables",
      operationId: 'getVariables',
    },
  })
  .patch('/v1/commands/:id/variables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchChargeStationVariableParams,
    body: V1Model.patchChargeStationVariableBody,
    response: { 201: V1Model.patchChargeStationVariableResponse201, 400: t.Void() },
    detail: {
      tags: ['Commands'],
      description: 'Update config variables for a chargestation',
      operationId: 'patchChargeStationVariable',
    },
  })
  .get('/v1/configurations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getConfigurationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Configurations'],
      description: 'Get Configurations data',
      operationId: 'getConfigurations',
    },
  })
  .post('/v1/configurations', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postConfigurationsBody,
    response: { 201: V1Model.postConfigurationsResponse201, 400: t.Void() },
    detail: {
      tags: ['Configurations'],
      description: 'Create connector with parameters',
      operationId: 'postConfigurations',
    },
  })
  .get('/v1/configurations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigurationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Configurations'],
      description: 'Get one Configuration data',
      operationId: 'getConfiguration',
    },
  })
  .get('/v1/connectors', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getConnectorsQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Connectors'], description: 'List connectors', operationId: 'getConnectors' },
  })
  .post('/v1/connectors', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postConnectorsBody,
    response: { 200: V1Model.postConnectorsResponse200, 400: t.Void() },
    detail: {
      tags: ['Connectors'],
      description: 'Create a new connector',
      operationId: 'postConnectors',
    },
  })
  .get('/v1/connectors/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConnectorParams,
    query: V1Model.getConnectorQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Connectors'], description: 'Get a connector', operationId: 'getConnector' },
  })
  .delete('/v1/connectors/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteConnectorParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Connectors'],
      description: 'Delete a connector',
      operationId: 'deleteConnector',
    },
  })
  .patch('/v1/connectors/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchConnectorParams,
    body: V1Model.patchConnectorBody,
    response: { 201: V1Model.patchConnectorResponse201, 400: t.Void() },
    detail: {
      tags: ['Connectors'],
      description: "Update a connector's data",
      operationId: 'patchConnector',
    },
  })
  .get('/v1/drivers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getDriversQuery,
    response: { 200: V1Model.getDriversResponse200, 400: t.Void() },
    detail: { tags: ['Drivers'], description: 'List all drivers', operationId: 'getDrivers' },
  })
  .post('/v1/drivers', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postDriversBody,
    response: { 200: V1Model.postDriversResponse200, 400: t.Void() },
    detail: { tags: ['Drivers'], description: 'Create a new driver', operationId: 'postDrivers' },
  })
  .get('/v1/drivers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDriverParams,
    query: V1Model.getDriverQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Drivers'], description: "Get a driver's data", operationId: 'getDriver' },
  })
  .delete('/v1/drivers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDriverParams,
    response: { 200: t.Void() },
    detail: { tags: ['Drivers'], description: 'Delete a driver', operationId: 'deleteDriver' },
  })
  .patch('/v1/drivers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchDriverParams,
    body: V1Model.patchDriverBody,
    response: { 200: V1Model.patchDriverResponse200, 400: t.Void() },
    detail: {
      tags: ['Drivers'],
      description: "Update a driver's data",
      operationId: 'patchDriver',
    },
  })
  .get('/v1/location/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getLocationParams,
    query: V1Model.getLocationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Locations'],
      description: "Get a location's data",
      operationId: 'getLocation',
    },
  })
  .delete('/v1/location/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteLocationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Locations'],
      description: 'Delete a location',
      operationId: 'deleteLocation',
    },
  })
  .patch('/v1/location/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchLocationParams,
    body: V1Model.patchLocationBody,
    response: { 200: V1Model.patchLocationResponse200, 400: t.Void() },
    detail: {
      tags: ['Locations'],
      description: "Update a location's data",
      operationId: 'patchLocation',
    },
  })
  .get('/v1/locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getLocationsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: { tags: ['Locations'], description: 'Get Locations data', operationId: 'getLocations' },
  })
  .post('/v1/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postLocationsBody,
    response: { 200: V1Model.postLocationsResponse200, 400: t.Void() },
    detail: {
      tags: ['Locations'],
      description: 'Create a new location',
      operationId: 'postLocations',
    },
  })
  .get('/v1/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getOrganizationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Organizations'],
      description: 'Get an array of all Organizations',
      operationId: 'getOrganizations',
    },
  })
  .get('/v1/organizations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOrganizationParams,
    query: V1Model.getOrganizationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Organizations'],
      description: "Get one organization's data by id",
      operationId: 'getOrganization',
    },
  })
  .patch('/v1/organizations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchOrganizationParams,
    body: V1Model.patchOrganizationBody,
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Organizations'],
      description: "Update an organization's data",
      operationId: 'patchOrganization',
    },
  })
  .get('/v1/realtime', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.getRealtimeHeaders,
    response: { 101: t.Void() },
    detail: {
      tags: ['Realtime'],
      description: 'Use to request a Websockets handshake',
      operationId: 'getRealtime',
    },
  })
  .get('/v1/reservations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getReservationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reservations'],
      description: 'Get Reservations data',
      operationId: 'getReservations',
    },
  })
  .get('/v1/reservations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getReservationParams,
    query: V1Model.getReservationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reservations'],
      description: 'Get one reservation data',
      operationId: 'getReservation',
    },
  })
  .patch('/v1/reservations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updatereservationParams,
    body: V1Model.updatereservationBody,
    response: { 201: V1Model.updatereservationResponse201, 400: t.Void() },
    detail: {
      tags: ['Reservations'],
      description:
        'Use to request a update an existing reservation. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'updatereservation',
    },
  })
  .get('/v1/tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTokensQuery,
    response: { 200: V1Model.getTokensResponse200, 401: t.Void() },
    detail: { tags: ['Tokens'], description: 'List tokens', operationId: 'getTokens' },
  })
  .post('/v1/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postTokensBody,
    response: { 201: V1Model.postTokensResponse201, 400: t.Void() },
    detail: { tags: ['Tokens'], description: 'Create a new token', operationId: 'postTokens' },
  })
  .get('/v1/tokens/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTokenParams,
    query: V1Model.getTokenQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Tokens'], description: "Get a single token's data", operationId: 'getToken' },
  })
  .delete('/v1/tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTokenParams,
    response: { 200: t.Void() },
    detail: { tags: ['Tokens'], description: 'Use to delete a token', operationId: 'deleteToken' },
  })
  .patch('/v1/tokens/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchTokenParams,
    body: V1Model.patchTokenBody,
    response: { 201: V1Model.patchTokenResponse201, 400: t.Void() },
    detail: { tags: ['Tokens'], description: 'Update a token', operationId: 'patchToken' },
  })
  .get('/v1/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTransactionsQuery,
    response: { 200: V1Model.getTransactionsResponse200, 400: t.Void() },
    detail: {
      tags: ['Transactions'],
      description: 'Get a list of transactions',
      operationId: 'getTransactions',
    },
  })
  .get('/v1/transactions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTransactionParams,
    query: V1Model.getTransactionQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Transactions'],
      description: 'Get a specific transaction',
      operationId: 'getTransaction',
    },
  })
  .get('/v1/transactions/:id/cost', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTransactionCostParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Transactions'],
      description: "Get a specific transaction's cost",
      operationId: 'getTransactionCost',
    },
  })
  .get('/v1/vehicles', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getVehiclesQuery,
    response: { 200: V1Model.getVehiclesResponse200, 400: t.Void() },
    detail: { tags: ['Vehicles'], description: 'List all vehicles', operationId: 'getVehicles' },
  })
  .get('/v1/vehicles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getVehicleParams,
    query: V1Model.getVehicleQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Vehicles'], description: "Get a vehicle's data", operationId: 'getVehicle' },
  })
  .get('/v1/vehicles/:id/battery', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getVehicleBatteryParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Vehicles'],
      description: "Get a vehicle's battery",
      operationId: 'getVehicleBattery',
    },
  })
  .get('/v1/vehicles/:id/charge', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getVehicleChargeParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Vehicles'],
      description: "Get a vehicle's charge",
      operationId: 'getVehicleCharge',
    },
  })
  .post('/v1/vehicles/:id/charge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postChargeParams,
    body: V1Model.postChargeBody,
    response: { 200: V1Model.postChargeResponse200, 400: t.Void() },
    detail: { tags: ['Vehicles'], description: 'Change charge', operationId: 'postCharge' },
  })
  .get('/v1/vehicles/:id/location', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getVehicleLocationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Vehicles'],
      description: "Get a vehicle's location",
      operationId: 'getVehicleLocation',
    },
  })
  .get('/v1/vehicles/:id/odometer', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getVehicleOdometerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Vehicles'],
      description: "Get a vehicle's odometer",
      operationId: 'getVehicleOdometer',
    },
  })
