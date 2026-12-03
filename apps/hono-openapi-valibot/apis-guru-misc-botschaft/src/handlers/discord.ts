import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DiscordMessageRequestSchema, HTTPValidationErrorSchema } from '../components'

export const discordHandler = new Hono()
  .get(
    '/discord',
    describeRoute({
      operationId: 'discord_get_discord_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Discord Get',
      tags: ['discord'],
    }),
    validator(
      'query',
      v.object({
        channel: v.string(),
        message: v.optional(v.string()),
        base64_message: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ authorization: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/discord',
    describeRoute({
      operationId: 'discord_post_discord_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Discord Post',
      tags: ['discord'],
    }),
    validator('header', v.partial(v.object({ authorization: v.string() }))),
    validator('json', DiscordMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
