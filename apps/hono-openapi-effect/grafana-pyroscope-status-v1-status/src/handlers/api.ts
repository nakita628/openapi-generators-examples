import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { GoogleApiHttpBodySchema, StatusV1GetBuildInfoResponseSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/status/buildinfo',
    describeRoute({
      tags: ['status.v1.StatusService'],
      summary: 'GetBuildInfo',
      description: 'Retrieve build information about the binary',
      operationId: 'status.v1.StatusService.GetBuildInfo',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatusV1GetBuildInfoResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/status/config',
    describeRoute({
      tags: ['status.v1.StatusService'],
      summary: 'GetConfig',
      description: 'Retrieve the running config',
      operationId: 'status.v1.StatusService.GetConfig',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GoogleApiHttpBodySchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/status/config/default',
    describeRoute({
      tags: ['status.v1.StatusService'],
      summary: 'GetDefaultConfig',
      operationId: 'status.v1.StatusService.GetDefaultConfig',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GoogleApiHttpBodySchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/status/config/diff',
    describeRoute({
      tags: ['status.v1.StatusService'],
      summary: 'GetDiffConfig',
      description: 'Retrieve the diff config to the defaults',
      operationId: 'status.v1.StatusService.GetDiffConfig',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GoogleApiHttpBodySchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
