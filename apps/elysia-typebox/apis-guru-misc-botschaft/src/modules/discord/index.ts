import { Elysia } from 'elysia'
import {
  DiscordMessageRequestSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { DiscordModel } from './model'

export const discord = new Elysia()
  .model({
    DiscordMessageRequest: DiscordMessageRequestSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/discord', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DiscordModel.discord_get_discord_getQuery,
    headers: DiscordModel.discord_get_discord_getHeaders,
    response: { 200: DiscordModel.discord_get_discord_getResponse200, 422: 'HTTPValidationError' },
    detail: { tags: ['discord'], summary: 'Discord Get', operationId: 'discord_get_discord_get' },
  })
  .post('/discord', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DiscordModel.discord_post_discord_postHeaders,
    body: 'DiscordMessageRequest',
    response: {
      200: DiscordModel.discord_post_discord_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['discord'],
      summary: 'Discord Post',
      operationId: 'discord_post_discord_post',
    },
  })
