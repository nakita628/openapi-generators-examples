import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionDeleteKeyPairHandler = new Hono()
  .get(
    '/#Action=DeleteKeyPair',
    describeRoute({
      operationId: 'GET_DeleteKeyPair',
      description: 'Deletes the specified key pair, by removing the public key from Amazon EC2.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        'KeyName?': 'string',
        'KeyPairId?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteKeyPair'",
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
    '/#Action=DeleteKeyPair',
    describeRoute({
      operationId: 'POST_DeleteKeyPair',
      description: 'Deletes the specified key pair, by removing the public key from Amazon EC2.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'DeleteKeyPair'", Version: "'2016-11-15'" })),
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
