import { Elysia, t } from 'elysia'
import {
  LoginMethodsSchema,
  PasswordLoginMethodSchema,
  ServerInfoSchema,
} from '../../components/schemas'
import { ServerModel } from './model'

export const server = new Elysia()
  .model({
    LoginMethods: LoginMethodsSchema,
    PasswordLoginMethod: PasswordLoginMethodSchema,
    ServerInfo: ServerInfoSchema,
  })
  .get('/server', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerInfo', 500: t.Void() },
    detail: {
      tags: ['server'],
      summary: 'Describe the server',
      description:
        'Returns the public server description. No authentication required.\nCapability modules are listed by `GET /capabilities`.\n',
      operationId: 'getServerInfo',
    },
  })
