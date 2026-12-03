import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NetworkInterfaceIdSchema } from '../components'

export const actionDeregisterTransitGatewayMulticastGroupMembersHandler = new Hono()
  .get(
    '/#Action=DeregisterTransitGatewayMulticastGroupMembers',
    sValidator(
      'query',
      type({
        'TransitGatewayMulticastDomainId?': 'string',
        'GroupIpAddress?': 'string',
        'NetworkInterfaceIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(NetworkInterfaceIdSchema).and('unknown')).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeregisterTransitGatewayMulticastGroupMembers'",
        Version: "'2016-11-15'",
      }),
    ),
    sValidator(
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
    '/#Action=DeregisterTransitGatewayMulticastGroupMembers',
    sValidator(
      'query',
      type({ Action: "'DeregisterTransitGatewayMulticastGroupMembers'", Version: "'2016-11-15'" }),
    ),
    sValidator(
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
