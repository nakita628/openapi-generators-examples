import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionDeleteInternetGatewayHandler = new Hono()
  .get(
    '/#Action=DeleteInternetGateway',
    describeRoute({
      operationId: 'GET_DeleteInternetGateway',
      description:
        'Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        InternetGatewayId: 'string',
        Action: "'DeleteInternetGateway'",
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
    '/#Action=DeleteInternetGateway',
    describeRoute({
      operationId: 'POST_DeleteInternetGateway',
      description:
        'Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'DeleteInternetGateway'", Version: "'2016-11-15'" })),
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
