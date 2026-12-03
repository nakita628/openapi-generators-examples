import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApplySecurityGroupsToClientVpnTargetNetworkResultSchema,
  SecurityGroupIdSchema,
} from '../components'

export const actionApplySecurityGroupsToClientVpnTargetNetworkHandler = new Hono()
  .get(
    '/#Action=ApplySecurityGroupsToClientVpnTargetNetwork',
    describeRoute({
      operationId: 'GET_ApplySecurityGroupsToClientVpnTargetNetwork',
      description:
        'Applies a security group to the association between the target network and the Client VPN endpoint. This action replaces the existing security groups with the specified security groups.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ApplySecurityGroupsToClientVpnTargetNetworkResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClientVpnEndpointId: z.string(),
        VpcId: z.string(),
        SecurityGroupId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SecurityGroupIdSchema, z.any())),
        ),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ApplySecurityGroupsToClientVpnTargetNetwork'),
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
    '/#Action=ApplySecurityGroupsToClientVpnTargetNetwork',
    describeRoute({
      operationId: 'POST_ApplySecurityGroupsToClientVpnTargetNetwork',
      description:
        'Applies a security group to the association between the target network and the Client VPN endpoint. This action replaces the existing security groups with the specified security groups.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ApplySecurityGroupsToClientVpnTargetNetworkResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ApplySecurityGroupsToClientVpnTargetNetwork'),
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
