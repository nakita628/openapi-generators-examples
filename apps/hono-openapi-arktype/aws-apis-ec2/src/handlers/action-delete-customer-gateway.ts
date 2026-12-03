import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionDeleteCustomerGatewayHandler = new Hono()
  .get(
    '/#Action=DeleteCustomerGateway',
    describeRoute({
      operationId: 'GET_DeleteCustomerGateway',
      description:
        'Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        CustomerGatewayId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteCustomerGateway'",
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
    '/#Action=DeleteCustomerGateway',
    describeRoute({
      operationId: 'POST_DeleteCustomerGateway',
      description:
        'Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'DeleteCustomerGateway'", Version: "'2016-11-15'" })),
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
