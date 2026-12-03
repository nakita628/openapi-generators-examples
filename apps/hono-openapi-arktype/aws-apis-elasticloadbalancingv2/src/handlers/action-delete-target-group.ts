import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({ TargetGroupArn: 'string', Action: "'DeleteTargetGroup'", Version: "'2015-12-01'" }),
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
    validator('query', type({ Action: "'DeleteTargetGroup'", Version: "'2015-12-01'" })),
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
