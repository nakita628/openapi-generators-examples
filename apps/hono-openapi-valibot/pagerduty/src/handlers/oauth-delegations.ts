import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const oauthDelegationsHandler = new Hono()
  .delete(
    '/oauth_delegations',
    describeRoute({
      tags: ['OAuth Delegations'],
      operationId: 'deleteOauthDelegations',
      description:
        "Delete all OAuth delegations as per provided query parameters.\n\nAn OAuth delegation represents an instance of a user or account's authorization to an app (via OAuth) to access their PagerDuty account.\nCommon apps include the PagerDuty mobile app, Slack, Microsoft Teams, and third-party apps. It also represents a user session in the PagerDuty web app.\n\nDeleting an OAuth delegation will revoke that instance of an app's access to that user or account.\nTo grant access again, reauthorization/reauthentication will be required.\n\nThis endpoint supports deleting mobile app OAuth delegations for a given user, which is equivalent to signing users out of the mobile app. It also supports deleting delegations of type web, which is equivalent to signing users out of the web app.\n\nThis is a synchronous API.\n\nScoped OAuth requires: `oauth_delegations.write`\n",
      summary: 'Delete all OAuth delegations',
      responses: {
        '200': {
          description: 'The request to delete delegations has been processed.',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) }),
                ),
              ),
              examples: { response: { summary: 'Response Example', value: { status: 'ok' } } },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('query', v.object({ user_id: v.string(), type: v.picklist(['mobile', 'web']) })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth_delegations/revocation_requests/status',
    describeRoute({
      tags: ['OAuth Delegations'],
      operationId: 'getOauthDelegationsRevocationRequestsStatus',
      description:
        '<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated as OAuth token revocation is now synchronous. Please use the [DELETE /oauth_delegations endpoint](https://developer.pagerduty.com/api-reference/ad1161db75db1-delete-all-o-auth-delegations) instead.\n\nGet the status of all OAuth delegations revocation requests for this account, specifically how many requests are still pending. As all requests are now synchronous, no pending requests will be found.\n\nThis endpoint is limited to account owners and admins.\n\nScoped OAuth requires: `oauth_delegations.read`\n',
      summary: 'Get OAuth delegations revocation requests status',
      deprecated: true,
      responses: {
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          requested_at_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
