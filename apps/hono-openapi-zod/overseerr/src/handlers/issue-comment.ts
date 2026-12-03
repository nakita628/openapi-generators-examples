import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(IssueCommentSchema) } },
        },
      },
    }),
    validator('param', z.object({ commentId: z.string().meta({ examples: [1] }) })),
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
          content: { 'application/json': { schema: resolver(IssueCommentSchema) } },
        },
      },
    }),
    validator('param', z.object({ commentId: z.string().meta({ examples: [1] }) })),
    validator('json', z.object({ message: z.string().exactOptional() })),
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
    validator('param', z.object({ commentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
