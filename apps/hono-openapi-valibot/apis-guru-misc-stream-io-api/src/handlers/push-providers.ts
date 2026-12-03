import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  APIErrorSchema,
  ListPushProvidersResponseSchema,
  ResponseSchema,
  UpsertPushProviderRequestSchema,
  UpsertPushProviderResponseSchema,
} from '../components'

export const pushProvidersHandler = new Hono()
  .get(
    '/push_providers',
    describeRoute({
      description: 'List details of all push providers.',
      operationId: 'ListPushProviders',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListPushProvidersResponseSchema) } },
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
      summary: 'List push providers',
      tags: ['Push', 'Settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push_providers',
    describeRoute({
      description: 'Upsert a push provider for v2 with multi bundle/package support',
      operationId: 'UpsertPushProvider',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UpsertPushProviderResponseSchema) } },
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
      summary: 'Upsert a push provider',
      tags: ['Push', 'Settings'],
    }),
    validator('json', UpsertPushProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push_providers/:type/:name',
    describeRoute({
      description:
        "Delete a push provider from v2 with multi bundle/package support. v1 isn't supported in this endpoint",
      operationId: 'DeletePushProvider',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponseSchema) } },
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
      summary: 'Delete a push provider',
      tags: ['Push', 'Settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
