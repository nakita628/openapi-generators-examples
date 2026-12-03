import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApisFilterSchema,
  ConnectorsFilterSchema,
  UnifiedApiIdSchema,
  BadRequestResponseResponse,
  GetApiResourceCoverageResponseResponse,
  GetApiResourceResponseResponse,
  GetApiResponseResponse,
  GetApisResponseResponse,
  GetConnectorDocResponseResponse,
  GetConnectorResourceResponseResponse,
  GetConnectorResponseResponse,
  GetConnectorsResponseResponse,
  NotFoundResponseResponse,
  PaymentRequiredResponseResponse,
  UnauthorizedResponseResponse,
  UnexpectedErrorResponseResponse,
} from '../components'

export const connectorHandler = new Hono()
  .get(
    '/connector/apis',
    describeRoute({
      description: 'List APIs',
      operationId: 'apisAll',
      responses: {
        '200': GetApisResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List APIs',
      tags: ['APIs'],
    }),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        filter: v.optional(ApisFilterSchema),
      }),
    ),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id',
    describeRoute({
      description: 'Get API',
      operationId: 'apisOne',
      responses: {
        '200': GetApiResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get API',
      tags: ['APIs'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id/resources/:resource_id',
    describeRoute({
      description: 'Get API Resource',
      operationId: 'apiResourcesOne',
      responses: {
        '200': GetApiResourceResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get API Resource',
      tags: ['API Resources'],
    }),
    validator('param', v.object({ id: v.string(), resource_id: v.string() })),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id/resources/:resource_id/coverage',
    describeRoute({
      description: 'Get API Resource Coverage',
      operationId: 'apiResourceCoverageOne',
      responses: {
        '200': GetApiResourceCoverageResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get API Resource Coverage',
      tags: ['API Resources'],
    }),
    validator('param', v.object({ id: v.string(), resource_id: v.string() })),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors',
    describeRoute({
      description: 'List Connectors',
      operationId: 'connectorsAll',
      responses: {
        '200': GetConnectorsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Connectors',
      tags: ['Connectors'],
    }),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        filter: v.optional(ConnectorsFilterSchema),
      }),
    ),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id',
    describeRoute({
      description: 'Get Connector',
      operationId: 'connectorsOne',
      responses: {
        '200': GetConnectorResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Connector',
      tags: ['Connectors'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id/docs/:doc_id',
    describeRoute({
      description: 'Get Connector Doc content',
      operationId: 'connectorDocsOne',
      responses: {
        '200': GetConnectorDocResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Connector Doc content',
      tags: ['Connector Docs'],
    }),
    validator('param', v.object({ id: v.string(), doc_id: v.string() })),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id/resources/:resource_id',
    describeRoute({
      description: 'Get Connector Resource',
      operationId: 'connectorResourcesOne',
      responses: {
        '200': GetConnectorResourceResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Connector Resource',
      tags: ['Connector Resources'],
    }),
    validator('param', v.object({ id: v.string(), resource_id: v.string() })),
    validator('query', v.partial(v.object({ unified_api: UnifiedApiIdSchema }))),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
