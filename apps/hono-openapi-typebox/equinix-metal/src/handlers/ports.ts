import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  PortSchema,
  PortAssignInputSchema,
  PortConvertLayer3InputSchema,
  PortVlanAssignmentSchema,
  PortVlanAssignmentBatchSchema,
  PortVlanAssignmentBatchCreateInputSchema,
  PortVlanAssignmentBatchListSchema,
  PortVlanAssignmentListSchema,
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

export const portsHandler = new Hono()
  .get(
    '/ports/:id',
    describeRoute({
      description: 'Returns a port',
      operationId: 'findPortById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PortSchema)) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve a port',
      tags: ['Ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/assign',
    describeRoute({
      description: 'Assign a hardware port to a virtual network.',
      operationId: 'assignPort',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PortSchema)) } },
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
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Assign a port to virtual network',
      tags: ['Ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator('json', toStandardSchemaV1(PortAssignInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/bond',
    describeRoute({
      description: 'Enabling bonding for one or all ports',
      operationId: 'bondPort',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PortSchema)) } },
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
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Enabling bonding',
      tags: ['Ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          bulk_enable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/convert/layer-2',
    describeRoute({
      description: 'Converts a bond port to Layer 2. IP assignments of the port will be removed.',
      operationId: 'convertLayer2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PortSchema)) } },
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
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Convert to Layer 2',
      tags: ['Ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator('json', toStandardSchemaV1(PortAssignInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/convert/layer-3',
    describeRoute({
      description: 'Converts a bond port to Layer 3. VLANs must first be unassigned.',
      operationId: 'convertLayer3',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PortSchema)) } },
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
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Convert to Layer 3',
      tags: ['Ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator('json', toStandardSchemaV1(PortConvertLayer3InputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/disbond',
    describeRoute({
      description: 'Disabling bonding for one or all ports',
      operationId: 'disbondPort',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PortSchema)) } },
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
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Disabling bonding',
      tags: ['Ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          bulk_disable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/native-vlan',
    describeRoute({
      description:
        'Sets a virtual network on this port as a "native VLAN". The VLAN must have already been assigned using the using the "Assign a port to a virtual network" operation.',
      operationId: 'assignNativeVlan',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PortSchema)) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Assign a native VLAN',
      tags: ['Ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ vnid: Type.String(), include: Type.Optional(Type.Array(Type.String())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ports/:id/native-vlan',
    describeRoute({
      description: 'Removes the native VLAN from this port',
      operationId: 'deleteNativeVlan',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PortSchema)) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Remove native VLAN',
      tags: ['Ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/unassign',
    describeRoute({
      description: 'Unassign a port for a hardware.',
      operationId: 'unassignPort',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PortSchema)) } },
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
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Unassign a port',
      tags: ['Ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator('json', toStandardSchemaV1(PortAssignInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id/vlan-assignments',
    describeRoute({
      description:
        "Show the port's current VLAN assignments, including if this VLAN is set as native, and the current state of the assignment (ex. 'assigned' or 'unassigning')",
      operationId: 'findPortVlanAssignments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortVlanAssignmentListSchema)),
            },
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
      summary: 'List Current VLAN assignments for a port',
      tags: ['Ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(
            Type.Array(Type.String(), { default: ['port', 'virtual_network'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id/vlan-assignments/:assignment_id',
    describeRoute({
      description:
        'Show the details of a specific Port-VLAN assignment, including the current state and if the VLAN is set as native.',
      operationId: 'findPortVlanAssignmentByPortIdAndAssignmentId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortVlanAssignmentSchema)) },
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
      summary: "Show a particular Port VLAN assignment's details",
      tags: ['Ports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          assignment_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(
            Type.Array(Type.String(), { default: ['port', 'virtual_network'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id/vlan-assignments/batches',
    describeRoute({
      description:
        "Show all the VLAN assignment batches that have been created for managing this port's VLAN assignments",
      operationId: 'findPortVlanAssignmentBatches',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortVlanAssignmentBatchListSchema)),
            },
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
      summary: 'List the VLAN Assignment Batches for a port',
      tags: ['Ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/vlan-assignments/batches',
    describeRoute({
      description:
        'Create a new asynchronous batch request which handles adding and/or removing the VLANs to which the port is assigned.',
      operationId: 'createPortVlanAssignmentBatch',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortVlanAssignmentBatchSchema)),
            },
          },
          description: 'created',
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
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create a new Port-VLAN Assignment management batch',
      tags: ['Ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator('json', toStandardSchemaV1(PortVlanAssignmentBatchCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id/vlan-assignments/batches/:batch_id',
    describeRoute({
      description:
        'Returns the details of an existing Port-VLAN Assignment batch, including the list of VLANs to assign or unassign, and the current state of the batch.',
      operationId: 'findPortVlanAssignmentBatchByPortIdAndBatchId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortVlanAssignmentBatchSchema)),
            },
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
      summary: "Retrieve a VLAN Assignment Batch's details",
      tags: ['Ports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          batch_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
