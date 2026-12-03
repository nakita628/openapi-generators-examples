import { Elysia } from 'elysia'
import { ExtensionSchemaSchema, PaginationSchema } from '../../components/schemas'
import { ExtensionSchemasModel } from './model'

export const extensionSchemas = new Elysia()
  .model({ ExtensionSchema: ExtensionSchemaSchema, Pagination: PaginationSchema })
  .get('/extension_schemas', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ExtensionSchemasModel.listExtensionSchemasQuery,
    headers: ExtensionSchemasModel.listExtensionSchemasHeaders,
    response: {
      200: ExtensionSchemasModel.listExtensionSchemasResponse200,
      400: ExtensionSchemasModel.listExtensionSchemasResponse400,
      401: ExtensionSchemasModel.listExtensionSchemasResponse401,
      403: ExtensionSchemasModel.listExtensionSchemasResponse403,
      429: ExtensionSchemasModel.listExtensionSchemasResponse429,
    },
    detail: {
      tags: ['Extension Schemas'],
      summary: 'List extension schemas',
      description:
        'List all extension schemas.\n\nA PagerDuty extension vendor represents a specific type of outbound extension such as Generic Webhook, Slack, ServiceNow.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extension-schemas)\n\nScoped OAuth requires: `extension_schemas.read`\n',
      operationId: 'listExtensionSchemas',
    },
  })
  .get('/extension_schemas/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExtensionSchemasModel.getExtensionSchemaParams,
    headers: ExtensionSchemasModel.getExtensionSchemaHeaders,
    response: {
      200: ExtensionSchemasModel.getExtensionSchemaResponse200,
      400: ExtensionSchemasModel.getExtensionSchemaResponse400,
      401: ExtensionSchemasModel.getExtensionSchemaResponse401,
      403: ExtensionSchemasModel.getExtensionSchemaResponse403,
      404: ExtensionSchemasModel.getExtensionSchemaResponse404,
      429: ExtensionSchemasModel.getExtensionSchemaResponse429,
    },
    detail: {
      tags: ['Extension Schemas'],
      summary: 'Get an extension vendor',
      description:
        'Get details about one specific extension vendor.\n\nA PagerDuty extension vendor represents a specific type of outbound extension such as Generic Webhook, Slack, ServiceNow.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extension-schemas)\n\nScoped OAuth requires: `extension_schemas.read`\n',
      operationId: 'getExtensionSchema',
    },
  })
