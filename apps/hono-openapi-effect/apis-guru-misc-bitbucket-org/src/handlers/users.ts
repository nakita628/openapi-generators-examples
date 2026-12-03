import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountSchema,
  ApplicationPropertySchema,
  ErrorSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedSshUserKeysSchema,
  PipelineVariableSchema,
  SearchResultPageSchema,
  SshAccountKeySchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/:selected_user',
    describeRoute({
      description:
        "Gets the public information associated with a user account.\n\nIf the user's profile is private, `location`, `website` and\n`created_on` elements are omitted.\n\nNote that the user object returned by this operation is changing significantly, due to privacy changes.\nSee the [announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-changes-gdpr/#changes-to-bitbucket-user-objects) for details.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
          description: 'The user object',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'If no user exists for the specified UUID, or if the specified account is a team account, not a personal account.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'Get a user',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables/',
    describeRoute({
      deprecated: true,
      description:
        'Find user level variables.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'getPipelineVariablesForUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPipelineVariablesSchema)),
            },
          },
          description: 'The found user level variables.',
        },
      },
      summary: 'List variables for a user',
      tags: ['Pipelines'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/pipelines_config/variables/',
    describeRoute({
      deprecated: true,
      description:
        'Create a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'createPipelineVariableForUser',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
          description: 'The created variable.',
          headers: {
            Location: {
              description: 'The URL of the newly created pipeline variable.',
              schema: { type: 'string' },
            },
          },
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The account does not exist.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'A variable with the provided key already exists.',
        },
      },
      summary: 'Create a variable for a user',
      tags: ['Pipelines'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    describeRoute({
      deprecated: true,
      description:
        'Retrieve a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'getPipelineVariableForUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
          description: 'The variable.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The account or variable with the given UUID was not found.',
        },
      },
      summary: 'Get a variable for a user',
      tags: ['Pipelines'],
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
      deprecated: true,
      description:
        'Update a user level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'updatePipelineVariableForUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
          description: 'The variable was updated.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The account or the variable was not found.',
        },
      },
      summary: 'Update a variable for a user',
      tags: ['Pipelines'],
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
      deprecated: true,
      description:
        'Delete an account level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'deletePipelineVariableForUser',
      responses: {
        '204': { description: 'The variable was deleted' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The account or the variable with the provided UUID does not exist.',
        },
      },
      summary: 'Delete a variable for a user',
      tags: ['Pipelines'],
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
      description:
        'Retrieve an [application property](/cloud/bitbucket/application-properties/) value stored against a user.',
      operationId: 'retrieveUserHostedPropertyValue',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationPropertySchema)),
            },
          },
          description: 'The value of the property.',
        },
      },
      summary: 'Get a user application property',
      tags: ['properties'],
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
      description:
        'Update an [application property](/cloud/bitbucket/application-properties/) value stored against a user.',
      operationId: 'updateUserHostedPropertyValue',
      responses: { '204': { description: 'An empty response.' } },
      summary: 'Update a user application property',
      tags: ['properties'],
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
      description:
        'Delete an [application property](/cloud/bitbucket/application-properties/) value stored against a user.',
      operationId: 'deleteUserHostedPropertyValue',
      responses: { '204': { description: 'An empty response.' } },
      summary: 'Delete a user application property',
      tags: ['properties'],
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
    '/users/:selected_user/search/code',
    describeRoute({
      description:
        'Search for code in the repositories of the specified user.\n\nSearching across all repositories:\n\n```\ncurl \'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/search/code?search_query=foo\'\n{\n  "size": 1,\n  "page": 1,\n  "pagelen": 10,\n  "query_substituted": false,\n  "values": [\n    {\n      "type": "code_search_result",\n      "content_match_count": 2,\n      "content_matches": [\n        {\n          "lines": [\n            {\n              "line": 2,\n              "segments": []\n            },\n            {\n              "line": 3,\n              "segments": [\n                {\n                  "text": "def "\n                },\n                {\n                  "text": "foo",\n                  "match": true\n                },\n                {\n                  "text": "():"\n                }\n              ]\n            },\n            {\n              "line": 4,\n              "segments": [\n                {\n                  "text": "    print(\\"snek\\")"\n                }\n              ]\n            },\n            {\n              "line": 5,\n              "segments": []\n            }\n          ]\n        }\n      ],\n      "path_matches": [\n        {\n          "text": "src/"\n        },\n        {\n          "text": "foo",\n          "match": true\n        },\n        {\n          "text": ".py"\n        }\n      ],\n      "file": {\n        "path": "src/foo.py",\n        "type": "commit_file",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/src/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b/src/foo.py"\n          }\n        }\n      }\n    }\n  ]\n}\n```\n\nNote that searches can match in the file\'s text (`content_matches`),\nthe path (`path_matches`), or both as in the example above.\n\nYou can use the same syntax for the search query as in the UI, e.g.\nto only search within a specific repository:\n\n```\ncurl \'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/search/code?search_query=foo+repo:demo\'\n# results from the "demo" repository\n```\n\nSimilar to other APIs, you can request more fields using a\n`fields` query parameter. E.g. to get some more information about\nthe repository of matched files (the `%2B` is a URL-encoded `+`):\n\n```\ncurl \'https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/search/code\'\\\n     \'?search_query=foo&fields=%2Bvalues.file.commit.repository\'\n{\n  "size": 1,\n  "page": 1,\n  "pagelen": 10,\n  "query_substituted": false,\n  "values": [\n    {\n      "type": "code_search_result",\n      "content_match_count": 1,\n      "content_matches": [...],\n      "path_matches": [...],\n      "file": {\n        "commit": {\n          "type": "commit",\n          "hash": "ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b",\n          "links": {\n            "self": {\n              "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/commit/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b"\n            },\n            "html": {\n              "href": "https://bitbucket.org/my-workspace/demo/commits/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b"\n            }\n          },\n          "repository": {\n            "name": "demo",\n            "type": "repository",\n            "full_name": "my-workspace/demo",\n            "links": {\n              "self": {\n                "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo"\n              },\n              "html": {\n                "href": "https://bitbucket.org/my-workspace/demo"\n              },\n              "avatar": {\n                "href": "https://bytebucket.org/ravatar/%7B850e1749-781a-4115-9316-df39d0600e7a%7D?ts=default"\n              }\n            },\n            "uuid": "{850e1749-781a-4115-9316-df39d0600e7a}"\n          }\n        },\n        "type": "commit_file",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/src/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b/src/foo.py"\n          }\n        },\n        "path": "src/foo.py"\n      }\n    }\n  ]\n}\n```\n\nTry `fields=%2Bvalues.*.*.*.*` to get an idea what\'s possible.\n',
      operationId: 'searchAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResultPageSchema)),
            },
          },
          description: 'Successful search',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            "If the search request was invalid due to one of the\nfollowing reasons:\n\n* the specified type of target account doesn''t match the actual\naccount type;\n\n* malformed pagination properties;\n\n* missing or malformed search query, in the latter case an error\nkey will be returned in `error.data.key` property.\n",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Search is not enabled for the requested user, navigate to [https://bitbucket.org/search](https://bitbucket.org/search) to turn it on',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Too many requests, try again later',
        },
      },
      summary: "Search for code in a user's repositories",
      tags: ['Search'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search_query: Schema.String,
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pagelen: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys',
    describeRoute({
      description:
        'Returns a paginated list of the user\'s SSH public keys.\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys\n{\n    "page": 1,\n    "pagelen": 10,\n    "size": 1,\n    "values": [\n        {\n            "comment": "user@myhost",\n            "created_on": "2018-03-14T13:17:05.196003+00:00",\n            "key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY",\n            "label": "",\n            "last_used": "2018-03-20T13:18:05.196003+00:00",\n            "links": {\n                "self": {\n                    "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/b15b6026-9c02-4626-b4ad-b905f99f763a"\n                }\n            },\n            "owner": {\n                "display_name": "Mark Adams",\n                "links": {\n                    "avatar": {\n                        "href": "https://bitbucket.org/account/markadams-atl/avatar/32/"\n                    },\n                    "html": {\n                        "href": "https://bitbucket.org/markadams-atl/"\n                    },\n                    "self": {\n                        "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}"\n                    }\n                },\n                "type": "user",\n                "username": "markadams-atl",\n                "nickname": "markadams-atl",\n                "uuid": "{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}"\n            },\n            "type": "ssh_key",\n            "uuid": "{b15b6026-9c02-4626-b4ad-b905f99f763a}"\n        }\n    ]\n}\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedSshUserKeysSchema)),
            },
          },
          description: 'A list of the SSH keys associated with the account.',
        },
        '403': {
          description: "If the specified user's keys are not accessible to the current user",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified user does not exist',
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
      summary: 'List SSH keys',
      tags: ['Ssh'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/ssh-keys',
    describeRoute({
      description:
        'Adds a new SSH public key to the specified user account and returns the resulting key.\n\nExample:\n```\n$ curl -X POST -H "Content-Type: application/json" -d \'{"key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY user@myhost"}\' https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys\n\n{\n    "comment": "user@myhost",\n    "created_on": "2018-03-14T13:17:05.196003+00:00",\n    "key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY",\n    "label": "",\n    "last_used": "2018-03-20T13:18:05.196003+00:00",\n    "links": {\n        "self": {\n            "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/b15b6026-9c02-4626-b4ad-b905f99f763a"\n        }\n    },\n    "owner": {\n        "display_name": "Mark Adams",\n        "links": {\n            "avatar": {\n                "href": "https://bitbucket.org/account/markadams-atl/avatar/32/"\n            },\n            "html": {\n                "href": "https://bitbucket.org/markadams-atl/"\n            },\n            "self": {\n                "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}"\n            }\n        },\n        "type": "user",\n        "username": "markadams-atl",\n        "nickname": "markadams-atl",\n        "uuid": "{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}"\n    },\n    "type": "ssh_key",\n    "uuid": "{b15b6026-9c02-4626-b4ad-b905f99f763a}"\n}\n```',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SshAccountKeySchema)),
            },
          },
          description: 'The newly created SSH key.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the submitted key or related value is invalid',
        },
        '403': {
          description:
            'If the current user does not have permission to add a key for the specified user',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified user does not exist',
        },
      },
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
      summary: 'Add a new SSH key',
      tags: ['Ssh'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SshAccountKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys/:key_id',
    describeRoute({
      description:
        'Returns a specific SSH public key belonging to a user.\n\nExample:\n```\n$ curl https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/{fbe4bbab-f6f7-4dde-956b-5c58323c54b3}\n\n{\n    "comment": "user@myhost",\n    "created_on": "2018-03-14T13:17:05.196003+00:00",\n    "key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY",\n    "label": "",\n    "last_used": "2018-03-20T13:18:05.196003+00:00",\n    "links": {\n        "self": {\n            "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/b15b6026-9c02-4626-b4ad-b905f99f763a"\n        }\n    },\n    "owner": {\n        "display_name": "Mark Adams",\n        "links": {\n            "avatar": {\n                "href": "https://bitbucket.org/account/markadams-atl/avatar/32/"\n            },\n            "html": {\n                "href": "https://bitbucket.org/markadams-atl/"\n            },\n            "self": {\n                "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}"\n            }\n        },\n        "type": "user",\n        "username": "markadams-atl",\n        "nickname": "markadams-atl",\n        "uuid": "{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}"\n    },\n    "type": "ssh_key",\n    "uuid": "{b15b6026-9c02-4626-b4ad-b905f99f763a}"\n}\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SshAccountKeySchema)),
            },
          },
          description: 'The specific SSH key matching the user and UUID',
        },
        '403': {
          description: 'If the specified user or key is not accessible to the current user',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified user or key does not exist',
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
      summary: 'Get a SSH key',
      tags: ['Ssh'],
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
      description:
        'Updates a specific SSH public key on a user\'s account\n\nNote: Only the \'comment\' field can be updated using this API. To modify the key or comment values, you must delete and add the key again.\n\nExample:\n```\n$ curl -X PUT -H "Content-Type: application/json" -d \'{"label": "Work key"}\' https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/{b15b6026-9c02-4626-b4ad-b905f99f763a}\n\n{\n    "comment": "",\n    "created_on": "2018-03-14T13:17:05.196003+00:00",\n    "key": "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKqP3Cr632C2dNhhgKVcon4ldUSAeKiku2yP9O9/bDtY",\n    "label": "Work key",\n    "last_used": "2018-03-20T13:18:05.196003+00:00",\n    "links": {\n        "self": {\n            "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/b15b6026-9c02-4626-b4ad-b905f99f763a"\n        }\n    },\n    "owner": {\n        "display_name": "Mark Adams",\n        "links": {\n            "avatar": {\n                "href": "https://bitbucket.org/account/markadams-atl/avatar/32/"\n            },\n            "html": {\n                "href": "https://bitbucket.org/markadams-atl/"\n            },\n            "self": {\n                "href": "https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}"\n            }\n        },\n        "type": "user",\n        "username": "markadams-atl",\n        "nickname": "markadams-atl",\n        "uuid": "{d7dd0e2d-3994-4a50-a9ee-d260b6cefdab}"\n    },\n    "type": "ssh_key",\n    "uuid": "{b15b6026-9c02-4626-b4ad-b905f99f763a}"\n}\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SshAccountKeySchema)),
            },
          },
          description: 'The newly updated SSH key.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the submitted key or related value is invalid',
        },
        '403': {
          description:
            'If the current user does not have permission to add a key for the specified user',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified user does not exist',
        },
      },
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
      summary: 'Update a SSH key',
      tags: ['Ssh'],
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
      description:
        "Deletes a specific SSH public key from a user's account\n\nExample:\n```\n$ curl -X DELETE https://api.bitbucket.org/2.0/users/{ed08f5e1-605b-4f4a-aee4-6c97628a673e}/ssh-keys/{b15b6026-9c02-4626-b4ad-b905f99f763a}\n```",
      responses: {
        '204': { description: 'The key has been deleted' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the submitted key or related value is invalid',
        },
        '403': {
          description:
            'If the current user does not have permission to add a key for the specified user',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified user does not exist',
        },
      },
      security: [{ oauth2: ['account:write'] }, { basic: [] }, { api_key: [] }],
      summary: 'Delete a SSH key',
      tags: ['Ssh'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key_id: Schema.String, selected_user: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
