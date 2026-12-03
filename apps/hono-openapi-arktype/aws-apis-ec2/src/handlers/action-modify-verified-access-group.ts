import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModifyVerifiedAccessGroupResultSchema } from '../components'

export const actionModifyVerifiedAccessGroupHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessGroup',
    describeRoute({
      operationId: 'GET_ModifyVerifiedAccessGroup',
      description: 'Modifies the specified Verified Access group configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVerifiedAccessGroupResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessGroupId: 'string',
        'VerifiedAccessInstanceId?': 'string',
        'Description?': 'string',
        'ClientToken?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifyVerifiedAccessGroup'",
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
    '/#Action=ModifyVerifiedAccessGroup',
    describeRoute({
      operationId: 'POST_ModifyVerifiedAccessGroup',
      description: 'Modifies the specified Verified Access group configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVerifiedAccessGroupResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyVerifiedAccessGroup'", Version: "'2016-11-15'" })),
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
