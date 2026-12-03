import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  RegistryCredentialSchema,
  RegistryCredentialRegistrySchema,
} from '../../components/schemas'
import { RegistrycredentialsModel } from './model'

export const registrycredentials = new Elysia()
  .model({
    Error: ErrorSchema,
    RegistryCredential: RegistryCredentialSchema,
    RegistryCredentialRegistry: RegistryCredentialRegistrySchema,
  })
  .get('/registrycredentials', ({ query }) => { throw new Error('Not implemented') }, {
    query: RegistrycredentialsModel.listRegistryCredentialsQuery,
    response: {
      200: RegistrycredentialsModel.listRegistryCredentialsResponse200,
      401: 'Error',
      406: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Registry Credentials'],
      summary: 'List registry credentials',
      description:
        'List registry credentials matching the provided filters. If no filters are provided, returns all registry credentials you have permissions to view.\n',
      operationId: 'list-registry-credentials',
    },
  })
  .post('/registrycredentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: RegistrycredentialsModel.createRegistryCredentialBody,
    response: {
      200: 'RegistryCredential',
      400: 'Error',
      401: 'Error',
      402: 'Error',
      406: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Registry Credentials'],
      summary: 'Create registry credential',
      description: 'Create a new registry credential.',
      operationId: 'create-registry-credential',
    },
  })
  .get('/registrycredentials/:registryCredentialId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RegistrycredentialsModel.retrieveRegistryCredentialParams,
    response: {
      200: 'RegistryCredential',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Registry Credentials'],
      summary: 'Retrieve registry credential',
      description: 'Retrieve the registry credential with the provided ID.',
      operationId: 'retrieve-registry-credential',
    },
  })
  .delete('/registrycredentials/:registryCredentialId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RegistrycredentialsModel.deleteRegistryCredentialParams,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Registry Credentials'],
      summary: 'Delete registry credential',
      description: 'Delete the registry credential with the provided ID.',
      operationId: 'delete-registry-credential',
    },
  })
  .patch('/registrycredentials/:registryCredentialId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RegistrycredentialsModel.updateRegistryCredentialParams,
    body: RegistrycredentialsModel.updateRegistryCredentialBody,
    response: {
      200: 'RegistryCredential',
      400: 'Error',
      401: 'Error',
      402: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      409: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Registry Credentials'],
      summary: 'Update registry credential',
      description:
        'Update the registry credential with the provided ID. Services that use this credential must be redeployed to use updated values.',
      operationId: 'update-registry-credential',
    },
  })
