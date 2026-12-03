import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ISO8601DatetimeStringSchema, DescribeJobsRequestFiltersJobIDsSchema } from '../components'

export const describeJobsHandler = new Hono().post(
  '/DescribeJobs',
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
      filters: Type.Optional(
        Type.Object(
          {
            fromDate: Type.Optional(
              Type.Intersect([
                ISO8601DatetimeStringSchema,
                Type.Any({ description: 'Request to describe Job log filters by date.' }),
              ]),
            ),
            jobIDs: Type.Optional(
              Type.Intersect([
                DescribeJobsRequestFiltersJobIDsSchema,
                Type.Any({ description: 'Request to describe Job log filters by job ID.' }),
              ]),
            ),
            toDate: Type.Optional(
              Type.Intersect([
                ISO8601DatetimeStringSchema,
                Type.Any({ description: 'Request to describe job log items by last date.' }),
              ]),
            ),
          },
          { description: 'Request to describe Job log filters.' },
        ),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description: 'Request to describe job log items by max results.',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 2048,
          description: 'Request to describe job log items by next token.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
