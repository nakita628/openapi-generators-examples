import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountLinksSchema,
  AuthorSchema,
  BaseCommitSchema,
  BranchSchema,
  CommitSchema,
  CommitFileSchema,
  ErrorSchema,
  LinkSchema,
  ObjectSchema,
  PaginatedPipelineVariablesSchema,
  ParticipantSchema,
  PipelineVariableSchema,
  ProjectSchema,
  RefSchema,
  RepositorySchema,
  SearchCodeSearchResultSchema,
  SearchContentMatchSchema,
  SearchLineSchema,
  SearchResultPageSchema,
  SearchSegmentSchema,
  TeamSchema,
  TeamLinksSchema,
} from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({
    Account: AccountSchema,
    AccountLinks: AccountLinksSchema,
    Author: AuthorSchema,
    BaseCommit: BaseCommitSchema,
    Branch: BranchSchema,
    Commit: CommitSchema,
    CommitFile: CommitFileSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Object: ObjectSchema,
    PaginatedPipelineVariables: PaginatedPipelineVariablesSchema,
    Participant: ParticipantSchema,
    PipelineVariable: PipelineVariableSchema,
    Project: ProjectSchema,
    Ref: RefSchema,
    Repository: RepositorySchema,
    SearchCodeSearchResult: SearchCodeSearchResultSchema,
    SearchContentMatch: SearchContentMatchSchema,
    SearchLine: SearchLineSchema,
    SearchResultPage: SearchResultPageSchema,
    SearchSegment: SearchSegmentSchema,
    Team: TeamSchema,
    TeamLinks: TeamLinksSchema,
  })
  .get('/teams/:username/pipelines_config/variables', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getPipelineVariablesForTeamParams,
    response: { 200: 'PaginatedPipelineVariables' },
    detail: {
      tags: ['Pipelines'],
      summary: 'List variables for an account',
      description:
        'Find account level variables.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'getPipelineVariablesForTeam',
    },
  })
  .post('/teams/:username/pipelines_config/variables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.createPipelineVariableForTeamParams,
    body: 'PipelineVariable',
    response: { 201: 'PipelineVariable', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Create a variable for a user',
      description:
        'Create an account level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'createPipelineVariableForTeam',
    },
  })
  .get('/teams/:username/pipelines_config/variables/:variable_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getPipelineVariableForTeamParams,
    response: { 200: 'PipelineVariable', 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Get a variable for a team',
      description:
        'Retrieve a team level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'getPipelineVariableForTeam',
    },
  })
  .put('/teams/:username/pipelines_config/variables/:variable_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.updatePipelineVariableForTeamParams,
    body: 'PipelineVariable',
    response: { 200: 'PipelineVariable', 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Update a variable for a team',
      description:
        'Update a team level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'updatePipelineVariableForTeam',
    },
  })
  .delete('/teams/:username/pipelines_config/variables/:variable_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.deletePipelineVariableForTeamParams,
    response: { 204: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Delete a variable for a team',
      description:
        'Delete a team level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'deletePipelineVariableForTeam',
    },
  })
  .get('/teams/:username/search/code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.searchTeamParams,
    query: TeamsModel.searchTeamQuery,
    response: { 200: 'SearchResultPage', 400: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Search'],
      summary: "Search for code in a team's repositories",
      description:
        'Search for code in the repositories of the specified team.\n\nSearching across all repositories:\n\n```\ncurl \'https://api.bitbucket.org/2.0/teams/team_name/search/code?search_query=foo\'\n{\n  "size": 1,\n  "page": 1,\n  "pagelen": 10,\n  "query_substituted": false,\n  "values": [\n    {\n      "type": "code_search_result",\n      "content_match_count": 2,\n      "content_matches": [\n        {\n          "lines": [\n            {\n              "line": 2,\n              "segments": []\n            },\n            {\n              "line": 3,\n              "segments": [\n                {\n                  "text": "def "\n                },\n                {\n                  "text": "foo",\n                  "match": true\n                },\n                {\n                  "text": "():"\n                }\n              ]\n            },\n            {\n              "line": 4,\n              "segments": [\n                {\n                  "text": "    print(\\"snek\\")"\n                }\n              ]\n            },\n            {\n              "line": 5,\n              "segments": []\n            }\n          ]\n        }\n      ],\n      "path_matches": [\n        {\n          "text": "src/"\n        },\n        {\n          "text": "foo",\n          "match": true\n        },\n        {\n          "text": ".py"\n        }\n      ],\n      "file": {\n        "path": "src/foo.py",\n        "type": "commit_file",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/src/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b/src/foo.py"\n          }\n        }\n      }\n    }\n  ]\n}\n```\n\nNote that searches can match in the file\'s text (`content_matches`),\nthe path (`path_matches`), or both as in the example above.\n\nYou can use the same syntax for the search query as in the UI, e.g.\nto only search within a specific repository:\n\n```\ncurl \'https://api.bitbucket.org/2.0/teams/team_name/search/code?search_query=foo+repo:demo\'\n# results from the "demo" repository\n```\n\nSimilar to other APIs, you can request more fields using a\n`fields` query parameter. E.g. to get some more information about\nthe repository of matched files (the `%2B` is a URL-encoded `+`):\n\n```\ncurl \'https://api.bitbucket.org/2.0/teams/team_name/search/code\'\\\n     \'?search_query=foo&fields=%2Bvalues.file.commit.repository\'\n{\n  "size": 1,\n  "page": 1,\n  "pagelen": 10,\n  "query_substituted": false,\n  "values": [\n    {\n      "type": "code_search_result",\n      "content_match_count": 1,\n      "content_matches": [...],\n      "path_matches": [...],\n      "file": {\n        "commit": {\n          "type": "commit",\n          "hash": "ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b",\n          "links": {\n            "self": {\n              "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/commit/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b"\n            },\n            "html": {\n              "href": "https://bitbucket.org/my-workspace/demo/commits/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b"\n            }\n          },\n          "repository": {\n            "name": "demo",\n            "type": "repository",\n            "full_name": "my-workspace/demo",\n            "links": {\n              "self": {\n                "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo"\n              },\n              "html": {\n                "href": "https://bitbucket.org/my-workspace/demo"\n              },\n              "avatar": {\n                "href": "https://bytebucket.org/ravatar/%7B850e1749-781a-4115-9316-df39d0600e7a%7D?ts=default"\n              }\n            },\n            "uuid": "{850e1749-781a-4115-9316-df39d0600e7a}"\n          }\n        },\n        "type": "commit_file",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/src/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b/src/foo.py"\n          }\n        },\n        "path": "src/foo.py"\n      }\n    }\n  ]\n}\n```\n\nTry `fields=%2Bvalues.*.*.*.*` to get an idea what\'s possible.\n',
      operationId: 'searchTeam',
    },
  })
