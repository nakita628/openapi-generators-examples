import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  APIErrorSchema,
  ExportChannelsRequestSchema,
  ExportChannelsResponseSchema,
  GetExportChannelsStatusResponseSchema,
} from '../components'

export const exportChannelsHandler = new Hono()
  .post(
    '/export_channels',
    describeRoute({
      description: 'Exports channel data to JSON file',
      operationId: 'ExportChannels',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ExportChannelsResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Export channels',
      tags: ['Channels'],
    }),
    validator('json', ExportChannelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export_channels/:id',
    describeRoute({
      operationId: 'GetExportChannelsStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetExportChannelsStatusResponseSchema) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Export channels status',
      tags: ['Channels'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
