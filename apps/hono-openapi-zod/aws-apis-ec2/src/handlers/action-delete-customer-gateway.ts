import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        CustomerGatewayId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteCustomerGateway'),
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
    '/#Action=DeleteCustomerGateway',
    describeRoute({
      operationId: 'POST_DeleteCustomerGateway',
      description:
        'Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteCustomerGateway'), Version: z.literal('2016-11-15') }),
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
