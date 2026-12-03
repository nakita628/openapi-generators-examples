import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  HrefSchema,
  SSHKeySchema,
  SSHKeyCreateInputSchema,
  SSHKeyInputSchema,
  SSHKeyListSchema,
} from '../../components/schemas'
import { SshKeysModel } from './model'

export const sshKeys = new Elysia()
  .model({
    Error: ErrorSchema,
    Href: HrefSchema,
    SSHKey: SSHKeySchema,
    SSHKeyCreateInput: SSHKeyCreateInputSchema,
    SSHKeyInput: SSHKeyInputSchema,
    SSHKeyList: SSHKeyListSchema,
  })
  .get('/ssh-keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: SshKeysModel.findSSHKeysQuery,
    response: { 200: 'SSHKeyList', 401: 'Error' },
    detail: {
      tags: ['SSHKeys'],
      summary: 'Retrieve all ssh keys',
      description: 'Returns a collection of the user’s ssh keys.',
      operationId: 'findSSHKeys',
    },
  })
  .post('/ssh-keys', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SshKeysModel.createSSHKeyQuery,
    body: 'SSHKeyCreateInput',
    response: { 201: 'SSHKey', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['SSHKeys'],
      summary: 'Create a ssh key for the current user',
      description: 'Creates a ssh key.',
      operationId: 'createSSHKey',
    },
  })
  .get('/ssh-keys/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SshKeysModel.findSSHKeyByIdParams,
    query: SshKeysModel.findSSHKeyByIdQuery,
    response: { 200: 'SSHKey', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['SSHKeys'],
      summary: 'Retrieve a ssh key',
      description: 'Returns a single ssh key if the user has access',
      operationId: 'findSSHKeyById',
    },
  })
  .put('/ssh-keys/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SshKeysModel.updateSSHKeyParams,
    query: SshKeysModel.updateSSHKeyQuery,
    body: 'SSHKeyInput',
    response: { 200: 'SSHKey', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['SSHKeys'],
      summary: 'Update the ssh key',
      description: 'Updates the ssh key.',
      operationId: 'updateSSHKey',
    },
  })
  .delete('/ssh-keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SshKeysModel.deleteSSHKeyParams,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['SSHKeys'],
      summary: 'Delete the ssh key',
      description: 'Deletes the ssh key.',
      operationId: 'deleteSSHKey',
    },
  })
