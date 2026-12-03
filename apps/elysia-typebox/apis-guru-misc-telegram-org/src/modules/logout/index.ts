import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { LogoutModel } from './model'

export const logout = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/logOut', () => { throw new Error('Not implemented') }, {
    response: { 200: LogoutModel.postLogOutResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to log out from the cloud Bot API server before launching the bot locally. You **must** log out the bot before running it locally, otherwise there is no guarantee that the bot will receive updates. After a successful call, you can immediately log in on a local server, but will not be able to log in back to the cloud Bot API server for 10 minutes. Returns *True* on success. Requires no parameters.',
      operationId: 'postLogOut',
    },
  })
