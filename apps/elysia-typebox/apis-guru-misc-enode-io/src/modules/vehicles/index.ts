import { Elysia, t } from 'elysia'
import { VehiclesModel } from './model'

export const vehicles = new Elysia()
  .get('/vehicles', ({ query }) => { throw new Error('Not implemented') }, {
    query: VehiclesModel.getVehiclesQuery,
    response: { 200: VehiclesModel.getVehiclesResponse200 },
    detail: {
      tags: ['Vehicles'],
      summary: 'List Vehicles',
      operationId: 'getVehicles',
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['vehicle:location'] },
        { UserAccessToken: ['vehicle:odometer'] },
        { UserAccessToken: ['vehicle:information'] },
        { UserAccessToken: ['vehicle:charge_state'] },
        { UserAccessToken: ['vehicle:smart_charging_policy'] },
      ],
    },
  })
  .get('/vehicles/:vehicleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VehiclesModel.getVehiclesVehicleidParams,
    query: VehiclesModel.getVehiclesVehicleidQuery,
    response: { 200: VehiclesModel.getVehiclesVehicleidResponse200 },
    detail: {
      tags: ['Vehicles'],
      summary: 'Get Vehicle',
      operationId: 'getVehiclesVehicleid',
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['vehicle:location'] },
        { UserAccessToken: ['vehicle:odometer'] },
        { UserAccessToken: ['vehicle:information'] },
        { UserAccessToken: ['vehicle:charge_state'] },
        { UserAccessToken: ['vehicle:smart_charging_policy'] },
      ],
    },
  })
  .get('/vehicles/:vehicleId/charge-state', () => { throw new Error('Not implemented') }, {
    response: { 200: VehiclesModel.getVehicleChargestateResponse200 },
    detail: {
      tags: ['Vehicles'],
      summary: 'Get Vehicle Charge State',
      operationId: 'getVehicleChargestate',
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['vehicle:charge_state'] }],
    },
  })
  .post('/vehicles/:vehicleId/charging', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Vehicles'],
      summary: 'Start / Stop Charging',
      description:
        'Instruct the vehicle to start or stop charging. \n\n#### Precedence over smart charging\nIf the vehicle is at a charging location where smart charging is activated:\n- a request to `start` charging will override smart charging and charging will stay on until fully charged. \n- a request to `stop` charging will override smart charging and charging will be kept off for the duration of the current smart charging cycle.\n\nThe smart charging settings are not altered by these actions.',
      operationId: 'postVehiclesVehicleidCharging',
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['control:vehicle:charging'] }],
    },
  })
  .get('/vehicles/:vehicleId/information', () => { throw new Error('Not implemented') }, {
    response: { 200: VehiclesModel.getVehiclesVehicleidInformationResponse200 },
    detail: {
      tags: ['Vehicles'],
      summary: 'Get Vehicle Information',
      operationId: 'getVehiclesVehicleidInformation',
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['vehicle:information'] }],
    },
  })
  .get('/vehicles/:vehicleId/location', () => { throw new Error('Not implemented') }, {
    response: { 200: VehiclesModel.getVehiclesVehicleidLocationResponse200 },
    detail: {
      tags: ['Vehicles'],
      summary: 'Get Vehicle Location',
      operationId: 'getVehiclesVehicleidLocation',
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['vehicle:location'] }],
    },
  })
  .get('/vehicles/:vehicleId/odometer', () => { throw new Error('Not implemented') }, {
    response: { 200: VehiclesModel.getVehiclesVehicleidOdometerResponse200 },
    detail: {
      tags: ['Vehicles'],
      summary: 'Get Vehicle Odometer',
      operationId: 'getVehiclesVehicleidOdometer',
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['vehicle:odometer'] }],
    },
  })
  .get('/vehicles/:vehicleId/smart-charging-policy', () => { throw new Error('Not implemented') }, {
    response: { 200: VehiclesModel.getVehiclesVehicleidSmartchargingpolicyResponse200 },
    detail: {
      tags: ['Vehicles'],
      summary: 'Get Vehicle Smart Charging Policy',
      operationId: 'getVehiclesVehicleidSmartchargingpolicy',
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['vehicle:smart_charging_policy'] },
      ],
    },
  })
  .put('/vehicles/:vehicleId/smart-charging-policy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VehiclesModel.putVehiclesVehicleidSmartchargingpolicyParams,
    body: VehiclesModel.putVehiclesVehicleidSmartchargingpolicyBody,
    response: { 200: VehiclesModel.putVehiclesVehicleidSmartchargingpolicyResponse200 },
    detail: {
      tags: ['Vehicles'],
      summary: 'Update Vehicle Smart Charging Policy',
      description: 'Updates the Smart Charging settings for a vehicle',
      operationId: 'putVehiclesVehicleidSmartchargingpolicy',
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['vehicle:smart_charging_policy'] },
      ],
    },
  })
  .post('/vehicles/:vehicleId/watch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VehiclesModel.postVehiclesVehicleidWatchParams,
    body: VehiclesModel.postVehiclesVehicleidWatchBody,
    response: { 200: VehiclesModel.postVehiclesVehicleidWatchResponse200 },
    detail: {
      tags: ['Vehicles'],
      summary: 'Start Watching Vehicle',
      description:
        "Temporarily triggers high-rate updates of the vehicle's properties, and this state expires automatically. This gives you a way to tell us that user may be interacting with your application and are expecting as-fast-as-possible updates on the status of their vehicle in your UI.\n\nAny data changes resulting from this high-rate updating are reflected everywhere, whether you pull data from the `Vehicles` endpoint, or recieve it via the [Firehose Webhook](#tag/Webhooks)\n\nThe specifics of the expiration times, watch behaviors, and change thresholds are tuned by us to make sure that they work as expected, without causing undue interruption to the vehicle. For many vendors, it is not appropriate to let the high-rate monitoring last indefinitely, as it will keep systems within the car awake that should be allowed to fall into low-power/standby modes.\n",
      operationId: 'postVehiclesVehicleidWatch',
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['vehicle:location'] },
        { UserAccessToken: ['vehicle:charge_state'] },
      ],
    },
  })
