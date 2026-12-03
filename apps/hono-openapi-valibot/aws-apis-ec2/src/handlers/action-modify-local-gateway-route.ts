import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ModifyLocalGatewayRouteResultSchema } from '../components'

export const actionModifyLocalGatewayRouteHandler = new Hono()
  .get(
    '/#Action=ModifyLocalGatewayRoute',
    describeRoute({
      operationId: 'GET_ModifyLocalGatewayRoute',
      description: 'Modifies the specified local gateway route.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyLocalGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DestinationCidrBlock: v.optional(v.string()),
        LocalGatewayRouteTableId: v.string(),
        LocalGatewayVirtualInterfaceGroupId: v.optional(v.string()),
        NetworkInterfaceId: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        DestinationPrefixListId: v.optional(v.string()),
        Action: v.literal('ModifyLocalGatewayRoute'),
        Version: v.literal('2016-11-15'),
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
    '/#Action=ModifyLocalGatewayRoute',
    describeRoute({
      operationId: 'POST_ModifyLocalGatewayRoute',
      description: 'Modifies the specified local gateway route.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyLocalGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyLocalGatewayRoute'), Version: v.literal('2016-11-15') }),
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
