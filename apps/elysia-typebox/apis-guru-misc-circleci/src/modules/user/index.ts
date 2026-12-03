import { Elysia } from 'elysia'
import { UserModel } from './model'

export const user = new Elysia().post('/user/heroku-key', () => { throw new Error('Not implemented') }, {
  response: { 403: UserModel.postUserHerokuKeyResponse403 },
  detail: {
    tags: [],
    description: 'Adds your Heroku API key to CircleCI, takes apikey as form param name.\n',
    operationId: 'postUserHerokuKey',
  },
})
