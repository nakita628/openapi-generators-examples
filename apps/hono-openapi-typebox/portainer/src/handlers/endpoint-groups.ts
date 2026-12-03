import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EndpointgroupsEndpointGroupResponseSchema,
  EndpointgroupsEndpointGroupCreatePayloadSchema,
  EndpointgroupsEndpointGroupUpdatePayloadSchema,
  PortainerEndpointGroupSchema,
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

export const endpointGroupsHandler = new Hono()
  .get(
    '/endpoint_groups',
    describeRoute({
      description:
        'List all environment(endpoint) groups based on the current user authorizations. Will\nreturn all environment(endpoint) groups if using an administrator account otherwise it will\nonly return authorized environment(endpoint) groups.\n**Access policy**: restricted',
      operationId: 'EndpointGroupList',
      responses: {
        '200': {
          description: 'Environment(Endpoint) group',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(EndpointgroupsEndpointGroupResponseSchema)),
              ),
            },
          },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List Environment(Endpoint) groups',
      tags: ['endpoint_groups'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoint_groups',
    describeRoute({
      description: 'Create a new environment(endpoint) group.\n**Access policy**: administrator',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortainerEndpointGroupSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create an Environment(Endpoint) Group',
      tags: ['endpoint_groups'],
    }),
    validator('json', toStandardSchemaV1(EndpointgroupsEndpointGroupCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoint_groups/:id',
    describeRoute({
      description:
        'Retrieve details abont an environment(endpoint) group.\n**Access policy**: administrator',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointgroupsEndpointGroupResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '404': { description: 'EndpointGroup not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect an Environment(Endpoint) group',
      tags: ['endpoint_groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoint_groups/:id',
    describeRoute({
      description: 'Update an environment(endpoint) group.\n**Access policy**: administrator',
      operationId: 'EndpointGroupUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortainerEndpointGroupSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: "Renaming the default 'Unassigned' group is not allowed" },
        '404': { description: 'EndpointGroup not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update an environment(endpoint) group',
      tags: ['endpoint_groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EndpointgroupsEndpointGroupUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoint_groups/:id',
    describeRoute({
      description: 'Remove an environment(endpoint) group.\n**Access policy**: administrator',
      operationId: 'EndpointGroupDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '404': { description: 'EndpointGroup not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove an environment(endpoint) group',
      tags: ['endpoint_groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoint_groups/:id/endpoints/:endpointId',
    describeRoute({
      description:
        'Add an environment(endpoint) to an environment(endpoint) group\n**Access policy**: administrator',
      operationId: 'EndpointGroupAddEndpoint',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '404': { description: 'EndpointGroup not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Add an environment(endpoint) to an environment(endpoint) group',
      tags: ['endpoint_groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoint_groups/:id/endpoints/:endpointId',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EndpointGroupDeleteEndpoint',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '404': { description: 'EndpointGroup not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Removes environment(endpoint) from an environment(endpoint) group',
      tags: ['endpoint_groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
