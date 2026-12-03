import { Elysia } from 'elysia'
import { OauthDelegationsModel } from './model'

export const oauthDelegations = new Elysia()
  .delete('/oauth_delegations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OauthDelegationsModel.deleteOauthDelegationsQuery,
    headers: OauthDelegationsModel.deleteOauthDelegationsHeaders,
    response: {
      200: OauthDelegationsModel.deleteOauthDelegationsResponse200,
      400: OauthDelegationsModel.deleteOauthDelegationsResponse400,
      401: OauthDelegationsModel.deleteOauthDelegationsResponse401,
      403: OauthDelegationsModel.deleteOauthDelegationsResponse403,
      429: OauthDelegationsModel.deleteOauthDelegationsResponse429,
    },
    detail: {
      tags: ['OAuth Delegations'],
      summary: 'Delete all OAuth delegations',
      description:
        "Delete all OAuth delegations as per provided query parameters.\n\nAn OAuth delegation represents an instance of a user or account's authorization to an app (via OAuth) to access their PagerDuty account.\nCommon apps include the PagerDuty mobile app, Slack, Microsoft Teams, and third-party apps. It also represents a user session in the PagerDuty web app.\n\nDeleting an OAuth delegation will revoke that instance of an app's access to that user or account.\nTo grant access again, reauthorization/reauthentication will be required.\n\nThis endpoint supports deleting mobile app OAuth delegations for a given user, which is equivalent to signing users out of the mobile app. It also supports deleting delegations of type web, which is equivalent to signing users out of the web app.\n\nThis is a synchronous API.\n\nScoped OAuth requires: `oauth_delegations.write`\n",
      operationId: 'deleteOauthDelegations',
    },
  })
  .get('/oauth_delegations/revocation_requests/status', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OauthDelegationsModel.getOauthDelegationsRevocationRequestsStatusQuery,
    headers: OauthDelegationsModel.getOauthDelegationsRevocationRequestsStatusHeaders,
    response: {
      400: OauthDelegationsModel.getOauthDelegationsRevocationRequestsStatusResponse400,
      401: OauthDelegationsModel.getOauthDelegationsRevocationRequestsStatusResponse401,
      403: OauthDelegationsModel.getOauthDelegationsRevocationRequestsStatusResponse403,
      404: OauthDelegationsModel.getOauthDelegationsRevocationRequestsStatusResponse404,
      429: OauthDelegationsModel.getOauthDelegationsRevocationRequestsStatusResponse429,
    },
    detail: {
      tags: ['OAuth Delegations'],
      summary: 'Get OAuth delegations revocation requests status',
      description:
        '<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated as OAuth token revocation is now synchronous. Please use the [DELETE /oauth_delegations endpoint](https://developer.pagerduty.com/api-reference/ad1161db75db1-delete-all-o-auth-delegations) instead.\n\nGet the status of all OAuth delegations revocation requests for this account, specifically how many requests are still pending. As all requests are now synchronous, no pending requests will be found.\n\nThis endpoint is limited to account owners and admins.\n\nScoped OAuth requires: `oauth_delegations.read`\n',
      operationId: 'getOauthDelegationsRevocationRequestsStatus',
    },
  })
