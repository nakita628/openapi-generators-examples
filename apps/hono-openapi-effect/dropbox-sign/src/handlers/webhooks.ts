import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EventCallbackPayloadSchema, EventCallbackResponseResponse } from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/accountUpdateEventCallback',
    describeRoute({
      summary: 'Account Callbacks',
      operationId: 'accountUpdateEventCallback',
      description:
        'This type of callback URL can be set up at the account level (either by setting it through an API request to "/v3/account" or on the Account Settings page on hellosign.com).\n          \nAll signature request events that involve your account are reported to this URL. This includes events such as receiving a signature request, or when a signature request you\'ve sent is signed by someone. Events are reported to the account callback URL for either requests originating on hellosign.com, or on a partner site, via an embedded flow.\n\nYou can set your account callback by using the [account API call](https://app.hellosign.com/api/account/post) or manually on the [settings page](https://app.hellosign.com/home/myAccount#api).',
      tags: ['Callbacks and Events'],
      responses: { '200': EventCallbackResponseResponse },
    }),
    validator('json', Schema.toStandardSchemaV1(EventCallbackPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apiAppCreateEventCallback',
    describeRoute({
      summary: 'App Callbacks',
      operationId: 'apiAppCreateEventCallback',
      description:
        'This type of callback URL is set up at the API app level. API apps are used to identify a partner integration and configure embedded flows ([embedded signign](https://app.hellosign.com/api/embeddedSigningWalkthrough), [embedded requesting](https://app.hellosign.com/api/embeddedRequestingWalkthrough), and [embedded templates](https://app.hellosign.com/api/embeddedTemplatesWalkthrough)) and [OAuth providers](https://app.hellosign.com/api/oauthWalkthrough)\n        \nAll events that involve signature requests created by an API app are reported to this URL. The event will include a `client_id` field to indicate which app the event is being reported for, which allows multiple API apps to share the same callback URL.\n\nYou can manage your apps and their callbacks from the [settings page](https://app.hellosign.com/home/myAccount#api).',
      tags: ['Callbacks and Events'],
      responses: { '200': EventCallbackResponseResponse },
    }),
    validator('json', Schema.toStandardSchemaV1(EventCallbackPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
