import { Elysia } from 'elysia'
import {
  EmptySchema,
  FileSchema,
  ListReleasesResponseSchema,
  ListRulesetsResponseSchema,
  MetadataSchema,
  ReleaseSchema,
  RulesetSchema,
  SourceSchema,
  UpdateReleaseRequestSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Empty: EmptySchema,
    File: FileSchema,
    ListReleasesResponse: ListReleasesResponseSchema,
    ListRulesetsResponse: ListRulesetsResponseSchema,
    Metadata: MetadataSchema,
    Release: ReleaseSchema,
    Ruleset: RulesetSchema,
    Source: SourceSchema,
    UpdateReleaseRequest: UpdateReleaseRequestSchema,
  })
  .get('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaserulesProjectsRulesetsGetParams,
    query: V1Model.firebaserulesProjectsRulesetsGetQuery,
    response: { 200: 'Ruleset' },
    detail: {
      tags: ['projects'],
      description: 'Get a `Ruleset` by name including the full `Source` contents.',
      operationId: 'firebaserules.projects.rulesets.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .delete('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaserulesProjectsRulesetsDeleteParams,
    query: V1Model.firebaserulesProjectsRulesetsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Delete a `Ruleset` by resource name. If the `Ruleset` is referenced by a `Release` the operation will fail.',
      operationId: 'firebaserules.projects.rulesets.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .patch('/v1/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaserulesProjectsReleasesPatchParams,
    query: V1Model.firebaserulesProjectsReleasesPatchQuery,
    body: 'UpdateReleaseRequest',
    response: { 200: 'Release' },
    detail: {
      tags: ['projects'],
      description:
        'Update a `Release` via PATCH. Only updates to `ruleset_name` will be honored. `Release` rename is not supported. To create a `Release` use the CreateRelease method.',
      operationId: 'firebaserules.projects.releases.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1/:name/releases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaserulesProjectsReleasesListParams,
    query: V1Model.firebaserulesProjectsReleasesListQuery,
    response: { 200: 'ListReleasesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'List the `Release` values for a project. This list may optionally be filtered by `Release` name, `Ruleset` name, `TestSuite` name, or any combination thereof.',
      operationId: 'firebaserules.projects.releases.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1/:name/releases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaserulesProjectsReleasesCreateParams,
    query: V1Model.firebaserulesProjectsReleasesCreateQuery,
    body: 'Release',
    response: { 200: 'Release' },
    detail: {
      tags: ['projects'],
      description:
        "Create a `Release`. Release names should reflect the developer's deployment practices. For example, the release name may include the environment name, application name, application version, or any other name meaningful to the developer. Once a `Release` refers to a `Ruleset`, the rules can be enforced by Firebase Rules-enabled services. More than one `Release` may be 'live' concurrently. Consider the following three `Release` names for `projects/foo` and the `Ruleset` to which they refer. Release Name -> Ruleset Name * projects/foo/releases/prod -> projects/foo/rulesets/uuid123 * projects/foo/releases/prod/beta -> projects/foo/rulesets/uuid123 * projects/foo/releases/prod/v23 -> projects/foo/rulesets/uuid456 The relationships reflect a `Ruleset` rollout in progress. The `prod` and `prod/beta` releases refer to the same `Ruleset`. However, `prod/v23` refers to a new `Ruleset`. The `Ruleset` reference for a `Release` may be updated using the UpdateRelease method.",
      operationId: 'firebaserules.projects.releases.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1/:name/rulesets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaserulesProjectsRulesetsListParams,
    query: V1Model.firebaserulesProjectsRulesetsListQuery,
    response: { 200: 'ListRulesetsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'List `Ruleset` metadata only and optionally filter the results by `Ruleset` name. The full `Source` contents of a `Ruleset` may be retrieved with GetRuleset.',
      operationId: 'firebaserules.projects.rulesets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1/:name/rulesets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaserulesProjectsRulesetsCreateParams,
    query: V1Model.firebaserulesProjectsRulesetsCreateQuery,
    body: 'Ruleset',
    response: { 200: 'Ruleset' },
    detail: {
      tags: ['projects'],
      description:
        'Create a `Ruleset` from `Source`. The `Ruleset` is given a unique generated name which is returned to the caller. `Source` containing syntactic or semantics errors will result in an error response indicating the first error encountered. For a detailed view of `Source` issues, use TestRuleset.',
      operationId: 'firebaserules.projects.rulesets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
