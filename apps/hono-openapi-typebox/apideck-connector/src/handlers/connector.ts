import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(ApisFilterSchema),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), resource_id: Type.String() })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), resource_id: Type.String() })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(ConnectorsFilterSchema),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), doc_id: Type.String() })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), resource_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ unified_api: Type.Optional(UnifiedApiIdSchema) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
