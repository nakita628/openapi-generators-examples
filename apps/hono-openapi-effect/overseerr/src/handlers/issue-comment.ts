import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { IssueCommentSchema } from '../components'

export const issueCommentHandler = new Hono()
  .get(
    '/issueComment/:commentId',
    describeRoute({
      summary: 'Get issue comment',
      description: 'Returns a single issue comment in JSON format.\n',
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Comment returned',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IssueCommentSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.String.annotate({ jsonSchemaExamples: [1] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issueComment/:commentId',
    describeRoute({
      summary: 'Update issue comment',
      description: 'Updates and returns a single issue comment in JSON format.\n',
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Comment updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IssueCommentSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.String.annotate({ jsonSchemaExamples: [1] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issueComment/:commentId',
    describeRoute({
      summary: 'Delete issue comment',
      description:
        'Deletes an issue comment. Only users with `MANAGE_ISSUES` or the user who created the comment can perform this action.\n',
      tags: ['issue'],
      responses: { '204': { description: 'Succesfully removed issue comment' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
