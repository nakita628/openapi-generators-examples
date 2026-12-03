import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteClientVpnEndpointResultSchema } from '../components'

export const actionDeleteClientVpnEndpointHandler = new Hono()
  .get(
    '/#Action=DeleteClientVpnEndpoint',
    describeRoute({
      operationId: 'GET_DeleteClientVpnEndpoint',
      description:
        'Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteClientVpnEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClientVpnEndpointId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteClientVpnEndpoint'),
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
    '/#Action=DeleteClientVpnEndpoint',
    describeRoute({
      operationId: 'POST_DeleteClientVpnEndpoint',
      description:
        'Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteClientVpnEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteClientVpnEndpoint'), Version: z.literal('2016-11-15') }),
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
