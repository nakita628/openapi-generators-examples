import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionResetImageAttributeHandler = new Hono()
  .get(
    '/#Action=ResetImageAttribute',
    describeRoute({
      operationId: 'GET_ResetImageAttribute',
      description: 'Resets an attribute of an AMI to its default value.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        Attribute: "'launchPermission'",
        ImageId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ResetImageAttribute'",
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
    '/#Action=ResetImageAttribute',
    describeRoute({
      operationId: 'POST_ResetImageAttribute',
      description: 'Resets an attribute of an AMI to its default value.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'ResetImageAttribute'", Version: "'2016-11-15'" })),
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
