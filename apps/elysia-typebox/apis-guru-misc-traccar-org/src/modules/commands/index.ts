import { Elysia, t } from 'elysia'
import { CommandSchema, CommandTypeSchema } from '../../components/schemas'
import { CommandsModel } from './model'

export const commands = new Elysia()
  .model({ Command: CommandSchema, CommandType: CommandTypeSchema })
  .get('/commands', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommandsModel.getCommandsQuery,
    response: { 200: CommandsModel.getCommandsResponse200 },
    detail: {
      tags: ['Commands'],
      summary: 'Fetch a list of Saved Commands',
      description: 'Without params, it returns a list of Saved Commands the user has access to',
      operationId: 'getCommands',
    },
  })
  .post('/commands', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Command',
    response: { 200: 'Command' },
    detail: { tags: ['Commands'], summary: 'Create a Saved Command', operationId: 'postCommands' },
  })
  .get('/commands/send', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommandsModel.getCommandsSendQuery,
    response: { 200: CommandsModel.getCommandsSendResponse200, 400: t.Void() },
    detail: {
      tags: ['Commands'],
      summary: 'Fetch a list of Saved Commands supported by Device at the moment',
      description:
        'Return a list of saved commands linked to Device and its groups, filtered by current Device protocol support',
      operationId: 'getCommandsSend',
    },
  })
  .post('/commands/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Command',
    response: { 200: 'Command', 202: 'Command', 400: t.Void() },
    detail: {
      tags: ['Commands'],
      summary: 'Dispatch commands to device',
      description: 'Dispatch a new command or Saved Command if _body.id_ set',
      operationId: 'postCommandsSend',
    },
  })
  .get('/commands/types', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommandsModel.getCommandsTypesQuery,
    response: { 200: CommandsModel.getCommandsTypesResponse200, 400: t.Void() },
    detail: {
      tags: ['Commands'],
      summary:
        'Fetch a list of available Commands for the Device or all possible Commands if Device ommited',
      operationId: 'getCommandsTypes',
    },
  })
  .put('/commands/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CommandsModel.putCommandsByIdParams,
    body: 'Command',
    response: { 200: 'Command' },
    detail: {
      tags: ['Commands'],
      summary: 'Update a Saved Command',
      operationId: 'putCommandsById',
    },
  })
  .delete('/commands/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommandsModel.deleteCommandsByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Commands'],
      summary: 'Delete a Saved Command',
      operationId: 'deleteCommandsById',
    },
  })
