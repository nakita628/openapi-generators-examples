import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StringSchema, ListTagsForResourceResponseSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags/:resource-arn',
    describeRoute({
      operationId: 'ListTagsForResource',
      description: '',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
        },
      },
    }),
    validator('param', type({ 'resource-arn': 'string' })),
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
    '/tags/:resource-arn',
    describeRoute({
      operationId: 'TagResource',
      description: '',
      responses: { '204': { description: 'Success' } },
    }),
    validator('param', type({ 'resource-arn': 'string' })),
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
    validator('json', type({ tags: type({ '[string]': StringSchema }).describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:resource-arn#tagKeys',
    describeRoute({
      operationId: 'UntagResource',
      description: '',
      responses: { '204': { description: 'Success' } },
    }),
    validator('param', type({ 'resource-arn': 'string' })),
    validator(
      'query',
      type({
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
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
