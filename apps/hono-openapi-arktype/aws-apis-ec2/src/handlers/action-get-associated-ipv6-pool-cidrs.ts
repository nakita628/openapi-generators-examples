import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetAssociatedIpv6PoolCidrsResultSchema } from '../components'

export const actionGetAssociatedIpv6PoolCidrsHandler = new Hono()
  .get(
    '/#Action=GetAssociatedIpv6PoolCidrs',
    describeRoute({
      operationId: 'GET_GetAssociatedIpv6PoolCidrs',
      description:
        'Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetAssociatedIpv6PoolCidrsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        PoolId: 'string',
        'NextToken?': 'string',
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'GetAssociatedIpv6PoolCidrs'",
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
    '/#Action=GetAssociatedIpv6PoolCidrs',
    describeRoute({
      operationId: 'POST_GetAssociatedIpv6PoolCidrs',
      description:
        'Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetAssociatedIpv6PoolCidrsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'GetAssociatedIpv6PoolCidrs'",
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
