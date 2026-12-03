import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionModifyLocalGatewayRouteHandler = new Hono()
  .get(
    '/#Action=ModifyLocalGatewayRoute',
    sValidator(
      'query',
      type({
        'DestinationCidrBlock?': 'string',
        LocalGatewayRouteTableId: 'string',
        'LocalGatewayVirtualInterfaceGroupId?': 'string',
        'NetworkInterfaceId?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'DestinationPrefixListId?': 'string',
        Action: "'ModifyLocalGatewayRoute'",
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
    '/#Action=ModifyLocalGatewayRoute',
    sValidator('query', type({ Action: "'ModifyLocalGatewayRoute'", Version: "'2016-11-15'" })),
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
