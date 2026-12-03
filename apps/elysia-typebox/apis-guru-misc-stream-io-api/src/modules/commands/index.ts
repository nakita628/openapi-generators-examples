import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  CommandSchema,
  CreateCommandRequestSchema,
  CreateCommandResponseSchema,
  DeleteCommandResponseSchema,
  GetCommandResponseSchema,
  ListCommandsResponseSchema,
  UpdateCommandRequestSchema,
  UpdateCommandResponseSchema,
} from '../../components/schemas'
import { CommandsModel } from './model'

export const commands = new Elysia()
  .model({
    APIError: APIErrorSchema,
    Command: CommandSchema,
    CreateCommandRequest: CreateCommandRequestSchema,
    CreateCommandResponse: CreateCommandResponseSchema,
    DeleteCommandResponse: DeleteCommandResponseSchema,
    GetCommandResponse: GetCommandResponseSchema,
    ListCommandsResponse: ListCommandsResponseSchema,
    UpdateCommandRequest: UpdateCommandRequestSchema,
    UpdateCommandResponse: UpdateCommandResponseSchema,
  })
  .get('/commands', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListCommandsResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Custom commands'],
      summary: 'List commands',
      description: 'Returns all custom commands',
      operationId: 'ListCommands',
    },
  })
  .post('/commands', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCommandRequest',
    response: { 201: 'CreateCommandResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Custom commands'],
      summary: 'Create command',
      description: 'Creates custom chat command',
      operationId: 'CreateCommand',
    },
  })
  .get('/commands/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommandsModel.GetCommandParams,
    response: { 200: 'GetCommandResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Custom commands'],
      summary: 'Get command',
      description: 'Returns custom command by its name',
      operationId: 'GetCommand',
    },
  })
  .put('/commands/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CommandsModel.UpdateCommandParams,
    body: 'UpdateCommandRequest',
    response: { 201: 'UpdateCommandResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Custom commands'],
      summary: 'Update command',
      description: 'Updates custom chat command',
      operationId: 'UpdateCommand',
    },
  })
  .delete('/commands/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommandsModel.DeleteCommandParams,
    response: { 200: 'DeleteCommandResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Custom commands'],
      summary: 'Delete command',
      description: 'Deletes custom chat command',
      operationId: 'DeleteCommand',
    },
  })
