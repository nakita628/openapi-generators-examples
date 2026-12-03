import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionSetStackPolicyHandler = new Hono()
  .get(
    '/#Action=SetStackPolicy',
    describeRoute({
      operationId: 'GET_SetStackPolicy',
      description: 'Sets a stack policy for a specified stack.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        StackName: 'string',
        'StackPolicyBody?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'StackPolicyURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters')),
        Action: "'SetStackPolicy'",
        Version: "'2010-05-15'",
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
    '/#Action=SetStackPolicy',
    describeRoute({
      operationId: 'POST_SetStackPolicy',
      description: 'Sets a stack policy for a specified stack.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'SetStackPolicy'", Version: "'2010-05-15'" })),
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
