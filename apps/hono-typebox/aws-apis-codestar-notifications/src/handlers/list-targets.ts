import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListTargetsFilterSchema } from '../components'

export const listTargetsHandler = new Hono().post(
  '/listTargets',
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
        Type.Array(ListTargetsFilterSchema, {
          description:
            '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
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
            'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
