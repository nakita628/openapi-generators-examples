import { Hono } from 'hono'
import {
  getV1ChargestationsHandler,
  postV1ChargestationsHandler,
  getV1ChargestationsIdHandler,
  deleteV1ChargestationsIdHandler,
  patchV1ChargestationsIdHandler,
  getV1ChargestationsIdConnectorsHandler,
  getV1CommandsHandler,
  postV1CommandsCancelreservationHandler,
  postV1CommandsChargingscheduleHandler,
  deleteV1CommandsChargingscheduleHandler,
  postV1CommandsRemotestartHandler,
  postV1CommandsRemotestopHandler,
  postV1CommandsReserveHandler,
  postV1CommandsResetHandler,
  postV1CommandsUnlockconnectorHandler,
  getV1CommandsIdVariablesHandler,
  patchV1CommandsIdVariablesHandler,
  getV1ConfigurationsHandler,
  postV1ConfigurationsHandler,
  getV1ConfigurationsIdHandler,
  getV1ConnectorsHandler,
  postV1ConnectorsHandler,
  getV1ConnectorsIdHandler,
  deleteV1ConnectorsIdHandler,
  patchV1ConnectorsIdHandler,
  getV1DriversHandler,
  postV1DriversHandler,
  getV1DriversIdHandler,
  deleteV1DriversIdHandler,
  patchV1DriversIdHandler,
  getV1LocationIdHandler,
  deleteV1LocationIdHandler,
  patchV1LocationIdHandler,
  getV1LocationsHandler,
  postV1LocationsHandler,
  getV1OrganizationsHandler,
  getV1OrganizationsIdHandler,
  patchV1OrganizationsIdHandler,
  getV1RealtimeHandler,
  getV1ReservationsHandler,
  getV1ReservationsIdHandler,
  patchV1ReservationsIdHandler,
  getV1TokensHandler,
  postV1TokensHandler,
  getV1TokensIdHandler,
  deleteV1TokensIdHandler,
  patchV1TokensIdHandler,
  getV1TransactionsHandler,
  getV1TransactionsIdHandler,
  getV1TransactionsIdCostHandler,
  getV1VehiclesHandler,
  getV1VehiclesIdHandler,
  getV1VehiclesIdBatteryHandler,
  getV1VehiclesIdChargeHandler,
  postV1VehiclesIdChargeHandler,
  getV1VehiclesIdLocationHandler,
  getV1VehiclesIdOdometerHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/chargestations',
    getV1ChargestationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/chargestations',
    postV1ChargestationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/chargestations/:id',
    getV1ChargestationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/chargestations/:id',
    deleteV1ChargestationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/chargestations/:id',
    patchV1ChargestationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/chargestations/:id/connectors',
    getV1ChargestationsIdConnectorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/commands',
    getV1CommandsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/cancelreservation',
    postV1CommandsCancelreservationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/chargingschedule',
    postV1CommandsChargingscheduleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/commands/chargingschedule',
    deleteV1CommandsChargingscheduleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/remotestart',
    postV1CommandsRemotestartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/remotestop',
    postV1CommandsRemotestopHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/reserve',
    postV1CommandsReserveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/reset',
    postV1CommandsResetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/unlockconnector',
    postV1CommandsUnlockconnectorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/commands/:id/variables',
    getV1CommandsIdVariablesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/commands/:id/variables',
    patchV1CommandsIdVariablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configurations',
    getV1ConfigurationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configurations',
    postV1ConfigurationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configurations/:id',
    getV1ConfigurationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connectors',
    getV1ConnectorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connectors',
    postV1ConnectorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connectors/:id',
    getV1ConnectorsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/connectors/:id',
    deleteV1ConnectorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/connectors/:id',
    patchV1ConnectorsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/drivers',
    getV1DriversHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/drivers',
    postV1DriversHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/drivers/:id',
    getV1DriversIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/drivers/:id',
    deleteV1DriversIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/drivers/:id',
    patchV1DriversIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/location/:id',
    getV1LocationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/location/:id',
    deleteV1LocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/location/:id',
    patchV1LocationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/locations',
    getV1LocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/locations',
    postV1LocationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations',
    getV1OrganizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:id',
    getV1OrganizationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/organizations/:id',
    patchV1OrganizationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/realtime',
    getV1RealtimeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reservations',
    getV1ReservationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reservations/:id',
    getV1ReservationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/reservations/:id',
    patchV1ReservationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tokens',
    getV1TokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tokens',
    postV1TokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tokens/:id',
    getV1TokensIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tokens/:id',
    deleteV1TokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/tokens/:id',
    patchV1TokensIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/transactions',
    getV1TransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/transactions/:id',
    getV1TransactionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/transactions/:id/cost',
    getV1TransactionsIdCostHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/vehicles',
    getV1VehiclesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/vehicles/:id',
    getV1VehiclesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/vehicles/:id/battery',
    getV1VehiclesIdBatteryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/vehicles/:id/charge',
    getV1VehiclesIdChargeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/vehicles/:id/charge',
    postV1VehiclesIdChargeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/vehicles/:id/location',
    getV1VehiclesIdLocationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/vehicles/:id/odometer',
    getV1VehiclesIdOdometerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
