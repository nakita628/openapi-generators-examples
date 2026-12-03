import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SystemNodesCountResponseSchema,
  SystemStatusSchema,
  SystemSystemInfoResponseSchema,
  SystemVersionResponseSchema,
} from '../components'

export const systemHandler = new Hono()
  .get(
    '/system/info',
    describeRoute({
      description: '**Access policy**: authenticated',
      operationId: 'systemInfo',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SystemSystemInfoResponseSchema)),
            },
          },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Retrieve system info',
      tags: ['system'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/nodes',
    describeRoute({
      description: '**Access policy**: authenticated',
      operationId: 'systemNodesCount',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SystemNodesCountResponseSchema)),
            },
          },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Retrieve the count of nodes',
      tags: ['system'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/status',
    describeRoute({
      description: 'Retrieve Portainer status\n**Access policy**: public',
      operationId: 'systemStatus',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemStatusSchema)) },
          },
        },
      },
      summary: 'Check Portainer status',
      tags: ['system'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/upgrade',
    describeRoute({
      description: 'Upgrade Portainer to BE\n**Access policy**: administrator',
      operationId: 'systemUpgrade',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemStatusSchema)) },
          },
        },
      },
      summary: 'Upgrade Portainer to BE',
      tags: ['system'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/version',
    describeRoute({
      description: 'Check if portainer has an update available\n**Access policy**: authenticated',
      operationId: 'systemVersion',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SystemVersionResponseSchema)),
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Check for portainer updates',
      tags: ['system'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
