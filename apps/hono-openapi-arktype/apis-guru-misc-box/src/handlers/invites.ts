import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ClientErrorSchema, InviteSchema } from '../components'

export const invitesHandler = new Hono()
  .post(
    '/invites',
    describeRoute({
      description:
        'Invites an existing external user to join an enterprise.\n\nThe existing user can not be part of another enterprise and\nmust already have a Box account. Once invited, the user will receive an\nemail and are prompted to accept the invitation within the\nBox web application.\n\nThis method requires the "Manage An Enterprise" scope enabled for\nthe application, which can be enabled within the developer console.',
      operationId: 'post_invites',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InviteSchema) } },
          description: 'Returns a new invite object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create user invite',
      tags: ['Invites'],
    }),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'json',
      type({
        actionable_by: type({
          'login?': type('string').describe('The login of the invited user'),
          id: 'unknown',
        }).describe('The user to invite'),
        enterprise: type({ id: type('string').describe('The ID of the enterprise') }).describe(
          'The enterprise to invite the user to',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invites/:invite_id',
    describeRoute({
      description: 'Returns the status of a user invite.',
      operationId: 'get_invites_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InviteSchema) } },
          description: 'Returns an invite object',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get user invite status',
      tags: ['Invites'],
    }),
    validator('param', type({ invite_id: 'string' })),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
