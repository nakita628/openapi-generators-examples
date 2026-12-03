import { Elysia } from 'elysia'
import { APIErrorSchema, BrowserBotResponseSchema } from '../../components/schemas'
import { BrowserBotModel } from './model'

export const browserBot = new Elysia()
  .model({ APIError: APIErrorSchema, BrowserBotResponse: BrowserBotResponseSchema })
  .post('/browser-bot', ({ body }) => { throw new Error('Not implemented') }, {
    body: BrowserBotModel.BrowserBotBody,
    response: {
      200: 'BrowserBotResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['WWW'],
      summary: 'Browser Bot',
      description:
        'Browser bot can extract content, interact with keyboard and mouse events, and execute JavaScript on a website',
      operationId: 'BrowserBot',
    },
  })
