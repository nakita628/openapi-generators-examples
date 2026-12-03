import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StorageConfigSchema,
  ConfigSchema,
  VersionConfigSchema,
  GarbageCollectionConfigSchema,
  UnauthorizedResponse,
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ConfigSchema)) } },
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
            'application/json': { schema: resolver(toStandardSchemaV1(VersionConfigSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(StorageConfigSchema)) },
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
              schema: resolver(toStandardSchemaV1(GarbageCollectionConfigSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
