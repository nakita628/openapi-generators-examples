import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) })),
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
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.maxCodePoints(255)),
        language: v.string(),
        avatarUrl: v.pipe(v.string(), v.url()),
        preferences: v.pipe(
          v.partial(
            v.object({
              sidebarSectionOrder: v.pipe(
                v.array(v.picklist(['starred', 'shared', 'collections'])),
                v.description(
                  'The order in which the top-level sections appear in the sidebar of the app UI.',
                ),
              ),
            }),
          ),
          v.description(
            'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
