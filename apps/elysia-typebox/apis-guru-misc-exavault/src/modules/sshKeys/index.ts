import { Elysia, t } from 'elysia'
import {
  SSHKeySchema,
  SSHKeyAttributesSchema,
  SSHKeyCollectionResponseSchema,
  SSHKeyResponseSchema,
  UserSchema,
  UserAttributesSchema,
  UserPermissionsSchema,
} from '../../components/schemas'
import { SshKeysModel } from './model'

export const sshKeys = new Elysia()
  .model({
    SSHKey: SSHKeySchema,
    SSHKeyAttributes: SSHKeyAttributesSchema,
    SSHKeyCollectionResponse: SSHKeyCollectionResponseSchema,
    SSHKeyResponse: SSHKeyResponseSchema,
    User: UserSchema,
    UserAttributes: UserAttributesSchema,
    UserPermissions: UserPermissionsSchema,
  })
  .get('/ssh-keys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SshKeysModel.getSSHKeysListQuery,
    headers: SshKeysModel.getSSHKeysListHeaders,
    response: { 200: 'SSHKeyCollectionResponse' },
    detail: {
      tags: ['SSH Keys'],
      summary: 'Get metadata for a list of SSH Keys',
      description:
        'Returns a list of SSH Keys within the account. Can be filtered for a single user.',
      operationId: 'getSSHKeysList',
    },
  })
  .post('/ssh-keys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SshKeysModel.addSSHKeyHeaders,
    body: SshKeysModel.addSSHKeyBody,
    response: { 200: 'SSHKeyResponse' },
    detail: {
      tags: ['SSH Keys'],
      summary: 'Create a new SSH Key',
      description:
        "Create a new SSH Key for a user. Provide the Public Key as formatted from the ssh-keygen command (openssh format or RFC-4716 format).\n\nIf you'd prefer to let us generate your key automatically, you can log in to your account via the web portal and set up new keys via the SSH Keys page. ",
      operationId: 'addSSHKey',
    },
  })
  .get('/ssh-keys/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SshKeysModel.getSSHKeyParams,
    headers: SshKeysModel.getSSHKeyHeaders,
    response: { 200: 'SSHKeyResponse' },
    detail: {
      tags: ['SSH Keys'],
      summary: 'Get metadata for an SSH Key',
      description: 'Return the information for a single SSH Key',
      operationId: 'getSSHKey',
    },
  })
  .delete('/ssh-keys/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SshKeysModel.deleteSSHKeyParams,
    headers: SshKeysModel.deleteSSHKeyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['SSH Keys'],
      summary: 'Delete an SSH Key',
      description:
        'Delete the specified SSH key. This will not delete or deactivate the user tied to the key.',
      operationId: 'deleteSSHKey',
    },
  })
