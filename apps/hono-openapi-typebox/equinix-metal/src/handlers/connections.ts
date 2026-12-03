import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  EventSchema,
  EventListSchema,
  InterconnectionSchema,
  InterconnectionPortSchema,
  InterconnectionPortListSchema,
  InterconnectionUpdateInputSchema,
  VirtualCircuitSchema,
  VirtualCircuitCreateInputSchema,
  VirtualCircuitListSchema,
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

export const connectionsHandler = new Hono()
  .get(
    '/connections/:connection_id',
    describeRoute({
      description: 'Get the details of a interconnection',
      operationId: 'getInterconnection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterconnectionSchema)) },
          },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Get interconnection',
      tags: ['Interconnections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ connection_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:connection_id',
    describeRoute({
      description: 'Update the details of a interconnection',
      operationId: 'updateInterconnection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterconnectionSchema)) },
          },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Update interconnection',
      tags: ['Interconnections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ connection_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InterconnectionUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:connection_id',
    describeRoute({
      description: 'Delete a interconnection, its associated ports and virtual circuits.',
      operationId: 'deleteInterconnection',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterconnectionSchema)) },
          },
          description: 'accepted',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Delete interconnection',
      tags: ['Interconnections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ connection_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connection_id/events',
    describeRoute({
      description: 'Returns a list of the interconnection events',
      operationId: 'findInterconnectionEvents',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventListSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve interconnection events',
      tags: ['Events'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ connection_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100000,
                () => 'must be <= 100000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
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
  .get(
    '/connections/:connection_id/ports',
    describeRoute({
      description: 'List the ports associated to an interconnection.',
      operationId: 'listInterconnectionPorts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InterconnectionPortListSchema)),
            },
          },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: "List a interconnection's ports",
      tags: ['Interconnections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ connection_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connection_id/virtual-circuits',
    describeRoute({
      description:
        'List the virtual circuit record(s) associated with a particular interconnection id.',
      operationId: 'listInterconnectionVirtualCircuits',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualCircuitListSchema)) },
          },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: "List a interconnection's virtual circuits",
      tags: ['Interconnections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ connection_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connection_id/ports/:id',
    describeRoute({
      description: 'Get the details of an interconnection port.',
      operationId: 'getInterconnectionPort',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InterconnectionPortSchema)) },
          },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Get a interconnection port',
      tags: ['Interconnections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          connection_id: Type.String({ format: 'uuid' }),
          id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connection_id/ports/:id/events',
    describeRoute({
      description: 'Returns a list of the interconnection port events',
      operationId: 'findInterconnectionPortEvents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve interconnection port events',
      tags: ['Events'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          connection_id: Type.String({ format: 'uuid' }),
          id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100000,
                () => 'must be <= 100000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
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
  .get(
    '/connections/:connection_id/ports/:port_id/virtual-circuits',
    describeRoute({
      description:
        'List the virtual circuit record(s) associatiated with a particular interconnection port.',
      operationId: 'listInterconnectionPortVirtualCircuits',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualCircuitListSchema)) },
          },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: "List a interconnection port's virtual circuits",
      tags: ['Interconnections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          connection_id: Type.String({ format: 'uuid' }),
          port_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections/:connection_id/ports/:port_id/virtual-circuits',
    describeRoute({
      description:
        'Create a new Virtual Circuit on a Dedicated Port. To create a regular Virtual Circuit, specify a Virtual Network record and an NNI VLAN value. To create a VRF-based Virtual Circuit, specify the VRF ID and subnet, along with the NNI VLAN value.',
      operationId: 'createInterconnectionPortVirtualCircuit',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualCircuitSchema)) },
          },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Create a new Virtual Circuit',
      tags: ['Interconnections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          connection_id: Type.String({ format: 'uuid' }),
          port_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VirtualCircuitCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
