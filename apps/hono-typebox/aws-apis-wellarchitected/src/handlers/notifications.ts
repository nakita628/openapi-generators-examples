import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const notificationsHandler = new Hono().post(
  '/notifications',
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
      WorkloadId: Type.Optional(
        Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({ description: 'The token to use to retrieve the next set of results.' }),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 50,
          description: 'The maximum number of results to return for this request.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
