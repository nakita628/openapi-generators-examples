import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApplicationPropertySchema,
  PipelineVariableSchema,
  PaginatedPipelineVariablesSchema,
  ErrorSchema,
  AccountSchema,
  GPGAccountKeySchema,
  PaginatedGpgUserKeysSchema,
  PaginatedSshUserKeysSchema,
  SshAccountKeySchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/:selected_user',
    describeRoute({
      tags: ['Users'],
      description:
        "Gets the public information associated with a user account.\n\nIf the user's profile is private, `location`, `website` and\n`created_on` elements are omitted.\n\nNote that the user object returned by this operation is changing significantly, due to privacy changes.\nSee the [announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-changes-gdpr/#changes-to-bitbucket-user-objects) for details.",
      summary: 'Get a user',
      responses: {
        '200': {
          description: 'The user object',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
        },
        '404': {
          description:
            'If no user exists for the specified UUID, or if the specified account is a team account, not a personal account.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/gpg-keys',
    describeRoute({
      tags: ['GPG'],
      description:
        "Returns a paginated list of the user's GPG public keys.\nThe `key` and `subkeys` fields can also be requested from the endpoint.\nSee [Partial Responses](/cloud/bitbucket/rest/intro/#partial-response) for more details.",
      summary: 'List GPG keys',
      responses: {
        '200': {
          description: 'A list of the GPG keys associated with the account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedGpgUserKeysSchema)),
              examples: {
                response: {
                  value: {
                    page: 1,
                    pagelen: 10,
                    size: 1,
                    values: [
                      {
                        added_on: '2024-09-24T12:09:33.154081+00:00',
                        created_on: '2018-03-20T13:09:04.207005+00:00',
                        expires_on: null,
                        fingerprint: 'h4m26ppxrol7blr7spbc7lhyymokdbnkxd06kzrt',
                        key_id: 'ymokdbnkxd06kzrt',
                        last_used: '2024-09-25T15:18:05.196003+00:00',
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/users/{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}/gpg-keys/H4M26PPXROL7BLR7SPBC7LHYYMOKDBNKXD06KZRT',
                          },
                        },
                        name: "Alice's OpenPGP key",
                        owner: {
                          display_name: 'Mark Adams',
                          links: {
                            avatar: {
                              href: 'https://bitbucket.org/account/markadams-atl/avatar/32/',
                            },
                            html: { href: 'https://bitbucket.org/markadams-atl/' },
                            self: {
                              href: 'https://api.bitbucket.org/2.0/users/{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}',
                            },
                          },
                          type: 'user',
                          username: 'markadams-atl',
                          nickname: 'markadams-atl',
                          uuid: '{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}',
                        },
                        parent_fingerprint: null,
                        type: 'gpg_key',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: "If the specified user's keys are not accessible to the current user",
        },
        '404': {
          description: 'If the specified user does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/gpg-keys',
    describeRoute({
      tags: ['GPG'],
      description:
        'Adds a new GPG public key to the specified user account and returns the resulting key.\n\nExample:\n\n```\n$ curl -X POST -H "Content-Type: application/json" -d\n\'{"key": "<insert GPG Key>"}\'\nhttps://api.bitbucket.org/2.0/users/{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}/gpg-keys\n```',
      summary: 'Add a new GPG key',
      responses: {
        '201': {
          description: 'The newly created GPG key.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GPGAccountKeySchema)),
              examples: {
                response: {
                  value: {
                    added_on: '2024-09-24T12:09:33.154081+00:00',
                    created_on: '2018-03-20T13:09:04.207005+00:00',
                    expires_on: null,
                    fingerprint: 'h4m26ppxrol7blr7spbc7lhyymokdbnkxd06kzrt',
                    key_id: 'ymokdbnkxd06kzrt',
                    last_used: '2024-09-25T15:18:05.196003+00:00',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/users/{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}/gpg-keys/H4M26PPXROL7BLR7SPBC7LHYYMOKDBNKXD06KZRT',
                      },
                    },
                    name: "Alice's OpenPGP key",
                    owner: {
                      display_name: 'Mark Adams',
                      links: {
                        avatar: { href: 'https://bitbucket.org/account/markadams-atl/avatar/32/' },
                        html: { href: 'https://bitbucket.org/markadams-atl/' },
                        self: {
                          href: 'https://api.bitbucket.org/2.0/users/{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}',
                        },
                      },
                      type: 'user',
                      username: 'markadams-atl',
                      nickname: 'markadams-atl',
                      uuid: '{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}',
                    },
                    parent_fingerprint: null,
                    type: 'gpg_key',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'If the submitted key or related value is invalid',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'If the current user does not have permission to add a key for the specified user',
        },
        '404': {
          description: 'If the specified user does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GPGAccountKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/gpg-keys/:fingerprint',
    describeRoute({
      tags: ['GPG'],
      description:
        'Returns a specific GPG public key belonging to a user.\nThe `key` and `subkeys` fields can also be requested from the endpoint.\nSee [Partial Responses](/cloud/bitbucket/rest/intro/#partial-response) for more details.',
      summary: 'Get a GPG key',
      responses: {
        '200': {
          description: 'The specific GPG key matching the user and fingerprint.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GPGAccountKeySchema)),
              examples: {
                response: {
                  value: {
                    added_on: '2024-09-24T12:09:33.154081+00:00',
                    created_on: '2018-03-20T13:09:04.207005+00:00',
                    expires_on: null,
                    fingerprint: 'h4m26ppxrol7blr7spbc7lhyymokdbnkxd06kzrt',
                    key_id: 'ymokdbnkxd06kzrt',
                    last_used: '2024-09-25T15:18:05.196003+00:00',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/users/{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}/gpg-keys/H4M26PPXROL7BLR7SPBC7LHYYMOKDBNKXD06KZRT',
                      },
                    },
                    name: "Alice's OpenPGP key",
                    owner: {
                      display_name: 'Mark Adams',
                      links: {
                        avatar: { href: 'https://bitbucket.org/account/markadams-atl/avatar/32/' },
                        html: { href: 'https://bitbucket.org/markadams-atl/' },
                        self: {
                          href: 'https://api.bitbucket.org/2.0/users/{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}',
                        },
                      },
                      type: 'user',
                      username: 'markadams-atl',
                      nickname: 'markadams-atl',
                      uuid: '{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}',
                    },
                    parent_fingerprint: null,
                    type: 'gpg_key',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: "If the specified user's keys are not accessible to the current user",
        },
        '404': {
          description: 'If the specified user does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fingerprint: Schema.String, selected_user: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/gpg-keys/:fingerprint',
    describeRoute({
      tags: ['GPG'],
      description: "Deletes a specific GPG public key from a user's account.",
      summary: 'Delete a GPG key',
      responses: {
        '204': { description: 'The key has been deleted' },
        '400': {
          description: 'If the submitted key or related value is invalid',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'If the current user does not have permission to delete a key for the specified user, or the submitted key is a subkey',
        },
        '404': {
          description: 'If the specified key does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fingerprint: Schema.String, selected_user: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables',
    describeRoute({
      tags: ['Pipelines'],
      deprecated: true,
      summary: 'List variables for a user',
      description:
        'Find user level variables.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'getPipelineVariablesForUser',
      responses: {
        '200': {
          description: 'The found user level variables.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPipelineVariablesSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/pipelines_config/variables',
    describeRoute({
      tags: ['Pipelines'],
      deprecated: true,
      summary: 'Create a variable for a user',
      description:
        'Create a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'createPipelineVariableForUser',
      responses: {
        '201': {
          description: 'The created variable.',
          headers: {
            Location: {
              description: 'The URL of the newly created pipeline variable.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
        },
        '404': {
          description: 'The account does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description: 'A variable with the provided key already exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    describeRoute({
      tags: ['Pipelines'],
      deprecated: true,
      summary: 'Get a variable for a user',
      description:
        'Retrieve a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'getPipelineVariableForUser',
      responses: {
        '200': {
          description: 'The variable.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
        },
        '404': {
          description: 'The account or variable with the given UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, variable_uuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    describeRoute({
      tags: ['Pipelines'],
      deprecated: true,
      summary: 'Update a variable for a user',
      description:
        'Update a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'updatePipelineVariableForUser',
      responses: {
        '200': {
          description: 'The variable was updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
        },
        '404': {
          description: 'The account or the variable was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, variable_uuid: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    describeRoute({
      tags: ['Pipelines'],
      deprecated: true,
      summary: 'Delete a variable for a user',
      description:
        'Delete an account level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'deletePipelineVariableForUser',
      responses: {
        '204': { description: 'The variable was deleted' },
        '404': {
          description: 'The account or the variable with the provided UUID does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, variable_uuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/properties/:app_key/:property_name',
    describeRoute({
      deprecated: true,
      responses: {
        '200': {
          description: 'The value of the property.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationPropertySchema)),
            },
          },
        },
      },
      operationId: 'retrieveUserHostedPropertyValue',
      summary: 'Get a user application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nRetrieve an [application property](/cloud/bitbucket/application-properties/) value stored against a user.\n',
      tags: ['properties'],
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/properties/:app_key/:property_name',
    describeRoute({
      deprecated: true,
      responses: { '204': { description: 'An empty response.' } },
      operationId: 'updateUserHostedPropertyValue',
      summary: 'Update a user application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nUpdate an [application property](/cloud/bitbucket/application-properties/) value stored against a user.\n',
      tags: ['properties'],
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationPropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/properties/:app_key/:property_name',
    describeRoute({
      deprecated: true,
      responses: { '204': { description: 'An empty response.' } },
      operationId: 'deleteUserHostedPropertyValue',
      summary: 'Delete a user application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nDelete an [application property](/cloud/bitbucket/application-properties/) value stored against a user.\n',
      tags: ['properties'],
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys',
    describeRoute({
      tags: ['SSH'],
      description: "Returns a paginated list of the user's SSH public keys.",
      summary: 'List SSH keys',
      responses: {
        '200': {
          description: 'A list of the SSH keys associated with the account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedSshUserKeysSchema)),
              examples: {
                response: {
                  value: {
                    page: 1,
                    pagelen: 10,
                    size: 1,
                    values: [
                      {
                        comment: 'user@myhost',
                        created_on: '2018-03-14T13:17:05.196003+00:00',
                        expires_on: null,
                        fingerprint: 'w9tZSiFoZ8oXwS4ZSWrJopGxwvnPIewA6Mo4owAHPrI',
                        key: 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY',
                        label: '',
                        last_used: '2018-03-20T13:18:05.196003+00:00',
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/b15b6026-9c02-4626-b4ad-b905f99f763a',
                          },
                        },
                        owner: {
                          display_name: 'Mark Adams',
                          links: {
                            avatar: {
                              href: 'https://bitbucket.org/account/markadams-atl/avatar/32/',
                            },
                            html: { href: 'https://bitbucket.org/markadams-atl/' },
                            self: {
                              href: 'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}',
                            },
                          },
                          type: 'user',
                          username: 'markadams-atl',
                          nickname: 'markadams-atl',
                          uuid: '{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}',
                        },
                        type: 'ssh_key',
                        uuid: '{b15b6026-9c02-4626-b4ad-b905f99f763a}',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: "If the specified user's keys are not accessible to the current user",
        },
        '404': {
          description: 'If the specified user does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/ssh-keys',
    describeRoute({
      tags: ['SSH'],
      description:
        'Adds a new SSH public key to the specified user account and returns the resulting key.\n\nExample:\n\n```\n$ curl -X POST -H "Content-Type: application/json" -d \'{"key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY user@myhost"}\' https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys\n```',
      summary: 'Add a new SSH key',
      responses: {
        '201': {
          description: 'The newly created SSH key.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SshAccountKeySchema)),
              examples: {
                response: {
                  value: {
                    comment: 'user@myhost',
                    created_on: '2018-03-14T13:17:05.196003+00:00',
                    expires_on: null,
                    fingerprint: 'w9tZSiFoZ8oXwS4ZSWrJopGxwvnPIewA6Mo4owAHPrI',
                    key: 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY',
                    label: '',
                    last_used: '2018-03-20T13:18:05.196003+00:00',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/b15b6026-9c02-4626-b4ad-b905f99f763a',
                      },
                    },
                    owner: {
                      display_name: 'Mark Adams',
                      links: {
                        avatar: { href: 'https://bitbucket.org/account/markadams-atl/avatar/32/' },
                        html: { href: 'https://bitbucket.org/markadams-atl/' },
                        self: {
                          href: 'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}',
                        },
                      },
                      type: 'user',
                      username: 'markadams-atl',
                      nickname: 'markadams-atl',
                      uuid: '{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}',
                    },
                    type: 'ssh_key',
                    uuid: '{b15b6026-9c02-4626-b4ad-b905f99f763a}',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'If the submitted key or related value is invalid',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'If the current user does not have permission to add a key for the specified user',
        },
        '404': {
          description: 'If the specified user does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expires_on: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SshAccountKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys/:key_id',
    describeRoute({
      tags: ['SSH'],
      description: 'Returns a specific SSH public key belonging to a user.',
      summary: 'Get a SSH key',
      responses: {
        '200': {
          description: 'The specific SSH key matching the user and UUID',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SshAccountKeySchema)),
              examples: {
                response: {
                  value: {
                    comment: 'user@myhost',
                    created_on: '2018-03-14T13:17:05.196003+00:00',
                    expires_on: null,
                    fingerprint: 'w9tZSiFoZ8oXwS4ZSWrJopGxwvnPIewA6Mo4owAHPrI',
                    key: 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY',
                    label: '',
                    last_used: '2018-03-20T13:18:05.196003+00:00',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/b15b6026-9c02-4626-b4ad-b905f99f763a',
                      },
                    },
                    owner: {
                      display_name: 'Mark Adams',
                      links: {
                        avatar: { href: 'https://bitbucket.org/account/markadams-atl/avatar/32/' },
                        html: { href: 'https://bitbucket.org/markadams-atl/' },
                        self: {
                          href: 'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}',
                        },
                      },
                      type: 'user',
                      username: 'markadams-atl',
                      nickname: 'markadams-atl',
                      uuid: '{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}',
                    },
                    type: 'ssh_key',
                    uuid: '{b15b6026-9c02-4626-b4ad-b905f99f763a}',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'If the specified user or key is not accessible to the current user',
        },
        '404': {
          description: 'If the specified user or key does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key_id: Schema.String, selected_user: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/ssh-keys/:key_id',
    describeRoute({
      tags: ['SSH'],
      description:
        'Updates a specific SSH public key on a user\'s account\n\nNote: Only the \'comment\' field can be updated using this API. To modify the key or comment values, you must delete and add the key again.\n\nExample:\n\n```\n$ curl -X PUT -H "Content-Type: application/json" -d \'{"label": "Work key"}\' https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/{b15b6026-9c02-4626-b4ad-b905f99f763a}\n```',
      summary: 'Update a SSH key',
      responses: {
        '200': {
          description: 'The newly updated SSH key.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SshAccountKeySchema)),
              examples: {
                response: {
                  value: {
                    comment: '',
                    created_on: '2018-03-14T13:17:05.196003+00:00',
                    expires_on: null,
                    fingerprint: 'w9tZSiFoZ8oXwS4ZSWrJopGxwvnPIewA6Mo4owAHPrI',
                    key: 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY',
                    label: 'Work key',
                    last_used: '2018-03-20T13:18:05.196003+00:00',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/b15b6026-9c02-4626-b4ad-b905f99f763a',
                      },
                    },
                    owner: {
                      display_name: 'Mark Adams',
                      links: {
                        avatar: { href: 'https://bitbucket.org/account/markadams-atl/avatar/32/' },
                        html: { href: 'https://bitbucket.org/markadams-atl/' },
                        self: {
                          href: 'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}',
                        },
                      },
                      type: 'user',
                      username: 'markadams-atl',
                      nickname: 'markadams-atl',
                      uuid: '{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}',
                    },
                    type: 'ssh_key',
                    uuid: '{b15b6026-9c02-4626-b4ad-b905f99f763a}',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'If the submitted key or related value is invalid',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'If the current user does not have permission to add a key for the specified user',
        },
        '404': {
          description: 'If the specified user does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key_id: Schema.String, selected_user: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SshAccountKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/ssh-keys/:key_id',
    describeRoute({
      tags: ['SSH'],
      description: "Deletes a specific SSH public key from a user's account.",
      summary: 'Delete a SSH key',
      responses: {
        '204': { description: 'The key has been deleted' },
        '400': {
          description: 'If the submitted key or related value is invalid',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'If the current user does not have permission to add a key for the specified user',
        },
        '404': {
          description: 'If the specified user does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key_id: Schema.String, selected_user: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
