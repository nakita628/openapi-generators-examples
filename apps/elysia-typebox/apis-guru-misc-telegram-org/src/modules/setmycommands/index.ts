import { Elysia } from 'elysia'
import { BotCommandSchema, ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { SetmycommandsModel } from './model'

export const setmycommands = new Elysia()
  .model({
    BotCommand: BotCommandSchema,
    Error: ErrorSchema,
    ResponseParameters: ResponseParametersSchema,
  })
  .post('/setMyCommands', ({ body }) => { throw new Error('Not implemented') }, {
    body: SetmycommandsModel.postSetMyCommandsBody,
    response: { 200: SetmycommandsModel.postSetMyCommandsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        "Use this method to change the list of the bot's commands. Returns *True* on success.",
      operationId: 'postSetMyCommands',
    },
  })
