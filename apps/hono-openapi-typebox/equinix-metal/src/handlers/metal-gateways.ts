import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const metalGatewaysHandler = new Hono()
  .get(
    '/metal-gateways/:id',
    describeRoute({
      description: 'Returns a specific metal gateway',
      operationId: 'findMetalGatewayById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FindMetalGatewayById200ResponseSchema)),
            },
          },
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
      summary: 'Returns the metal gateway',
      tags: ['MetalGateways'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
  .delete(
    '/metal-gateways/:id',
    describeRoute({
      description:
        'Deletes a metal gateway and any elastic IP assignments associated with this metal gateway.',
      operationId: 'deleteMetalGateway',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FindMetalGatewayById200ResponseSchema)),
            },
          },
          description: 'accepted',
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
      summary: 'Deletes the metal gateway',
      tags: ['MetalGateways'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
    '/metal-gateways/:id/bgp-dynamic-neighbors',
    describeRoute({
      description: 'Returns the list of VRF BGP Dynamic Neighbors for this Metal Gateway',
      operationId: 'getBgpDynamicNeighbors',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BgpDynamicNeighborListSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Not Found',
        },
      },
      summary: 'List BGP Dynamic Neighbors',
      tags: ['VRFs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
    '/metal-gateways/:id/bgp-dynamic-neighbors',
    describeRoute({
      description:
        'Create a VRF BGP Dynamic Neighbor range.\n\nBGP Dynamic Neighbor records are limited to 2 per Virtual Network.\n\nNotice: VRFs are a test feature currently under active development, and only available to certain users. Please contact Customer Success for more information.\n',
      operationId: 'createBgpDynamicNeighbor',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BgpDynamicNeighborSchema)) },
          },
          description: 'Created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unprocessable entity',
        },
      },
      summary: 'Create a VRF BGP Dynamic Neighbor range',
      tags: ['VRFs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BgpDynamicNeighborCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metal-gateways/:id/ips',
    describeRoute({
      description: 'Returns the list of Elastic IPs assigned to this Metal Gateway',
      operationId: 'getMetalGatewayElasticIps',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPAssignmentListSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Not Found',
        },
      },
      summary: 'List Metal Gateway Elastic IPs',
      tags: ['MetalGateways'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
    '/metal-gateways/:id/ips',
    describeRoute({
      description:
        'Create a new Elastic IP on this Metal Gateway.\n\nAssign an IPv4 range as an elastic IP to the Metal Gateway, with a specified next-hop address contained within the Metal Gateway.\n\nNotice: Elastic IPs on Metal Gateways are a test feature currently under active development, and only available to certain users. Please contact Customer Success for more information.\n',
      operationId: 'createMetalGatewayElasticIp',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPAssignmentSchema)) },
          },
          description: 'Created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unprocessable entity',
        },
      },
      summary: 'Create a Metal Gateway Elastic IP',
      tags: ['MetalGateways'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MetalGatewayElasticIpCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
