import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionReplaceRouteHandler = new Hono()
  .get(
    '/#Action=ReplaceRoute',
    sValidator(
      'query',
      v.object({
        DestinationCidrBlock: v.optional(v.string()),
        DestinationIpv6CidrBlock: v.optional(v.string()),
        DestinationPrefixListId: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        VpcEndpointId: v.optional(v.string()),
        EgressOnlyInternetGatewayId: v.optional(v.string()),
        GatewayId: v.optional(v.string()),
        InstanceId: v.optional(v.string()),
        LocalTarget: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        NatGatewayId: v.optional(v.string()),
        TransitGatewayId: v.optional(v.string()),
        LocalGatewayId: v.optional(v.string()),
        CarrierGatewayId: v.optional(v.string()),
        NetworkInterfaceId: v.optional(v.string()),
        RouteTableId: v.string(),
        VpcPeeringConnectionId: v.optional(v.string()),
        CoreNetworkArn: v.optional(v.string()),
        Action: v.literal('ReplaceRoute'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    sValidator(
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
    '/#Action=ReplaceRoute',
    sValidator(
      'query',
      v.object({ Action: v.literal('ReplaceRoute'), Version: v.literal('2016-11-15') }),
    ),
    sValidator(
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
