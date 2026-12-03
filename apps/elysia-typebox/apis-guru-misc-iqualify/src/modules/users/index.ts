import { Elysia, t } from 'elysia'
import {
  CriteriaSchema,
  ErrorSchema,
  InviteSchema,
  LearnerResponseSchema,
  OfferingMetadataSchema,
  OfferingMetadataResponseSchema,
  OfferingProgressRowSchema,
  OpenBadgeClassSchema,
  SuspendedRequestSchema,
  TransferRequestSchema,
  UserSchema,
  UserBadgeSchema,
  UserMetadataSchema,
  UserProfileSchema,
  UserProfileRequestSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Criteria: CriteriaSchema,
    Error: ErrorSchema,
    Invite: InviteSchema,
    LearnerResponse: LearnerResponseSchema,
    OfferingMetadata: OfferingMetadataSchema,
    OfferingMetadataResponse: OfferingMetadataResponseSchema,
    OfferingProgressRow: OfferingProgressRowSchema,
    OpenBadgeClass: OpenBadgeClassSchema,
    SuspendedRequest: SuspendedRequestSchema,
    TransferRequest: TransferRequestSchema,
    User: UserSchema,
    UserBadge: UserBadgeSchema,
    UserMetadata: UserMetadataSchema,
    UserProfile: UserProfileSchema,
    UserProfileRequest: UserProfileRequestSchema,
    UserResponse: UserResponseSchema,
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'User',
    response: { 201: 'UserResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Users in iQualify'],
      summary: 'Add new user',
      description: 'Creates a new user.',
      operationId: 'postUsers',
    },
  })
  .get('/users/all/progress', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersAllProgressQuery,
    response: {
      200: UsersModel.getUsersAllProgressResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Learner activity'],
      summary: 'Find learner progress in all offerings',
      description: "Responds with all learners' progress in all offerings.",
      operationId: 'getUsersAllProgress',
    },
  })
  .get('/users/:userEmail', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUserEmailParams,
    response: { 200: 'UserResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Users in iQualify'],
      summary: 'Find user by email',
      description: 'Responds with a user matching the specified email.',
      operationId: 'getUsersByUserEmail',
    },
  })
  .patch('/users/:userEmail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.patchUsersByUserEmailParams,
    body: 'User',
    response: { 200: 'UserResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Users in iQualify'],
      summary: 'Update user',
      description: 'Updates the specified user by email.',
      operationId: 'patchUsersByUserEmail',
    },
  })
  .get('/users/:userEmail/badges', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUserEmailBadgesParams,
    response: {
      200: UsersModel.getUsersByUserEmailBadgesResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Badges'],
      summary: "Find user's badges",
      description: 'Responds with all badges that the specified user has been awarded.',
      operationId: 'getUsersByUserEmailBadges',
    },
  })
  .post('/users/:userEmail/invite-email', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByUserEmailInviteEmailParams,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Users in iQualify'],
      summary: 'Resend invitation email',
      description: 'Re-sends an invitation e-mail to the specified user.',
      operationId: 'postUsersByUserEmailInviteEmail',
    },
  })
  .get('/users/:userEmail/offerings', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUserEmailOfferingsParams,
    response: {
      200: UsersModel.getUsersByUserEmailOfferingsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Users in iQualify'],
      summary: "Find user's offerings",
      description: 'Responds with all offerings that the user in.',
      operationId: 'getUsersByUserEmailOfferings',
    },
  })
  .post('/users/:userEmail/offerings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByUserEmailOfferingsParams,
    body: UsersModel.postUsersByUserEmailOfferingsBody,
    response: {
      200: UsersModel.postUsersByUserEmailOfferingsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Users in iQualify'],
      summary: 'Adds the user to the specified offerings as a learner',
      description: 'Adds a user to an array of offerings by offeringId.',
      operationId: 'postUsersByUserEmailOfferings',
    },
  })
  .get('/users/:userEmail/offerings/:offeringId/progress', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUserEmailOfferingsByOfferingIdProgressParams,
    response: {
      200: UsersModel.getUsersByUserEmailOfferingsByOfferingIdProgressResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Learner activity'],
      summary: "Find learner's progress in a specified offering",
      description: "Responds with the learner's progress in a specified offering.",
      operationId: 'getUsersByUserEmailOfferingsByOfferingIdProgress',
    },
  })
  .post('/users/:userEmail/permissions/:permissionName', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByUserEmailPermissionsByPermissionNameParams,
    response: { 200: 'UserResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Users in iQualify'],
      summary: 'Add permission to user',
      description: 'Adds additional permissions to the specified user.',
      operationId: 'postUsersByUserEmailPermissionsByPermissionName',
    },
  })
  .get('/users/:userEmail/progress', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUserEmailProgressParams,
    response: { 200: 'LearnerResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Learner activity'],
      summary: "Find learner's progress in offerings",
      description: "Responds with the specified learner's progress in all offerings.",
      operationId: 'getUsersByUserEmailProgress',
    },
  })
  .put('/users/:userEmail/suspend', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putUsersByUserEmailSuspendParams,
    body: 'SuspendedRequest',
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Users in iQualify'],
      summary: 'Suspend user',
      description: "Suspends the specified user's account.",
      operationId: 'putUsersByUserEmailSuspend',
    },
  })
  .patch('/users/:userEmail/transfer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.patchUsersByUserEmailTransferParams,
    body: 'TransferRequest',
    response: { 200: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Offering learners'],
      summary: 'Transfer a user between offerings',
      description: "Moves the user's access and progress from one offering to another.",
      operationId: 'patchUsersByUserEmailTransfer',
    },
  })
