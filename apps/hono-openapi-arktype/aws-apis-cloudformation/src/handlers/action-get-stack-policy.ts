import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetStackPolicyOutputSchema } from '../components'

export const actionGetStackPolicyHandler = new Hono()
  .get(
    '/#Action=GetStackPolicy',
    describeRoute({
      operationId: 'GET_GetStackPolicy',
      description:
        "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetStackPolicyOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ StackName: 'string', Action: "'GetStackPolicy'", Version: "'2010-05-15'" }),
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
    '/#Action=GetStackPolicy',
    describeRoute({
      operationId: 'POST_GetStackPolicy',
      description:
        "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetStackPolicyOutputSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'GetStackPolicy'", Version: "'2010-05-15'" })),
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
