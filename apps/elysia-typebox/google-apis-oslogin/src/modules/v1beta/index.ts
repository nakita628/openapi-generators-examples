import { Elysia } from 'elysia'
import {
  EmptySchema,
  LoginProfileSchema,
  PosixAccountSchema,
  SecurityKeySchema,
  SshPublicKeySchema,
  UniversalTwoFactorSchema,
  WebAuthnSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    Empty: EmptySchema,
    LoginProfile: LoginProfileSchema,
    PosixAccount: PosixAccountSchema,
    SecurityKey: SecurityKeySchema,
    SshPublicKey: SshPublicKeySchema,
    UniversalTwoFactor: UniversalTwoFactorSchema,
    WebAuthn: WebAuthnSchema,
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osloginUsersSshPublicKeysGetParams,
    query: V1betaModel.osloginUsersSshPublicKeysGetQuery,
    response: { 200: 'SshPublicKey' },
    detail: {
      tags: ['users'],
      description: 'Retrieves an SSH public key.',
      operationId: 'oslogin.users.sshPublicKeys.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .delete('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osloginUsersSshPublicKeysDeleteParams,
    query: V1betaModel.osloginUsersSshPublicKeysDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['users'],
      description: 'Deletes an SSH public key.',
      operationId: 'oslogin.users.sshPublicKeys.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/v1beta/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osloginUsersSshPublicKeysPatchParams,
    query: V1betaModel.osloginUsersSshPublicKeysPatchQuery,
    body: 'SshPublicKey',
    response: { 200: 'SshPublicKey' },
    detail: {
      tags: ['users'],
      description:
        'Updates an SSH public key and returns the profile information. This method supports patch semantics.',
      operationId: 'oslogin.users.sshPublicKeys.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/loginProfile', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osloginUsersGetLoginProfileParams,
    query: V1betaModel.osloginUsersGetLoginProfileQuery,
    response: { 200: 'LoginProfile' },
    detail: {
      tags: ['users'],
      description:
        'Retrieves the profile information used for logging in to a virtual machine on Google Compute Engine.',
      operationId: 'oslogin.users.getLoginProfile',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/sshPublicKeys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osloginUsersSshPublicKeysCreateParams,
    query: V1betaModel.osloginUsersSshPublicKeysCreateQuery,
    body: 'SshPublicKey',
    response: { 200: 'SshPublicKey' },
    detail: {
      tags: ['users'],
      description: 'Create an SSH public key',
      operationId: 'oslogin.users.sshPublicKeys.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
