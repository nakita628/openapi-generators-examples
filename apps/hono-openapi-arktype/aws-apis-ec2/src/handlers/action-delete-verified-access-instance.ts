import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteVerifiedAccessInstanceResultSchema } from '../components'

export const actionDeleteVerifiedAccessInstanceHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedAccessInstance',
    describeRoute({
      operationId: 'GET_DeleteVerifiedAccessInstance',
      description: 'Delete an Amazon Web Services Verified Access instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteVerifiedAccessInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessInstanceId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ClientToken?': 'string',
        Action: "'DeleteVerifiedAccessInstance'",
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
    '/#Action=DeleteVerifiedAccessInstance',
    describeRoute({
      operationId: 'POST_DeleteVerifiedAccessInstance',
      description: 'Delete an Amazon Web Services Verified Access instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteVerifiedAccessInstanceResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteVerifiedAccessInstance'", Version: "'2016-11-15'" })),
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
