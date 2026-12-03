import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModifyVerifiedAccessInstanceResultSchema } from '../components'

export const actionModifyVerifiedAccessInstanceHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessInstance',
    describeRoute({
      operationId: 'GET_ModifyVerifiedAccessInstance',
      description: 'Modifies the configuration of the specified Verified Access instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVerifiedAccessInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessInstanceId: 'string',
        'Description?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ClientToken?': 'string',
        Action: "'ModifyVerifiedAccessInstance'",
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
    '/#Action=ModifyVerifiedAccessInstance',
    describeRoute({
      operationId: 'POST_ModifyVerifiedAccessInstance',
      description: 'Modifies the configuration of the specified Verified Access instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVerifiedAccessInstanceResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyVerifiedAccessInstance'", Version: "'2016-11-15'" })),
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
