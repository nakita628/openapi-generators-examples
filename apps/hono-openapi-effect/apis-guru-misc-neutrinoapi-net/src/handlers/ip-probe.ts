import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { APIErrorSchema, IPProbeResponseSchema } from '../components'

export const ipProbeHandler = new Hono().get(
  '/ip-probe',
  describeRoute({
    deprecated: false,
    description: 'Execute a realtime network probe against an IPv4 or IPv6 address',
    operationId: 'IPProbe',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IPProbeResponseSchema)),
          },
        },
        description: '',
        headers: {},
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'IP Probe',
    tags: ['Security and Networking'],
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ ip: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
