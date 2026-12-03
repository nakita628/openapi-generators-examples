import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  PaginationSchema,
                  z.object({ extension_schemas: z.array(ExtensionSchemaSchema) }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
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
              schema: resolver(z.object({ extension_schema: ExtensionSchemaSchema })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
