import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  ExtensionSchemaSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const extensionSchemasHandler = new Hono()
  .get(
    '/extension_schemas',
    describeRoute({
      tags: ['Extension Schemas'],
      operationId: 'listExtensionSchemas',
      description:
        'List all extension schemas.\n\nA PagerDuty extension vendor represents a specific type of outbound extension such as Generic Webhook, Slack, ServiceNow.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extension-schemas)\n\nScoped OAuth requires: `extension_schemas.read`\n',
      summary: 'List extension schemas',
      responses: {
        '200': {
          description: 'A paginated array of extension schemas.',
          content: {
            'application/json': {
              schema: resolver(
                type(PaginationSchema).and(
                  type({ extension_schemas: type(ExtensionSchemaSchema).array() }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    extension_schemas: [
                      {
                        id: 'PJFWPEP',
                        type: 'extension_schema',
                        summary: 'Generic Webhook',
                        self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
                        description: 'Long description here',
                        guide_url: 'https://developer.pagerduty.com',
                        icon_url: 'https://extension.com/extension.png',
                        key: 'generic_webhook',
                        label: 'Generic Webhook',
                        logo_url: 'https://extension.com/logo.png',
                        send_types: [
                          'trigger',
                          'acknowledge',
                          'resolve',
                          'delegate',
                          'escalate',
                          'unacknowledge',
                          'assign',
                        ],
                        url: '',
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extension_schemas/:id',
    describeRoute({
      tags: ['Extension Schemas'],
      operationId: 'getExtensionSchema',
      description:
        'Get details about one specific extension vendor.\n\nA PagerDuty extension vendor represents a specific type of outbound extension such as Generic Webhook, Slack, ServiceNow.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extension-schemas)\n\nScoped OAuth requires: `extension_schemas.read`\n',
      summary: 'Get an extension vendor',
      responses: {
        '200': {
          description: 'The extension vendor requested',
          content: {
            'application/json': {
              schema: resolver(type({ extension_schema: ExtensionSchemaSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    extension_schema: {
                      id: 'PJFWPEP',
                      type: 'extension_schema',
                      summary: 'Generic Webhook',
                      self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
                      description: 'Long description here',
                      guide_url: 'https://developer.pagerduty.com',
                      icon_url: 'https://extension.com/extension.png',
                      key: 'generic_webhook',
                      label: 'Generic Webhook',
                      logo_url: 'https://extension.com/logo.png',
                      send_types: [
                        'trigger',
                        'acknowledge',
                        'resolve',
                        'delegate',
                        'escalate',
                        'unacknowledge',
                        'assign',
                      ],
                      url: '',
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
