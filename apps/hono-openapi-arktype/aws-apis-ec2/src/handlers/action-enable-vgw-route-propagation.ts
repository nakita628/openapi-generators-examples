import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionEnableVgwRoutePropagationHandler = new Hono()
  .get(
    '/#Action=EnableVgwRoutePropagation',
    describeRoute({
      operationId: 'GET_EnableVgwRoutePropagation',
      description:
        'Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a VPC.',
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
        Action: "'EnableVgwRoutePropagation'",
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
    '/#Action=EnableVgwRoutePropagation',
    describeRoute({
      operationId: 'POST_EnableVgwRoutePropagation',
      description:
        'Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a VPC.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'EnableVgwRoutePropagation'", Version: "'2016-11-15'" })),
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
