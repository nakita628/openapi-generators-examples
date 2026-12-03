import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
      type({
        GatewayId: 'string',
        RouteTableId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DisableVgwRoutePropagation'",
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
    '/#Action=DisableVgwRoutePropagation',
    describeRoute({
      operationId: 'POST_DisableVgwRoutePropagation',
      description:
        'Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'DisableVgwRoutePropagation'", Version: "'2016-11-15'" })),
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
