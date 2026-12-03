import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { SetchatdescriptionModel } from './model'

export const setchatdescription = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/setChatDescription', ({ body }) => { throw new Error('Not implemented') }, {
    body: SetchatdescriptionModel.postSetChatDescriptionBody,
    response: { 200: SetchatdescriptionModel.postSetChatDescriptionResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to change the description of a group, a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.',
      operationId: 'postSetChatDescription',
    },
  })
