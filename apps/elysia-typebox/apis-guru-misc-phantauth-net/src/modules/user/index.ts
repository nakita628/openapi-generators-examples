import { Elysia, t } from 'elysia'
import { UserModel } from './model'

export const user = new Elysia()
  .post('/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.postUserBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Create a User Selfie',
      description:
        'To create a selfie token from the user data, you need an opaqe string token, which contains the encoded user properties sent in the request.\nLater, the selfie token can be used as a login name. In this case, the user data is included in the selfie token, that is, the user properties are taken from the token.\nBy the use of a selfie token, you can use your own user objects during the authentication process.\n\nIts use, however, is limited by its relatively large size (more than 100 characters), which exceeds the maximum size of the user name in several systems.',
      operationId: 'postUser',
    },
  })
  .get('/user/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUsernameParams,
    response: { 200: UserModel.getUserByUsernameResponse200 },
    detail: {
      tags: ['User'],
      summary: 'Get a User',
      description:
        'Use this endpoint to generate a random user. The user is generated in a deterministic way, on the bases of the user name given as a path parameter.\nIn the case of identical user names, the endpoint will generate the same user object. The properties of the generated user object are randomly generated on the basis of the user name.\nIn lack of a user name, all calls generate a different user object to the randomly generated user name.\n\nBy providing an email address as the `username` parameter, you can customize the user picture by the use of the gravatar associated with the email address.\n\nIf the `username` parameter contains at least one dot (`.`) or space (` `) character, the whole name is produced from the parameter, rather than being generated.\nIn this case, these cahracters play the role of separator between the units of the full name (family name, given name).`\n\nThe result is always a user object. If you want to generate multiple users in one single step, you can do it by the use of *Team* generation.\nThe members of a team are users randomly generated from the team name.',
      operationId: 'getUserByUsername',
    },
  })
  .get('/user/:username/token/:kind', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUsernameTokenByKindParams,
    query: UserModel.getUserByUsernameTokenByKindQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Get a User Token',
      description:
        'It is used to generate OpenID Connect tokens as path parameters to a user of a given name.\n\nThis method is mainly used in the testing process, when, for example, the token received from the normal authenticaton flow is not available to the test code.\nGenerating an access token, for example, will let you avoid authentication, and immediately call an operation requiring the access token.',
      operationId: 'getUserByUsernameTokenByKind',
    },
  })
