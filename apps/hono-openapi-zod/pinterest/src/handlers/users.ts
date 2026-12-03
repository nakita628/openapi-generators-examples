import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { InterestSchema, PinterestLibErrorSchema } from '../components'

export const usersHandler = new Hono().get(
  '/users/:username/interests/follow',
  describeRoute({
    operationId: 'user_account/followed_interests',
    summary: 'List following interests',
    description: "Get a list of a user's following interests in one place.",
    responses: {
      '200': {
        description: 'The request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                bookmark: z.string().nullable().exactOptional(),
                items: z.array(InterestSchema),
              }),
            ),
          },
        },
      },
      '400': {
        description: 'The request could not be understood by the server due to unexpected data.',
        content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
      },
      '401': {
        description: 'Authentication is required and has either failed or not been provided.',
        content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
      },
      '403': {
        description:
          'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
        content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
      },
      '404': {
        description: 'The requested resource could not be found on this server.',
        content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
      },
      '429': {
        description:
          'The user has sent too many requests in a given amount of time and is being rate limited.',
        content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
      },
      default: {
        description: 'An unexpected error response.',
        content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
      },
    },
    security: [
      { pinterest_oauth2: ['user_accounts:read'] },
      { client_credentials: ['user_accounts:read'] },
    ],
    tags: ['user_account'],
  }),
  validator('param', z.object({ username: z.string().regex(/(?!^\d+$)^.+$/) })),
  validator(
    'query',
    z.object({
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
