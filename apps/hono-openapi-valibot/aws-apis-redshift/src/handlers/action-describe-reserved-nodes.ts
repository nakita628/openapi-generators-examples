import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ReservedNodeNotFoundFaultSchema,
  DependentServiceUnavailableFaultSchema,
  ReservedNodesMessageSchema,
} from '../components'

export const actionDescribeReservedNodesHandler = new Hono()
  .get(
    '/#Action=DescribeReservedNodes',
    describeRoute({
      operationId: 'GET_DescribeReservedNodes',
      description: 'Returns the descriptions of the reserved nodes.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReservedNodesMessageSchema) } },
        },
        '480': {
          description: 'ReservedNodeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DependentServiceUnavailableFault',
          content: { 'text/xml': { schema: resolver(DependentServiceUnavailableFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ReservedNodeId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('DescribeReservedNodes'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeReservedNodes',
    describeRoute({
      operationId: 'POST_DescribeReservedNodes',
      description: 'Returns the descriptions of the reserved nodes.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReservedNodesMessageSchema) } },
        },
        '480': {
          description: 'ReservedNodeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DependentServiceUnavailableFault',
          content: { 'text/xml': { schema: resolver(DependentServiceUnavailableFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeReservedNodes'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
