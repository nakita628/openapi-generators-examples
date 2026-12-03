import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBProxyNotFoundFaultSchema,
  InvalidDBProxyStateFaultSchema,
  DeleteDBProxyResponseSchema,
} from '../components'

export const actionDeleteDbProxyHandler = new Hono()
  .get(
    '/#Action=DeleteDBProxy',
    describeRoute({
      operationId: 'GET_DeleteDBProxy',
      description: 'Deletes an existing DB proxy.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteDBProxyResponseSchema) } },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBProxyName: v.string(),
        Action: v.literal('DeleteDBProxy'),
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
    '/#Action=DeleteDBProxy',
    describeRoute({
      operationId: 'POST_DeleteDBProxy',
      description: 'Deletes an existing DB proxy.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteDBProxyResponseSchema) } },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteDBProxy'), Version: v.literal('2014-10-31') }),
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
