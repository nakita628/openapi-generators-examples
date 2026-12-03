import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SystemNodesCountResponseSchema,
  SystemStatusSchema,
  SystemSystemInfoResponseSchema,
  SystemVersionResponseSchema,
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
              schema: resolver(toStandardSchemaV1(SystemSystemInfoResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(SystemNodesCountResponseSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SystemStatusSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(SystemStatusSchema)) },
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
              schema: resolver(toStandardSchemaV1(SystemVersionResponseSchema)),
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
