import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionDeleteRouteTableHandler = new Hono()
  .get(
    '/#Action=DeleteRouteTable',
    describeRoute({
      operationId: 'GET_DeleteRouteTable',
      description:
        "Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table.",
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        RouteTableId: 'string',
        Action: "'DeleteRouteTable'",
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
    '/#Action=DeleteRouteTable',
    describeRoute({
      operationId: 'POST_DeleteRouteTable',
      description:
        "Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table.",
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'DeleteRouteTable'", Version: "'2016-11-15'" })),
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
