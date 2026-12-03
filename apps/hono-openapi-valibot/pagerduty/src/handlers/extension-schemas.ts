import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  PaginationSchema,
                  v.object({ extension_schemas: v.array(ExtensionSchemaSchema) }),
                ]),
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
              schema: resolver(v.object({ extension_schema: ExtensionSchemaSchema })),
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
