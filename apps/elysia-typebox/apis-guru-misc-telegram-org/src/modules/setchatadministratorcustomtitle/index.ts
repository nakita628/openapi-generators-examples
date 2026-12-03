import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { SetchatadministratorcustomtitleModel } from './model'

export const setchatadministratorcustomtitle = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/setChatAdministratorCustomTitle', ({ body }) => { throw new Error('Not implemented') }, {
    body: SetchatadministratorcustomtitleModel.postSetChatAdministratorCustomTitleBody,
    response: {
      200: SetchatadministratorcustomtitleModel.postSetChatAdministratorCustomTitleResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        'Use this method to set a custom title for an administrator in a supergroup promoted by the bot. Returns *True* on success.',
      operationId: 'postSetChatAdministratorCustomTitle',
    },
  })
