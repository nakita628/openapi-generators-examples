import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const runtimeVersionsHandler = new Hono().post(
  '/runtime-versions',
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
      NextToken: Type.Optional(
        Type.String({
          minLength: 4,
          maxLength: 252,
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
        }),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description:
            'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeRuntimeVersions</code> operation. If you omit this parameter, the default of 100 is used.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
