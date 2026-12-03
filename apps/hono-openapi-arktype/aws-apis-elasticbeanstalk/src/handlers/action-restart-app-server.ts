import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionRestartAppServerHandler = new Hono()
  .get(
    '/#Action=RestartAppServer',
    describeRoute({
      operationId: 'GET_RestartAppServer',
      description:
        'Causes the environment to restart the application container server running on each Amazon EC2 instance.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        'EnvironmentId?': 'string',
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        Action: "'RestartAppServer'",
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
    '/#Action=RestartAppServer',
    describeRoute({
      operationId: 'POST_RestartAppServer',
      description:
        'Causes the environment to restart the application container server running on each Amazon EC2 instance.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'RestartAppServer'", Version: "'2010-12-01'" })),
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
