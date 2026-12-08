import { Elysia, t } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia().get(
  '/:authenticator/:service_id/:account/status',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: StatusModel.getServiceAuthenticatorStatusParams,
    headers: StatusModel.getServiceAuthenticatorStatusHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: StatusModel.getServiceAuthenticatorStatusResponse500,
      501: t.Void(),
    },
    detail: {
      tags: ['status'],
      summary: 'Details whether an authentication service has been configured properly',
      description:
        'Once the status webservice has been properly configured and the relevant user\ngroups have been given permissions to access the status webservice, the\nusers in those groups can check the status of the authenticator.\n\nSupported Authenticators:\n  - Azure\n  - OIDC\n\nNot Supported:\n  - AWS IAM\n  - Kubernetes\n  - LDAP\n\nSee [Conjur Documentation](https://docs.conjur.org/Latest/en/Content/Integrations/Authn-status.htm)\nfor details on setting up the authenticator status webservice.\n',
      operationId: 'getServiceAuthenticatorStatus',
      security: [{ conjurAuth: [] }],
    },
  },
)
