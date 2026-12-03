import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EndpointDeleteWebhooksIDSchema,
  EndpointGetWebhooksSchema,
  EndpointPostWebhooksSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      description: 'Fetch a listing of all webhooks owned by the current user/bubble combination.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetWebhooksSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['webhooks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      description:
        "Register a new webhook for the current user/bubble combination. Specify an object_id to only be notified on an event related to that specific Conversation ID, Group ID, or User ID. Your access token must have access to the user being tracked, user you are in the conversation with, or user who created the group. You must be connected with a user in order to keep track of their online status. Alternatively, do not specify an object_id to be notified on all events that are related to conversations you're in, groups you're a member of, or users you are in conversations with. You may only have one webhook for each object_id/event. The webhook URI must reside on your own server. Webhooks do not expire when the access token used to create them expires. However, they will temporarily cease to function if the user who created them deauthorizes access to the application (effectively no longer existing within the bubble), unless/until the user reauthorizes the application using OAuth.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointPostWebhooksSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['webhooks'],
    }),
    validator(
      'form',
      type({
        'bubbled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        event:
          "'conversation_message' | 'conversation_seen' | 'group_update' | 'group_message' | 'group_seen' | 'user_online' | 'user_update'",
        name: 'string',
        'object_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        uri: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:ID',
    describeRoute({
      description:
        'Delete a webhook that was previously registered by the current user/bubble combination.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointDeleteWebhooksIDSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['webhooks'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
