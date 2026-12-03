import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const describeFlowExecutionRecordsHandler = new Hono().post(
  '/describe-flow-execution-records',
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
      flowName: Type.String({
        pattern: '[a-zA-Z0-9][\\w!@#.-]+',
        maxLength: 256,
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description:
            ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          pattern: '\\S+',
          maxLength: 2048,
          description: ' The pagination token for the next page of data. ',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
