import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  StorageConfigSchema,
  ConfigSchema,
  VersionConfigSchema,
  GarbageCollectionConfigSchema,
  UnauthorizedResponse,
} from '../components'

export const configHandler = new Hono()
  .get(
    '/config',
    describeRoute({
      tags: ['config'],
      operationId: 'getConfig',
      description: 'retrieve lakeFS configuration',
      responses: {
        '200': {
          description: 'lakeFS configuration',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigSchema)) },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/version',
    describeRoute({
      tags: ['internal'],
      operationId: 'getLakeFSVersion',
      description: 'get version of lakeFS server',
      deprecated: true,
      responses: {
        '200': {
          description: 'lakeFS version',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VersionConfigSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/storage',
    describeRoute({
      tags: ['internal'],
      operationId: 'getStorageConfig',
      description: 'retrieve lakeFS storage configuration',
      deprecated: true,
      responses: {
        '200': {
          description: 'lakeFS storage configuration',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StorageConfigSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/garbage-collection',
    describeRoute({
      tags: ['internal'],
      operationId: 'getGarbageCollectionConfig',
      description: 'get information of gc settings',
      responses: {
        '200': {
          description: 'lakeFS garbage collection config',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GarbageCollectionConfigSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
