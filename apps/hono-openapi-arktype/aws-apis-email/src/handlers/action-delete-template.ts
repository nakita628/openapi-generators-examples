import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteTemplateResponseSchema } from '../components'

export const actionDeleteTemplateHandler = new Hono()
  .get(
    '/#Action=DeleteTemplate',
    describeRoute({
      operationId: 'GET_DeleteTemplate',
      description:
        '<p>Deletes an email template.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteTemplateResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ TemplateName: 'string', Action: "'DeleteTemplate'", Version: "'2010-12-01'" }),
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
    '/#Action=DeleteTemplate',
    describeRoute({
      operationId: 'POST_DeleteTemplate',
      description:
        '<p>Deletes an email template.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteTemplateResponseSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteTemplate'", Version: "'2010-12-01'" })),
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
