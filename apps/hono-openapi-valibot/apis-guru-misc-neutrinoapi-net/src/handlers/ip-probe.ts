import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { APIErrorSchema, IPProbeResponseSchema } from '../components'

export const ipProbeHandler = new Hono().get(
  '/ip-probe',
  describeRoute({
    deprecated: false,
    description: 'Execute a realtime network probe against an IPv4 or IPv6 address',
    operationId: 'IPProbe',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IPProbeResponseSchema) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'IP Probe',
    tags: ['Security and Networking'],
  }),
  validator('query', v.object({ ip: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
