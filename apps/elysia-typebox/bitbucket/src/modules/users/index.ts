import { Elysia, t } from 'elysia'
import {
  GPGAccountKeySchema,
  AccountSchema,
  AccountLinksSchema,
  ApplicationPropertySchema,
  ErrorSchema,
  LinkSchema,
  ObjectSchema,
  PaginatedGpgUserKeysSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedSshUserKeysSchema,
  PipelineVariableSchema,
  SshAccountKeySchema,
  SshKeySchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    GPGAccountKey: GPGAccountKeySchema,
    Account: AccountSchema,
    AccountLinks: AccountLinksSchema,
    ApplicationProperty: ApplicationPropertySchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Object: ObjectSchema,
    PaginatedGpgUserKeys: PaginatedGpgUserKeysSchema,
    PaginatedPipelineVariables: PaginatedPipelineVariablesSchema,
    PaginatedSshUserKeys: PaginatedSshUserKeysSchema,
    PipelineVariable: PipelineVariableSchema,
    SshAccountKey: SshAccountKeySchema,
    SshKey: SshKeySchema,
  })
  .get('/users/:selected_user', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersBySelected_userParams,
    response: { 200: 'Account', 404: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Get a user',
      description:
        "Gets the public information associated with a user account.\n\nIf the user's profile is private, `location`, `website` and\n`created_on` elements are omitted.\n\nNote that the user object returned by this operation is changing significantly, due to privacy changes.\nSee the [announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-changes-gdpr/#changes-to-bitbucket-user-objects) for details.",
      operationId: 'getUsersBySelected_user',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/users/:selected_user/gpg-keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersBySelected_userGpgKeysParams,
    response: { 200: 'PaginatedGpgUserKeys', 403: t.Void(), 404: 'Error' },
    detail: {
      tags: ['GPG'],
      summary: 'List GPG keys',
      description:
        "Returns a paginated list of the user's GPG public keys.\nThe `key` and `subkeys` fields can also be requested from the endpoint.\nSee [Partial Responses](/cloud/bitbucket/rest/intro/#partial-response) for more details.",
      operationId: 'getUsersBySelected_userGpgKeys',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .post('/users/:selected_user/gpg-keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersBySelected_userGpgKeysParams,
    body: 'GPGAccountKey',
    response: { 201: 'GPGAccountKey', 400: 'Error', 403: t.Void(), 404: 'Error' },
    detail: {
      tags: ['GPG'],
      summary: 'Add a new GPG key',
      description:
        'Adds a new GPG public key to the specified user account and returns the resulting key.\n\nExample:\n\n```\n$ curl -X POST -H "Content-Type: application/json" -d\n\'{"key": "<insert GPG Key>"}\'\nhttps://api.bitbucket.org/2.0/users/{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}/gpg-keys\n```',
      operationId: 'postUsersBySelected_userGpgKeys',
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/users/:selected_user/gpg-keys/:fingerprint', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersBySelected_userGpgKeysByFingerprintParams,
    response: { 200: 'GPGAccountKey', 403: t.Void(), 404: 'Error' },
    detail: {
      tags: ['GPG'],
      summary: 'Get a GPG key',
      description:
        'Returns a specific GPG public key belonging to a user.\nThe `key` and `subkeys` fields can also be requested from the endpoint.\nSee [Partial Responses](/cloud/bitbucket/rest/intro/#partial-response) for more details.',
      operationId: 'getUsersBySelected_userGpgKeysByFingerprint',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .delete('/users/:selected_user/gpg-keys/:fingerprint', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersBySelected_userGpgKeysByFingerprintParams,
    response: { 204: t.Void(), 400: 'Error', 403: t.Void(), 404: 'Error' },
    detail: {
      tags: ['GPG'],
      summary: 'Delete a GPG key',
      description: "Deletes a specific GPG public key from a user's account.",
      operationId: 'deleteUsersBySelected_userGpgKeysByFingerprint',
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/users/:selected_user/pipelines_config/variables', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getPipelineVariablesForUserParams,
    response: { 200: 'PaginatedPipelineVariables' },
    detail: {
      tags: ['Pipelines'],
      summary: 'List variables for a user',
      description:
        'Find user level variables.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'getPipelineVariablesForUser',
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .post('/users/:selected_user/pipelines_config/variables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.createPipelineVariableForUserParams,
    body: 'PipelineVariable',
    response: { 201: 'PipelineVariable', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Create a variable for a user',
      description:
        'Create a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'createPipelineVariableForUser',
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/users/:selected_user/pipelines_config/variables/:variable_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getPipelineVariableForUserParams,
    response: { 200: 'PipelineVariable', 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Get a variable for a user',
      description:
        'Retrieve a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'getPipelineVariableForUser',
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .put(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.updatePipelineVariableForUserParams,
      body: 'PipelineVariable',
      response: { 200: 'PipelineVariable', 404: 'Error' },
      detail: {
        tags: ['Pipelines'],
        summary: 'Update a variable for a user',
        description:
          'Update a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
        operationId: 'updatePipelineVariableForUser',
        security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .delete('/users/:selected_user/pipelines_config/variables/:variable_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deletePipelineVariableForUserParams,
    response: { 204: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Delete a variable for a user',
      description:
        'Delete an account level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'deletePipelineVariableForUser',
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/users/:selected_user/properties/:app_key/:property_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.retrieveUserHostedPropertyValueParams,
    response: { 200: 'ApplicationProperty' },
    detail: {
      tags: ['properties'],
      summary: 'Get a user application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nRetrieve an [application property](/cloud/bitbucket/application-properties/) value stored against a user.\n',
      operationId: 'retrieveUserHostedPropertyValue',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .put('/users/:selected_user/properties/:app_key/:property_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateUserHostedPropertyValueParams,
    body: 'ApplicationProperty',
    response: { 204: t.Void() },
    detail: {
      tags: ['properties'],
      summary: 'Update a user application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nUpdate an [application property](/cloud/bitbucket/application-properties/) value stored against a user.\n',
      operationId: 'updateUserHostedPropertyValue',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .delete('/users/:selected_user/properties/:app_key/:property_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUserHostedPropertyValueParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['properties'],
      summary: 'Delete a user application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nDelete an [application property](/cloud/bitbucket/application-properties/) value stored against a user.\n',
      operationId: 'deleteUserHostedPropertyValue',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/users/:selected_user/ssh-keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersBySelected_userSshKeysParams,
    response: { 200: 'PaginatedSshUserKeys', 403: t.Void(), 404: 'Error' },
    detail: {
      tags: ['SSH'],
      summary: 'List SSH keys',
      description: "Returns a paginated list of the user's SSH public keys.",
      operationId: 'getUsersBySelected_userSshKeys',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .post('/users/:selected_user/ssh-keys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersBySelected_userSshKeysParams,
    query: UsersModel.postUsersBySelected_userSshKeysQuery,
    body: 'SshAccountKey',
    response: { 201: 'SshAccountKey', 400: 'Error', 403: t.Void(), 404: 'Error' },
    detail: {
      tags: ['SSH'],
      summary: 'Add a new SSH key',
      description:
        'Adds a new SSH public key to the specified user account and returns the resulting key.\n\nExample:\n\n```\n$ curl -X POST -H "Content-Type: application/json" -d \'{"key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY user@myhost"}\' https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys\n```',
      operationId: 'postUsersBySelected_userSshKeys',
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/users/:selected_user/ssh-keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersBySelected_userSshKeysByKey_idParams,
    response: { 200: 'SshAccountKey', 403: t.Void(), 404: 'Error' },
    detail: {
      tags: ['SSH'],
      summary: 'Get a SSH key',
      description: 'Returns a specific SSH public key belonging to a user.',
      operationId: 'getUsersBySelected_userSshKeysByKey_id',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .put('/users/:selected_user/ssh-keys/:key_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putUsersBySelected_userSshKeysByKey_idParams,
    body: 'SshAccountKey',
    response: { 200: 'SshAccountKey', 400: 'Error', 403: t.Void(), 404: 'Error' },
    detail: {
      tags: ['SSH'],
      summary: 'Update a SSH key',
      description:
        'Updates a specific SSH public key on a user\'s account\n\nNote: Only the \'comment\' field can be updated using this API. To modify the key or comment values, you must delete and add the key again.\n\nExample:\n\n```\n$ curl -X PUT -H "Content-Type: application/json" -d \'{"label": "Work key"}\' https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/{b15b6026-9c02-4626-b4ad-b905f99f763a}\n```',
      operationId: 'putUsersBySelected_userSshKeysByKey_id',
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .delete('/users/:selected_user/ssh-keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersBySelected_userSshKeysByKey_idParams,
    response: { 204: t.Void(), 400: 'Error', 403: t.Void(), 404: 'Error' },
    detail: {
      tags: ['SSH'],
      summary: 'Delete a SSH key',
      description: "Deletes a specific SSH public key from a user's account.",
      operationId: 'deleteUsersBySelected_userSshKeysByKey_id',
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
    },
  })
