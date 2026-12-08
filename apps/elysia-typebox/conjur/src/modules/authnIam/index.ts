import { Elysia, t } from 'elysia'
import { AuthnIamModel } from './model'

export const authnIam = new Elysia().post(
  '/authn-iam/:service_id/:account/:login/authenticate',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: AuthnIamModel.getAccessTokenViaAWSParams,
    headers: AuthnIamModel.getAccessTokenViaAWSHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['authentication'],
      summary: 'Get a short-lived access token for applications running in AWS.',
      description:
        'The access token is used to communicate to the REST API that\nthe bearer of the token has been authorized to access the API and perform\nspecific actions specified by the scope that was granted during authorization.\n\nFor API usage, the base64-encoded access token is ordinarily passed as an HTTP\nAuthorization header as `Authorization: Token token=<base64-encoded token>`.\n\nThe `login` must be URL encoded and the host ID must have the prefix\n`host/`. For example, the host webserver would login as `host/webserver`,\nand would be encoded as `host%2Fwebserver`.\n\nThe `service_id`, if given, must be URL encoded. For example,\n`prod/gke` must be encoded as `prod%2Fgke`.\n\nFor detailed instructions on authenticating to Conjur using this endpoint,\nreference the documentation:\n[AWS IAM Authenticator](https://docs.conjur.org/Latest/en/Content/Operations/Services/AWS_IAM_Authenticator.htm) (`authn-iam`).\n',
      operationId: 'getAccessTokenViaAWS',
    },
  },
)
