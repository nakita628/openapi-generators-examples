import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UnsupportedOperationFaultSchema,
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  ResizeProgressMessageSchema,
  ResizeNotFoundFaultSchema,
} from '../components'

export const actionCancelResizeHandler = new Hono()
  .get(
    '/#Action=CancelResize',
    describeRoute({
      operationId: 'GET_CancelResize',
      description: 'Cancels a resize operation for a cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ResizeProgressMessageSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'ResizeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ResizeNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '483': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'CancelResize'",
        Version: "'2012-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CancelResize',
    describeRoute({
      operationId: 'POST_CancelResize',
      description: 'Cancels a resize operation for a cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ResizeProgressMessageSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'ResizeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ResizeNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '483': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CancelResize'", Version: "'2012-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
