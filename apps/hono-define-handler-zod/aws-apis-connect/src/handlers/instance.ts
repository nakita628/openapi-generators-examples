import { Hono } from 'hono'
import {
  putInstanceInstanceIdApprovedOriginHandler,
  putInstanceInstanceIdBotHandler,
  postInstanceInstanceIdBotHandler,
  putInstanceInstanceIdStorageConfigHandler,
  putInstanceInstanceIdLambdaFunctionHandler,
  putInstanceInstanceIdLexBotHandler,
  putInstanceInstanceIdSecurityKeyHandler,
  getInstanceHandler,
  putInstanceHandler,
  getInstanceInstanceIdIntegrationAssociationsHandler,
  putInstanceInstanceIdIntegrationAssociationsHandler,
  getInstanceInstanceIdTaskTemplateHandler,
  putInstanceInstanceIdTaskTemplateHandler,
  getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesHandler,
  putInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesHandler,
  getInstanceInstanceIdHandler,
  deleteInstanceInstanceIdHandler,
  deleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdHandler,
  getInstanceInstanceIdTaskTemplateTaskTemplateIdHandler,
  postInstanceInstanceIdTaskTemplateTaskTemplateIdHandler,
  deleteInstanceInstanceIdTaskTemplateTaskTemplateIdHandler,
  deleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseIdHandler,
  getInstanceInstanceIdAttributeAttributeTypeHandler,
  postInstanceInstanceIdAttributeAttributeTypeHandler,
  getInstanceInstanceIdStorageConfigAssociationIdResourceTypeHandler,
  postInstanceInstanceIdStorageConfigAssociationIdResourceTypeHandler,
  deleteInstanceInstanceIdStorageConfigAssociationIdResourceTypeHandler,
  deleteInstanceInstanceIdApprovedOriginOriginHandler,
  deleteInstanceInstanceIdLambdaFunctionFunctionArnHandler,
  deleteInstanceInstanceIdLexBotBotNameLexRegionHandler,
  deleteInstanceInstanceIdSecurityKeyAssociationIdHandler,
  getInstanceInstanceIdApprovedOriginsHandler,
  getInstanceInstanceIdBotsLexVersionHandler,
  getInstanceInstanceIdAttributesHandler,
  getInstanceInstanceIdStorageConfigsResourceTypeHandler,
  getInstanceInstanceIdLambdaFunctionsHandler,
  getInstanceInstanceIdLexBotsHandler,
  getInstanceInstanceIdSecurityKeysHandler,
  postInstanceInstanceIdReplicateHandler,
} from '../routes'

export const instanceHandler = new Hono()
  .put(
    '/instance/:InstanceId/approved-origin',
    putInstanceInstanceIdApprovedOriginHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:InstanceId/bot',
    putInstanceInstanceIdBotHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instance/:InstanceId/bot',
    postInstanceInstanceIdBotHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:InstanceId/storage-config',
    putInstanceInstanceIdStorageConfigHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:InstanceId/lambda-function',
    putInstanceInstanceIdLambdaFunctionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:InstanceId/lex-bot',
    putInstanceInstanceIdLexBotHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:InstanceId/security-key',
    putInstanceInstanceIdSecurityKeyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance',
    getInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance',
    putInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/:InstanceId/integration-associations',
    getInstanceInstanceIdIntegrationAssociationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:InstanceId/integration-associations',
    putInstanceInstanceIdIntegrationAssociationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/:InstanceId/task/template',
    getInstanceInstanceIdTaskTemplateHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:InstanceId/task/template',
    putInstanceInstanceIdTaskTemplateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases',
    getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases',
    putInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/instance/:InstanceId',
    getInstanceInstanceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instance/:InstanceId',
    deleteInstanceInstanceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId',
    deleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/instance/:InstanceId/task/template/:TaskTemplateId',
    getInstanceInstanceIdTaskTemplateTaskTemplateIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/instance/:InstanceId/task/template/:TaskTemplateId',
    postInstanceInstanceIdTaskTemplateTaskTemplateIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/instance/:InstanceId/task/template/:TaskTemplateId',
    deleteInstanceInstanceIdTaskTemplateTaskTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases/:UseCaseId',
    deleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/instance/:InstanceId/attribute/:AttributeType',
    getInstanceInstanceIdAttributeAttributeTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instance/:InstanceId/attribute/:AttributeType',
    postInstanceInstanceIdAttributeAttributeTypeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/:InstanceId/storage-config/:AssociationId#resourceType',
    getInstanceInstanceIdStorageConfigAssociationIdResourceTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/instance/:InstanceId/storage-config/:AssociationId#resourceType',
    postInstanceInstanceIdStorageConfigAssociationIdResourceTypeHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/instance/:InstanceId/storage-config/:AssociationId#resourceType',
    deleteInstanceInstanceIdStorageConfigAssociationIdResourceTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/instance/:InstanceId/approved-origin#origin',
    deleteInstanceInstanceIdApprovedOriginOriginHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instance/:InstanceId/lambda-function#functionArn',
    deleteInstanceInstanceIdLambdaFunctionFunctionArnHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/instance/:InstanceId/lex-bot#botName&lexRegion',
    deleteInstanceInstanceIdLexBotBotNameLexRegionHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/instance/:InstanceId/security-key/:AssociationId',
    deleteInstanceInstanceIdSecurityKeyAssociationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/:InstanceId/approved-origins',
    getInstanceInstanceIdApprovedOriginsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/:InstanceId/bots#lexVersion',
    getInstanceInstanceIdBotsLexVersionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/:InstanceId/attributes',
    getInstanceInstanceIdAttributesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/:InstanceId/storage-configs#resourceType',
    getInstanceInstanceIdStorageConfigsResourceTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/instance/:InstanceId/lambda-functions',
    getInstanceInstanceIdLambdaFunctionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/:InstanceId/lex-bots',
    getInstanceInstanceIdLexBotsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/:InstanceId/security-keys',
    getInstanceInstanceIdSecurityKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instance/:InstanceId/replicate',
    postInstanceInstanceIdReplicateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
