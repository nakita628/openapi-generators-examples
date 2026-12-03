import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          filter: Schema.optionalKey(ApisFilterSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, resource_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, resource_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          filter: Schema.optionalKey(ConnectorsFilterSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, doc_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, resource_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ unified_api: Schema.optionalKey(UnifiedApiIdSchema) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
