import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteCoipCidrResultSchema } from '../components'

export const actionDeleteCoipCidrHandler = new Hono()
  .get(
    '/#Action=DeleteCoipCidr',
    describeRoute({
      operationId: 'GET_DeleteCoipCidr',
      description: ' Deletes a range of customer-owned IP addresses. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteCoipCidrResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        Cidr: 'string',
        CoipPoolId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteCoipCidr'",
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
    '/#Action=DeleteCoipCidr',
    describeRoute({
      operationId: 'POST_DeleteCoipCidr',
      description: ' Deletes a range of customer-owned IP addresses. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteCoipCidrResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteCoipCidr'", Version: "'2016-11-15'" })),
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
