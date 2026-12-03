import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidSnapshotCopyGrantStateFaultSchema,
  SnapshotCopyGrantNotFoundFaultSchema,
} from '../components'

export const actionDeleteSnapshotCopyGrantHandler = new Hono()
  .get(
    '/#Action=DeleteSnapshotCopyGrant',
    describeRoute({
      operationId: 'GET_DeleteSnapshotCopyGrant',
      description: 'Deletes the specified snapshot copy grant.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidSnapshotCopyGrantStateFault',
          content: { 'text/xml': { schema: resolver(InvalidSnapshotCopyGrantStateFaultSchema) } },
        },
        '481': {
          description: 'SnapshotCopyGrantNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyGrantNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        SnapshotCopyGrantName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DeleteSnapshotCopyGrant'",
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
    '/#Action=DeleteSnapshotCopyGrant',
    describeRoute({
      operationId: 'POST_DeleteSnapshotCopyGrant',
      description: 'Deletes the specified snapshot copy grant.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidSnapshotCopyGrantStateFault',
          content: { 'text/xml': { schema: resolver(InvalidSnapshotCopyGrantStateFaultSchema) } },
        },
        '481': {
          description: 'SnapshotCopyGrantNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyGrantNotFoundFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteSnapshotCopyGrant'", Version: "'2012-12-01'" })),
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
