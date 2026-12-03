import { Elysia, t } from 'elysia'
import { DeployKeySchema, ErrorSchema } from '../../components/schemas'
import { DeployKeysModel } from './model'

export const deployKeys = new Elysia()
  .model({ DeployKey: DeployKeySchema, Error: ErrorSchema })
  .get('/deploy_keys', () => { throw new Error('Not implemented') }, {
    response: { 200: DeployKeysModel.listDeployKeysResponse200, default: 'Error' },
    detail: { tags: ['deployKey'], summary: 'List deploy keys', operationId: 'listDeployKeys' },
  })
  .post('/deploy_keys', () => { throw new Error('Not implemented') }, {
    response: { 201: 'DeployKey', default: 'Error' },
    detail: { tags: ['deployKey'], summary: 'Create a deploy key', operationId: 'createDeployKey' },
  })
  .get('/deploy_keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeployKeysModel.getDeployKeyParams,
    response: { 200: 'DeployKey', default: 'Error' },
    detail: { tags: ['deployKey'], summary: 'Get a deploy key', operationId: 'getDeployKey' },
  })
  .delete('/deploy_keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeployKeysModel.deleteDeployKeyParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: { tags: ['deployKey'], summary: 'Delete a deploy key', operationId: 'deleteDeployKey' },
  })
