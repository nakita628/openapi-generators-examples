import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BinaryFileSchema,
  NWSConnectDocumentMetadataSchema,
  NWSForecastOfficeIdSchema,
  NWSNationalHQIdSchema,
  NWSRegionalHQIdSchema,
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
          content: { 'application/ld+json': { schema: resolver(OfficeSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
      }),
    ),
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
            'application/ld+json': { schema: resolver(NWSConnectDocumentMetadataSchema) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
      }),
    ),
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
    validator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
      }),
    ),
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
          content: { 'application/pdf': { schema: resolver(BinaryFileSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
        briefingId: z.string(),
      }),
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
          content: { 'application/ld+json': { schema: resolver(OfficeHeadlineSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
        headlineId: z.string(),
      }),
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
          content: { 'application/ld+json': { schema: resolver(OfficeHeadlineCollectionSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
      }),
    ),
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
            'application/ld+json': { schema: resolver(OfficeWeatherStoryCollectionSchema) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
      }),
    ),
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
          content: { 'image/*': { schema: resolver(BinaryFileSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
        imageId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
