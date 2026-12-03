import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema, UserSchema } from '../../components/schemas'
import { GetmeModel } from './model'

export const getme = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema, User: UserSchema })
  .post('/getMe', () => { throw new Error('Not implemented') }, {
    response: { 200: GetmeModel.postGetMeResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        "A simple method for testing your bot's auth token. Requires no parameters. Returns basic information about the bot in form of a [User](https://core.telegram.org/bots/api/#user) object.",
      operationId: 'postGetMe',
    },
  })
