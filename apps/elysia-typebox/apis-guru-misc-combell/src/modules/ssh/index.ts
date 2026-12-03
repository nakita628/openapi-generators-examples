import { Elysia } from 'elysia'
import { SshKeyDetailSchema } from '../../components/schemas'
import { SshModel } from './model'

export const ssh = new Elysia()
  .model({ SshKeyDetail: SshKeyDetailSchema })
  .get('/ssh', ({ query }) => { throw new Error('Not implemented') }, {
    query: SshModel.GetAllSshKeysQuery,
    response: { 200: SshModel.GetAllSshKeysResponse200 },
    detail: { tags: ['SSH'], summary: 'Overview of SSH keys', operationId: 'GetAllSshKeys' },
  })
