import { Elysia, t } from 'elysia'
import {
  ExtraModelSchema,
  SsoConfigModelSchema,
  SsoConfigModelGetSchema,
  SsoModelSchema,
} from '../../components/schemas'
import { SsoModel } from './model'

export const sso = new Elysia()
  .model({
    ExtraModel: ExtraModelSchema,
    SsoConfigModel: SsoConfigModelSchema,
    SsoConfigModelGet: SsoConfigModelGetSchema,
    SsoModel: SsoModelSchema,
  })
  .get('/sso/config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SsoModel.get_sso_config_resourcesHeaders,
    response: { 200: 'SsoConfigModelGet' },
    detail: { tags: ['sso'], operationId: 'get_sso_config_resources' },
  })
  .post('/sso/config', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SsoModel.post_sso_config_resourcesHeaders,
    body: 'SsoConfigModel',
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['sso'], operationId: 'post_sso_config_resources' },
  })
  .delete('/sso/config/:sso_config_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SsoModel.delete_sso_config_resourcesParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['sso'],
      summary: 'Get integration attributes',
      description:
        'Return the given integration attributes\n\n**Permission required:** edit_integrations',
      operationId: 'delete_sso_config_resources',
    },
  })
  .post('/sso/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SsoModel',
    response: { 200: t.Void() },
    detail: { tags: ['sso'], operationId: 'post_oauth_login_resource' },
  })
