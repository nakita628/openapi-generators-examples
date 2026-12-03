import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBSubnetGroupNotFoundFaultSchema,
  InvalidDBSubnetGroupStateFaultSchema,
  InvalidDBSubnetStateFaultSchema,
} from '../components'

export const actionDeleteDbSubnetGroupHandler = new Hono()
  .get(
    '/#Action=DeleteDBSubnetGroup',
    describeRoute({
      operationId: 'GET_DeleteDBSubnetGroup',
      description:
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSubnetGroupStateFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBSubnetStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSubnetStateFaultSchema) } },
        },
        '482': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBSubnetGroupName: v.string(),
        Action: v.literal('DeleteDBSubnetGroup'),
        Version: v.literal('2014-10-31'),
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
    '/#Action=DeleteDBSubnetGroup',
    describeRoute({
      operationId: 'POST_DeleteDBSubnetGroup',
      description:
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSubnetGroupStateFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBSubnetStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSubnetStateFaultSchema) } },
        },
        '482': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteDBSubnetGroup'), Version: v.literal('2014-10-31') }),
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
