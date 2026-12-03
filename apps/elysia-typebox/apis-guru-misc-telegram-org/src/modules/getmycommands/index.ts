import { Elysia } from 'elysia'
import { BotCommandSchema, ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { GetmycommandsModel } from './model'

export const getmycommands = new Elysia()
  .model({
    BotCommand: BotCommandSchema,
    Error: ErrorSchema,
    ResponseParameters: ResponseParametersSchema,
  })
  .post('/getMyCommands', () => { throw new Error('Not implemented') }, {
    response: { 200: GetmycommandsModel.postGetMyCommandsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        "Use this method to get the current list of the bot's commands. Requires no parameters. Returns Array of [BotCommand](https://core.telegram.org/bots/api/#botcommand) on success.",
      operationId: 'postGetMyCommands',
    },
  })
