import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        channel: z.string(),
        message: z.string().exactOptional(),
        base64_message: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ authorization: z.string().exactOptional() })),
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
    validator('header', z.object({ authorization: z.string().exactOptional() })),
    validator('json', DiscordMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
