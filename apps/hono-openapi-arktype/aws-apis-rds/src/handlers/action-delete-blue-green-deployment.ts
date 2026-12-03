import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BlueGreenDeploymentNotFoundFaultSchema,
  DeleteBlueGreenDeploymentResponseSchema,
  InvalidBlueGreenDeploymentStateFaultSchema,
} from '../components'

export const actionDeleteBlueGreenDeploymentHandler = new Hono()
  .get(
    '/#Action=DeleteBlueGreenDeployment',
    describeRoute({
      operationId: 'GET_DeleteBlueGreenDeployment',
      description:
        '<p>Deletes a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteBlueGreenDeploymentResponseSchema) } },
        },
        '480': {
          description: 'BlueGreenDeploymentNotFoundFault',
          content: { 'text/xml': { schema: resolver(BlueGreenDeploymentNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidBlueGreenDeploymentStateFault',
          content: { 'text/xml': { schema: resolver(InvalidBlueGreenDeploymentStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        BlueGreenDeploymentIdentifier: type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'DeleteTarget?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteBlueGreenDeployment'",
        Version: "'2014-10-31'",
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
    '/#Action=DeleteBlueGreenDeployment',
    describeRoute({
      operationId: 'POST_DeleteBlueGreenDeployment',
      description:
        '<p>Deletes a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteBlueGreenDeploymentResponseSchema) } },
        },
        '480': {
          description: 'BlueGreenDeploymentNotFoundFault',
          content: { 'text/xml': { schema: resolver(BlueGreenDeploymentNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidBlueGreenDeploymentStateFault',
          content: { 'text/xml': { schema: resolver(InvalidBlueGreenDeploymentStateFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteBlueGreenDeployment'", Version: "'2014-10-31'" })),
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
