import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionDeleteRouteHandler = new Hono()
  .get(
    '/#Action=DeleteRoute',
    describeRoute({
      operationId: 'GET_DeleteRoute',
      description: 'Deletes the specified route from the specified route table.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        'DestinationCidrBlock?': 'string',
        'DestinationIpv6CidrBlock?': 'string',
        'DestinationPrefixListId?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        RouteTableId: 'string',
        Action: "'DeleteRoute'",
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
    '/#Action=DeleteRoute',
    describeRoute({
      operationId: 'POST_DeleteRoute',
      description: 'Deletes the specified route from the specified route table.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'DeleteRoute'", Version: "'2016-11-15'" })),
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
