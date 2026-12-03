import { Elysia, t } from 'elysia'
import { RulesModel } from './model'

export const rules = new Elysia()
  .get('/rules/v4', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RulesModel.getRulesV4Query,
    headers: RulesModel.getRulesV4Headers,
    response: {
      200: RulesModel.getRulesV4Response200,
      400: RulesModel.getRulesV4Response400,
      401: RulesModel.getRulesV4Response401,
      403: RulesModel.getRulesV4Response403,
    },
    detail: {
      tags: ['Rules'],
      summary: 'Gets all rules',
      description: 'Gets all rules definitions.',
      operationId: 'getRulesV4',
      security: [{ Bearer: [] }],
    },
  })
  .post('/rules/v4', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: RulesModel.postRulesV4Query,
    headers: RulesModel.postRulesV4Headers,
    body: RulesModel.postRulesV4Body,
    response: {
      201: RulesModel.postRulesV4Response201,
      400: RulesModel.postRulesV4Response400,
      401: RulesModel.postRulesV4Response401,
      403: RulesModel.postRulesV4Response403,
    },
    detail: {
      tags: ['Rules'],
      summary: 'Creates a rule',
      description:
        'Creates a rule of the specified rule `type` and with the defined `threshold`.\nAfter the rule has been created, it needs to be associated to a device to get activated.\n\nDetention rule\n---\nFor a rule of the `detention` type the threshold is defined as a duration in seconds.\nA `DETENTION_STARTED` event gets triggered when the device has remained\nstationary for longer than the threshold duration.\nA `DETENTION_ENDED` event will be generated when the device starts moving again.\n\nUtilization rule\n---\nFor a rule of the `utilization` type the threshold is defined as a duration in seconds.\nAn `UNUTILIZED` event will\nbe generated when the device has been stationary for longer than the threshold duration, \nand `UTILIZED` event gets triggered when the device starts moving again after having been stationary.\n\nDwelling rule\n---\nFor a rule of the `dwelling` type the threshold is defined as a duration in seconds.\nA `DWELLING_STARTED` event gets triggered when a dwelling time of the device\ninside any device-associated geofence exceeds the threshold duration.\nWhen the device exits the geofence, a `DWELLING_ENDED` event will be generated.\n\nOnline rule\n---\nFor a rule of the `online` type there is no threshold defined.\nA `TRUE_TO_FALSE` event gets triggered when the\ndevice is late for the planned ingestion schedule by more than 5 minutes.\nA `FALSE_TO_TRUE` event is generated when the device starts ingesting again after having been offline.\nThe planned ingestion schedule needs to be configured in the device `desired shadow`\n(the `desired.system.rate.sendMs` property).\n\nStock rule\n---\nFor a rule of the `stock` type the threshold is defined as `minVolume` and/or `maxVolume` values.\nWhen creating a stock rule, also a geofence ID needs to be specified.\nWhen the number of devices inside the specified geofence exceeds `maxVolume`, an `OVERSTOCK`\nevent will be generated. Similarly, when the number of devices inside the specified geofence\ngets below `minVolume`, an `UNDERSTOCK` event will be generated. When the number of\ndevices inside the specified geofence is between `minVolume` and `maxVolume`, a `NORMAL_VOLUME`\nevent will be generated. Note that the stock rule only gets triggered for devices that are associated\nto the specified geofence.\n\nShipment schedule rule\n---\nFor a rule of the `shipmentSchedule` type there are `before` and `after` deviation time thresholds \nfrom the planned shipment ETD/ETA.\nA `SHIPMENT_EARLY` event gets triggered when the shipment is ahead\nof schedule by the number of `before` seconds.\nA `SHIPMENT_DELAYED` event gets triggered when the shipment is behind\nschedule by the number of `after` seconds.\nA `SHIPMENT_ON_TIME` event gets triggered when the shipment is on time.\n\nWhen a rule has been successfully created, the response body will contain the created rule ID.\n',
      operationId: 'postRulesV4',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/rules/v4', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RulesModel.deleteRulesV4Query,
    headers: RulesModel.deleteRulesV4Headers,
    response: {
      204: t.Void(),
      400: RulesModel.deleteRulesV4Response400,
      401: RulesModel.deleteRulesV4Response401,
      403: RulesModel.deleteRulesV4Response403,
    },
    detail: {
      tags: ['Rules'],
      summary: 'Deletes all rules',
      description:
        'Deletes all rules of the project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
      operationId: 'deleteRulesV4',
      security: [{ Bearer: [] }],
    },
  })
  .get('/rules/v4/health', () => { throw new Error('Not implemented') }, {
    response: { 200: RulesModel.getRulesV4HealthResponse200, 500: t.Void() },
    detail: { tags: ['Rules'], summary: 'Gets service health', operationId: 'getRulesV4Health' },
  })
  .get('/rules/v4/version', () => { throw new Error('Not implemented') }, {
    response: { 200: RulesModel.getRulesV4VersionResponse200, 500: t.Void() },
    detail: { tags: ['Rules'], summary: 'Gets service version', operationId: 'getRulesV4Version' },
  })
  .get('/rules/v4/:ruleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RulesModel.getRulesV4ByRuleIdParams,
    headers: RulesModel.getRulesV4ByRuleIdHeaders,
    response: {
      200: RulesModel.getRulesV4ByRuleIdResponse200,
      400: RulesModel.getRulesV4ByRuleIdResponse400,
      401: RulesModel.getRulesV4ByRuleIdResponse401,
      403: RulesModel.getRulesV4ByRuleIdResponse403,
      404: RulesModel.getRulesV4ByRuleIdResponse404,
    },
    detail: {
      tags: ['Rules'],
      summary: 'Gets a single rule',
      description: 'Gets details of a single rule identified by the `ruleId`.\n',
      operationId: 'getRulesV4ByRuleId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/rules/v4/:ruleId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RulesModel.putRulesV4ByRuleIdParams,
    headers: RulesModel.putRulesV4ByRuleIdHeaders,
    body: RulesModel.putRulesV4ByRuleIdBody,
    response: {
      200: RulesModel.putRulesV4ByRuleIdResponse200,
      400: RulesModel.putRulesV4ByRuleIdResponse400,
      401: RulesModel.putRulesV4ByRuleIdResponse401,
      403: RulesModel.putRulesV4ByRuleIdResponse403,
      404: RulesModel.putRulesV4ByRuleIdResponse404,
    },
    detail: {
      tags: ['Rules'],
      summary: 'Updates a single rule',
      description:
        'Updates the name, description and threshold of the rule `ruleId`. \nThe rule type cannot be updated.\nIf some of the these properties are not provided in the request body, their values\nwill be set to null.\n\nIf the rule has been updated successfully, the response will contain the updated rule details.\n',
      operationId: 'putRulesV4ByRuleId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/rules/v4/:ruleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RulesModel.deleteRulesV4ByRuleIdParams,
    headers: RulesModel.deleteRulesV4ByRuleIdHeaders,
    response: {
      204: t.Void(),
      400: RulesModel.deleteRulesV4ByRuleIdResponse400,
      401: RulesModel.deleteRulesV4ByRuleIdResponse401,
      403: RulesModel.deleteRulesV4ByRuleIdResponse403,
      404: RulesModel.deleteRulesV4ByRuleIdResponse404,
      409: RulesModel.deleteRulesV4ByRuleIdResponse409,
    },
    detail: {
      tags: ['Rules'],
      summary: 'Deletes a rule',
      description: 'Deletes a rule identified by the `ruleId`.\n',
      operationId: 'deleteRulesV4ByRuleId',
      security: [{ Bearer: [] }],
    },
  })
