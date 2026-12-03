import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
                  id: type('string.uuid').describe('The unique ID of the user.'),
                  login: type('string').describe('The login information for the user on the VCS.'),
                  name: type('string').describe('The name of the user.'),
                }),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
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
                type(
                  type({
                    id: type('string.uuid').describe('The UUID of the organization'),
                    'vcs-type': type('string').describe('The VCS provider'),
                    name: type('string').describe('The name of the organization'),
                    avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
                    slug: type('string').describe('The slug of the organization'),
                  }),
                ).array(),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
