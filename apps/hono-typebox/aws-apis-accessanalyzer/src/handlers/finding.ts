import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema, CriterionSchema, OrderBySchema, FindingIdSchema } from '../components'

export const findingHandler = new Hono()
  .get(
    '/finding/:id#analyzerArn',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        analyzerArn: Type.String({ pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/finding',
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
        analyzerArn: Type.String({
          pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
          description:
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
        }),
        status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('ARCHIVED')], {
          description:
            'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
        }),
        ids: Type.Optional(
          Type.Array(FindingIdSchema, { description: 'The IDs of the findings to update.' }),
        ),
        resourceArn: Type.Optional(
          Type.String({
            pattern: 'arn:[^:]*:[^:]*:[^:]*:[^:]*:.*',
            description: 'The ARN of the resource identified in the finding.',
          }),
        ),
        clientToken: Type.Optional(Type.String({ description: 'A client token.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/finding',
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
        analyzerArn: Type.String({
          pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
          description:
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
        }),
        filter: Type.Optional(
          Type.Record(Type.String(), CriterionSchema, {
            description: 'A filter to match for the findings to return.',
          }),
        ),
        sort: Type.Optional(
          Type.Object(
            {
              attributeName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The name of the attribute to sort on.' }),
                ]),
              ),
              orderBy: Type.Optional(
                Type.Intersect([
                  OrderBySchema,
                  Type.Any({ description: 'The sort order, ascending or descending.' }),
                ]),
              ),
            },
            { description: 'The criteria used to sort.' },
          ),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'A token used for pagination of results returned.' }),
        ),
        maxResults: Type.Optional(
          Type.Integer({ description: 'The maximum number of results to return in the response.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
