import { Elysia, t } from 'elysia'
import { AuthnLdapModel } from './model'

export const authnLdap = new Elysia()
  .get('/authn-ldap/:service_id/:account/login', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthnLdapModel.getAPIKeyViaLDAPParams,
    headers: AuthnLdapModel.getAPIKeyViaLDAPHeaders,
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
      summary:
        'Gets the Conjur API key of a user given the LDAP username and\npassword via HTTP Basic Authentication.\n',
      description:
        "Exchange your LDAP credentials for a Conjur API key. Once the\nAPI key is obtained, it may be used to inexpensively obtain access\ntokens by calling the Authenticate method. An access token\nis required to use most other parts of the Conjur API.\n\nThe Basic authentication-compliant header is formed by:\n1. Concatenating the LDAP username, a literal colon character ':',\n   and the password to create the authentication string.\n2. Base64-encoding the authentication string.\n3. Prefixing the authentication string with the scheme: `Basic `\n   (note the required space).\n4. Providing the result as the value of the `Authorization` HTTP header:\n   `Authorization: Basic <authentication string>`.\n\nYour HTTP/REST client probably provides HTTP basic authentication support.\n",
      operationId: 'getAPIKeyViaLDAP',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/authn-ldap/:service_id/:account/:login/authenticate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthnLdapModel.getAccessTokenViaLDAPParams,
    headers: AuthnLdapModel.getAccessTokenViaLDAPHeaders,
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
      summary:
        'Gets a short-lived access token for users and hosts using their\nLDAP identity to access the Conjur API.\n',
      description:
        'The access token is used to communicate to the REST API that\nthe bearer of the token has been authorized to access the API and perform\nspecific actions specified by the scope that was granted during authorization.\n\nFor API usage, the base64-encoded access token is ordinarily passed as an HTTP\nAuthorization header as `Authorization: Token token=<base64-encoded token>`.\n\nThe `login` must be URL encoded. For example, `alice@devops` must be\nencoded as `alice%40devops`.\n\nThe `service_id`, if given, must be URL encoded. For example,\n`prod/gke` must be encoded as `prod%2Fgke`.\n\nFor host authentication, the `login` is the host ID with the prefix\n`host/`. For example, the host webserver would login as `host/webserver`,\nand would be encoded as `host%2Fwebserver`.\n\nTo authenticate to Conjur using a LDAP, reference the detailed documentation:\n[LDAP Authenticator](https://docs.conjur.org/Latest/en/Content/Integrations/ldap/ldap_authenticator.html) (`authn-ldap`).\n',
      operationId: 'getAccessTokenViaLDAP',
    },
  })
