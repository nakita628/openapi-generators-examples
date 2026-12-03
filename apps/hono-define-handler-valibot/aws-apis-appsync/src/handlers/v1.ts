import { Hono } from 'hono'
import {
  getV1DomainnamesDomainNameApiassociationHandler,
  postV1DomainnamesDomainNameApiassociationHandler,
  deleteV1DomainnamesDomainNameApiassociationHandler,
  postV1SourceApisSourceApiIdentifierMergedApiAssociationsHandler,
  postV1MergedApisMergedApiIdentifierSourceApiAssociationsHandler,
  getV1ApisApiIdApiCachesHandler,
  postV1ApisApiIdApiCachesHandler,
  deleteV1ApisApiIdApiCachesHandler,
  getV1ApisApiIdApikeysHandler,
  postV1ApisApiIdApikeysHandler,
  getV1ApisApiIdDatasourcesHandler,
  postV1ApisApiIdDatasourcesHandler,
  getV1DomainnamesHandler,
  postV1DomainnamesHandler,
  getV1ApisApiIdFunctionsHandler,
  postV1ApisApiIdFunctionsHandler,
  getV1ApisHandler,
  postV1ApisHandler,
  getV1ApisApiIdTypesTypeNameResolversHandler,
  postV1ApisApiIdTypesTypeNameResolversHandler,
  postV1ApisApiIdTypesHandler,
  postV1ApisApiIdApikeysIdHandler,
  deleteV1ApisApiIdApikeysIdHandler,
  getV1ApisApiIdDatasourcesNameHandler,
  postV1ApisApiIdDatasourcesNameHandler,
  deleteV1ApisApiIdDatasourcesNameHandler,
  getV1DomainnamesDomainNameHandler,
  postV1DomainnamesDomainNameHandler,
  deleteV1DomainnamesDomainNameHandler,
  getV1ApisApiIdFunctionsFunctionIdHandler,
  postV1ApisApiIdFunctionsFunctionIdHandler,
  deleteV1ApisApiIdFunctionsFunctionIdHandler,
  getV1ApisApiIdHandler,
  postV1ApisApiIdHandler,
  deleteV1ApisApiIdHandler,
  getV1ApisApiIdTypesTypeNameResolversFieldNameHandler,
  postV1ApisApiIdTypesTypeNameResolversFieldNameHandler,
  deleteV1ApisApiIdTypesTypeNameResolversFieldNameHandler,
  postV1ApisApiIdTypesTypeNameHandler,
  deleteV1ApisApiIdTypesTypeNameHandler,
  deleteV1SourceApisSourceApiIdentifierMergedApiAssociationsAssociationIdHandler,
  getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdHandler,
  postV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdHandler,
  deleteV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdHandler,
  postV1DataplaneEvaluatecodeHandler,
  postV1DataplaneEvaluatetemplateHandler,
  deleteV1ApisApiIdFlushCacheHandler,
  getV1ApisApiIdSchemaFormatHandler,
  getV1ApisApiIdSchemacreationHandler,
  postV1ApisApiIdSchemacreationHandler,
  getV1ApisApiIdTypesTypeNameFormatHandler,
  getV1ApisApiIdFunctionsFunctionIdResolversHandler,
  getV1ApisApiIdSourceApiAssociationsHandler,
  getV1TagsResourceArnHandler,
  postV1TagsResourceArnHandler,
  getV1ApisApiIdTypesFormatHandler,
  getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatHandler,
  postV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMergeHandler,
  deleteV1TagsResourceArnTagKeysHandler,
  postV1ApisApiIdApiCachesUpdateHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/domainnames/:domainName/apiassociation',
    getV1DomainnamesDomainNameApiassociationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domainnames/:domainName/apiassociation',
    postV1DomainnamesDomainNameApiassociationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/domainnames/:domainName/apiassociation',
    deleteV1DomainnamesDomainNameApiassociationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sourceApis/:sourceApiIdentifier/mergedApiAssociations',
    postV1SourceApisSourceApiIdentifierMergedApiAssociationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations',
    postV1MergedApisMergedApiIdentifierSourceApiAssociationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/apis/:apiId/ApiCaches',
    getV1ApisApiIdApiCachesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/ApiCaches',
    postV1ApisApiIdApiCachesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apis/:apiId/ApiCaches',
    deleteV1ApisApiIdApiCachesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/apikeys',
    getV1ApisApiIdApikeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/apikeys',
    postV1ApisApiIdApikeysHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/datasources',
    getV1ApisApiIdDatasourcesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/datasources',
    postV1ApisApiIdDatasourcesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/domainnames',
    getV1DomainnamesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domainnames',
    postV1DomainnamesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/functions',
    getV1ApisApiIdFunctionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/functions',
    postV1ApisApiIdFunctionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis',
    getV1ApisHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis',
    postV1ApisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/types/:typeName/resolvers',
    getV1ApisApiIdTypesTypeNameResolversHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/types/:typeName/resolvers',
    postV1ApisApiIdTypesTypeNameResolversHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/types',
    postV1ApisApiIdTypesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/apikeys/:id',
    postV1ApisApiIdApikeysIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apis/:apiId/apikeys/:id',
    deleteV1ApisApiIdApikeysIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/datasources/:name',
    getV1ApisApiIdDatasourcesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/datasources/:name',
    postV1ApisApiIdDatasourcesNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apis/:apiId/datasources/:name',
    deleteV1ApisApiIdDatasourcesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/domainnames/:domainName',
    getV1DomainnamesDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domainnames/:domainName',
    postV1DomainnamesDomainNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/domainnames/:domainName',
    deleteV1DomainnamesDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/functions/:functionId',
    getV1ApisApiIdFunctionsFunctionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/functions/:functionId',
    postV1ApisApiIdFunctionsFunctionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apis/:apiId/functions/:functionId',
    deleteV1ApisApiIdFunctionsFunctionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId',
    getV1ApisApiIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId',
    postV1ApisApiIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apis/:apiId',
    deleteV1ApisApiIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/types/:typeName/resolvers/:fieldName',
    getV1ApisApiIdTypesTypeNameResolversFieldNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/types/:typeName/resolvers/:fieldName',
    postV1ApisApiIdTypesTypeNameResolversFieldNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apis/:apiId/types/:typeName/resolvers/:fieldName',
    deleteV1ApisApiIdTypesTypeNameResolversFieldNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/types/:typeName',
    postV1ApisApiIdTypesTypeNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apis/:apiId/types/:typeName',
    deleteV1ApisApiIdTypesTypeNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/sourceApis/:sourceApiIdentifier/mergedApiAssociations/:associationId',
    deleteV1SourceApisSourceApiIdentifierMergedApiAssociationsAssociationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId',
    getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId',
    postV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId',
    deleteV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/dataplane-evaluatecode',
    postV1DataplaneEvaluatecodeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplane-evaluatetemplate',
    postV1DataplaneEvaluatetemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apis/:apiId/FlushCache',
    deleteV1ApisApiIdFlushCacheHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/schema#format',
    getV1ApisApiIdSchemaFormatHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/schemacreation',
    getV1ApisApiIdSchemacreationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/schemacreation',
    postV1ApisApiIdSchemacreationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/types/:typeName#format',
    getV1ApisApiIdTypesTypeNameFormatHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/functions/:functionId/resolvers',
    getV1ApisApiIdFunctionsFunctionIdResolversHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/sourceApiAssociations',
    getV1ApisApiIdSourceApiAssociationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tags/:resourceArn',
    getV1TagsResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tags/:resourceArn',
    postV1TagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apis/:apiId/types#format',
    getV1ApisApiIdTypesFormatHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId/types#format',
    getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId/merge',
    postV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMergeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/tags/:resourceArn#tagKeys',
    deleteV1TagsResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apis/:apiId/ApiCaches/update',
    postV1ApisApiIdApiCachesUpdateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
