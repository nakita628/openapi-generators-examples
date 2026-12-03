import { Elysia, t } from 'elysia'
import { ChargersModel } from './model'

export const chargers = new Elysia()
  .get('/chargers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChargersModel.getChargersQuery,
    response: { 200: ChargersModel.getChargersResponse200 },
    detail: {
      tags: ['Chargers'],
      summary: 'List Chargers',
      operationId: 'getChargers',
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['charger:charge_state'] },
        { UserAccessToken: ['charger:information'] },
      ],
    },
  })
  .get('/chargers/:chargerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChargersModel.getChargerParams,
    response: { 200: ChargersModel.getChargerResponse200 },
    detail: {
      tags: ['Chargers'],
      summary: 'Get Charger',
      operationId: 'getCharger',
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['charger:charge_state'] },
        { UserAccessToken: ['charger:information'] },
      ],
    },
  })
  .post('/chargers/:chargerId/charging', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChargersModel.controlChargerChargingParams,
    body: ChargersModel.controlChargerChargingBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Chargers'],
      summary: 'Control Charging',
      description: 'Instruct the charger to start or stop charging',
      operationId: 'controlChargerCharging',
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['control:charger:charging'] }],
    },
  })
