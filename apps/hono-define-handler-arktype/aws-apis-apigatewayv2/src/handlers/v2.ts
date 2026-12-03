import { Hono } from 'hono'
import {
  getV2ApisHandler,
  putV2ApisHandler,
  postV2ApisHandler,
  getV2DomainnamesDomainNameApimappingsHandler,
  postV2DomainnamesDomainNameApimappingsHandler,
  getV2ApisApiIdAuthorizersHandler,
  postV2ApisApiIdAuthorizersHandler,
  getV2ApisApiIdDeploymentsHandler,
  postV2ApisApiIdDeploymentsHandler,
  getV2DomainnamesHandler,
  postV2DomainnamesHandler,
  getV2ApisApiIdIntegrationsHandler,
  postV2ApisApiIdIntegrationsHandler,
  getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesHandler,
  postV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesHandler,
  getV2ApisApiIdModelsHandler,
  postV2ApisApiIdModelsHandler,
  getV2ApisApiIdRoutesHandler,
  postV2ApisApiIdRoutesHandler,
  getV2ApisApiIdRoutesRouteIdRouteresponsesHandler,
  postV2ApisApiIdRoutesRouteIdRouteresponsesHandler,
  getV2ApisApiIdStagesHandler,
  postV2ApisApiIdStagesHandler,
  getV2VpclinksHandler,
  postV2VpclinksHandler,
  deleteV2ApisApiIdStagesStageNameAccesslogsettingsHandler,
  getV2ApisApiIdHandler,
  putV2ApisApiIdHandler,
  deleteV2ApisApiIdHandler,
  patchV2ApisApiIdHandler,
  getV2DomainnamesDomainNameApimappingsApiMappingIdHandler,
  deleteV2DomainnamesDomainNameApimappingsApiMappingIdHandler,
  patchV2DomainnamesDomainNameApimappingsApiMappingIdHandler,
  getV2ApisApiIdAuthorizersAuthorizerIdHandler,
  deleteV2ApisApiIdAuthorizersAuthorizerIdHandler,
  patchV2ApisApiIdAuthorizersAuthorizerIdHandler,
  deleteV2ApisApiIdCorsHandler,
  getV2ApisApiIdDeploymentsDeploymentIdHandler,
  deleteV2ApisApiIdDeploymentsDeploymentIdHandler,
  patchV2ApisApiIdDeploymentsDeploymentIdHandler,
  getV2DomainnamesDomainNameHandler,
  deleteV2DomainnamesDomainNameHandler,
  patchV2DomainnamesDomainNameHandler,
  getV2ApisApiIdIntegrationsIntegrationIdHandler,
  deleteV2ApisApiIdIntegrationsIntegrationIdHandler,
  patchV2ApisApiIdIntegrationsIntegrationIdHandler,
  getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler,
  deleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler,
  patchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler,
  getV2ApisApiIdModelsModelIdHandler,
  deleteV2ApisApiIdModelsModelIdHandler,
  patchV2ApisApiIdModelsModelIdHandler,
  getV2ApisApiIdRoutesRouteIdHandler,
  deleteV2ApisApiIdRoutesRouteIdHandler,
  patchV2ApisApiIdRoutesRouteIdHandler,
  deleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKeyHandler,
  getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler,
  deleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler,
  patchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler,
  deleteV2ApisApiIdStagesStageNameRoutesettingsRouteKeyHandler,
  getV2ApisApiIdStagesStageNameHandler,
  deleteV2ApisApiIdStagesStageNameHandler,
  patchV2ApisApiIdStagesStageNameHandler,
  getV2VpclinksVpcLinkIdHandler,
  deleteV2VpclinksVpcLinkIdHandler,
  patchV2VpclinksVpcLinkIdHandler,
  getV2ApisApiIdExportsSpecificationOutputTypeHandler,
  deleteV2ApisApiIdStagesStageNameCacheAuthorizersHandler,
  getV2ApisApiIdModelsModelIdTemplateHandler,
  getV2TagsResourceArnHandler,
  postV2TagsResourceArnHandler,
  deleteV2TagsResourceArnTagKeysHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/apis',
    getV2ApisHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/apis',
    putV2ApisHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/apis',
    postV2ApisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/domainnames/:domainName/apimappings',
    getV2DomainnamesDomainNameApimappingsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/domainnames/:domainName/apimappings',
    postV2DomainnamesDomainNameApimappingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/authorizers',
    getV2ApisApiIdAuthorizersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/apis/:apiId/authorizers',
    postV2ApisApiIdAuthorizersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/deployments',
    getV2ApisApiIdDeploymentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/apis/:apiId/deployments',
    postV2ApisApiIdDeploymentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/domainnames',
    getV2DomainnamesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/domainnames',
    postV2DomainnamesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/integrations',
    getV2ApisApiIdIntegrationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/apis/:apiId/integrations',
    postV2ApisApiIdIntegrationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses',
    getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses',
    postV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/apis/:apiId/models',
    getV2ApisApiIdModelsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/apis/:apiId/models',
    postV2ApisApiIdModelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/routes',
    getV2ApisApiIdRoutesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/apis/:apiId/routes',
    postV2ApisApiIdRoutesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId/routeresponses',
    getV2ApisApiIdRoutesRouteIdRouteresponsesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/apis/:apiId/routes/:routeId/routeresponses',
    postV2ApisApiIdRoutesRouteIdRouteresponsesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/stages',
    getV2ApisApiIdStagesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/apis/:apiId/stages',
    postV2ApisApiIdStagesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/vpclinks',
    getV2VpclinksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/vpclinks',
    postV2VpclinksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/accesslogsettings',
    deleteV2ApisApiIdStagesStageNameAccesslogsettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId',
    getV2ApisApiIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/apis/:apiId',
    putV2ApisApiIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/apis/:apiId',
    deleteV2ApisApiIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/apis/:apiId',
    patchV2ApisApiIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    getV2DomainnamesDomainNameApimappingsApiMappingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    deleteV2DomainnamesDomainNameApimappingsApiMappingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    patchV2DomainnamesDomainNameApimappingsApiMappingIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    getV2ApisApiIdAuthorizersAuthorizerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    deleteV2ApisApiIdAuthorizersAuthorizerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    patchV2ApisApiIdAuthorizersAuthorizerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/apis/:apiId/cors',
    deleteV2ApisApiIdCorsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/deployments/:deploymentId',
    getV2ApisApiIdDeploymentsDeploymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/apis/:apiId/deployments/:deploymentId',
    deleteV2ApisApiIdDeploymentsDeploymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/apis/:apiId/deployments/:deploymentId',
    patchV2ApisApiIdDeploymentsDeploymentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/domainnames/:domainName',
    getV2DomainnamesDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/domainnames/:domainName',
    deleteV2DomainnamesDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/domainnames/:domainName',
    patchV2DomainnamesDomainNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId',
    getV2ApisApiIdIntegrationsIntegrationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/apis/:apiId/integrations/:integrationId',
    deleteV2ApisApiIdIntegrationsIntegrationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/apis/:apiId/integrations/:integrationId',
    patchV2ApisApiIdIntegrationsIntegrationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    deleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    patchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/apis/:apiId/models/:modelId',
    getV2ApisApiIdModelsModelIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/apis/:apiId/models/:modelId',
    deleteV2ApisApiIdModelsModelIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/apis/:apiId/models/:modelId',
    patchV2ApisApiIdModelsModelIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId',
    getV2ApisApiIdRoutesRouteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/apis/:apiId/routes/:routeId',
    deleteV2ApisApiIdRoutesRouteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/apis/:apiId/routes/:routeId',
    patchV2ApisApiIdRoutesRouteIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/apis/:apiId/routes/:routeId/requestparameters/:requestParameterKey',
    deleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    deleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    patchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/routesettings/:routeKey',
    deleteV2ApisApiIdStagesStageNameRoutesettingsRouteKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/apis/:apiId/stages/:stageName',
    getV2ApisApiIdStagesStageNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName',
    deleteV2ApisApiIdStagesStageNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/apis/:apiId/stages/:stageName',
    patchV2ApisApiIdStagesStageNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/vpclinks/:vpcLinkId',
    getV2VpclinksVpcLinkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/vpclinks/:vpcLinkId',
    deleteV2VpclinksVpcLinkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/vpclinks/:vpcLinkId',
    patchV2VpclinksVpcLinkIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/exports/:specification#outputType',
    getV2ApisApiIdExportsSpecificationOutputTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/cache/authorizers',
    deleteV2ApisApiIdStagesStageNameCacheAuthorizersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/apis/:apiId/models/:modelId/template',
    getV2ApisApiIdModelsModelIdTemplateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/tags/:resource-arn',
    getV2TagsResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/tags/:resource-arn',
    postV2TagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/tags/:resource-arn#tagKeys',
    deleteV2TagsResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
