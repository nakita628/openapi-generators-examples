import { Elysia } from 'elysia'
import {
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { DevListUsersModel } from './model'

export const devListUsers = new Elysia()
  .model({
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .get('/dev_list_users', () => { throw new Error('Not implemented') }, {
    response: { 200: DevListUsersModel.devListUsersResponse200 },
    detail: {
      tags: ['authentication'],
      summary: 'List users (development only)',
      description:
        'Get a list of all, non-bot users in a [Zulip development\nserver](https://zulip.readthedocs.io/en/latest/development/overview.html).\nThis endpoint is used by mobile developers to fetch users for the\ndevelopment login flow.\n\n!!! warn ""\n\n    **Note:** This endpoint is only available on Zulip development\n    servers; for obvious security reasons it will always return an error\n    in a Zulip production server.\n',
      operationId: 'dev-list-users',
    },
  })
