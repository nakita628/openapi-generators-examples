import { Elysia, t } from 'elysia'
import { AuthnK8sModel } from './model'

export const authnK8s = new Elysia()
  .post('/authn-k8s/:service_id/inject_client_cert', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthnK8sModel.k8sInjectClientCertParams,
    headers: AuthnK8sModel.k8sInjectClientCertHeaders,
    response: { 202: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['authentication'],
      summary:
        "For applications running in Kubernetes; sends Conjur a certificate\nsigning request (CSR) and requests a client certificate injected into\nthe application's Kubernetes pod.\n",
      description:
        'This request sends a Certificate Signing Request to Conjur,\nwhich uses the Kubernetes API to inject a client certificate into the\napplication pod.\n\nThis endpoint requires a properly configured Conjur Certificate Authority\nservice alongside a properly configured and enabled Kubernetes authenticator.\nFor detailed instructions,\nsee [the documentation](https://docs.conjur.org/Latest/en/Content/Integrations/kubernetes.htm).\n',
      operationId: 'k8sInjectClientCert',
    },
  })
  .post('/authn-k8s/:service_id/:account/:login/authenticate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthnK8sModel.getAccessTokenViaKubernetesParams,
    headers: AuthnK8sModel.getAccessTokenViaKubernetesHeaders,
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
      summary: 'Gets a short-lived access token for applications running in Kubernetes.',
      description:
        'The access token is used to communicate to the REST API that\nthe bearer of the token has been authorized to access the API and perform\nspecific actions specified by the scope that was granted during authorization.\n\nFor API usage, the base64-encoded access token is ordinarily passed as an HTTP\nAuthorization header as `Authorization: Token token=<base64-encoded token>`.\n\nThe `login` must be URL encoded and the host ID must have the prefix\n`host/`. For example, the host webserver would login as `host/webserver`,\nand would be encoded as `host%2Fwebserver`.\n\nThe `service_id`, if given, must be URL encoded. For example,\n`prod/gke` must be encoded as `prod%2Fgke`.\n\nTo authenticate to Conjur using this endpoint, reference the detailed\ndocumentation: [Kubernetes Authenticator](https://docs.conjur.org/Latest/en/Content/Operations/Services/k8s_auth.htm) (`authn-k8s`).\n',
      operationId: 'getAccessTokenViaKubernetes',
      security: [{ conjurKubernetesMutualTls: [] }],
    },
  })
