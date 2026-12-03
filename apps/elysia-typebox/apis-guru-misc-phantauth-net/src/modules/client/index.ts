import { Elysia, t } from 'elysia'
import { ClientModel } from './model'

export const client = new Elysia()
  .post('/client', ({ body }) => { throw new Error('Not implemented') }, {
    body: ClientModel.postClientBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Client'],
      summary: 'Create a Client Selfie',
      description:
        'To create a selfie token from the client data, you need an opaqe string token, which contains the encoded client properties sent in the request.\nLater, the selfie token can be used as a client ID. In this case, the client data is included in the selfie token, that is, the client properties are taken from the token.\nBy the use of a selfie token, you can use your own client objects in the authentication process.',
      operationId: 'postClient',
    },
  })
  .get('/client/:client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientModel.getClientByClient_idParams,
    response: { 200: ClientModel.getClientByClient_idResponse200 },
    detail: {
      tags: ['Client'],
      summary: 'Get a Client',
      description:
        'Use this endpoint to generate a random client. The client is generated in a deterministic way, on the bases of the client ID given as a path parameter.\nIn the case of identical client IDs, the endpoint will generate the same client object. The properties of the generated client object are randomly generated on the basis of the client ID.\nIn lack of a client ID, all calls generate a different client object to the randomly generated client ID.\n\nBy providing an email address as the `client_id` parameter, you can customize the client logo by the use of the gravatar associated with the email address.\n\nIf the `client_id` parameter contains minimum one dot (`.`) or space (` `) character, the client_name is produced from the parameter, rather than being generated.`\n\nThe result is always a client object. If you want to generate multiple clients in one single step, you can do it by the use of *Fleet* generation.\nThe members of a fleet are clients randomly generated from the fleet name.',
      operationId: 'getClientByClient_id',
    },
  })
  .get('/client/:client_id/token/:kind', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientModel.getClientByClient_idTokenByKindParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Client'],
      summary: 'Get a Client Token',
      description:
        'It is used to generate a OpenID Connect token as a path parameter to a client of a given client ID.\n\nIt is primarily used for testing purposes, when, for example, the token from the standard authentication flow is not available to the test code.',
      operationId: 'getClientByClient_idTokenByKind',
    },
  })
