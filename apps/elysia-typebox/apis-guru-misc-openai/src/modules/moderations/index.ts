import { Elysia } from 'elysia'
import {
  CreateModerationRequestSchema,
  CreateModerationResponseSchema,
} from '../../components/schemas'
import { ModerationsModel } from './model'

export const moderations = new Elysia()
  .model({
    CreateModerationRequest: CreateModerationRequestSchema,
    CreateModerationResponse: CreateModerationResponseSchema,
  })
  .post('/moderations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateModerationRequest',
    response: { 200: 'CreateModerationResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: "Classifies if text violates OpenAI's Content Policy",
      operationId: 'createModeration',
    },
  })
