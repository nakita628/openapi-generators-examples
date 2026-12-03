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

export const commentsAddReactionHandler = new Hono().post(
  '/comments.add_reaction',
  describeRoute({
    tags: ['Comments'],
    summary: 'Add a reaction to a comment',
    description: 'Add an emoji reaction to a comment on behalf of the authenticated user.',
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
    operationId: 'commentsAddReaction',
  }),
  validator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the comment.'),
      emoji: type('string').describe('A native emoji to react with, for example `😄`.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
