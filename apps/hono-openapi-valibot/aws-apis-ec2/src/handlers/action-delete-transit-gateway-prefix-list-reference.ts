import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DeleteTransitGatewayPrefixListReferenceResultSchema } from '../components'

export const actionDeleteTransitGatewayPrefixListReferenceHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayPrefixListReference',
    describeRoute({
      operationId: 'GET_DeleteTransitGatewayPrefixListReference',
      description:
        'Deletes a reference (route) to a prefix list in a specified transit gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteTransitGatewayPrefixListReferenceResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TransitGatewayRouteTableId: v.string(),
        PrefixListId: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DeleteTransitGatewayPrefixListReference'),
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
    '/#Action=DeleteTransitGatewayPrefixListReference',
    describeRoute({
      operationId: 'POST_DeleteTransitGatewayPrefixListReference',
      description:
        'Deletes a reference (route) to a prefix list in a specified transit gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteTransitGatewayPrefixListReferenceResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DeleteTransitGatewayPrefixListReference'),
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
