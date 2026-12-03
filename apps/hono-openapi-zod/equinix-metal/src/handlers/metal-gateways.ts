import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BgpDynamicNeighborSchema,
  BgpDynamicNeighborCreateInputSchema,
  BgpDynamicNeighborListSchema,
  ErrorSchema,
  IPAssignmentSchema,
  IPAssignmentListSchema,
  MetalGatewayElasticIpCreateInputSchema,
  FindMetalGatewayById200ResponseSchema,
} from '../components'

export const metalGatewaysHandler = new Hono()
  .get(
    '/metal-gateways/:id',
    describeRoute({
      description: 'Returns a specific metal gateway',
      operationId: 'findMetalGatewayById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FindMetalGatewayById200ResponseSchema) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Returns the metal gateway',
      tags: ['MetalGateways'],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
  .delete(
    '/metal-gateways/:id',
    describeRoute({
      description:
        'Deletes a metal gateway and any elastic IP assignments associated with this metal gateway.',
      operationId: 'deleteMetalGateway',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(FindMetalGatewayById200ResponseSchema) },
          },
          description: 'accepted',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Deletes the metal gateway',
      tags: ['MetalGateways'],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
    '/metal-gateways/:id/bgp-dynamic-neighbors',
    describeRoute({
      description: 'Returns the list of VRF BGP Dynamic Neighbors for this Metal Gateway',
      operationId: 'getBgpDynamicNeighbors',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BgpDynamicNeighborListSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
      summary: 'List BGP Dynamic Neighbors',
      tags: ['VRFs'],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
    '/metal-gateways/:id/bgp-dynamic-neighbors',
    describeRoute({
      description:
        'Create a VRF BGP Dynamic Neighbor range.\n\nBGP Dynamic Neighbor records are limited to 2 per Virtual Network.\n\nNotice: VRFs are a test feature currently under active development, and only available to certain users. Please contact Customer Success for more information.\n',
      operationId: 'createBgpDynamicNeighbor',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BgpDynamicNeighborSchema) } },
          description: 'Created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unprocessable entity',
        },
      },
      summary: 'Create a VRF BGP Dynamic Neighbor range',
      tags: ['VRFs'],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
    validator('json', BgpDynamicNeighborCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metal-gateways/:id/ips',
    describeRoute({
      description: 'Returns the list of Elastic IPs assigned to this Metal Gateway',
      operationId: 'getMetalGatewayElasticIps',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPAssignmentListSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
      summary: 'List Metal Gateway Elastic IPs',
      tags: ['MetalGateways'],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
    '/metal-gateways/:id/ips',
    describeRoute({
      description:
        'Create a new Elastic IP on this Metal Gateway.\n\nAssign an IPv4 range as an elastic IP to the Metal Gateway, with a specified next-hop address contained within the Metal Gateway.\n\nNotice: Elastic IPs on Metal Gateways are a test feature currently under active development, and only available to certain users. Please contact Customer Success for more information.\n',
      operationId: 'createMetalGatewayElasticIp',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(IPAssignmentSchema) } },
          description: 'Created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unprocessable entity',
        },
      },
      summary: 'Create a Metal Gateway Elastic IP',
      tags: ['MetalGateways'],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
    validator('json', MetalGatewayElasticIpCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
