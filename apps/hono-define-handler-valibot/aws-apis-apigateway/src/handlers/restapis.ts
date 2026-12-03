import { Hono } from 'hono'
import {
  getRestapisRestapiIdAuthorizersHandler,
  postRestapisRestapiIdAuthorizersHandler,
  getRestapisRestapiIdDeploymentsHandler,
  postRestapisRestapiIdDeploymentsHandler,
  getRestapisRestapiIdDocumentationPartsHandler,
  putRestapisRestapiIdDocumentationPartsHandler,
  postRestapisRestapiIdDocumentationPartsHandler,
  getRestapisRestapiIdDocumentationVersionsHandler,
  postRestapisRestapiIdDocumentationVersionsHandler,
  getRestapisRestapiIdModelsHandler,
  postRestapisRestapiIdModelsHandler,
  getRestapisRestapiIdRequestvalidatorsHandler,
  postRestapisRestapiIdRequestvalidatorsHandler,
  postRestapisRestapiIdResourcesParentIdHandler,
  getRestapisHandler,
  postRestapisHandler,
  getRestapisRestapiIdStagesHandler,
  postRestapisRestapiIdStagesHandler,
  getRestapisRestapiIdAuthorizersAuthorizerIdHandler,
  postRestapisRestapiIdAuthorizersAuthorizerIdHandler,
  deleteRestapisRestapiIdAuthorizersAuthorizerIdHandler,
  patchRestapisRestapiIdAuthorizersAuthorizerIdHandler,
  getRestapisRestapiIdDeploymentsDeploymentIdHandler,
  deleteRestapisRestapiIdDeploymentsDeploymentIdHandler,
  patchRestapisRestapiIdDeploymentsDeploymentIdHandler,
  getRestapisRestapiIdDocumentationPartsPartIdHandler,
  deleteRestapisRestapiIdDocumentationPartsPartIdHandler,
  patchRestapisRestapiIdDocumentationPartsPartIdHandler,
  getRestapisRestapiIdDocumentationVersionsDocVersionHandler,
  deleteRestapisRestapiIdDocumentationVersionsDocVersionHandler,
  patchRestapisRestapiIdDocumentationVersionsDocVersionHandler,
  getRestapisRestapiIdGatewayresponsesResponseTypeHandler,
  putRestapisRestapiIdGatewayresponsesResponseTypeHandler,
  deleteRestapisRestapiIdGatewayresponsesResponseTypeHandler,
  patchRestapisRestapiIdGatewayresponsesResponseTypeHandler,
  getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler,
  putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler,
  deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler,
  patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler,
  getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler,
  putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler,
  deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler,
  patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler,
  getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler,
  putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler,
  postRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler,
  deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler,
  patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler,
  getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler,
  putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler,
  deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler,
  patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler,
  getRestapisRestapiIdModelsModelNameHandler,
  deleteRestapisRestapiIdModelsModelNameHandler,
  patchRestapisRestapiIdModelsModelNameHandler,
  getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler,
  deleteRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler,
  patchRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler,
  getRestapisRestapiIdResourcesResourceIdHandler,
  deleteRestapisRestapiIdResourcesResourceIdHandler,
  patchRestapisRestapiIdResourcesResourceIdHandler,
  getRestapisRestapiIdHandler,
  putRestapisRestapiIdHandler,
  deleteRestapisRestapiIdHandler,
  patchRestapisRestapiIdHandler,
  getRestapisRestapiIdStagesStageNameHandler,
  deleteRestapisRestapiIdStagesStageNameHandler,
  patchRestapisRestapiIdStagesStageNameHandler,
  deleteRestapisRestapiIdStagesStageNameCacheAuthorizersHandler,
  deleteRestapisRestapiIdStagesStageNameCacheDataHandler,
  getRestapisRestapiIdStagesStageNameExportsExportTypeHandler,
  getRestapisRestapiIdGatewayresponsesHandler,
  getRestapisRestapiIdModelsModelNameDefaultTemplateHandler,
  getRestapisRestapiIdResourcesHandler,
  getRestapisRestapiIdStagesStageNameSdksSdkTypeHandler,
} from '../routes'

export const restapisHandler = new Hono()
  .get(
    '/restapis/:restapi_id/authorizers',
    getRestapisRestapiIdAuthorizersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restapis/:restapi_id/authorizers',
    postRestapisRestapiIdAuthorizersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/deployments',
    getRestapisRestapiIdDeploymentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restapis/:restapi_id/deployments',
    postRestapisRestapiIdDeploymentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/documentation/parts',
    getRestapisRestapiIdDocumentationPartsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/restapis/:restapi_id/documentation/parts',
    putRestapisRestapiIdDocumentationPartsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restapis/:restapi_id/documentation/parts',
    postRestapisRestapiIdDocumentationPartsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/documentation/versions',
    getRestapisRestapiIdDocumentationVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restapis/:restapi_id/documentation/versions',
    postRestapisRestapiIdDocumentationVersionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/models',
    getRestapisRestapiIdModelsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restapis/:restapi_id/models',
    postRestapisRestapiIdModelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/requestvalidators',
    getRestapisRestapiIdRequestvalidatorsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restapis/:restapi_id/requestvalidators',
    postRestapisRestapiIdRequestvalidatorsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restapis/:restapi_id/resources/:parent_id',
    postRestapisRestapiIdResourcesParentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis',
    getRestapisHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restapis',
    postRestapisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/stages',
    getRestapisRestapiIdStagesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restapis/:restapi_id/stages',
    postRestapisRestapiIdStagesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/authorizers/:authorizer_id',
    getRestapisRestapiIdAuthorizersAuthorizerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restapis/:restapi_id/authorizers/:authorizer_id',
    postRestapisRestapiIdAuthorizersAuthorizerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/restapis/:restapi_id/authorizers/:authorizer_id',
    deleteRestapisRestapiIdAuthorizersAuthorizerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/restapis/:restapi_id/authorizers/:authorizer_id',
    patchRestapisRestapiIdAuthorizersAuthorizerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/deployments/:deployment_id',
    getRestapisRestapiIdDeploymentsDeploymentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/restapis/:restapi_id/deployments/:deployment_id',
    deleteRestapisRestapiIdDeploymentsDeploymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/restapis/:restapi_id/deployments/:deployment_id',
    patchRestapisRestapiIdDeploymentsDeploymentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/documentation/parts/:part_id',
    getRestapisRestapiIdDocumentationPartsPartIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/restapis/:restapi_id/documentation/parts/:part_id',
    deleteRestapisRestapiIdDocumentationPartsPartIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/restapis/:restapi_id/documentation/parts/:part_id',
    patchRestapisRestapiIdDocumentationPartsPartIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/documentation/versions/:doc_version',
    getRestapisRestapiIdDocumentationVersionsDocVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/restapis/:restapi_id/documentation/versions/:doc_version',
    deleteRestapisRestapiIdDocumentationVersionsDocVersionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/restapis/:restapi_id/documentation/versions/:doc_version',
    patchRestapisRestapiIdDocumentationVersionsDocVersionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restapis/:restapi_id/gatewayresponses/:response_type',
    getRestapisRestapiIdGatewayresponsesResponseTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/restapis/:restapi_id/gatewayresponses/:response_type',
    putRestapisRestapiIdGatewayresponsesResponseTypeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/restapis/:restapi_id/gatewayresponses/:response_type',
    deleteRestapisRestapiIdGatewayresponsesResponseTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/restapis/:restapi_id/gatewayresponses/:response_type',
    patchRestapisRestapiIdGatewayresponsesResponseTypeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration',
    getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration',
    putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration',
    deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration',
    patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration/responses/:status_code',
    getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration/responses/:status_code',
    putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration/responses/:status_code',
    deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration/responses/:status_code',
    patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    postRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/responses/:status_code',
    getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/responses/:status_code',
    putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/responses/:status_code',
    deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/responses/:status_code',
    patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restapis/:restapi_id/models/:model_name',
    getRestapisRestapiIdModelsModelNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/restapis/:restapi_id/models/:model_name',
    deleteRestapisRestapiIdModelsModelNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/restapis/:restapi_id/models/:model_name',
    patchRestapisRestapiIdModelsModelNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/requestvalidators/:requestvalidator_id',
    getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/restapis/:restapi_id/requestvalidators/:requestvalidator_id',
    deleteRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/restapis/:restapi_id/requestvalidators/:requestvalidator_id',
    patchRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id',
    getRestapisRestapiIdResourcesResourceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id',
    deleteRestapisRestapiIdResourcesResourceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id',
    patchRestapisRestapiIdResourcesResourceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id',
    getRestapisRestapiIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/restapis/:restapi_id',
    putRestapisRestapiIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/restapis/:restapi_id',
    deleteRestapisRestapiIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/restapis/:restapi_id',
    patchRestapisRestapiIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/stages/:stage_name',
    getRestapisRestapiIdStagesStageNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/restapis/:restapi_id/stages/:stage_name',
    deleteRestapisRestapiIdStagesStageNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/restapis/:restapi_id/stages/:stage_name',
    patchRestapisRestapiIdStagesStageNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/restapis/:restapi_id/stages/:stage_name/cache/authorizers',
    deleteRestapisRestapiIdStagesStageNameCacheAuthorizersHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/restapis/:restapi_id/stages/:stage_name/cache/data',
    deleteRestapisRestapiIdStagesStageNameCacheDataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/stages/:stage_name/exports/:export_type',
    getRestapisRestapiIdStagesStageNameExportsExportTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/restapis/:restapi_id/gatewayresponses',
    getRestapisRestapiIdGatewayresponsesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/models/:model_name/default_template',
    getRestapisRestapiIdModelsModelNameDefaultTemplateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/resources',
    getRestapisRestapiIdResourcesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restapis/:restapi_id/stages/:stage_name/sdks/:sdk_type',
    getRestapisRestapiIdStagesStageNameSdksSdkTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
