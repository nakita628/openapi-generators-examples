import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const actionDisableVgwRoutePropagationHandler = new Hono()
  .get(
    '/#Action=DisableVgwRoutePropagation',
    describeRoute({
      operationId: 'GET_DisableVgwRoutePropagation',
      description:
        'Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({
        GatewayId: v.string(),
        RouteTableId: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DisableVgwRoutePropagation'),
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
    '/#Action=DisableVgwRoutePropagation',
    describeRoute({
      operationId: 'POST_DisableVgwRoutePropagation',
      description:
        'Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DisableVgwRoutePropagation'),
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
