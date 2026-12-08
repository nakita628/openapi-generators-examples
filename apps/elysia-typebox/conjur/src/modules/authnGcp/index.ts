import { Elysia, t } from 'elysia'
import { AuthnGcpModel } from './model'

export const authnGcp = new Elysia()
  .post('/authn-gcp/:account/authenticate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AuthnGcpModel.getAccessTokenViaGCPParams,
    headers: AuthnGcpModel.getAccessTokenViaGCPHeaders,
    body: AuthnGcpModel.getAccessTokenViaGCPBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 422: t.Void(), 500: t.Void() },
    detail: {
      tags: ['authentication'],
      summary:
        'Gets a short-lived access token for applications running in\nGoogle Cloud Platform.\n',
      description:
        'Use the GCP Authenticator API to send an authentication\nrequest from a Google Cloud service to Conjur.\n\nFor more information, see [the documentation](https://docs.conjur.org/Latest/en/Content/Operations/Services/cjr-gcp-authn.htm).\n',
      operationId: 'getAccessTokenViaGCP',
    },
  })
  .get('/authn-gcp/:account/status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthnGcpModel.getGCPAuthenticatorStatusParams,
    headers: AuthnGcpModel.getGCPAuthenticatorStatusHeaders,
    response: {
      200: AuthnGcpModel.getGCPAuthenticatorStatusResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: AuthnGcpModel.getGCPAuthenticatorStatusResponse500,
      501: t.Void(),
    },
    detail: {
      tags: ['status'],
      summary: 'Details whether an authentication service has been configured properly',
      description:
        'Once the status webservice has been properly configured and the relevant user\ngroups have been given permissions to access the status webservice, the\nusers in those groups can check the status of the authenticator.\n\nThis operation only supports the GCP authenticator\n\nSee [Conjur Documentation](https://docs.conjur.org/Latest/en/Content/Integrations/Authn-status.htm)\nfor details on setting up the authenticator status webservice.\n',
      operationId: 'getGCPAuthenticatorStatus',
      security: [{ conjurAuth: [] }],
    },
  })
