import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ComponentVersionSchema } from '../components'

export const releasesHandler = new Hono()
  .get(
    '/releases/agent/version',
    describeRoute({
      operationId: 'getLatestAgentVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ComponentVersionSchema)),
            },
          },
          description: 'component version',
        },
      },
      summary: 'Returns latest agent version',
      tags: ['Public'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/releases/platform/version',
    describeRoute({
      operationId: 'getLatestPlatformVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ComponentVersionSchema)),
            },
          },
          description: 'component version',
        },
      },
      summary: 'Returns latest platform version',
      tags: ['Public'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/releases/scanner/version',
    describeRoute({
      operationId: 'getLatestScannerVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ComponentVersionSchema)),
            },
          },
          description: 'component version',
        },
      },
      summary: 'Returns latest scanner version',
      tags: ['Public'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
