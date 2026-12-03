import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FilterSchema } from '../components'

export const listWorldGenerationJobsHandler = new Hono().post(
  '/listWorldGenerationJobs',
  tbValidator(
    'query',
    Type.Object({
      maxResults: Type.Optional(Type.String()),
      nextToken: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      nextToken: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9_.\\-\\/+=]*',
          minLength: 1,
          maxLength: 2048,
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldGenerationJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          description:
            'When this parameter is used, <code>ListWorldGeneratorJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldGeneratorJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldGeneratorJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
      ),
      filters: Type.Optional(
        Type.Array(FilterSchema, {
          minItems: 1,
          maxItems: 1,
          description:
            'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
