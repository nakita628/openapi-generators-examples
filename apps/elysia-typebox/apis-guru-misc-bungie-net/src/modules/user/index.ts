import { Elysia, t } from 'elysia'
import { UserModel } from './model'

export const user = new Elysia()
  .get('/User/GetAvailableThemes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['User'],
      description: 'Returns a list of all available user themes.',
      operationId: 'User.GetAvailableThemes',
    },
  })
  .get('/User/GetBungieNetUserById/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.UserGetBungieNetUserByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['User'],
      description: 'Loads a bungienet user by membership id.',
      operationId: 'User.GetBungieNetUserById',
    },
  })
  .get('/User/GetCredentialTypesForTargetAccount/:membershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.UserGetCredentialTypesForTargetAccountParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['User'],
      description: 'Returns a list of credential types attached to the requested account',
      operationId: 'User.GetCredentialTypesForTargetAccount',
    },
  })
  .get('/User/GetMembershipFromHardLinkedCredential/:crType/:credential', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.UserGetMembershipFromHardLinkedCredentialParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['User'],
      description:
        'Gets any hard linked membership given a credential. Only works for credentials that are public (just SteamID64 right now). Cross Save aware.',
      operationId: 'User.GetMembershipFromHardLinkedCredential',
    },
  })
  .get('/User/GetMembershipsById/:membershipId/:membershipType', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.UserGetMembershipDataByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['User'],
      description:
        'Returns a list of accounts associated with the supplied membership ID and membership type. This will include all linked accounts (even when hidden) if supplied credentials permit it.',
      operationId: 'User.GetMembershipDataById',
    },
  })
  .get('/User/GetMembershipsForCurrentUser', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['User'],
      description:
        'Returns a list of accounts associated with signed in user. This is useful for OAuth implementations that do not give you access to the token response.',
      operationId: 'User.GetMembershipDataForCurrentUser',
      security: [{ oauth2: ['ReadBasicUserProfile'] }],
    },
  })
  .get('/User/GetSanitizedPlatformDisplayNames/:membershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.UserGetSanitizedPlatformDisplayNamesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['User'],
      description:
        'Gets a list of all display names linked to this membership id but sanitized (profanity filtered). Obeys all visibility rules of calling user and is heavily cached.',
      operationId: 'User.GetSanitizedPlatformDisplayNames',
    },
  })
  .post('/User/Search/GlobalName/:page', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.UserSearchByGlobalNamePostParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['User'],
      description:
        'Given the prefix of a global display name, returns all users who share that name.',
      operationId: 'User.SearchByGlobalNamePost',
    },
  })
  .get('/User/Search/Prefix/:displayNamePrefix/:page', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.UserSearchByGlobalNamePrefixParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['User'],
      description:
        '[OBSOLETE] Do not use this to search users, use SearchByGlobalNamePost instead.',
      operationId: 'User.SearchByGlobalNamePrefix',
    },
  })
