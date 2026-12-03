import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateIpRequestSchema,
  UpdateIpRequestSchema,
  IpResponseResponse,
  ListIpsResponseResponse,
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

export const ipsHandler = new Hono()
  .get(
    '/ips',
    describeRoute({
      description: 'Get all IPs belonging to the user that match the given filters.',
      operationId: 'listIps',
      responses: {
        '200': ListIpsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'List Ips',
      tags: ['IPs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'filter[connection_id]': Type.Optional(Type.String()),
          'filter[ip_address]': Type.Optional(Type.String({ examples: ['192.168.0.0'] })),
          'filter[port]': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips',
    describeRoute({
      description: 'Create a new IP object.',
      operationId: 'createIp',
      responses: {
        '201': IpResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Create an Ip',
      tags: ['IPs'],
    }),
    validator('json', toStandardSchemaV1(CreateIpRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/:id',
    describeRoute({
      description: 'Return the details regarding a specific IP.',
      operationId: 'retrieveIp',
      responses: {
        '200': IpResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Retrieve an Ip',
      tags: ['IPs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/:id',
    describeRoute({
      description: 'Delete an IP.',
      operationId: 'deleteIp',
      responses: {
        '200': IpResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Delete an Ip',
      tags: ['IPs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ips/:id',
    describeRoute({
      description: 'Update the details of a specific IP.',
      operationId: 'updateIp',
      responses: {
        '200': IpResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Update an Ip',
      tags: ['IPs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateIpRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
