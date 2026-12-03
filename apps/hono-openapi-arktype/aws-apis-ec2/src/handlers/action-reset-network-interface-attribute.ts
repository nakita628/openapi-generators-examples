import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionResetNetworkInterfaceAttributeHandler = new Hono()
  .get(
    '/#Action=ResetNetworkInterfaceAttribute',
    describeRoute({
      operationId: 'GET_ResetNetworkInterfaceAttribute',
      description:
        'Resets a network interface attribute. You can specify only one attribute at a time.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        NetworkInterfaceId: 'string',
        'SourceDestCheck?': 'string',
        Action: "'ResetNetworkInterfaceAttribute'",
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
    '/#Action=ResetNetworkInterfaceAttribute',
    describeRoute({
      operationId: 'POST_ResetNetworkInterfaceAttribute',
      description:
        'Resets a network interface attribute. You can specify only one attribute at a time.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({ Action: "'ResetNetworkInterfaceAttribute'", Version: "'2016-11-15'" }),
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
