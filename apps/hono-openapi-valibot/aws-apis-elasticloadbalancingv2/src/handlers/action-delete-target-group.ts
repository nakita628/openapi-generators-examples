import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResourceInUseExceptionSchema, DeleteTargetGroupOutputSchema } from '../components'

export const actionDeleteTargetGroupHandler = new Hono()
  .get(
    '/#Action=DeleteTargetGroup',
    describeRoute({
      operationId: 'GET_DeleteTargetGroup',
      description:
        '<p>Deletes the specified target group.</p> <p>You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteTargetGroupOutputSchema) } },
        },
        '480': {
          description: 'ResourceInUseException',
          content: { 'text/xml': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TargetGroupArn: v.string(),
        Action: v.literal('DeleteTargetGroup'),
        Version: v.literal('2015-12-01'),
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
    '/#Action=DeleteTargetGroup',
    describeRoute({
      operationId: 'POST_DeleteTargetGroup',
      description:
        '<p>Deletes the specified target group.</p> <p>You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteTargetGroupOutputSchema) } },
        },
        '480': {
          description: 'ResourceInUseException',
          content: { 'text/xml': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteTargetGroup'), Version: v.literal('2015-12-01') }),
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
