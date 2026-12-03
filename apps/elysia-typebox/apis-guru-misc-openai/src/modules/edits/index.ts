import { Elysia } from 'elysia'
import { CreateEditRequestSchema, CreateEditResponseSchema } from '../../components/schemas'
import { EditsModel } from './model'

export const edits = new Elysia()
  .model({
    CreateEditRequest: CreateEditRequestSchema,
    CreateEditResponse: CreateEditResponseSchema,
  })
  .post('/edits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateEditRequest',
    response: { 200: 'CreateEditResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Creates a new edit for the provided input, instruction, and parameters.',
      operationId: 'createEdit',
    },
  })
