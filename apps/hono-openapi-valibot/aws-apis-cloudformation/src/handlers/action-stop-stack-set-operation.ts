import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidOperationExceptionSchema,
  OperationNotFoundExceptionSchema,
  StackSetNotFoundExceptionSchema,
  StopStackSetOperationOutputSchema,
} from '../components'

export const actionStopStackSetOperationHandler = new Hono()
  .get(
    '/#Action=StopStackSetOperation',
    describeRoute({
      operationId: 'GET_StopStackSetOperation',
      description:
        'Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StopStackSetOperationOutputSchema) } },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: { 'text/xml': { schema: resolver(StackSetNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'OperationNotFoundException',
          content: { 'text/xml': { schema: resolver(OperationNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidOperationException',
          content: { 'text/xml': { schema: resolver(InvalidOperationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        StackSetName: v.string(),
        OperationId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('StopStackSetOperation'),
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
    '/#Action=StopStackSetOperation',
    describeRoute({
      operationId: 'POST_StopStackSetOperation',
      description:
        'Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StopStackSetOperationOutputSchema) } },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: { 'text/xml': { schema: resolver(StackSetNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'OperationNotFoundException',
          content: { 'text/xml': { schema: resolver(OperationNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidOperationException',
          content: { 'text/xml': { schema: resolver(InvalidOperationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('StopStackSetOperation'), Version: v.literal('2010-05-15') }),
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
