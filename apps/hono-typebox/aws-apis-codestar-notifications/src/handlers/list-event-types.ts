import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListEventTypesFilterSchema } from '../components'

export const listEventTypesHandler = new Hono().post(
  '/listEventTypes',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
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
      Filters: Type.Optional(
        Type.Array(ListEventTypesFilterSchema, {
          description: 'The filters to use to return information by service or resource type.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({
          pattern: '^[\\w/+=]+$',
          description:
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
        }),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description:
            'A non-negative integer used to limit the number of returned results. The default number is 50. The maximum number of results that can be returned is 100.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
