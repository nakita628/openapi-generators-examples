import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listTagsForResourceHandler = new Hono().post(
  '/ListTagsForResource',
  tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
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
      ResourceARN: Type.String({
        minLength: 1,
        maxLength: 1011,
        description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
      }),
      NextToken: Type.Optional(
        Type.String({
          description:
            'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results as the value of this parameter to get the next page of results.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
