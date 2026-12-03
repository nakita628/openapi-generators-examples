import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const connectionsHandler = new Hono()
  .get(
    '/connections/:connection_id',
    describeRoute({
      description: 'Get the details of a interconnection',
      operationId: 'getInterconnection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterconnectionSchema) } },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Get interconnection',
      tags: ['Interconnections'],
    }),
    validator('param', z.object({ connection_id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(InterconnectionSchema) } },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Update interconnection',
      tags: ['Interconnections'],
    }),
    validator('param', z.object({ connection_id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', InterconnectionUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:connection_id',
    describeRoute({
      description: 'Delete a interconnection, its associated ports and virtual circuits.',
      operationId: 'deleteInterconnection',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(InterconnectionSchema) } },
          description: 'accepted',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Delete interconnection',
      tags: ['Interconnections'],
    }),
    validator('param', z.object({ connection_id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(EventListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve interconnection events',
      tags: ['Events'],
    }),
    validator('param', z.object({ connection_id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(InterconnectionPortListSchema) } },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: "List a interconnection's ports",
      tags: ['Interconnections'],
    }),
    validator('param', z.object({ connection_id: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(VirtualCircuitListSchema) } },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: "List a interconnection's virtual circuits",
      tags: ['Interconnections'],
    }),
    validator('param', z.object({ connection_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connection_id/ports/:id',
    describeRoute({
      description: 'Get the details of an interconnection port.',
      operationId: 'getInterconnectionPort',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterconnectionPortSchema) } },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Get a interconnection port',
      tags: ['Interconnections'],
    }),
    validator('param', z.object({ connection_id: z.uuid(), id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve interconnection port events',
      tags: ['Events'],
    }),
    validator('param', z.object({ connection_id: z.uuid(), id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(VirtualCircuitListSchema) } },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: "List a interconnection port's virtual circuits",
      tags: ['Interconnections'],
    }),
    validator('param', z.object({ connection_id: z.uuid(), port_id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(VirtualCircuitSchema) } },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Create a new Virtual Circuit',
      tags: ['Interconnections'],
    }),
    validator('param', z.object({ connection_id: z.uuid(), port_id: z.uuid() })),
    validator('json', VirtualCircuitCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
