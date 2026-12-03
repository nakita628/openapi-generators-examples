import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ClientVpnEndpointId: 'string',
        VpcId: 'string',
        SecurityGroupId: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SecurityGroupIdSchema).and('unknown')).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ApplySecurityGroupsToClientVpnTargetNetwork'",
        Version: "'2016-11-15'",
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
      type({ Action: "'ApplySecurityGroupsToClientVpnTargetNetwork'", Version: "'2016-11-15'" }),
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
