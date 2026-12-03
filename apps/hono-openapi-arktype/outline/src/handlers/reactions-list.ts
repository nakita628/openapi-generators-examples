import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  PolicySchema,
  ReactionSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const reactionsListHandler = new Hono().post(
  '/reactions.list',
  describeRoute({
    tags: ['Reactions'],
    summary: 'List reactions',
    description: 'List the emoji reactions that have been added to a comment.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type(ReactionSchema).array(),
                'pagination?': PaginationSchema,
                'policies?': type(PolicySchema).array(),
              }),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'reactionsList',
  }),
  validator(
    'json',
    type(PaginationSchema).and(
      type({
        commentId: type('string.uuid').describe(
          'Identifier for the comment to list reactions for.',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
