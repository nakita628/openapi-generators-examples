import { Elysia, t } from 'elysia'
import {
  AddUpdateEnvVarInputSchema,
  EnvGroupSchema,
  EnvGroupLinkSchema,
  EnvGroupMetaSchema,
  EnvGroupPATCHInputSchema,
  EnvGroupPOSTInputSchema,
  EnvVarSchema,
  EnvVarGenerateValueSchema,
  EnvVarValueSchema,
  ErrorSchema,
  SecretFileSchema,
  ServiceTypeShortSchema,
} from '../../components/schemas'
import { EnvGroupsModel } from './model'

export const envGroups = new Elysia()
  .model({
    AddUpdateEnvVarInput: AddUpdateEnvVarInputSchema,
    EnvGroup: EnvGroupSchema,
    EnvGroupLink: EnvGroupLinkSchema,
    EnvGroupMeta: EnvGroupMetaSchema,
    EnvGroupPATCHInput: EnvGroupPATCHInputSchema,
    EnvGroupPOSTInput: EnvGroupPOSTInputSchema,
    EnvVar: EnvVarSchema,
    EnvVarGenerateValue: EnvVarGenerateValueSchema,
    EnvVarValue: EnvVarValueSchema,
    Error: ErrorSchema,
    SecretFile: SecretFileSchema,
    ServiceTypeShort: ServiceTypeShortSchema,
  })
  .get('/env-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: EnvGroupsModel.listEnvGroupsQuery,
    response: {
      200: EnvGroupsModel.listEnvGroupsResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'List environment groups',
      description:
        'List environment groups matching the provided filters. If no filters are provided, all environment groups are returned.\n',
      operationId: 'list-env-groups',
    },
  })
  .post('/env-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnvGroupPOSTInput',
    response: {
      201: 'EnvGroup',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'Create environment group',
      description: 'Create a new environment group.\n',
      operationId: 'create-env-group',
    },
  })
  .get('/env-groups/:envGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvGroupsModel.retrieveEnvGroupParams,
    response: {
      200: 'EnvGroup',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'Retrieve environment group',
      description: 'Retrieve an environment group by ID.\n',
      operationId: 'retrieve-env-group',
    },
  })
  .delete('/env-groups/:envGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvGroupsModel.deleteEnvGroupParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'Delete environment group',
      description:
        'Delete the environment group with the provided ID, including all environment variables and secret files it contains.',
      operationId: 'delete-env-group',
    },
  })
  .patch('/env-groups/:envGroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EnvGroupsModel.updateEnvGroupParams,
    body: 'EnvGroupPATCHInput',
    response: {
      200: 'EnvGroup',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'Update environment group',
      description: 'Update the attributes of an environment group.',
      operationId: 'update-env-group',
    },
  })
  .post('/env-groups/:envGroupId/services/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvGroupsModel.linkServiceToEnvGroupParams,
    response: {
      200: 'EnvGroup',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'Link service',
      description:
        'Link a particular service to a particular environment group.\n\nThe linked service will have access to the environment variables and secret files in the group.\n',
      operationId: 'link-service-to-env-group',
    },
  })
  .delete('/env-groups/:envGroupId/services/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvGroupsModel.unlinkServiceFromEnvGroupParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'Unlink service',
      description:
        'Unlink a particular service from a particular environment group.\n\nThe service will lose access to the environment variables and secret files in the group.\n',
      operationId: 'unlink-service-from-env-group',
    },
  })
  .get('/env-groups/:envGroupId/env-vars/:envVarKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvGroupsModel.retrieveEnvGroupEnvVarParams,
    response: {
      200: 'EnvVar',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable in a particular environment group.\n',
      operationId: 'retrieve-env-group-env-var',
    },
  })
  .put('/env-groups/:envGroupId/env-vars/:envVarKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EnvGroupsModel.updateEnvGroupEnvVarParams,
    body: 'AddUpdateEnvVarInput',
    response: {
      200: 'EnvGroup',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'Add or update environment variable',
      description:
        'Add or update a particular environment variable in a particular environment group.\n',
      operationId: 'update-env-group-env-var',
    },
  })
  .delete('/env-groups/:envGroupId/env-vars/:envVarKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvGroupsModel.deleteEnvGroupEnvVarParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'Remove environment variable',
      description:
        'Remove a particular environment variable from a particular environment group.\n',
      operationId: 'delete-env-group-env-var',
    },
  })
  .get('/env-groups/:envGroupId/secret-files/:envVarKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvGroupsModel.retrieveEnvGroupSecretFileParams,
    response: {
      200: 'SecretFile',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'Retrieve secret file',
      description: 'Retrieve a particular secret file in a particular environment group.\n',
      operationId: 'retrieve-env-group-secret-file',
    },
  })
  .put('/env-groups/:envGroupId/secret-files/:envVarKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EnvGroupsModel.updateEnvGroupSecretFileParams,
    body: EnvGroupsModel.updateEnvGroupSecretFileBody,
    response: {
      200: 'EnvGroup',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'Add or update secret file',
      description: 'Add or update a particular secret file in an particular environment group.\n',
      operationId: 'update-env-group-secret-file',
    },
  })
  .delete('/env-groups/:envGroupId/secret-files/:envVarKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvGroupsModel.deleteEnvGroupSecretFileParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Environment Groups'],
      summary: 'Remove secret file',
      description: 'Remove a particular secret file from a particular environment group.\n',
      operationId: 'delete-env-group-secret-file',
    },
  })
