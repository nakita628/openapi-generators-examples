import { Elysia } from 'elysia'
import { MeModel } from './model'

export const me = new Elysia()
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: {
      200: MeModel.getCurrentUserResponse200,
      default: MeModel.getCurrentUserResponsedefault,
    },
    detail: {
      tags: ['User'],
      summary: 'User Information',
      description: 'Provides information about the user that is currently signed in.',
      operationId: 'getCurrentUser',
    },
  })
  .get('/me/collaborations', () => { throw new Error('Not implemented') }, {
    response: {
      200: MeModel.getCollaborationsResponse200,
      default: MeModel.getCollaborationsResponsedefault,
    },
    detail: {
      tags: ['User'],
      summary: 'Collaborations',
      description:
        "Provides the set of organizations of which a user is a member or a collaborator.\n\nThe set of organizations that a user can collaborate on is composed of:\n\n* Organizations that the current user belongs to across VCS types (e.g. BitBucket, GitHub)\n* The parent organization of repository that the user can collaborate on, but is not necessarily a member of\n* The organization of the current user's account",
      operationId: 'getCollaborations',
    },
  })
