import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionSwapEnvironmentCnamEsHandler = new Hono()
  .get(
    '/#Action=SwapEnvironmentCNAMEs',
    describeRoute({
      operationId: 'GET_SwapEnvironmentCNAMEs',
      description: 'Swaps the CNAMEs of two environments.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        'SourceEnvironmentId?': 'string',
        'SourceEnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'DestinationEnvironmentId?': 'string',
        'DestinationEnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        Action: "'SwapEnvironmentCNAMEs'",
        Version: "'2010-12-01'",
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
    '/#Action=SwapEnvironmentCNAMEs',
    describeRoute({
      operationId: 'POST_SwapEnvironmentCNAMEs',
      description: 'Swaps the CNAMEs of two environments.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'SwapEnvironmentCNAMEs'", Version: "'2010-12-01'" })),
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
