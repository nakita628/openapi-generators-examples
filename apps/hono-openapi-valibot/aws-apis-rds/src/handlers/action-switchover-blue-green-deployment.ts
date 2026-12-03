import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BlueGreenDeploymentNotFoundFaultSchema,
  InvalidBlueGreenDeploymentStateFaultSchema,
  SwitchoverBlueGreenDeploymentResponseSchema,
} from '../components'

export const actionSwitchoverBlueGreenDeploymentHandler = new Hono()
  .get(
    '/#Action=SwitchoverBlueGreenDeployment',
    describeRoute({
      operationId: 'GET_SwitchoverBlueGreenDeployment',
      description:
        '<p>Switches over a blue/green deployment.</p> <p>Before you switch over, production traffic is routed to the databases in the blue environment. After you switch over, production traffic is routed to the databases in the green environment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(SwitchoverBlueGreenDeploymentResponseSchema) },
          },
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
      v.object({
        BlueGreenDeploymentIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        SwitchoverTimeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
          ),
        ),
        Action: v.literal('SwitchoverBlueGreenDeployment'),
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
    '/#Action=SwitchoverBlueGreenDeployment',
    describeRoute({
      operationId: 'POST_SwitchoverBlueGreenDeployment',
      description:
        '<p>Switches over a blue/green deployment.</p> <p>Before you switch over, production traffic is routed to the databases in the blue environment. After you switch over, production traffic is routed to the databases in the green environment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(SwitchoverBlueGreenDeploymentResponseSchema) },
          },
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
      v.object({
        Action: v.literal('SwitchoverBlueGreenDeployment'),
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
