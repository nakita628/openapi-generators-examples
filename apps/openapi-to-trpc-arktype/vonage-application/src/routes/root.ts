import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiKeySchema,
  ApiSecretSchema,
  ApplicationCreatedSchema,
  ApplicationSchema,
  ApplicationsSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      type({
        api_key: 'string',
        api_secret: 'string',
        'page_size?': 'number.integer',
        'page_index?': 'number.integer',
      }),
    )
    .output(ApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post: t.procedure
    .input(
      type({
        'answer_method?': type('string').describe(
          'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
        ),
        'answer_url?': type('string').describe(
          'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
        ),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        'event_method?': type('string').describe(
          'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
        ),
        'event_url?': type('string').describe(
          'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
        ),
        'inbound_method?': type('string').describe(
          'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
        ),
        'inbound_url?': type('string').describe(
          'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
        ),
        name: type('string').describe('The name of your application.'),
        'status_method?': type('string').describe(
          'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
        ),
        'status_url?': type('string').describe(
          'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
        ),
        type: type("'voice' | 'messages'").describe(
          'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
        ),
      }),
    )
    .output(ApplicationCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppId: t.procedure
    .input(type({ api_key: 'string', api_secret: 'string', app_id: 'string' }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppId: t.procedure
    .input(
      type({
        app_id: 'string',
        'answer_method?': type('string').describe(
          'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
        ),
        'answer_url?': type('string.url').describe(
          'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
        ),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        'event_method?': type('string').describe(
          'The HTTP method used to send event information to `event_url`. The default value is POST.',
        ),
        'event_url?': type('string.url').describe(
          'Nexmo sends event information asynchronously to this URL when status changes.',
        ),
        name: type('string').describe('The name of your application.'),
        type: type("'voice' | 'messages'").describe(
          "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
        ),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppId: t.procedure.input(type({ app_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
