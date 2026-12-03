import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DisassociateClientVpnTargetNetworkResultSchema } from '../components'

export const actionDisassociateClientVpnTargetNetworkHandler = new Hono()
  .get(
    '/#Action=DisassociateClientVpnTargetNetwork',
    describeRoute({
      operationId: 'GET_DisassociateClientVpnTargetNetwork',
      description:
        "<p>Disassociates a target network from the specified Client VPN endpoint. When you disassociate the last target network from a Client VPN, the following happens:</p> <ul> <li> <p>The route that was automatically added for the VPC is deleted</p> </li> <li> <p>All active client connections are terminated</p> </li> <li> <p>New client connections are disallowed</p> </li> <li> <p>The Client VPN endpoint's status changes to <code>pending-associate</code> </p> </li> </ul>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DisassociateClientVpnTargetNetworkResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        ClientVpnEndpointId: 'string',
        AssociationId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DisassociateClientVpnTargetNetwork'",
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
    '/#Action=DisassociateClientVpnTargetNetwork',
    describeRoute({
      operationId: 'POST_DisassociateClientVpnTargetNetwork',
      description:
        "<p>Disassociates a target network from the specified Client VPN endpoint. When you disassociate the last target network from a Client VPN, the following happens:</p> <ul> <li> <p>The route that was automatically added for the VPC is deleted</p> </li> <li> <p>All active client connections are terminated</p> </li> <li> <p>New client connections are disallowed</p> </li> <li> <p>The Client VPN endpoint's status changes to <code>pending-associate</code> </p> </li> </ul>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DisassociateClientVpnTargetNetworkResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DisassociateClientVpnTargetNetwork'", Version: "'2016-11-15'" }),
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
