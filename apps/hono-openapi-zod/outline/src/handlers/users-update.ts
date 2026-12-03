import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UserSchema,
  PolicySchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const usersUpdateHandler = new Hono().post(
  '/users.update',
  describeRoute({
    tags: ['Users'],
    summary: 'Update a user',
    description:
      'Update a users name or avatar. If no `id` is passed then the user associated with the authentication will be updated by default.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: UserSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'usersUpdate',
  }),
  validator(
    'json',
    z.object({
      name: z.string().max(255).exactOptional(),
      language: z.string().exactOptional(),
      avatarUrl: z.url().exactOptional(),
      preferences: z
        .object({
          sidebarSectionOrder: z
            .array(z.enum(['starred', 'shared', 'collections']))
            .meta({
              description:
                'The order in which the top-level sections appear in the sidebar of the app UI.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
