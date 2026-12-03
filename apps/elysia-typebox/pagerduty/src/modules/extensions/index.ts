import { Elysia, t } from 'elysia'
import {
  ExtensionSchema,
  ExtensionSchemaReferenceSchema,
  PaginationSchema,
  ReferenceSchema,
  ServiceReferenceSchema,
} from '../../components/schemas'
import { ExtensionsModel } from './model'

export const extensions = new Elysia()
  .model({
    Extension: ExtensionSchema,
    ExtensionSchemaReference: ExtensionSchemaReferenceSchema,
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
    ServiceReference: ServiceReferenceSchema,
  })
  .get('/extensions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ExtensionsModel.listExtensionsQuery,
    headers: ExtensionsModel.listExtensionsHeaders,
    response: {
      200: ExtensionsModel.listExtensionsResponse200,
      400: ExtensionsModel.listExtensionsResponse400,
      401: ExtensionsModel.listExtensionsResponse401,
      403: ExtensionsModel.listExtensionsResponse403,
    },
    detail: {
      tags: ['Extensions'],
      summary: 'List extensions',
      description:
        'List existing extensions.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.read`\n',
      operationId: 'listExtensions',
    },
  })
  .post('/extensions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExtensionsModel.createExtensionHeaders,
    body: ExtensionsModel.createExtensionBody,
    response: {
      201: ExtensionsModel.createExtensionResponse201,
      400: ExtensionsModel.createExtensionResponse400,
      401: ExtensionsModel.createExtensionResponse401,
      402: ExtensionsModel.createExtensionResponse402,
      403: ExtensionsModel.createExtensionResponse403,
    },
    detail: {
      tags: ['Extensions'],
      summary: 'Create an extension',
      description:
        'Create a new Extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
      operationId: 'createExtension',
      callbacks: {
        webhookV2: {
          endpoint_url: {
            post: {
              parameters: [],
              tags: ['Webhooks V2'],
              operationId: 'webhookV2',
              description: 'Receive webhook indicating incident state has changed.',
              summary: 'Receive webhook',
              security: [],
              responses: {
                '200': {
                  description:
                    'Your server implementation should return this if it successfuly received the webhook.',
                },
              },
              requestBody: {
                description: 'Webhook.',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        messages: {
                          type: 'array',
                          description: 'An array of webhook messages.',
                          items: { $ref: '#/components/schemas/WebhookIncidentAction' },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        webhookV1: {
          endpoint_url: {
            post: {
              parameters: [],
              tags: ['Webhooks V1'],
              operationId: 'webhookV1',
              description: 'Receive webhook indicating incident state has changed.',
              summary: 'Receive webhook',
              security: [],
              responses: {
                '200': {
                  description:
                    'Your server implementation should return this if it successfuly received the webhook.',
                },
              },
              requestBody: {
                description: 'Webhook.',
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/WebhooksV1Message' },
                  },
                },
              },
            },
          },
        },
      },
    },
  })
  .get('/extensions/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ExtensionsModel.getExtensionParams,
    query: ExtensionsModel.getExtensionQuery,
    headers: ExtensionsModel.getExtensionHeaders,
    response: {
      200: ExtensionsModel.getExtensionResponse200,
      400: ExtensionsModel.getExtensionResponse400,
      401: ExtensionsModel.getExtensionResponse401,
      403: ExtensionsModel.getExtensionResponse403,
      404: ExtensionsModel.getExtensionResponse404,
    },
    detail: {
      tags: ['Extensions'],
      summary: 'Get an extension',
      description:
        'Get details about an existing extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.read`\n',
      operationId: 'getExtension',
    },
  })
  .put('/extensions/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ExtensionsModel.updateExtensionParams,
    headers: ExtensionsModel.updateExtensionHeaders,
    body: ExtensionsModel.updateExtensionBody,
    response: {
      200: ExtensionsModel.updateExtensionResponse200,
      401: ExtensionsModel.updateExtensionResponse401,
      402: ExtensionsModel.updateExtensionResponse402,
      403: ExtensionsModel.updateExtensionResponse403,
      404: ExtensionsModel.updateExtensionResponse404,
    },
    detail: {
      tags: ['Extensions'],
      summary: 'Update an extension',
      description:
        'Update an existing extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
      operationId: 'updateExtension',
    },
  })
  .delete('/extensions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExtensionsModel.deleteExtensionParams,
    headers: ExtensionsModel.deleteExtensionHeaders,
    response: {
      204: t.Void(),
      401: ExtensionsModel.deleteExtensionResponse401,
      403: ExtensionsModel.deleteExtensionResponse403,
      404: ExtensionsModel.deleteExtensionResponse404,
    },
    detail: {
      tags: ['Extensions'],
      summary: 'Delete an extension',
      description:
        "Delete an existing extension.\n\nOnce the extension is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n",
      operationId: 'deleteExtension',
    },
  })
  .post('/extensions/:id/enable', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExtensionsModel.enableExtensionParams,
    headers: ExtensionsModel.enableExtensionHeaders,
    response: {
      200: ExtensionsModel.enableExtensionResponse200,
      400: ExtensionsModel.enableExtensionResponse400,
      401: ExtensionsModel.enableExtensionResponse401,
      403: ExtensionsModel.enableExtensionResponse403,
      404: ExtensionsModel.enableExtensionResponse404,
    },
    detail: {
      tags: ['Extensions'],
      summary: 'Enable an extension',
      description:
        'Enable an extension that is temporarily disabled. (This API does not require a request body.)\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
      operationId: 'enableExtension',
    },
  })
