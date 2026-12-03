import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionDeleteSubnetHandler = new Hono()
  .get(
    '/#Action=DeleteSubnet',
    describeRoute({
      operationId: 'GET_DeleteSubnet',
      description:
        'Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        SubnetId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteSubnet'",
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
    '/#Action=DeleteSubnet',
    describeRoute({
      operationId: 'POST_DeleteSubnet',
      description:
        'Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'DeleteSubnet'", Version: "'2016-11-15'" })),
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
