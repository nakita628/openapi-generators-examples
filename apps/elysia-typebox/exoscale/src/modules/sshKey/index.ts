import { Elysia } from 'elysia'
import { OperationSchema, SshKeySchema } from '../../components/schemas'
import { SshKeyModel } from './model'

export const sshKey = new Elysia()
  .model({ Operation: OperationSchema, SshKey: SshKeySchema })
  .get('/ssh-key/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SshKeyModel.getSshKeyParams,
    response: { 200: 'SshKey' },
    detail: { tags: ['ssh-key'], summary: 'Retrieve SSH key details', operationId: 'get-ssh-key' },
  })
  .delete('/ssh-key/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SshKeyModel.deleteSshKeyParams,
    response: { 200: 'Operation' },
    detail: { tags: ['ssh-key'], summary: 'Delete a SSH key', operationId: 'delete-ssh-key' },
  })
  .get('/ssh-key', () => { throw new Error('Not implemented') }, {
    response: { 200: SshKeyModel.listSshKeysResponse200 },
    detail: { tags: ['ssh-key'], summary: 'List SSH keys', operationId: 'list-ssh-keys' },
  })
  .post('/ssh-key', ({ body }) => { throw new Error('Not implemented') }, {
    body: SshKeyModel.registerSshKeyBody,
    response: { 200: 'Operation' },
    detail: { tags: ['ssh-key'], summary: 'Import SSH key', operationId: 'register-ssh-key' },
  })
