import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  IdSchema,
  InviteResponseSchema,
  InviteJoinResponseSchema,
} from '../components'

export const invitesHandler = new Hono()
  .get(
    '/invites/:target',
    describeRoute({
      tags: ['Invites'],
      summary: 'Fetch Invite',
      description: 'Fetch an invite by its id.',
      operationId: 'invite_fetch_fetch',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(InviteResponseSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ target: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invites/:target',
    describeRoute({
      tags: ['Invites'],
      summary: 'Join Invite',
      description: 'Join an invite by its ID',
      operationId: 'invite_join_join',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(InviteJoinResponseSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', z.object({ target: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invites/:target',
    describeRoute({
      tags: ['Invites'],
      summary: 'Delete Invite',
      description: 'Delete an invite by its id.',
      operationId: 'invite_delete_delete',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', z.object({ target: IdSchema })),
    validator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
