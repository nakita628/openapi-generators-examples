import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { RetrieveEnvironmentInfoResultMessageSchema } from '../components'

export const actionRetrieveEnvironmentInfoHandler = new Hono()
  .get(
    '/#Action=RetrieveEnvironmentInfo',
    describeRoute({
      operationId: 'GET_RetrieveEnvironmentInfo',
      description:
        '<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RetrieveEnvironmentInfoResultMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'EnvironmentId?': 'string',
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        InfoType: "'tail' | 'bundle'",
        Action: "'RetrieveEnvironmentInfo'",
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
    '/#Action=RetrieveEnvironmentInfo',
    describeRoute({
      operationId: 'POST_RetrieveEnvironmentInfo',
      description:
        '<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RetrieveEnvironmentInfoResultMessageSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'RetrieveEnvironmentInfo'", Version: "'2010-12-01'" })),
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
