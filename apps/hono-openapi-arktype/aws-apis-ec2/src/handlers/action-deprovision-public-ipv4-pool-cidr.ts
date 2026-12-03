import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeprovisionPublicIpv4PoolCidrResultSchema } from '../components'

export const actionDeprovisionPublicIpv4PoolCidrHandler = new Hono()
  .get(
    '/#Action=DeprovisionPublicIpv4PoolCidr',
    describeRoute({
      operationId: 'GET_DeprovisionPublicIpv4PoolCidr',
      description: 'Deprovision a CIDR from a public IPv4 pool.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeprovisionPublicIpv4PoolCidrResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        PoolId: 'string',
        Cidr: 'string',
        Action: "'DeprovisionPublicIpv4PoolCidr'",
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
    '/#Action=DeprovisionPublicIpv4PoolCidr',
    describeRoute({
      operationId: 'POST_DeprovisionPublicIpv4PoolCidr',
      description: 'Deprovision a CIDR from a public IPv4 pool.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeprovisionPublicIpv4PoolCidrResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeprovisionPublicIpv4PoolCidr'", Version: "'2016-11-15'" }),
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
