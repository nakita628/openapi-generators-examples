import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModifyVpcEndpointServicePayerResponsibilityResultSchema } from '../components'

export const actionModifyVpcEndpointServicePayerResponsibilityHandler = new Hono()
  .get(
    '/#Action=ModifyVpcEndpointServicePayerResponsibility',
    describeRoute({
      operationId: 'GET_ModifyVpcEndpointServicePayerResponsibility',
      description: 'Modifies the payer responsibility for your VPC endpoint service.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ModifyVpcEndpointServicePayerResponsibilityResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        ServiceId: z.string(),
        PayerResponsibility: z.literal('ServiceOwner'),
        Action: z.literal('ModifyVpcEndpointServicePayerResponsibility'),
        Version: z.literal('2016-11-15'),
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
    '/#Action=ModifyVpcEndpointServicePayerResponsibility',
    describeRoute({
      operationId: 'POST_ModifyVpcEndpointServicePayerResponsibility',
      description: 'Modifies the payer responsibility for your VPC endpoint service.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ModifyVpcEndpointServicePayerResponsibilityResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyVpcEndpointServicePayerResponsibility'),
        Version: z.literal('2016-11-15'),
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
