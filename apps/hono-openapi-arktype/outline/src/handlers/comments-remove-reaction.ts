import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const commentsRemoveReactionHandler = new Hono().post(
  '/comments.remove_reaction',
  describeRoute({
    tags: ['Comments'],
    summary: 'Remove a reaction from a comment',
    description:
      'Remove an emoji reaction that the authenticated user previously added to a comment.',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'commentsRemoveReaction',
  }),
  validator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the comment.'),
      emoji: type('string').describe('The native emoji reaction to remove, for example `😄`.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
