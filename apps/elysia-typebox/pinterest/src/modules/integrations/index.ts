import { Elysia, t } from 'elysia'
import {
  HttpMethodSchema,
  IntegrationLogSchema,
  IntegrationLogClientErrorSchema,
  IntegrationLogClientRequestSchema,
  IntegrationLogEventTypeSchema,
  IntegrationLogLevelSchema,
  IntegrationLogsInvalidLogResponseSchema,
  IntegrationLogsInvalidLogResponseRejectedLogsItemsSchema,
  IntegrationLogsRequestCreateSchema,
  IntegrationMetadataSchema,
  IntegrationMetadataCreateSchema,
  IntegrationMetadataUpdateSchema,
  IntegrationRecordSchema,
  MessageResponseSchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../../components/schemas'
import { IntegrationsModel } from './model'

export const integrations = new Elysia()
  .model({
    HttpMethod: HttpMethodSchema,
    IntegrationLog: IntegrationLogSchema,
    IntegrationLogClientError: IntegrationLogClientErrorSchema,
    IntegrationLogClientRequest: IntegrationLogClientRequestSchema,
    IntegrationLogEventType: IntegrationLogEventTypeSchema,
    IntegrationLogLevel: IntegrationLogLevelSchema,
    IntegrationLogsInvalidLogResponse: IntegrationLogsInvalidLogResponseSchema,
    IntegrationLogsInvalidLogResponseRejectedLogsItems:
      IntegrationLogsInvalidLogResponseRejectedLogsItemsSchema,
    IntegrationLogsRequestCreate: IntegrationLogsRequestCreateSchema,
    IntegrationMetadata: IntegrationMetadataSchema,
    IntegrationMetadataCreate: IntegrationMetadataCreateSchema,
    IntegrationMetadataUpdate: IntegrationMetadataUpdateSchema,
    IntegrationRecord: IntegrationRecordSchema,
    MessageResponse: MessageResponseSchema,
    PinterestLibError: PinterestLibErrorSchema,
    PinterestLibIntegerFormatType: PinterestLibIntegerFormatTypeSchema,
  })
  .get('/integrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: IntegrationsModel.integrationsGetListQuery,
    response: {
      200: IntegrationsModel.integrationsGetListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['integrations'],
      summary: 'Get integration metadata list',
      description:
        "Get integration metadata list.\nNote: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      operationId: 'integrations/get_list',
      security: [{ pinterest_oauth2: ['ads:read'] }],
    },
  })
  .post('/integrations/commerce', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IntegrationMetadataCreate',
    response: {
      200: 'IntegrationMetadata',
      201: 'IntegrationMetadata',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['integrations'],
      summary: 'Create commerce integration',
      description:
        "Create commerce integration metadata to link an external business ID with a Pinterest merchant & ad account. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      operationId: 'integrations_commerce/post',
      security: [{ pinterest_oauth2: ['ads:write'] }],
    },
  })
  .get('/integrations/commerce/:external_business_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.integrationsCommerceGetParams,
    response: {
      200: 'IntegrationMetadata',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['integrations'],
      summary: 'Get commerce integration',
      description:
        "Get commerce integration metadata associated with the given external business ID. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      operationId: 'integrations_commerce/get',
      security: [{ pinterest_oauth2: ['ads:read'] }],
    },
  })
  .delete('/integrations/commerce/:external_business_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.integrationsCommerceDelParams,
    response: {
      200: 'IntegrationMetadata',
      204: t.Void(),
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['integrations'],
      summary: 'Delete commerce integration',
      description:
        "Delete commerce integration metadata for the given external business ID. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      operationId: 'integrations_commerce/del',
      security: [{ pinterest_oauth2: ['ads:write'] }],
    },
  })
  .patch('/integrations/commerce/:external_business_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.integrationsCommercePatchParams,
    body: 'IntegrationMetadataUpdate',
    response: {
      200: 'IntegrationMetadata',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['integrations'],
      summary: 'Update commerce integration',
      description:
        "Update commerce integration metadata for the given external business ID. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      operationId: 'integrations_commerce/patch',
      security: [{ pinterest_oauth2: ['ads:write'] }],
    },
  })
  .post('/integrations/logs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IntegrationLogsRequestCreate',
    response: {
      200: 'MessageResponse',
      400: 'IntegrationLogsInvalidLogResponse',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['integrations'],
      summary: 'Receives batched logs from integration applications.',
      description:
        "This endpoint receives batched logs from integration applications on partner platforms.\nNote: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      operationId: 'integrations_logs/post',
      security: [{ pinterest_oauth2: ['ads:write'] }],
    },
  })
  .get('/integrations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.integrationsGetByIdParams,
    response: {
      200: 'IntegrationRecord',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['integrations'],
      summary: 'Get integration metadata',
      description:
        "Get integration metadata by ID.\nNote: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      operationId: 'integrations/get_by_id',
      security: [{ pinterest_oauth2: ['ads:read'] }],
    },
  })
