import { Elysia, t } from 'elysia'
import {
  ErrorResponseContentSchema,
  ErrorResponseContentBaseSchema,
  InventoryScriptInfoSchema,
  ScriptDescriptionDataSchema,
  ScriptInstanceCustomUserDataSchema,
  ScriptInstanceDetailsSchema,
  ScriptInstanceInfoRuntimeInformationModelSchema,
  ScriptInstanceInfoRuntimeStatusSchema,
  ScriptLocalizationDetailSchema,
} from '../../components/schemas'
import { ScriptsModel } from './model'

export const scripts = new Elysia()
  .model({
    ErrorResponseContent: ErrorResponseContentSchema,
    ErrorResponseContentBase: ErrorResponseContentBaseSchema,
    InventoryScriptInfo: InventoryScriptInfoSchema,
    ScriptDescriptionData: ScriptDescriptionDataSchema,
    ScriptInstanceCustomUserData: ScriptInstanceCustomUserDataSchema,
    ScriptInstanceDetails: ScriptInstanceDetailsSchema,
    ScriptInstanceInfoRuntimeInformationModel: ScriptInstanceInfoRuntimeInformationModelSchema,
    ScriptInstanceInfoRuntimeStatus: ScriptInstanceInfoRuntimeStatusSchema,
    ScriptLocalizationDetail: ScriptLocalizationDetailSchema,
  })
  .get('/scripts/instances', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScriptsModel.getScriptsInstancesQuery,
    response: { 200: ScriptsModel.getScriptsInstancesResponse200, 400: 'ErrorResponseContent' },
    detail: {
      tags: ['Scripts'],
      summary: 'Returns all script instances of the SIGNL4 team',
      description: 'Returns all script instances in the subscription.',
      operationId: 'getScriptsInstances',
    },
  })
  .post('/scripts/instances', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScriptInstanceDetails',
    response: {
      200: 'ScriptInstanceDetails',
      201: 'ScriptInstanceDetails',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Scripts'],
      summary: 'Creates a new script instance in the in the SIGNL4 team.',
      description: 'Creates a new script instance of the script specified in the request body.',
      operationId: 'postScriptsInstances',
    },
  })
  .get('/scripts/instances/:instanceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.getScriptsInstancesByInstanceIdParams,
    response: {
      200: 'ScriptInstanceDetails',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Scripts'],
      summary:
        'Returns all information about a given script instance which includes its runtime status.',
      description: 'Gets the script instance specified by the passed instance id.',
      operationId: 'getScriptsInstancesByInstanceId',
    },
  })
  .put('/scripts/instances/:instanceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.putScriptsInstancesByInstanceIdParams,
    body: 'ScriptInstanceDetails',
    response: {
      200: 'ScriptInstanceDetails',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Scripts'],
      summary:
        'Updates a given script instance, typically used for updating the configuration of a script.',
      description: 'Updates the specified script instance.',
      operationId: 'putScriptsInstancesByInstanceId',
    },
  })
  .delete('/scripts/instances/:instanceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.deleteScriptsInstancesByInstanceIdParams,
    response: { 200: t.Void(), 400: 'ErrorResponseContent', 404: 'ErrorResponseContent' },
    detail: {
      tags: ['Scripts'],
      summary: 'Deletes a script instance.',
      description: 'Gets the script instance specified by the passed instance id.',
      operationId: 'deleteScriptsInstancesByInstanceId',
    },
  })
  .put('/scripts/instances/:instanceId/data', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.putScriptsInstancesByInstanceIdDataParams,
    body: 'ScriptInstanceCustomUserData',
    response: {
      200: 'ScriptInstanceDetails',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Scripts'],
      summary: 'Updates custom data of a given script instance which includes its display name.',
      description: 'Updates the specified script instance.',
      operationId: 'putScriptsInstancesByInstanceIdData',
    },
  })
  .post('/scripts/instances/:instanceId/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.postScriptsInstancesByInstanceIdDisableParams,
    response: {
      200: 'ScriptInstanceDetails',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Scripts'],
      summary: 'Disables a given script instance.',
      operationId: 'postScriptsInstancesByInstanceIdDisable',
    },
  })
  .post('/scripts/instances/:instanceId/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.postScriptsInstancesByInstanceIdEnableParams,
    response: {
      200: 'ScriptInstanceDetails',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Scripts'],
      summary: 'Enables a script instance.',
      operationId: 'postScriptsInstancesByInstanceIdEnable',
    },
  })
  .get('/scripts/inventory', () => { throw new Error('Not implemented') }, {
    response: {
      200: ScriptsModel.getScriptsInventoryResponse200,
      400: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Scripts'],
      summary:
        'Returns all available inventory scripts which can be added to a SIGNL4 subscription.',
      description:
        'Returns all available inventory scripts which can be added to a SIGNL4 subscription.',
      operationId: 'getScriptsInventory',
    },
  })
  .get('/scripts/inventory/parsed', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScriptsModel.getScriptsInventoryParsedQuery,
    response: {
      200: ScriptsModel.getScriptsInventoryParsedResponse200,
      400: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Scripts'],
      summary: 'Returns all inventory scripts.',
      operationId: 'getScriptsInventoryParsed',
    },
  })
  .get('/scripts/inventory/parsed/:scriptId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.getScriptsInventoryParsedByScriptIdParams,
    query: ScriptsModel.getScriptsInventoryParsedByScriptIdQuery,
    response: {
      200: 'ScriptInstanceDetails',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Scripts'],
      summary: 'Returns an inventory script by its id.',
      description: 'Gets the script specified by the passed script id.',
      operationId: 'getScriptsInventoryParsedByScriptId',
    },
  })
