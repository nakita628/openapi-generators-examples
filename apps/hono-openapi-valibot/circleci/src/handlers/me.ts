import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      summary: 'User Information',
      description: 'Provides information about the user that is currently signed in.',
      tags: ['User'],
      operationId: 'getCurrentUser',
      responses: {
        '200': {
          description: 'User login information.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  avatar_url: v.pipe(
                    v.string(),
                    v.description("URL to the user's avatar on the VCS"),
                  ),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('The unique ID of the user.'),
                  ),
                  login: v.pipe(
                    v.string(),
                    v.description('The login information for the user on the VCS.'),
                  ),
                  name: v.pipe(v.string(), v.description('The name of the user.')),
                }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/collaborations',
    describeRoute({
      summary: 'Collaborations',
      description:
        "Provides the set of organizations of which a user is a member or a collaborator.\n\nThe set of organizations that a user can collaborate on is composed of:\n\n* Organizations that the current user belongs to across VCS types (e.g. BitBucket, GitHub)\n* The parent organization of repository that the user can collaborate on, but is not necessarily a member of\n* The organization of the current user's account",
      tags: ['User'],
      operationId: 'getCollaborations',
      responses: {
        '200': {
          description: 'Collaborations',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The UUID of the organization'),
                    ),
                    'vcs-type': v.pipe(v.string(), v.description('The VCS provider')),
                    name: v.pipe(v.string(), v.description('The name of the organization')),
                    avatar_url: v.pipe(
                      v.string(),
                      v.description("URL to the user's avatar on the VCS"),
                    ),
                    slug: v.pipe(v.string(), v.description('The slug of the organization')),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
