import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BinaryFileSchema,
  NWSConnectDocumentMetadataSchema,
  NWSOfficeIdSchema,
  OfficeSchema,
  OfficeHeadlineSchema,
  OfficeHeadlineCollectionSchema,
  OfficeWeatherStoryCollectionSchema,
  ErrorResponse,
} from '../components'

export const officesHandler = new Hono()
  .get(
    '/offices/:officeId',
    describeRoute({
      description: 'Returns metadata about a NWS forecast office',
      operationId: 'office',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': { schema: resolver(Schema.toStandardSchemaV1(OfficeSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing',
    describeRoute({
      description: 'Returns active briefing for an NWS office',
      operationId: 'office_briefing',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(NWSConnectDocumentMetadataSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing/download/latest',
    describeRoute({
      description: 'Returns the latest briefing for an office',
      operationId: 'office_briefing_download_latest',
      responses: {
        '302': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing/download/:briefingId',
    describeRoute({
      description: 'Returns a briefing for an office',
      operationId: 'office_briefing_download',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/pdf': { schema: resolver(Schema.toStandardSchemaV1(BinaryFileSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ officeId: NWSOfficeIdSchema, briefingId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/headlines/:headlineId',
    describeRoute({
      description: 'Returns a specific news headline for a given NWS office',
      operationId: 'office_headline',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(OfficeHeadlineSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ officeId: NWSOfficeIdSchema, headlineId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/headlines',
    describeRoute({
      description: 'Returns a list of news headlines for a given NWS office',
      operationId: 'office_headlines',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(OfficeHeadlineCollectionSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/weatherstories',
    describeRoute({
      description: 'Returns active weather stories for an NWS office',
      operationId: 'office_weatherstory',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(OfficeWeatherStoryCollectionSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/weatherstories/download/:imageId',
    describeRoute({
      description: 'Returns the image for a weather story',
      operationId: 'office_weatherstory_image',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'image/*': { schema: resolver(Schema.toStandardSchemaV1(BinaryFileSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ officeId: NWSOfficeIdSchema, imageId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
