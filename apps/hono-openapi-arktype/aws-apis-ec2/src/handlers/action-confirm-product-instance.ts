import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ConfirmProductInstanceResultSchema } from '../components'

export const actionConfirmProductInstanceHandler = new Hono()
  .get(
    '/#Action=ConfirmProductInstance',
    describeRoute({
      operationId: 'GET_ConfirmProductInstance',
      description:
        "Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfirmProductInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        InstanceId: 'string',
        ProductCode: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ConfirmProductInstance'",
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
    '/#Action=ConfirmProductInstance',
    describeRoute({
      operationId: 'POST_ConfirmProductInstance',
      description:
        "Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfirmProductInstanceResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ConfirmProductInstance'", Version: "'2016-11-15'" })),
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
