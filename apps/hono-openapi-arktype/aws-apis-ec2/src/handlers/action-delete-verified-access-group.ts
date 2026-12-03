import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteVerifiedAccessGroupResultSchema } from '../components'

export const actionDeleteVerifiedAccessGroupHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedAccessGroup',
    describeRoute({
      operationId: 'GET_DeleteVerifiedAccessGroup',
      description: 'Delete an Amazon Web Services Verified Access group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteVerifiedAccessGroupResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessGroupId: 'string',
        'ClientToken?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteVerifiedAccessGroup'",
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
    '/#Action=DeleteVerifiedAccessGroup',
    describeRoute({
      operationId: 'POST_DeleteVerifiedAccessGroup',
      description: 'Delete an Amazon Web Services Verified Access group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteVerifiedAccessGroupResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteVerifiedAccessGroup'", Version: "'2016-11-15'" })),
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
