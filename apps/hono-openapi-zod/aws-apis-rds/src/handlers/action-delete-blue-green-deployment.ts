import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        BlueGreenDeploymentIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        DeleteTarget: z.stringbool().exactOptional(),
        Action: z.literal('DeleteBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
