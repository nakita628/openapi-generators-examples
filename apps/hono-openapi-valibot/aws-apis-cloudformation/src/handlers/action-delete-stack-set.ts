import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  OperationInProgressExceptionSchema,
  DeleteStackSetOutputSchema,
  StackSetNotEmptyExceptionSchema,
} from '../components'

export const actionDeleteStackSetHandler = new Hono()
  .get(
    '/#Action=DeleteStackSet',
    describeRoute({
      operationId: 'GET_DeleteStackSet',
      description:
        'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteStackSetOutputSchema) } },
        },
        '480': {
          description: 'StackSetNotEmptyException',
          content: { 'text/xml': { schema: resolver(StackSetNotEmptyExceptionSchema) } },
        },
        '481': {
          description: 'OperationInProgressException',
          content: { 'text/xml': { schema: resolver(OperationInProgressExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        StackSetName: v.string(),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DeleteStackSet'),
        Version: v.literal('2010-05-15'),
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
    '/#Action=DeleteStackSet',
    describeRoute({
      operationId: 'POST_DeleteStackSet',
      description:
        'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteStackSetOutputSchema) } },
        },
        '480': {
          description: 'StackSetNotEmptyException',
          content: { 'text/xml': { schema: resolver(StackSetNotEmptyExceptionSchema) } },
        },
        '481': {
          description: 'OperationInProgressException',
          content: { 'text/xml': { schema: resolver(OperationInProgressExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteStackSet'), Version: v.literal('2010-05-15') }),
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
