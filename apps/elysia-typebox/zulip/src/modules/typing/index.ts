import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { TypingModel } from './model'

export const typing = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .post('/typing', ({ body }) => { throw new Error('Not implemented') }, {
    body: TypingModel.setTypingStatusBody,
    response: { 200: 'JsonSuccess', 400: TypingModel.setTypingStatusResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Set "typing" status',
      description:
        'Notify other users whether the current user is\n[typing a message][help-typing].\n\nClients implementing Zulip\'s typing notifications\nprotocol should work as follows:\n\n- Send a request to this endpoint with `"op": "start"` when a user\n  starts composing a message.\n- While the user continues to actively type or otherwise interact with\n  the compose UI (e.g. interacting with the compose box emoji picker),\n  send regular `"op": "start"` requests to this endpoint, using\n  `server_typing_started_wait_period_milliseconds` in the\n  [`POST /register`][api-register] response as the time interval\n  between each request.\n- Send a request to this endpoint with `"op": "stop"` when a user\n  has stopped using the compose UI for the time period indicated by\n  `server_typing_stopped_wait_period_milliseconds` in the\n  [`POST /register`][api-register] response or when a user\n  cancels the compose action (if it had previously sent a "start"\n  notification for that compose action).\n- Start displaying a visual typing indicator for a given conversation\n  when a [`typing op:start`][start-typing] event is received\n  from the server.\n- Continue displaying a visual typing indicator for the conversation\n  until a [`typing op:stop`][stop-typing] event is received\n  from the server or the time period indicated by\n  `server_typing_started_expiry_period_milliseconds` in the\n  [`POST /register`][api-register] response has passed without\n  a new `typing "op": "start"` event for the conversation.\n\nThis protocol is designed to allow the server-side typing notifications\nimplementation to be stateless while being resilient as network failures\nwill not result in a user being incorrectly displayed as perpetually\ntyping.\n\nSee the subsystems documentation on [typing indicators][typing-protocol-docs]\nfor additional design details on Zulip\'s typing notifications protocol.\n\n**Changes**: Clients shouldn\'t care about the APIs prior to Zulip 8.0 (feature level 215)\nfor channel typing notifications, as no client actually implemented\nthe previous API for those.\n\nSupport for displaying channel typing notifications was new\nin Zulip 4.0 (feature level 58). Clients should indicate they support\nprocessing channel typing notifications via the `stream_typing_notifications`\nvalue in the `client_capabilities` parameter of the\n[`POST /register`][client-capabilities] endpoint.\n\n[help-typing]: /help/typing-notifications\n[api-register]: /api/register-queue\n[start-typing]: /api/get-events#typing-start\n[stop-typing]: /api/get-events#typing-stop\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n[typing-protocol-docs]: https://zulip.readthedocs.io/en/latest/subsystems/typing-indicators.html\n',
      operationId: 'set-typing-status',
    },
  })
