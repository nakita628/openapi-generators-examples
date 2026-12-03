import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ExtensionSchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
} from '../components'

export const extensionsHandler = new Hono()
  .get(
    '/extensions',
    describeRoute({
      tags: ['Extensions'],
      operationId: 'listExtensions',
      description:
        'List existing extensions.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.read`\n',
      summary: 'List extensions',
      responses: {
        '200': {
          description: 'A paginated array of extensions.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([PaginationSchema, v.object({ extensions: v.array(ExtensionSchema) })]),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    extensions: [
                      {
                        id: 'PPGPXHO',
                        self: 'https://api.pagerduty.com/extensions/PPGPXHO',
                        endpoint_url: 'https://example.com/receive_a_pagerduty_webhook',
                        name: 'My Webhook',
                        summary: 'My Webhook',
                        type: 'extension',
                        extension_schema: {
                          id: 'PJFWPEP',
                          type: 'extension_schema_reference',
                          summary: 'Generic Webhook',
                          self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
                        },
                        extension_objects: [
                          {
                            id: 'PIJ90N7',
                            type: 'service_reference',
                            summary: 'My Application Service',
                            self: 'https://api.pagerduty.com/services/PIJ90N7',
                            html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                          },
                        ],
                      },
                    ],
                    limit: 25,
                    offset: 0,
                    more: false,
                    total: null,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        query: v.optional(v.string()),
        extension_object_id: v.optional(v.string()),
        extension_schema_id: v.optional(v.string()),
        'include[]': v.optional(v.picklist(['extension_objects', 'extension_schemas'])),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extensions',
    describeRoute({
      tags: ['Extensions'],
      operationId: 'createExtension',
      description:
        'Create a new Extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
      summary: 'Create an extension',
      responses: {
        '201': {
          description: 'The extension that was created',
          content: {
            'application/json': {
              schema: resolver(v.object({ extension: ExtensionSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    extension: {
                      id: 'PPGPXHO',
                      self: 'https://api.pagerduty.com/extensions/PPGPXHO',
                      endpoint_url: 'https://example.com/receive_a_pagerduty_webhook',
                      name: 'My Webhook',
                      summary: 'My Webhook',
                      type: 'extension',
                      extension_schema: {
                        id: 'PJFWPEP',
                        type: 'extension_schema_reference',
                        summary: 'Generic Webhook',
                        self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
                      },
                      extension_objects: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Application Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', v.object({ extension: ExtensionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/:id',
    describeRoute({
      tags: ['Extensions'],
      operationId: 'getExtension',
      description:
        'Get details about an existing extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.read`\n',
      summary: 'Get an extension',
      responses: {
        '200': {
          description: 'The extension that was requested.',
          content: {
            'application/json': {
              schema: resolver(v.object({ extension: ExtensionSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    extension: {
                      id: 'PPGPXHO',
                      self: 'https://api.pagerduty.com/extensions/PPGPXHO',
                      endpoint_url: 'https://example.com/receive_a_pagerduty_webhook',
                      name: 'My Webhook',
                      summary: 'My Webhook',
                      type: 'extension',
                      extension_schema: {
                        id: 'PJFWPEP',
                        type: 'extension_schema_reference',
                        summary: 'Generic Webhook',
                        self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
                      },
                      extension_objects: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Application Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
                      temporarily_disabled: false,
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'include[]': v.picklist([
            'extension_schemas',
            'extension_objects',
            'temporarily_disabled',
          ]),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extensions/:id',
    describeRoute({
      tags: ['Extensions'],
      operationId: 'updateExtension',
      description:
        'Update an existing extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
      summary: 'Update an extension',
      responses: {
        '200': {
          description: 'The extension that was updated.',
          content: {
            'application/json': {
              schema: resolver(v.object({ extension: ExtensionSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    extension: {
                      id: 'PPGPXHO',
                      self: 'https://api.pagerduty.com/extensions/PPGPXHO',
                      endpoint_url: 'https://example.com/receive_a_pagerduty_webhook',
                      name: 'My Webhook',
                      summary: 'My Webhook',
                      type: 'extension',
                      extension_schema: {
                        id: 'PJFWPEP',
                        type: 'extension_schema_reference',
                        summary: 'Generic Webhook',
                        self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
                      },
                      extension_objects: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Application Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', v.object({ extension: ExtensionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extensions/:id',
    describeRoute({
      tags: ['Extensions'],
      operationId: 'deleteExtension',
      description:
        "Delete an existing extension.\n\nOnce the extension is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n",
      summary: 'Delete an extension',
      responses: {
        '204': { description: 'The extension was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extensions/:id/enable',
    describeRoute({
      tags: ['Extensions'],
      operationId: 'enableExtension',
      description:
        'Enable an extension that is temporarily disabled. (This API does not require a request body.)\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
      summary: 'Enable an extension',
      responses: {
        '200': {
          description: 'The extension that was successfully enabled.',
          content: {
            'application/json': {
              schema: resolver(v.object({ extension: ExtensionSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    extension: {
                      id: 'PPGPXHO',
                      self: 'https://api.pagerduty.com/extensions/PPGPXHO',
                      endpoint_url: 'https://example.com/receive_a_pagerduty_webhook',
                      name: 'My Webhook',
                      summary: 'My Webhook',
                      type: 'extension',
                      extension_schema: {
                        id: 'PJFWPEP',
                        type: 'extension_schema_reference',
                        summary: 'Generic Webhook',
                        self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
                      },
                      extension_objects: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Application Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
