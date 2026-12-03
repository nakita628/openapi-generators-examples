import { Elysia, t } from 'elysia'
import { V2Model } from './model'

export const v2 = new Elysia()
  .get('/v2/actors', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.actors_getQuery,
    response: {
      200: V2Model.actors_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: V2Model.actors_getResponse403,
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors', 'Actor Runtime API/Actors'],
      summary: 'Get list of Actors',
      description:
        'Gets the list of all Actors that the user created or used. The response is a\nlist of objects, where each object contains a basic information about a single Actor.\n\nTo only get Actors created by the user, add the `my=1` query parameter.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\n\nBy default, the records are sorted by the `createdAt` field in ascending\norder, therefore you can use pagination to incrementally fetch all Actors while new\nones are still being created. To sort the records in descending order, use the `desc=1` parameter.\n\nYou can also sort by your last run by using the `sortBy=stats.lastRunStartedAt` query parameter.\nIn this case, descending order means the most recently run Actor appears first.\n',
      operationId: 'actors_get',
    },
  })
  .post('/v2/actors', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actors_postBody,
    response: {
      201: V2Model.actors_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      409: V2Model.actors_postResponse409,
      413: V2Model.actors_postResponse413,
      415: V2Model.actors_postResponse415,
      429: t.Void(),
    },
    detail: {
      tags: ['Actors', 'Actor Runtime API/Actors'],
      summary: 'Create Actor',
      description:
        'Creates an Actor with the settings specified in an `Actor` object passed as\nJSON in the POST payload.\n\nReturns the created `Actor` object.\n\nIn the HTTP request, set the `Content-Type` header to `application/json`.\n\n### Define a source code version\n\nAn Actor must specify at least one version of the source code.\nFor details, see [Actor versions](/api/v2/actors-actor-versions).\n\n### Publish an Actor\n\nTo make your Actor [public](https://docs.apify.com/platform/actors/publishing),\nuse the [Update Actor](/api/v2/actor-put) endpoint.\n',
      operationId: 'actors_post',
    },
  })
  .get('/v2/actors/:actorId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.actor_getParams,
    response: {
      200: V2Model.actor_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors', 'Actor Runtime API/Actors'],
      summary: 'Get Actor',
      description:
        'Gets an object that contains all the details about the Actor with the specified ID.',
      operationId: 'actor_get',
    },
  })
  .put('/v2/actors/:actorId', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actor_putBody,
    response: {
      200: V2Model.actor_putResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors', 'Actor Runtime API/Actors'],
      summary: 'Update Actor',
      description:
        'Updates an Actor\'s settings with the values specified in an `Actor` object\npassed as JSON in the POST payload. Only the fields specified in the request body are updated.\n\nReturns the full `Actor` object, the same as the\n[Get Actor](/api/v2/actor-get) endpoint.\n\nIn the HTTP request, set the `Content-Type` header to `application/json`.\n\n### Authentication\n\nTo provide the authentication token, we recommend using the request\'s\n`Authorization` header, rather than the URL. For details,\nsee [Authentication](/api/v2#authentication).\n\n### Make an Actor public\n\nTo make your Actor [public](https://docs.apify.com/platform/actors/publishing):\n- Set `isPublic` to `true`.\n- Provide `title` and `categories`. For reference, see [constants from the `apify-shared-js`\npackage](https://github.com/apify/apify-shared-js/blob/2d43ebc41ece9ad31cd6525bd523fb86939bf860/packages/consts/src/consts.ts#L452-L471)\n\n### Update build tags\n\nTo change tags assigned to Actor builds, use the `taggedBuilds` object. It\'s a dictionary that maps tag names\nto specific builds, where:\n- the key is the tag name, for example `latest` or `beta`\n- the value is either `null` or an object with a build ID\n\nChanging tags is a patch operation. Only the tags that you provide in this object are updated.\n\nNote that you can assign multiple tags to a single build, but you can\'t assign the same tag to multiple builds.\n\n- To create or reassign a tag, provide the tag name with a build ID. For example, to assign\nthe `latest` tag to a build, use:\n\n```json\n{\n  "latest": { "buildId": "z2EryhbfhgSyqj6Hn" }\n}\n```\n\n- To remove a tag from a build, provide the tag name with a `null` value. For example, to remove the `beta` tag, use:\n\n```json\n{\n  "beta": null\n}\n```\n\n- You can perform multiple actions at once. The following example reassigns `latest`\nand removes `beta`, while preserving other existing tags:\n\n```json\n{\n  "latest": { "buildId": "z2EryhbfhgSyqj6Hn" },\n  "beta": null\n}\n```\n',
      operationId: 'actor_put',
    },
  })
  .delete('/v2/actors/:actorId', () => { throw new Error('Not implemented') }, {
    response: {
      204: V2Model.actor_deleteResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors', 'Actor Runtime API/Actors'],
      summary: 'Delete Actor',
      description: 'Deletes an Actor with the specified ID.',
      operationId: 'actor_delete',
    },
  })
  .get('/v2/actors/:actorId/versions', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actor_versions_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Get list of Actor versions',
      description:
        'Gets the list of versions of a specific Actor. The response is a JSON object\nwith the list of `Version` objects, where each\ncontains basic information about a single version.\n',
      operationId: 'actor_versions_get',
    },
  })
  .post('/v2/actors/:actorId/versions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actor_versions_postBody,
    response: {
      201: V2Model.actor_versions_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Create Actor version',
      description:
        'Creates a version of an Actor using values specified in a `Version`\nobject passed as JSON in the POST\npayload.\n\nThe request must specify `versionNumber` and `sourceType` parameters (as\nstrings) in the JSON payload and a `Content-Type: application/json` HTTP\nheader.\n\nEach `sourceType` requires its own additional properties to be passed to the\nJSON payload object. These are outlined in the `Version`\nobject table below and in more detail in\nthe [Apify\ndocumentation](https://docs.apify.com/platform/actors/development/deployment/source-types).\n\nFor example, if an Actor\'s source code is stored in a [GitHub\nrepository](https://docs.apify.com/platform/actors/development/deployment/source-types#git-repository),\nyou will set the `sourceType` to `GIT_REPO` and pass the repository\'s URL in\nthe `gitRepoUrl` property.\n\n```\n{\n    "versionNumber": "0.1",\n    "sourceType": "GIT_REPO",\n    "gitRepoUrl": "https://github.com/my-github-account/actor-repo"\n}\n```\n\nIf the Actor is in a subdirectory of the uploaded `SOURCE_FILES` or\n`TARBALL` source, such as in a monorepo, set `actorPath` to that\ndirectory, for example `"actorPath": "actors/typescript-actor"`.\n\nThe response is the `Version` object as\nreturned by the [Get Actor version](/api/v2/actor-version-get) endpoint.\n',
      operationId: 'actor_versions_post',
    },
  })
  .get('/v2/actors/:actorId/versions/:versionNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.actor_version_getParams,
    response: {
      200: V2Model.actor_version_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Get Actor version',
      description:
        'Gets a `Version` object that contains all the details about a specific version of an Actor.\n',
      operationId: 'actor_version_get',
    },
  })
  .put('/v2/actors/:actorId/versions/:versionNumber', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Update Actor version',
      description:
        "Updates Actor version using values specified by a `Version` object passed as JSON in the POST payload.\n\nIf the object does not define a specific property, its value will not be\nupdated.\n\nAn update that sends `sourceType`, `sourceFiles`, or `tarballUrl` without\n`actorPath` removes the version's stored `actorPath`. For a monorepo\nversion, send `actorPath` again with every upload.\n\nThe request needs to specify the `Content-Type: application/json` HTTP\nheader!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\nFor details, see [Authentication](/api/v2#authentication).\n\nThe response is the `Version` object as\nreturned by the [Get Actor version](/api/v2/actor-version-get) endpoint.\n",
      operationId: 'actor_version_put',
    },
  })
  .post('/v2/actors/:actorId/versions/:versionNumber', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Update Actor version (POST)',
      description:
        'Updates Actor version using values specified by a `Version` object passed as JSON in the POST payload.\nThis endpoint is an alias for the [Update Actor version](/api/v2/actor-version-put) endpoint and behaves identically.\n',
      operationId: 'actor_version_post',
    },
  })
  .delete('/v2/actors/:actorId/versions/:versionNumber', () => { throw new Error('Not implemented') }, {
    response: {
      204: V2Model.actor_version_deleteResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Delete Actor version',
      description: "Deletes a specific version of Actor's source code.\n",
      operationId: 'actor_version_delete',
    },
  })
  .put('/v2/actors/:actorId/versions/:versionNumber/build-on-push', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actor_version_buildOnPush_putBody,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor versions'],
      summary: 'Update Actor version build on push',
      description:
        "Turns automatic builds on push on or off for an Actor version whose source is a git repository.\n\nEnabling registers a push webhook on the repository through the connected git account given by `providerId`, so\nthat every push to the repository builds the version. Disabling turns the webhook off on GitHub, or removes it\non GitLab and Bitbucket.\n\nYou need write access to the Actor. The version must have its source type set to a git repository, and the\nconnected account must have permission to manage the repository's webhooks.\n",
      operationId: 'actor_version_buildOnPush_put',
    },
  })
  .get('/v2/actors/:actorId/versions/:versionNumber/env-vars', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actor_version_envVars_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Get list of environment variables of Actor version',
      description:
        'Gets the list of environment variables for a specific version of an Actor.\nThe response is a JSON object with the list of `EnvVar` objects, where each contains basic information about a single environment variable.\n',
      operationId: 'actor_version_envVars_get',
    },
  })
  .post('/v2/actors/:actorId/versions/:versionNumber/env-vars', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actor_version_envVars_postBody,
    response: {
      201: V2Model.actor_version_envVars_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Create environment variable in Actor version',
      description:
        'Creates an environment variable of an Actor using values specified in an\n`EnvVar` object passed as\nJSON in the POST payload.\n\nThe request must specify `name` and `value` parameters (as strings) in the\nJSON payload and a `Content-Type: application/json` HTTP header.\n\n```\n{\n    "name": "ENV_VAR_NAME",\n    "value": "my-env-var"\n}\n```\n\nThe response is the `EnvVar`\nobject as returned by the [Get environment variable of Actor version](/api/v2/actor-version-env-var-get)\nendpoint.\n',
      operationId: 'actor_version_envVars_post',
    },
  })
  .get('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.actor_version_envVar_getParams,
    response: {
      200: V2Model.actor_version_envVar_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Get environment variable of Actor version',
      description:
        'Gets an `EnvVar` object that\ncontains all the details about a specific environment variable of an Actor.\n\nIf `isSecret` is set to `true`, then `value` will never be returned.\n',
      operationId: 'actor_version_envVar_get',
    },
  })
  .put('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Update environment variable in Actor version',
      description:
        "Updates Actor environment variable using values specified by an `EnvVar`\nobject\npassed as JSON in the POST payload.\nIf the object does not define a specific property, its value will not be\nupdated.\n\nThe request needs to specify the `Content-Type: application/json` HTTP\nheader!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\nFor details, see [Authentication](/api/v2#authentication).\n\nThe response is the `EnvVar` object as returned by the\n[Get environment variable of Actor version](/api/v2/actor-version-env-var-get)\nendpoint.\n",
      operationId: 'actor_version_envVar_put',
    },
  })
  .post('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Update environment variable in Actor version (POST)',
      description:
        'Updates Actor environment variable using values specified by an `EnvVar`\nobject\npassed as JSON in the POST payload.\nThis endpoint is an alias for the [Update environment variable in Actor version](/api/v2/actor-version-env-var-put) endpoint and behaves identically.\n',
      operationId: 'actor_version_envVar_post',
    },
  })
  .delete('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.actor_version_envVar_deleteParams,
    response: {
      204: V2Model.actor_version_envVar_deleteResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Delete environment variable from Actor version',
      description: 'Deletes a specific environment variable.',
      operationId: 'actor_version_envVar_delete',
    },
  })
  .get('/v2/actors/:actorId/webhooks', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actor_webhooks_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Webhook collection', 'Actor Runtime API/Webhooks'],
      summary: "Get list of Actor's webhooks",
      description:
        'Gets the list of webhooks of a specific Actor. The response is a JSON with\nthe list of objects, where each object contains basic information about a single webhook.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\n\nBy default, the records are sorted by the `createdAt` field in ascending\norder, to sort the records in descending order, use the `desc=1` parameter.\n',
      operationId: 'actor_webhooks_get',
    },
  })
  .get('/v2/actors/:actorId/oauth-connections', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actor_oauthConnections_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors'],
      summary: 'Get list of Actor OAuth connections',
      description:
        'Gets the OAuth connections configured on the Actor. Each connection defines an OAuth provider that users of the\nActor can connect their accounts through. Only public credential fields are returned, never the client secret.\n\nAn Actor has at most 5 connections, so the list is not paginated.\n\nYou need read access to the Actor.\n',
      operationId: 'actor_oauthConnections_get',
    },
  })
  .get('/v2/actors/:actorId/builds', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actors_builds_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor builds', 'Actor Runtime API/Actor builds'],
      summary: "Get list of Actor's builds",
      description:
        'Gets the list of builds of a specific Actor. The response is a JSON with the\nlist of objects, where each object contains basic information about a single build.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\n\nBy default, the records are sorted by the `startedAt` field in ascending order,\ntherefore you can use pagination to incrementally fetch all builds while new\nones are still being started. To sort the records in descending order, use\nthe `desc=1` parameter.\n',
      operationId: 'actors_builds_get',
    },
  })
  .post('/v2/actors/:actorId/builds', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.actors_builds_postQuery,
    response: {
      201: V2Model.actors_builds_postResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor builds', 'Actor Runtime API/Actor builds'],
      summary: 'Build Actor',
      description:
        'Builds an Actor.\nThe response is the build object as returned by the\n[Get Actor build](/api/v2/actor-build-get) endpoint.\n',
      operationId: 'actors_builds_post',
    },
  })
  .get('/v2/actors/:actorId/builds/default', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actor_build_default_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor builds', 'Actor Runtime API/Actor builds'],
      summary: 'Get default Actor build',
      description:
        "Get the default build for an Actor.\n\nUse the optional `waitForFinish` parameter to synchronously wait for the build to finish.\nThis avoids the need for periodic polling when waiting for the build to complete.\n\nThis endpoint does not require an authentication token. Instead, calls are authenticated using the Actor's unique ID.\nHowever, if you access the endpoint without a token, certain attributes (e.g., `usageUsd` and `usageTotalUsd`) will be hidden.\n",
      operationId: 'actor_build_default_get',
    },
  })
  .get('/v2/actors/:actorId/builds/:buildId/openapi.json', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actor_openapi_json_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor builds'],
      summary: 'Get OpenAPI definition of Actor build',
      description:
        "Get the OpenAPI definition for Actor builds. Two similar endpoints are available:\n\n- [Get OpenAPI definition of Actor build](/api/v2/actor-openapi-json-get) (`/v2/actors/{actorId}/builds/{buildId}/openapi.json`): Requires both `actorId` and `buildId`. Use `default` as the `buildId` to get the OpenAPI schema for the default Actor build.\n\n- [Get OpenAPI definition of Actor build](/api/v2/actor-build-openapi-json-get) (`/v2/actor-builds/{buildId}/openapi.json`): Requires only `buildId`.\n\nGet the OpenAPI definition for a specific Actor build.\n\nTo fetch the default Actor build, simply pass `default` as the `buildId`.\n\nThis endpoint doesn't require the authentication token if the Actor is public or, when you pass a build ID,\nif the build's owner has [general resource access](https://docs.apify.com/account/collaboration/general-resource-access)\nset to **Anyone with ID can read**. Otherwise, the token must have access to the build, or to the Actor when you\npass `default`.\n\n:::note\n\nYou can also use the [Get OpenAPI definition of Actor build](/api/v2/actor-build-openapi-json-get) endpoint (`/v2/actor-builds/{buildId}/openapi.json`) to get the OpenAPI definition for a build.\n\n:::\n",
      operationId: 'actor_openapi_json_get',
    },
  })
  .get('/v2/actors/:actorId/builds/:buildId', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actors_build_getResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor builds'],
      summary: 'Get Actor build',
      description:
        'By passing the optional `waitForFinish` parameter the API endpoint will\nsynchronously wait for the build to finish.\nThis is useful to avoid periodic polling when waiting for an Actor build to\nfinish.\n\nThis endpoint does not require the authentication token. Instead, calls are authenticated using a hard-to-guess ID of the build. However,\nif you access the endpoint without the token, certain attributes, such as `usageUsd` and `usageTotalUsd`, will be hidden.\n',
      operationId: 'actors_build_get',
    },
  })
  .post('/v2/actors/:actorId/builds/:buildId/abort', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actors_build_abort_postResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor builds'],
      summary: 'Abort Actor build',
      description:
        '**[DEPRECATED]** API endpoints related to build of the Actor were moved\nunder new namespace `actor-builds` ([Manage Actor builds](/api/v2/actor-builds)). Aborts an\nActor build and returns an object that contains all the details about the\nbuild.\n\nOnly builds that are starting or running are aborted. For builds with status\n`FINISHED`, `FAILED`, `ABORTING` and `TIMED-OUT` this call does nothing.\n',
      operationId: 'actors_build_abort_post',
    },
  })
  .get('/v2/actors/:actorId/runs', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actors_runs_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: "Get list of Actor's runs",
      description:
        'Gets the list of runs of a specific Actor. The response is a list of\nobjects, where each object contains basic information about a single Actor run.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 array elements.\n\nBy default, the records are sorted by the `startedAt` field in ascending\norder, therefore you can use pagination to incrementally fetch all records while\nnew ones are still being created. To sort the records in descending order, use\n`desc=1` parameter. You can also filter runs by status ([available\nstatuses](https://docs.apify.com/platform/actors/running/runs-and-builds#lifecycle)).\n',
      operationId: 'actors_runs_get',
    },
  })
  .post('/v2/actors/:actorId/runs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.actors_runs_postQuery,
    body: V2Model.actors_runs_postBody,
    response: {
      201: V2Model.actors_runs_postResponse201,
      400: t.Void(),
      401: t.Void(),
      402: V2Model.actors_runs_postResponse402,
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Run Actor',
      description:
        "Runs an Actor and immediately returns without waiting for the run to finish.\n\nThe POST payload including its `Content-Type` header is passed as `INPUT` to\nthe Actor (usually `application/json`).\n\nThe Actor is started with the default options; you can override them using\nvarious URL query parameters.\n\nThe response is the Run object as returned by the [Get Actor run](/api/v2/actor-run-get) API\nendpoint.\n\nIf you want to wait for the run to finish and receive the actual output of\nthe Actor as the response, please use the [Run Actor synchronously and get key-value store record](/api/v2/actor-run-sync-post)\nor [Run Actor synchronously and get dataset items](/api/v2/actor-run-sync-get-dataset-items-post)\nendpoint instead.\n\nTo fetch the Actor run results that are typically stored in the default\ndataset, you'll need to pass the ID received in the `defaultDatasetId` field\nreceived in the response JSON to the [Get dataset items](/api/v2/dataset-items-get)\nAPI endpoint.\n",
      operationId: 'actors_runs_post',
    },
  })
  .get('/v2/actors/:actorId/run-sync', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.actor_runSync_getQuery,
    response: {
      201: V2Model.actor_runSync_getResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Run Actor synchronously and get key-value store record (GET)',
      description:
        "Runs a specific Actor and returns a key-value store record. The response contains the\nrecord stored under the `OUTPUT` key in the run's default key-value store.\nThis is a legacy approach that has been replaced by the Actor\n[output object](https://docs.apify.com/platform/actors/development/actor-definition/output-schema#output-object-definition);\nthe record may not exist, in which case the response contains no data. Use the\n`outputRecordKey` query parameter to return a different record.\nThe run must finish in 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds\notherwise the API endpoint returns a timeout error.\nThe Actor is not passed any input.\n\nBeware that it might be impossible to maintain an idle HTTP connection for a\nlong period of time,\ndue to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nTo run the Actor asynchronously, use the [Run Actor](/api/v2/actors-runs-post) API endpoint instead.\n",
      operationId: 'actor_runSync_get',
    },
  })
  .post('/v2/actors/:actorId/run-sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actor_runSync_postBody,
    response: {
      201: V2Model.actor_runSync_postResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      408: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Run Actor synchronously and get key-value store record',
      description:
        "Runs a specific Actor and returns a key-value store record.\n\nThe POST payload including its `Content-Type` header is passed as `INPUT` to\nthe Actor (usually <code>application/json</code>).\n\nThe response contains the record stored under the `OUTPUT` key in the run's\ndefault key-value store. This is a legacy approach that has been replaced by\nthe Actor [output object](https://docs.apify.com/platform/actors/development/actor-definition/output-schema#output-object-definition);\nActors aren't required to store a record under this key, so the response may\nnot contain any data. Use the `outputRecordKey` query parameter to return a\ndifferent record.\n\nThe Actor is started with the default options; you can override them using\nvarious URL query parameters.\nIf the Actor run exceeds 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds,\nthe HTTP response will have status 408 (Request Timeout).\n\nBeware that it might be impossible to maintain an idle HTTP connection for a\nlong period of time, due to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nTo run the Actor asynchronously, use the [Run Actor](/api/v2/actors-runs-post) API endpoint instead.\n",
      operationId: 'actor_runSync_post',
    },
  })
  .get('/v2/actors/:actorId/run-sync-get-dataset-items', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.actor_runSyncGetDatasetItems_getQuery,
    response: {
      201: V2Model.actor_runSyncGetDatasetItems_getResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Run Actor synchronously and get dataset items (GET)',
      description:
        'Runs a specific Actor and returns its dataset items.\nThe run must finish in 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds\notherwise the API endpoint returns a timeout error.\nThe Actor is not passed any input.\n\nIt allows to send all possible options in parameters from [Get dataset items](/api/v2/dataset-items-get) API endpoint.\n\nBeware that it might be impossible to maintain an idle HTTP connection for a\nlong period of time,\ndue to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nTo run the Actor asynchronously, use the [Run Actor](/api/v2/actors-runs-post) API endpoint instead.\n',
      operationId: 'actor_runSyncGetDatasetItems_get',
    },
  })
  .post('/v2/actors/:actorId/run-sync-get-dataset-items', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actor_runSyncGetDatasetItems_postBody,
    response: {
      201: V2Model.actor_runSyncGetDatasetItems_postResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      408: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Run Actor synchronously and get dataset items',
      description:
        "Runs a specific Actor and returns its dataset items.\n\nThe POST payload including its `Content-Type` header is passed as `INPUT` to\nthe Actor (usually `application/json`).\nThe HTTP response contains the Actors dataset items, while the format of\nitems depends on specifying dataset items' `format` parameter.\n\nYou can send all the same options in parameters as the [Get dataset items](/api/v2/dataset-items-get) API endpoint.\n\nThe Actor is started with the default options; you can override them using\nURL query parameters.\nIf the Actor run exceeds 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds,\nthe HTTP response will return the 408 status code (Request Timeout).\n\nBeware that it might be impossible to maintain an idle HTTP connection for a\nlong period of time,\ndue to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nTo run the Actor asynchronously, use the [Run Actor](/api/v2/actors-runs-post) API endpoint instead.\n",
      operationId: 'actor_runSyncGetDatasetItems_post',
    },
  })
  .post('/v2/actors/:actorId/validate-input', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.actor_validateInput_postQuery,
    body: V2Model.actor_validateInput_postBody,
    response: {
      200: V2Model.actor_validateInput_postResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors'],
      summary: 'Validate Actor input',
      description:
        "Validates the JSON payload against the Actor's\n[input schema](https://docs.apify.com/actors/development/actor-definition/input-schema)\ndefined in the specified build.\n\nIf the specified build has no input schema, any input is considered valid.\n",
      operationId: 'actor_validateInput_post',
    },
  })
  .post('/v2/actors/:actorId/runs/:runId/resurrect', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Actors/Actor runs'],
      summary: 'Resurrect Actor run',
      description:
        '**[DEPRECATED]** API endpoints related to run of the Actor were moved under\nnew namespace `actor-runs`\n([Manage Actor runs](/api/v2/actor-runs)). Resurrects a finished\nActor run and returns an object that contains all the details about the\nresurrected run.\n\nOnly finished runs, i.e. runs with status `SUCCEEDED`, `FAILED`, `ABORTED`\nand `TIMED-OUT` can be resurrected.\nRun status will be updated to RUNNING and its container will be restarted\nwith the same storages\n(the same behaviour as when the run gets migrated to the new server).\n\nFor more information, see the [Actor\ndocs](https://docs.apify.com/platform/actors/running/runs-and-builds#resurrect-a-finished-run).\n',
      operationId: 'actor_run_resurrect_post',
    },
  })
  .get('/v2/actors/:actorId/runs/last', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.actor_runs_last_getQuery,
    response: {
      200: V2Model.actor_runs_last_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: "Get Actor's last run",
      description:
        "This is not a single endpoint, but an entire group of endpoints that lets you to\nretrieve and manage the last run of given Actor or any of its default storages.\nAll the endpoints require an authentication token.\n\nThe base path represents the last Actor run object is:\n\n`/v2/actors/{actorId}/runs/last{?token,status,origin}`\n\nUsing the `status` query parameter you can ensure to only get a run with a certain status\n(e.g. `status=SUCCEEDED`). Similarly, the `origin` query parameter filters runs by the means\nby which they were started (e.g. `origin=API`). The output of this endpoint and other query\nparameters are the same as in the [Get Actor run](/api/v2/actor-run-get) endpoint.\n\n##### Convenience endpoints for last Actor run\n\n* [Last Actor run's default dataset](/api/v2/last-actor-runs-default-dataset)\n\n* [Last Actor run's default key-value store](/api/v2/last-actor-runs-default-key-value-store)\n\n* [Last Actor run's default request queue](/api/v2/last-actor-runs-default-request-queue)\n\n* [Last Actor run's log](/api/v2/last-actor-runs-log)\n",
      operationId: 'actor_runs_last_get',
    },
  })
  .get('/v2/actors/:actorId/runs/last/dataset', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor run's default dataset", 'Actor Runtime API/Datasets'],
      summary: "Get the default dataset of an Actor's last run",
      description:
        "Returns the default dataset associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultDatasetId` and then using the\n[Get dataset](/api/v2/dataset-get) endpoint.\n",
      operationId: 'actor_runs_last_dataset_get',
    },
  })
  .put('/v2/actors/:actorId/runs/last/dataset', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Update the default dataset of an Actor's last run",
      description:
        "Updates the default dataset associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultDatasetId` and then using the\n[Update dataset](/api/v2/dataset-put) endpoint.\n",
      operationId: 'actor_runs_last_dataset_put',
    },
  })
  .delete('/v2/actors/:actorId/runs/last/dataset', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Delete the default dataset of an Actor's last run",
      description:
        "Deletes the default dataset associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultDatasetId` and then using the\n[Delete dataset](/api/v2/dataset-delete) endpoint.\n",
      operationId: 'actor_runs_last_dataset_delete',
    },
  })
  .get('/v2/actors/:actorId/runs/last/dataset/items', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Get the default dataset items from an Actor's last run",
      description:
        "Returns data stored in the default dataset of the last Actor run in the desired format.\n\nThis endpoint is a shortcut that resolves the last run's `defaultDatasetId` and proxies to the\n[Get dataset items](/api/v2/dataset-items-get) endpoint.\n",
      operationId: 'actor_runs_last_dataset_items_get',
    },
  })
  .post('/v2/actors/:actorId/runs/last/dataset/items', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Store items in the default dataset of an Actor's last run",
      description:
        "Appends an item or an array of items to the end of the last Actor run's default dataset.\n\nThis endpoint is a shortcut that resolves the last run's `defaultDatasetId` and proxies to the\n[Store items in dataset](/api/v2/dataset-items-post) endpoint.\n\nTo save bandwidth and speed up your upload, you can send the request payload compressed and set the `Content-Encoding` header accordingly.\n\nBelow is a list of supported `Content-Encoding` types.\n\n* Brotli: `Content-Encoding: br`\n* Gzip: `Content-Encoding: gzip`\n* Zstandard: `Content-Encoding: zstd`\n* Deflate: `Content-Encoding: deflate`\n",
      operationId: 'actor_runs_last_dataset_items_post',
    },
  })
  .get('/v2/actors/:actorId/runs/last/dataset/statistics', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor run's default dataset", 'Actor Runtime API/Datasets'],
      summary: "Get the default dataset statistics for an Actor's last run",
      description:
        "Returns statistics for the last Actor run's default dataset.\n\nThis endpoint is a shortcut that resolves the last run's `defaultDatasetId` and proxies to the\n[Get dataset statistics](/api/v2/dataset-statistics-get) endpoint.\n",
      operationId: 'actor_runs_last_dataset_statistics_get',
    },
  })
  .get('/v2/actors/:actorId/runs/last/key-value-store', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor run's default key-value store", 'Actor Runtime API/Key-value stores'],
      summary: "Get the default key-value store of an Actor's last run",
      description:
        "Gets an object that contains all the details about the default key-value store associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Get key-value store](/api/v2/key-value-store-get) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_get',
    },
  })
  .put('/v2/actors/:actorId/runs/last/key-value-store', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Update the default key-value store of an Actor's last run",
      description:
        "Updates the last Actor run key-value store's name and general resource access level using a value specified by a JSON object\npassed in the PUT payload.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Update key-value store](/api/v2/key-value-store-put) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_put',
    },
  })
  .delete('/v2/actors/:actorId/runs/last/key-value-store', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Delete the default key-value store of an Actor's last run",
      description:
        "Deletes the last Actor run key-value store.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Delete key-value store](/api/v2/key-value-store-delete) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_delete',
    },
  })
  .get('/v2/actors/:actorId/runs/last/key-value-store/keys', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Get list of keys in the default key-value store of an Actor's last run",
      description:
        "Returns a list of keys for the default key-value store of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultKeyValueStoreId` and then using the\n[Get list of key-value store keys](/api/v2/key-value-store-keys-get) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_keys_get',
    },
  })
  .get('/v2/actors/:actorId/runs/last/key-value-store/records', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Download records from the default key-value store of an Actor's last run",
      description:
        "Downloads all records from the default key-value store of the last Actor run as a ZIP archive.\n\nThis endpoint is a shortcut for getting the last run's `defaultKeyValueStoreId` and then using the\n[Download key-value store records](/api/v2/key-value-store-records-get) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_records_get',
    },
  })
  .get('/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Get record from the default key-value store of an Actor's last run",
      description:
        "Gets a value stored under a specific key in the default key-value store of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultKeyValueStoreId` and then using the\n[Get key-value store record](/api/v2/key-value-store-record-get) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_record_get',
    },
  })
  .put('/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Set record in the default key-value store of an Actor's last run",
      description:
        "Stores a value under a specific key in the default key-value store of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultKeyValueStoreId` and then using the\n[Set key-value store record](/api/v2/key-value-store-record-put) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_record_put',
    },
  })
  .post('/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Set record in the default key-value store of an Actor's last run (POST)",
      description:
        "Stores a value under a specific key in the default key-value store of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultKeyValueStoreId` and then using the\n[Set key-value store record (POST)](/api/v2/key-value-store-record-post) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_record_post',
    },
  })
  .delete('/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Delete record from the default key-value store of an Actor's last run",
      description:
        "Removes a record specified by a key from the default key-value store of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultKeyValueStoreId` and then using the\n[Delete key-value store record](/api/v2/key-value-store-record-delete) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_record_delete',
    },
  })
  .get('/v2/actors/:actorId/runs/last/request-queue', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Get the default request queue of an Actor's last run",
      description:
        "Returns the default request queue associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Get request queue](/api/v2/request-queue-get) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_get',
    },
  })
  .put('/v2/actors/:actorId/runs/last/request-queue', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Update the default request queue of an Actor's last run",
      description:
        "Updates the default request queue associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Update request queue](/api/v2/request-queue-put) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_put',
    },
  })
  .delete('/v2/actors/:actorId/runs/last/request-queue', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Delete the default request queue of an Actor's last run",
      description:
        "Deletes the default request queue associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Delete request queue](/api/v2/request-queue-delete) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_delete',
    },
  })
  .get('/v2/actors/:actorId/runs/last/request-queue/requests', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "List requests in the default request queue of an Actor's last run",
      description:
        "Returns a list of requests from the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[List requests in request queue](/api/v2/request-queue-requests-get) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_requests_get',
    },
  })
  .post('/v2/actors/:actorId/runs/last/request-queue/requests', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Add request to the default request queue of an Actor's last run",
      description:
        "Adds a request to the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Add request to request queue](/api/v2/request-queue-requests-post) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_requests_post',
    },
  })
  .post('/v2/actors/:actorId/runs/last/request-queue/requests/batch', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Batch add requests to the default request queue of an Actor's last run",
      description:
        "Adds requests to the default request queue of the last Actor run in batch.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Batch add requests to request queue](/api/v2/request-queue-requests-batch-post) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_requests_batch_post',
    },
  })
  .delete('/v2/actors/:actorId/runs/last/request-queue/requests/batch', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Batch delete requests from the default request queue of an Actor's last run",
      description:
        "Batch-deletes requests from the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Batch delete requests from request queue](/api/v2/request-queue-requests-batch-delete) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_requests_batch_delete',
    },
  })
  .post('/v2/actors/:actorId/runs/last/request-queue/requests/unlock', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Unlock requests in the default request queue of an Actor's last run",
      description:
        "Unlocks requests in the default request queue of the last Actor run that are currently locked by the client.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Unlock requests in request queue](/api/v2/request-queue-requests-unlock-post) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_requests_unlock_post',
    },
  })
  .get('/v2/actors/:actorId/runs/last/request-queue/requests/:requestId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Get request from the default request queue of an Actor's last run",
      description:
        "Returns a request from the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Get request from request queue](/api/v2/request-queue-request-get) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_request_get',
    },
  })
  .put('/v2/actors/:actorId/runs/last/request-queue/requests/:requestId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Update request in the default request queue of an Actor's last run",
      description:
        "Updates a request in the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Update request in request queue](/api/v2/request-queue-request-put) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_request_put',
    },
  })
  .delete('/v2/actors/:actorId/runs/last/request-queue/requests/:requestId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Delete request from the default request queue of an Actor's last run",
      description:
        "Deletes a request from the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Delete request from request queue](/api/v2/request-queue-request-delete) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_request_delete',
    },
  })
  .put('/v2/actors/:actorId/runs/last/request-queue/requests/:requestId/lock', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Prolong lock on request in the default request queue of an Actor's last run",
      description:
        "Prolongs a request lock in the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Prolong lock on request in request queue](/api/v2/request-queue-request-lock-put) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_request_lock_put',
    },
  })
  .delete('/v2/actors/:actorId/runs/last/request-queue/requests/:requestId/lock', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Delete lock on request in the default request queue of an Actor's last run",
      description:
        "Deletes a request lock in the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Delete lock on request in request queue](/api/v2/request-queue-request-lock-delete) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_request_lock_delete',
    },
  })
  .get('/v2/actors/:actorId/runs/last/request-queue/head', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Get the default request queue head for an Actor's last run",
      description:
        "Returns the given number of first requests from the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Get request queue head](/api/v2/request-queue-head-get) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_head_get',
    },
  })
  .post('/v2/actors/:actorId/runs/last/request-queue/head/lock', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Get and lock the default request queue head for an Actor's last run",
      description:
        "Returns the given number of first requests from the default request queue of the last Actor run\nand locks them for the given time.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Get and lock request queue head](/api/v2/request-queue-head-lock-post) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_head_lock_post',
    },
  })
  .get('/v2/actors/:actorId/runs/last/log', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor run's log", 'Actor Runtime API/Actor runs'],
      summary: "Get log of an Actor's last run",
      description:
        "Retrieves last Actor run's logs.\n\nThis endpoint is a shortcut for getting last Actor run's log. Same as [Get Actor build or run log](/api/v2/log-get) endpoint.\n",
      operationId: 'actor_runs_last_log_get',
    },
  })
  .post('/v2/actors/:actorId/runs/last/abort', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor run's abort", 'Actor Runtime API/Actor runs'],
      summary: "Abort Actor's last run",
      description:
        "Aborts the last run of the specified Actor and returns an object that\ncontains all the details about the run.\n\nThis endpoint is a shortcut for [Abort Actor run](/api/v2/actor-run-abort-post)\non the Actor's last run. Only runs that are starting or running are aborted.\nFor runs with status `FINISHED`, `FAILED`, `ABORTING` and `TIMED-OUT` this call\ndoes nothing.\n",
      operationId: 'actor_runs_last_abort_post',
    },
  })
  .post('/v2/actors/:actorId/runs/last/metamorph', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.actor_runs_last_metamorph_postQuery,
    detail: {
      tags: ["Last Actor run's metamorph"],
      summary: "Metamorph Actor's last run",
      description:
        "Transforms the last run of the specified Actor into a run of another Actor with\na new input.\n\nThis endpoint is a shortcut for [Metamorph Actor run](/api/v2/actor-run-metamorph-post)\non the Actor's last run.\n",
      operationId: 'actor_runs_last_metamorph_post',
    },
  })
  .post('/v2/actors/:actorId/runs/last/reboot', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor run's reboot", 'Actor Runtime API/Actor runs'],
      summary: "Reboot Actor's last run",
      description:
        "Reboots the last run of the specified Actor and returns an object that\ncontains all the details about the rebooted run.\n\nThis endpoint is a shortcut for [Reboot Actor run](/api/v2/actor-run-reboot-post)\non the Actor's last run. Only runs with status `RUNNING` can be rebooted. The run's\ncontainer will be restarted, so any data not persisted in the key-value store, dataset,\nor request queue will be lost.\n",
      operationId: 'actor_runs_last_reboot_post',
    },
  })
  .get('/v2/actors/:actorId/runs/:runId', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actors_run_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors/Actor runs'],
      summary: 'Get Actor run',
      description:
        '**[DEPRECATED]** API endpoints related to run of the Actor were moved under\nnew namespace `actor-runs`\n([Manage Actor runs](/api/v2/actor-runs)).\n\nGets an object that contains all the details about a specific run of an Actor.\n\nBy passing the optional `waitForFinish` parameter the API endpoint will\nsynchronously wait for the run to finish.\nThis is useful to avoid periodic polling when waiting for Actor run to\ncomplete.\n\nThis endpoint does not require the authentication token. Instead, calls are authenticated using a hard-to-guess ID of the run. However,\nif you access the endpoint without the token, certain attributes, such as `usageUsd` and `usageTotalUsd`, will be hidden.\n',
      operationId: 'actors_run_get',
    },
  })
  .post('/v2/actors/:actorId/runs/:runId/abort', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Actors/Actor runs'],
      summary: 'Abort Actor run',
      description:
        '**[DEPRECATED]** API endpoints related to run of the Actor were moved under\nnew namespace `actor-runs`\n([Manage Actor runs](/api/v2/actor-runs)). Aborts an Actor run and\nreturns an object that contains all the details about the run.\n\nOnly runs that are starting or running are aborted. For runs with status\n`FINISHED`, `FAILED`, `ABORTING` and `TIMED-OUT` this call does nothing.\n',
      operationId: 'actors_run_abort_post',
    },
  })
  .post('/v2/actors/:actorId/runs/:runId/metamorph', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.actors_run_metamorph_postQuery,
    detail: {
      tags: ['Actors/Actor runs'],
      summary: 'Metamorph Actor run',
      description:
        '**[DEPRECATED]** API endpoints related to run of the Actor were moved under\nnew namespace `actor-runs`\n([Manage Actor runs](/api/v2/actor-runs)). Transforms an Actor run\ninto a run of another Actor with a new input.\n\nThis is useful if you want to use another Actor to finish the work\nof your current Actor run, without the need to create a completely new run\nand waiting for its finish.\nFor the users of your Actors, the metamorph operation is transparent, they\nwill just see your Actor got the work done.\n\nThere is a limit on how many times you can metamorph a single run. You can\ncheck the limit in [the Actor runtime limits](https://docs.apify.com/platform/limits#actor-limits).\n\nInternally, the system stops the Docker container corresponding to the Actor\nrun and starts a new container using a different Docker image.\nAll the default storages are preserved and the new input is stored under the\n`INPUT-METAMORPH-1` key in the same default key-value store.\n\nFor more information, see the [Actor docs](https://docs.apify.com/platform/actors/development/programming-interface/metamorph).\n',
      operationId: 'actors_run_metamorph_post',
    },
  })
  .get('/v2/actor-tasks', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actorTasks_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Get list of Actor tasks',
      description:
        'Gets the complete list of tasks that a user has created or used.\n\nThe response is a list of objects in which each object contains essential\ninformation about a single task.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters,\nand it does not return more than a 1000 records.\n\nBy default, the records are sorted by the `createdAt` field in ascending\norder; therefore you can use pagination to incrementally fetch all tasks while new\nones are still being created. To sort the records in descending order, use\nthe `desc=1` parameter.\n',
      operationId: 'actorTasks_get',
    },
  })
  .post('/v2/actor-tasks', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actorTasks_postBody,
    response: {
      201: V2Model.actorTasks_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Create Actor task',
      description:
        "Create a new task with settings specified by the object passed as JSON in\nthe POST payload.\n\nThe response is the full task object as returned by the\n[Get Actor task](/api/v2/actor-task-get) endpoint.\n\nThe request needs to specify the `Content-Type: application/json` HTTP header!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\n",
      operationId: 'actorTasks_post',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.actorTask_getParams,
    response: {
      200: V2Model.actorTask_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Get Actor task',
      description: 'Get an object that contains all the details about a task.',
      operationId: 'actorTask_get',
    },
  })
  .put('/v2/actor-tasks/:actorTaskId', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actorTask_putBody,
    response: {
      200: V2Model.actorTask_putResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Update Actor task',
      description:
        "Update settings of a task using values specified by an object passed as JSON\nin the POST payload.\n\nIf the object does not define a specific property, its value is not updated.\n\nThe `publicConfig` field carries the display configuration of the task's public\nlanding page, and `isPublic` publishes or unpublishes the task itself. Both require\nwrite permission to the task's Actor.\n\nTo publish a task, its Actor must be public and both `publicConfig.inputSchemaFields` and\n`publicConfig.datasetView` must be set. Note that an Actor can have up to 10 published tasks\nand your account up to 100.\nIf the task doesn't meet all these conditions, the request fails and no fields are updated,\nincluding those unrelated to publishing.\n\nPublishing lists the task among the Actor's examples and makes its input public, so anyone\ncan view and copy it. The landing page itself is shown only while `publicConfig` still\nvalidates against the Actor's current build, so a new build can stop the page from being\noffered while the task stays published and copyable.\n\nThe response is the full task object as returned by the\n[Get Actor task](/api/v2/actor-task-get) endpoint.\n\nThe request needs to specify the `Content-Type: application/json` HTTP\nheader!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\n",
      operationId: 'actorTask_put',
    },
  })
  .delete('/v2/actor-tasks/:actorTaskId', () => { throw new Error('Not implemented') }, {
    response: {
      204: V2Model.actorTask_deleteResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Delete Actor task',
      description: 'Delete the task specified through the `actorTaskId` parameter.',
      operationId: 'actorTask_delete',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/input', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actorTask_input_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Get Actor task input',
      description: 'Returns the input of a given task.',
      operationId: 'actorTask_input_get',
    },
  })
  .put('/v2/actor-tasks/:actorTaskId/input', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actorTask_input_putBody,
    response: {
      200: V2Model.actorTask_input_putResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Update Actor task input',
      description:
        "Updates the input of a task using values specified by an object passed as\nJSON in the PUT payload.\n\nIf the object does not define a specific property, its value is not updated.\n\nThe response is the full task input as returned by the\n[Get Actor task input](/api/v2/actor-task-input-get) endpoint.\n\nThe request needs to specify the `Content-Type: application/json` HTTP\nheader!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\nFor details, see [Authentication](/api/v2#authentication).\n",
      operationId: 'actorTask_input_put',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/webhooks', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actorTask_webhooks_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: "Get list of Actor task's webhooks",
      description:
        'Gets the list of webhooks of a specific Actor task. The response is a JSON\nwith the list of objects, where each object contains basic information about a single webhook.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\n\nBy default, the records are sorted by the `createdAt` field in ascending\norder, to sort the records in descending order, use the `desc=1` parameter.\n',
      operationId: 'actorTask_webhooks_get',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actorTask_runs_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: "Get list of Actor task's runs",
      description:
        'Get a list of runs of a specific task. The response is a list of objects,\nwhere each object contains essential information about a single task run.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters,\nand it does not return more than a 1000 array elements.\n\nBy default, the records are sorted by the `startedAt` field in ascending\norder; therefore you can use pagination to incrementally fetch all records while\nnew ones are still being created. To sort the records in descending order, use\nthe `desc=1` parameter. You can also filter runs by status ([available\nstatuses](https://docs.apify.com/platform/actors/running/runs-and-builds#lifecycle)).\n',
      operationId: 'actorTask_runs_get',
    },
  })
  .post('/v2/actor-tasks/:actorTaskId/runs', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actorTask_runs_postBody,
    response: {
      201: V2Model.actorTask_runs_postResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Run Actor task',
      description:
        "Runs an Actor task and immediately returns without waiting for the run to\nfinish.\n\nOptionally, you can override the Actor input configuration by passing a JSON\nobject as the POST payload and setting the `Content-Type: application/json` HTTP header.\n\nNote that if the object in the POST payload does not define a particular\ninput property, the Actor run uses the default value defined by the task (or Actor's input\nschema if not defined by the task).\n\nThe response is the Actor Run object as returned by the [Get Actor run](/api/v2/actor-run-get) endpoint.\n\nIf you want to wait for the run to finish and receive the actual output of\nthe Actor run as the response, use the [Run Actor task synchronously and get key-value store record](/api/v2/actor-task-run-sync-post)\nor [Run Actor task synchronously and get dataset items](/api/v2/actor-task-run-sync-get-dataset-items-post)\nendpoint instead.\n\nTo fetch the Actor run results that are typically stored in the default\ndataset, you'll need to pass the ID received in the `defaultDatasetId` field\nreceived in the response JSON to the\n[Get dataset items](/api/v2/dataset-items-get) API endpoint.\n",
      operationId: 'actorTask_runs_post',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/run-sync', () => { throw new Error('Not implemented') }, {
    response: {
      201: V2Model.actorTask_runSync_getResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Run Actor task synchronously and get key-value store record (GET)',
      description:
        "Runs an Actor task and synchronously returns a key-value store record.\n\nThe response contains the record stored under the `OUTPUT` key in the run's\ndefault key-value store. This is a legacy approach that has been replaced by\nthe Actor [output object](https://docs.apify.com/platform/actors/development/actor-definition/output-schema#output-object-definition);\nActors aren't required to store a record under this key, so the response may\nnot contain any data. Use the `outputRecordKey` query parameter to return a\ndifferent record.\n\nThe run must finish in 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds\notherwise the HTTP request fails with a timeout error (this won't abort\nthe run itself).\n\nBeware that it might be impossible to maintain an idle HTTP connection for\nan extended period, due to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\n\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nTo run the Task asynchronously, use the\n[Run Actor task](/api/v2/actor-task-runs-post)\nendpoint instead.\n",
      operationId: 'actorTask_runSync_get',
    },
  })
  .post('/v2/actor-tasks/:actorTaskId/run-sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actorTask_runSync_postBody,
    response: {
      201: V2Model.actorTask_runSync_postResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Run Actor task synchronously and get key-value store record',
      description:
        "Runs an Actor task and synchronously returns a key-value store record.\n\nThe response contains the record stored under the `OUTPUT` key in the run's\ndefault key-value store. This is a legacy approach that has been replaced by\nthe Actor [output object](https://docs.apify.com/platform/actors/development/actor-definition/output-schema#output-object-definition);\nActors aren't required to store a record under this key, so the response may\nnot contain any data. Use the `outputRecordKey` query parameter to return a\ndifferent record.\n\nThe run must finish in 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds\notherwise the HTTP request fails with a timeout error (this won't abort\nthe run itself).\n\nOptionally, you can override the Actor input configuration by passing a JSON\nobject as the POST payload and setting the `Content-Type: application/json` HTTP header.\n\nNote that if the object in the POST payload does not define a particular\ninput property, the Actor run uses the default value defined by the task (or Actor's input\nschema if not defined by the task).\n\nBeware that it might be impossible to maintain an idle HTTP connection for\nan extended period, due to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\n\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nInput fields from Actor task configuration can be overloaded with values\npassed as the POST payload.\n\nJust make sure to specify `Content-Type` header to be `application/json` and\ninput to be an object.\n\nTo run the task asynchronously, use the [Run Actor task](/api/v2/actor-task-runs-post) API endpoint instead.\n",
      operationId: 'actorTask_runSync_post',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items', () => { throw new Error('Not implemented') }, {
    response: {
      201: V2Model.actorTask_runSyncGetDatasetItems_getResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Run Actor task synchronously and get dataset items (GET)',
      description:
        "Run a specific task and return its dataset items.\n\nThe run must finish in 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds\notherwise the HTTP request fails with a timeout error (this won't abort\nthe run itself).\n\nYou can send all the same options in parameters as the [Get dataset items](/api/v2/dataset-items-get) API endpoint.\n\nBeware that it might be impossible to maintain an idle HTTP connection for\nan extended period, due to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\n\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nTo run the Task asynchronously, use the [Run Actor task](/api/v2/actor-task-runs-post) endpoint\ninstead.\n",
      operationId: 'actorTask_runSyncGetDatasetItems_get',
    },
  })
  .post('/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actorTask_runSyncGetDatasetItems_postBody,
    response: {
      201: V2Model.actorTask_runSyncGetDatasetItems_postResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Run Actor task synchronously and get dataset items',
      description:
        "Runs an Actor task and synchronously returns its dataset items.\n\nThe run must finish in 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds\notherwise the HTTP request fails with a timeout error (this won't abort\nthe run itself).\n\nOptionally, you can override the Actor input configuration by passing a JSON\nobject as the POST payload and setting the `Content-Type: application/json` HTTP header.\n\nNote that if the object in the POST payload does not define a particular\ninput property, the Actor run uses the default value defined by the task (or the Actor's\ninput schema if not defined by the task).\n\nYou can send all the same options in parameters as the [Get dataset items](/api/v2/dataset-items-get) API endpoint.\n\nBeware that it might be impossible to maintain an idle HTTP connection for\nan extended period, due to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\n\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nInput fields from Actor task configuration can be overloaded with values\npassed as the POST payload.\n\nJust make sure to specify the `Content-Type` header as `application/json`\nand that the input is an object.\n\nTo run the task asynchronously, use the [Run Actor task](/api/v2/actor-task-runs-post) API endpoint instead.\n",
      operationId: 'actorTask_runSyncGetDatasetItems_post',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actorTask_runs_last_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Get last run of an Actor task',
      description:
        "This is not a single endpoint, but an entire group of endpoints that lets you to\nretrieve and manage the last run of given actor task or any of its default storages.\nAll the endpoints require an authentication token.\n\nThe base path represents the last actor task run object is:\n\n`/v2/actor-tasks/{actorTaskId}/runs/last{?token,status,origin}`\n\nUsing the `status` query parameter you can ensure to only get a run with a certain status\n(e.g. `status=SUCCEEDED`). Similarly, the `origin` query parameter filters runs by the means\nby which they were started (e.g. `origin=API`). The output of this endpoint and other query\nparameters are the same as in the [Get Actor run](/api/v2/actor-run-get) endpoint.\n\n##### Convenience endpoints for last Actor task run\n\n* [Last Actor task run's default dataset](/api/v2/last-actor-task-runs-default-dataset)\n\n* [Last Actor task run's default key-value store](/api/v2/last-actor-task-runs-default-key-value-store)\n\n* [Last Actor task run's default request queue](/api/v2/last-actor-task-runs-default-request-queue)\n\n* [Last Actor task run's log](/api/v2/last-actor-task-runs-log)\n",
      operationId: 'actorTask_runs_last_get',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/log', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor task run's log", 'Actor Runtime API/Actor tasks'],
      summary: "Get log of an Actor task's last run",
      description:
        "Retrieves last Actor task run's logs.\n\nThis endpoint is a shortcut for getting last Actor task run's log. Same as [Get Actor build or run log](/api/v2/log-get) endpoint.\n",
      operationId: 'actorTask_last_log_get',
    },
  })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/abort', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor task run's abort", 'Actor Runtime API/Actor tasks'],
      summary: 'Abort last run of an Actor task',
      description:
        "Aborts the last run of the specified Actor task and returns an object that\ncontains all the details about the run.\n\nThis endpoint is a shortcut for [Abort Actor run](/api/v2/actor-run-abort-post)\non the Actor task's last run. Only runs that are starting or running are aborted.\nFor runs with status `FINISHED`, `FAILED`, `ABORTING` and `TIMED-OUT` this call\ndoes nothing.\n",
      operationId: 'actorTask_runs_last_abort_post',
    },
  })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/metamorph', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.actorTask_runs_last_metamorph_postQuery,
    detail: {
      tags: ["Last Actor task run's metamorph"],
      summary: 'Metamorph last run of an Actor task',
      description:
        "Transforms the last run of the specified Actor task into a run of another Actor with\na new input.\n\nThis endpoint is a shortcut for [Metamorph Actor run](/api/v2/actor-run-metamorph-post)\non the Actor task's last run.\n",
      operationId: 'actorTask_runs_last_metamorph_post',
    },
  })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/reboot', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor task run's reboot", 'Actor Runtime API/Actor tasks'],
      summary: 'Reboot last run of an Actor task',
      description:
        "Reboots the last run of the specified Actor task and returns an object that\ncontains all the details about the rebooted run.\n\nThis endpoint is a shortcut for [Reboot Actor run](/api/v2/actor-run-reboot-post)\non the Actor task's last run. Only runs with status `RUNNING` can be rebooted. The run's\ncontainer will be restarted, so any data not persisted in the key-value store, dataset,\nor request queue will be lost.\n",
      operationId: 'actorTask_runs_last_reboot_post',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/dataset', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor task run's default dataset", 'Actor Runtime API/Datasets'],
      summary: "Get the default dataset of an Actor task's last run",
      description:
        "Returns the default dataset associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultDatasetId` and then using the\n[Get dataset](/api/v2/dataset-get) endpoint.\n",
      operationId: 'actorTask_runs_last_dataset_get',
    },
  })
  .put('/v2/actor-tasks/:actorTaskId/runs/last/dataset', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Update the default dataset of an Actor task's last run",
      description:
        "Updates the default dataset associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultDatasetId` and then using the\n[Update dataset](/api/v2/dataset-put) endpoint.\n",
      operationId: 'actorTask_runs_last_dataset_put',
    },
  })
  .delete('/v2/actor-tasks/:actorTaskId/runs/last/dataset', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Delete the default dataset of an Actor task's last run",
      description:
        "Deletes the default dataset associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultDatasetId` and then using the\n[Delete dataset](/api/v2/dataset-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_dataset_delete',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/dataset/items', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Get the default dataset items from an Actor task's last run",
      description:
        "Returns data stored in the default dataset of the last Actor task run in the desired format.\n\nThis endpoint is a shortcut that resolves the last task run's `defaultDatasetId` and proxies to the\n[Get dataset items](/api/v2/dataset-items-get) endpoint.\n",
      operationId: 'actorTask_runs_last_dataset_items_get',
    },
  })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/dataset/items', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Store items in the default dataset of an Actor task's last run",
      description:
        "Appends an item or an array of items to the end of the last Actor task run's default dataset.\n\nThis endpoint is a shortcut that resolves the last task run's `defaultDatasetId` and proxies to the\n[Store items in dataset](/api/v2/dataset-items-post) endpoint.\n\nTo save bandwidth and speed up your upload, you can send the request payload compressed and set the `Content-Encoding` header accordingly.\n\nBelow is a list of supported `Content-Encoding` types.\n\n* Brotli: `Content-Encoding: br`\n* Gzip: `Content-Encoding: gzip`\n* Zstandard: `Content-Encoding: zstd`\n* Deflate: `Content-Encoding: deflate`\n",
      operationId: 'actorTask_runs_last_dataset_items_post',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/dataset/statistics', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor task run's default dataset", 'Actor Runtime API/Datasets'],
      summary: "Get the default dataset statistics for an Actor task's last run",
      description:
        "Returns statistics for the last Actor task run's default dataset.\n\nThis endpoint is a shortcut that resolves the last task run's `defaultDatasetId` and proxies to the\n[Get dataset statistics](/api/v2/dataset-statistics-get) endpoint.\n",
      operationId: 'actorTask_runs_last_dataset_statistics_get',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor task run's default key-value store", 'Actor Runtime API/Key-value stores'],
      summary: "Get the default key-value store of an Actor task's last run",
      description:
        "Gets an object that contains all the details about the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Get key-value store](/api/v2/key-value-store-get) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_get',
    },
  })
  .put('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Update the default key-value store of an Actor task's last run",
      description:
        "Updates the default key-value store associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Update key-value store](/api/v2/key-value-store-put) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_put',
    },
  })
  .delete('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Delete the default key-value store of an Actor task's last run",
      description:
        "Deletes the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Delete key-value store](/api/v2/key-value-store-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_delete',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/keys', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Get list of keys in the default key-value store of an Actor task's last run",
      description:
        "Returns a list of keys for the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Get list of key-value store keys](/api/v2/key-value-store-keys-get) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_keys_get',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Download records from the default key-value store of an Actor task's last run",
      description:
        "Downloads all records from the default key-value store of the last Actor task run as a ZIP archive.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Download key-value store records](/api/v2/key-value-store-records-get) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_records_get',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Get record from the default key-value store of an Actor task's last run",
      description:
        "Gets a value stored under a specific key in the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Get key-value store record](/api/v2/key-value-store-record-get) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_record_get',
    },
  })
  .put('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Set record in the default key-value store of an Actor task's last run",
      description:
        "Stores a value under a specific key in the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Set key-value store record](/api/v2/key-value-store-record-put) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_record_put',
    },
  })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Set record in the default key-value store of an Actor task's last run (POST)",
      description:
        "Stores a value under a specific key in the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Set key-value store record (POST)](/api/v2/key-value-store-record-post) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_record_post',
    },
  })
  .delete('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Delete record from the default key-value store of an Actor task's last run",
      description:
        "Removes a record specified by a key from the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Delete key-value store record](/api/v2/key-value-store-record-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_record_delete',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/request-queue', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor task run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Get the default request queue of an Actor task's last run",
      description:
        "Returns the default request queue associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Get request queue](/api/v2/request-queue-get) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_get',
    },
  })
  .put('/v2/actor-tasks/:actorTaskId/runs/last/request-queue', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Update the default request queue of an Actor task's last run",
      description:
        "Updates the default request queue associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Update request queue](/api/v2/request-queue-put) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_put',
    },
  })
  .delete('/v2/actor-tasks/:actorTaskId/runs/last/request-queue', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Delete the default request queue of an Actor task's last run",
      description:
        "Deletes the default request queue associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Delete request queue](/api/v2/request-queue-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_delete',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/head', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Get the default request queue head for an Actor task's last run",
      description:
        "Returns the given number of first requests from the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Get request queue head](/api/v2/request-queue-head-get) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_head_get',
    },
  })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/head/lock', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor task run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Get and lock the default request queue head for an Actor task's last run",
      description:
        "Returns the given number of first requests from the default request queue of the last Actor task run\nand locks them for the given time.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Get and lock request queue head](/api/v2/request-queue-head-lock-post) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_head_lock_post',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "List requests in the default request queue of an Actor task's last run",
      description:
        "Returns a list of requests from the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[List requests in request queue](/api/v2/request-queue-requests-get) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_requests_get',
    },
  })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Add request to the default request queue of an Actor task's last run",
      description:
        "Adds a request to the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Add request to request queue](/api/v2/request-queue-requests-post) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_requests_post',
    },
  })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/batch', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor task run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Batch add requests to the default request queue of an Actor task's last run",
      description:
        "Adds requests to the default request queue of the last Actor task run in batch.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Batch add requests to request queue](/api/v2/request-queue-requests-batch-post) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_requests_batch_post',
    },
  })
  .delete('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/batch', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Batch delete requests from the default request queue of an Actor task's last run",
      description:
        "Batch-deletes requests from the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Batch delete requests from request queue](/api/v2/request-queue-requests-batch-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_requests_batch_delete',
    },
  })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/unlock', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Unlock requests in the default request queue of an Actor task's last run",
      description:
        "Unlocks requests in the default request queue of the last Actor task run that are currently locked by the client.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Unlock requests in request queue](/api/v2/request-queue-requests-unlock-post) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_requests_unlock_post',
    },
  })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor task run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Get request from the default request queue of an Actor task's last run",
      description:
        "Returns a request from the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Get request from request queue](/api/v2/request-queue-request-get) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_request_get',
    },
  })
  .put('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ["Last Actor task run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Update request in the default request queue of an Actor task's last run",
      description:
        "Updates a request in the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Update request in request queue](/api/v2/request-queue-request-put) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_request_put',
    },
  })
  .delete('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Delete request from the default request queue of an Actor task's last run",
      description:
        "Deletes a request from the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Delete request from request queue](/api/v2/request-queue-request-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_request_delete',
    },
  })
  .put('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId/lock', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: "Prolong lock on request in the default request queue of an Actor task's last run",
      description:
        "Prolongs a request lock in the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Prolong lock on request in request queue](/api/v2/request-queue-request-lock-put) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_request_lock_put',
    },
  })
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId/lock',
    () => { throw new Error('Not implemented') },
    {
      detail: {
        tags: [],
        summary: "Delete lock on request in the default request queue of an Actor task's last run",
        description:
          "Deletes a request lock in the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Delete lock on request in request queue](/api/v2/request-queue-request-lock-delete) endpoint.\n",
        operationId: 'actorTask_runs_last_requestQueue_request_lock_delete',
      },
    },
  )
  .get('/v2/actor-runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.actorRuns_getQuery,
    response: {
      200: V2Model.actorRuns_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: "Get list of user's Actor runs",
      description:
        'Gets a list of all runs for a user. The response is a list of objects, where\neach object contains basic information about a single Actor run.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 array elements.\n\nBy default, the records are sorted by the `startedAt` field in ascending\norder. Therefore, you can use pagination to incrementally fetch all records while\nnew ones are still being created. To sort the records in descending order, use\n`desc=1` parameter. You can also filter runs by `startedAt`` and `status`` fields ([available\nstatuses](https://docs.apify.com/platform/actors/running/runs-and-builds#lifecycle)).\n',
      operationId: 'actorRuns_get',
    },
  })
  .get('/v2/actor-runs/:runId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.actorRun_getParams,
    query: V2Model.actorRun_getQuery,
    response: {
      200: V2Model.actorRun_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: V2Model.actorRun_getResponse408,
      429: t.Void(),
    },
    detail: {
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Get Actor run',
      description:
        'This is not a single endpoint, but an entire group of endpoints that lets\nyou retrieve the run or any of its default storages.\n\n##### Convenience endpoints for Actor run default storages\n\n* [Default dataset](/api/v2/default-dataset)\n\n* [Default key-value store](/api/v2/default-key-value-store)\n\n* [Default request queue](/api/v2/default-request-queue)\n\nGets an object that contains all the details about a\nspecific run of an Actor.\n\nBy passing the optional `waitForFinish` parameter the API endpoint will synchronously wait\nfor the run to finish. This is useful to avoid periodic polling when waiting for Actor run to complete.\nNote that the first response after completion can still show preliminary `stats`, costs, and event counts.\nFor stable figures, wait about 10 seconds and call the endpoint again.\n\nThis endpoint does not require the authentication token. Instead, calls are authenticated using a hard-to-guess ID of the run. However,\nif you access the endpoint without the token, certain attributes, such as `usageUsd` and `usageTotalUsd`, will be hidden.\n',
      operationId: 'actorRun_get',
    },
  })
  .put('/v2/actor-runs/:runId', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.actorRun_putBody,
    response: {
      200: V2Model.actorRun_putResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Update Actor run',
      description:
        "This endpoint can be used to update both the run's status message and to configure its general resource access level.\n\n**Status message:**\n\nYou can set a single status message on your run that will be displayed in\nthe Apify Console UI. During an Actor run, you will typically do this in order\nto inform users of your Actor about the Actor's progress.\n\nThe request body must contain `runId` and `statusMessage` properties. The\n`isStatusMessageTerminal` property is optional and it indicates if the\nstatus message is the very last one. In the absence of a status message, the\nplatform will try to substitute sensible defaults.\n\n**General resource access:**\n\nYou can also update the run's general resource access setting, which determines who can view the run and its related data.\n\nAllowed values:\n\n* `FOLLOW_USER_SETTING` - The run inherits the general access setting from the account level.\n* `ANYONE_WITH_ID_CAN_READ` - The run can be viewed anonymously by anyone who has its ID.\n* `RESTRICTED` - Only users with explicit access to the resource can access the run.\n\nWhen a run is accessible anonymously, all of the run's default storages and logs also become accessible anonymously.\n",
      operationId: 'actorRun_put',
    },
  })
  .delete('/v2/actor-runs/:runId', () => { throw new Error('Not implemented') }, {
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Delete Actor run',
      description:
        'Delete the run. Only finished runs can be deleted. Only the person or\norganization that initiated the run can delete it.\n',
      operationId: 'actorRun_delete',
    },
  })
  .post('/v2/actor-runs/:runId/abort', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.actorRun_abort_postQuery,
    detail: {
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Abort Actor run',
      description:
        'Aborts an Actor run and returns an object that contains all the details\nabout the run.\n\nOnly runs that are starting or running are aborted. For runs with status\n`FINISHED`, `FAILED`, `ABORTING` and `TIMED-OUT` this call does nothing.\n',
      operationId: 'actorRun_abort_post',
    },
  })
  .post('/v2/actor-runs/:runId/metamorph', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.actorRun_metamorph_postQuery,
    detail: {
      tags: ['Actor runs'],
      summary: 'Metamorph Actor run',
      description:
        'Transforms an Actor run into a run of another Actor with a new input.\n\nThis is useful if you want to use another Actor to finish the work\nof your current Actor run, without the need to create a completely new run\nand waiting for its finish.\n\nFor the users of your Actors, the metamorph operation is transparent, they\nwill just see your Actor got the work done.\n\nInternally, the system stops the Docker container corresponding to the Actor\nrun and starts a new container using a different Docker image.\n\nAll the default storages are preserved and the new input is stored under the\n`INPUT-METAMORPH-1` key in the same default key-value store.\n\nFor more information, see the [Actor docs](https://docs.apify.com/platform/actors/development/programming-interface/metamorph).\n',
      operationId: 'actorRun_metamorph_post',
    },
  })
  .post('/v2/actor-runs/:runId/reboot', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Reboot Actor run',
      description:
        "Reboots an Actor run and returns an object that contains all the details\nabout the rebooted run.\n\nOnly runs that are running, i.e. runs with status `RUNNING` can be rebooted.\n\nThe run's container will be restarted, so any data not persisted in the\nkey-value store, dataset, or request queue will be lost.\n",
      operationId: 'actorRun_reboot_post',
    },
  })
  .post('/v2/actor-runs/:runId/resurrect', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Resurrect Actor run',
      description:
        'Resurrects a finished Actor run and returns an object that contains all the details about the resurrected run.\nOnly finished runs, that is, runs with status `SUCCEEDED`, `FAILED`, `ABORTED` and `TIMED-OUT` can be resurrected.\nRun status will be updated to RUNNING and its container will be restarted with the same storages\n(the same behaviour as when the run gets migrated to the new server).\n\nFor more information, see the [Actor docs](https://docs.apify.com/platform/actors/running/runs-and-builds#resurrect-a-finished-run).\n',
      operationId: 'PostResurrectRun',
    },
  })
  .post('/v2/actor-runs/:runId/charge', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.PostChargeRunHeaders,
    body: V2Model.PostChargeRunBody,
    response: {
      201: V2Model.PostChargeRunResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Charge events in Actor run',
      description:
        "Charge for events in the run of your [pay-per-event Actor](/actors/monetize/pay-per-event).\nThe event you are charging for must be one of the configured events in your Actor. If the Actor is not set up as pay per event, or if the event is not configured,\nthe endpoint will return an error. The endpoint must be called from the Actor run itself, with the API token provided to the run at startup in the `APIFY_TOKEN` environment variable.\n\nTo charge a request to a multi-tenant Server Actor, set `requestId` to the request's `X-Actor-Request-ID` header value.\nSee [Charge for a request](/actors/monetize/server-actors#charge-for-a-request).\n",
      operationId: 'PostChargeRun',
    },
  })
  .get('/v2/actor-runs/:runId/dataset', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Default dataset', 'Actor Runtime API/Datasets'],
      summary: 'Get the default dataset of an Actor run',
      description:
        "Returns the default dataset associated with an Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultDatasetId` and then using the\n[Get dataset](/api/v2/dataset-get) endpoint.\n",
      operationId: 'actorRun_dataset_get',
    },
  })
  .put('/v2/actor-runs/:runId/dataset', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Update the default dataset of an Actor run',
      description:
        "Updates the default dataset associated with an Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultDatasetId` and then using the\n[Update dataset](/api/v2/dataset-put) endpoint.\n",
      operationId: 'actorRun_dataset_put',
    },
  })
  .delete('/v2/actor-runs/:runId/dataset', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Delete the default dataset of an Actor run',
      description:
        "Deletes default dataset associated with an Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultDatasetId` and then using the\n[Delete dataset](/api/v2/dataset-delete) endpoint.\n",
      operationId: 'actorRun_dataset_delete',
    },
  })
  .get('/v2/actor-runs/:runId/dataset/items', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Get the default dataset items from an Actor run',
      description:
        "Returns data stored in the default dataset of the Actor run in the desired format.\n\nThis endpoint is a shortcut that resolves the run's `defaultDatasetId` and proxies to the\n[Get dataset items](/api/v2/dataset-items-get) endpoint.\n",
      operationId: 'actorRun_dataset_items_get',
    },
  })
  .post('/v2/actor-runs/:runId/dataset/items', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Store items in the default dataset of an Actor run',
      description:
        "Appends an item or an array of items to the end of the Actor run's default dataset.\n\nThis endpoint is a shortcut that resolves the run's `defaultDatasetId` and proxies to the\n[Store items in dataset](/api/v2/dataset-items-post) endpoint.\n\nTo save bandwidth and speed up your upload, you can send the request payload compressed and set the `Content-Encoding` header accordingly.\n\nBelow is a list of supported `Content-Encoding` types.\n\n* Brotli: `Content-Encoding: br`\n* Gzip: `Content-Encoding: gzip`\n* Zstandard: `Content-Encoding: zstd`\n* Deflate: `Content-Encoding: deflate`\n",
      operationId: 'actorRun_dataset_items_post',
    },
  })
  .get('/v2/actor-runs/:runId/dataset/statistics', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Default dataset', 'Actor Runtime API/Datasets'],
      summary: 'Get the default dataset statistics for an Actor run',
      description:
        "Returns statistics for the Actor run's default dataset.\n\nThis endpoint is a shortcut that resolves the run's `defaultDatasetId` and proxies to the\n[Get dataset statistics](/api/v2/dataset-statistics-get) endpoint.\n",
      operationId: 'actorRun_dataset_statistics_get',
    },
  })
  .get('/v2/actor-runs/:runId/key-value-store', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Default key-value store', 'Actor Runtime API/Key-value stores'],
      summary: 'Get the default key-value store of an Actor run',
      description:
        "Gets an object that contains all the details about the default key-value\nstore.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Get key-value store](/api/v2/key-value-store-get) endpoint.\n",
      operationId: 'actorRun_keyValueStore_get',
    },
  })
  .put('/v2/actor-runs/:runId/key-value-store', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Update the default key-value store of an Actor run',
      description:
        "Updates the default key-value store's name and general resource access level using a value specified by a JSON object\npassed in the PUT payload.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Update key-value store](/api/v2/key-value-store-put) endpoint.\n",
      operationId: 'actorRun_keyValueStore_put',
    },
  })
  .delete('/v2/actor-runs/:runId/key-value-store', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Delete the default key-value store of an Actor run',
      description:
        "Delete the default key-value store.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Delete key-value store](/api/v2/key-value-store-delete) endpoint.\n",
      operationId: 'actorRun_keyValueStore_delete',
    },
  })
  .get('/v2/actor-runs/:runId/key-value-store/keys', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Get list of keys in the default key-value store of an Actor run',
      description:
        "Returns a list of keys for the default key-value store of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Get list of key-value store keys](/api/v2/key-value-store-keys-get) endpoint.\n",
      operationId: 'actorRun_keyValueStore_keys_get',
    },
  })
  .get('/v2/actor-runs/:runId/key-value-store/records', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Download records from the default key-value store of an Actor run',
      description:
        "Downloads all records from the default key-value store of the Actor run as a ZIP archive.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Download key-value store records](/api/v2/key-value-store-records-get) endpoint.\n",
      operationId: 'actorRun_keyValueStore_records_get',
    },
  })
  .get('/v2/actor-runs/:runId/key-value-store/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Get record from the default key-value store of an Actor run',
      description:
        "Gets a value stored under a specific key in the default key-value store of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Get key-value store record](/api/v2/key-value-store-record-get) endpoint.\n",
      operationId: 'actorRun_keyValueStore_record_get',
    },
  })
  .put('/v2/actor-runs/:runId/key-value-store/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Set record in the default key-value store of an Actor run',
      description:
        "Stores a value under a specific key in the default key-value store of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Set key-value store record](/api/v2/key-value-store-record-put) endpoint.\n",
      operationId: 'actorRun_keyValueStore_record_put',
    },
  })
  .post('/v2/actor-runs/:runId/key-value-store/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Set record in the default key-value store of an Actor run (POST)',
      description:
        "Stores a value under a specific key in the default key-value store of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Set key-value store record (POST)](/api/v2/key-value-store-record-post) endpoint.\n",
      operationId: 'actorRun_keyValueStore_record_post',
    },
  })
  .delete('/v2/actor-runs/:runId/key-value-store/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Delete record from the default key-value store of an Actor run',
      description:
        "Removes a record specified by a key from the default key-value store of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Delete key-value store record](/api/v2/key-value-store-record-delete) endpoint.\n",
      operationId: 'actorRun_keyValueStore_record_delete',
    },
  })
  .get('/v2/actor-runs/:runId/request-queue', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Default request queue', 'Actor Runtime API/Request queues'],
      summary: 'Get the default request queue of an Actor run',
      description:
        "Returns the default request queue associated with an Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Get request queue](/api/v2/request-queue-get) endpoint.\n",
      operationId: 'actorRun_requestQueue_get',
    },
  })
  .put('/v2/actor-runs/:runId/request-queue', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Update the default request queue of an Actor run',
      description:
        "Updates the default request queue associated with an Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Update request queue](/api/v2/request-queue-put) endpoint.\n",
      operationId: 'actorRun_requestQueue_put',
    },
  })
  .delete('/v2/actor-runs/:runId/request-queue', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Delete the default request queue of an Actor run',
      description:
        "Deletes the default request queue associated with an Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Delete request queue](/api/v2/request-queue-delete) endpoint.\n",
      operationId: 'actorRun_requestQueue_delete',
    },
  })
  .get('/v2/actor-runs/:runId/request-queue/requests', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'List requests in the default request queue of an Actor run',
      description:
        "Returns a list of requests from the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[List requests in request queue](/api/v2/request-queue-requests-get) endpoint.\n",
      operationId: 'actorRun_requestQueue_requests_get',
    },
  })
  .post('/v2/actor-runs/:runId/request-queue/requests', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Add request to the default request queue of an Actor run',
      description:
        "Adds a request to the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Add request to request queue](/api/v2/request-queue-requests-post) endpoint.\n",
      operationId: 'actorRun_requestQueue_requests_post',
    },
  })
  .post('/v2/actor-runs/:runId/request-queue/requests/batch', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Default request queue', 'Actor Runtime API/Request queues'],
      summary: 'Batch add requests to the default request queue of an Actor run',
      description:
        "Adds requests to the default request queue of the Actor run in batch.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Batch add requests to request queue](/api/v2/request-queue-requests-batch-post) endpoint.\n",
      operationId: 'actorRun_requestQueue_requests_batch_post',
    },
  })
  .delete('/v2/actor-runs/:runId/request-queue/requests/batch', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Batch delete requests from the default request queue of an Actor run',
      description:
        "Batch-deletes requests from the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Batch delete requests from request queue](/api/v2/request-queue-requests-batch-delete) endpoint.\n",
      operationId: 'actorRun_requestQueue_requests_batch_delete',
    },
  })
  .post('/v2/actor-runs/:runId/request-queue/requests/unlock', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Unlock requests in the default request queue of an Actor run',
      description:
        "Unlocks requests in the default request queue of the Actor run that are currently locked by the client.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Unlock requests in request queue](/api/v2/request-queue-requests-unlock-post) endpoint.\n",
      operationId: 'actorRun_requestQueue_requests_unlock_post',
    },
  })
  .get('/v2/actor-runs/:runId/request-queue/requests/:requestId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Default request queue', 'Actor Runtime API/Request queues'],
      summary: 'Get request from the default request queue of an Actor run',
      description:
        "Returns a request from the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Get request from request queue](/api/v2/request-queue-request-get) endpoint.\n",
      operationId: 'actorRun_requestQueue_request_get',
    },
  })
  .put('/v2/actor-runs/:runId/request-queue/requests/:requestId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Default request queue', 'Actor Runtime API/Request queues'],
      summary: 'Update request in the default request queue of an Actor run',
      description:
        "Updates a request in the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Update request in request queue](/api/v2/request-queue-request-put) endpoint.\n",
      operationId: 'actorRun_requestQueue_request_put',
    },
  })
  .delete('/v2/actor-runs/:runId/request-queue/requests/:requestId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Delete request from the default request queue of an Actor run',
      description:
        "Deletes a request from the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Delete request from request queue](/api/v2/request-queue-request-delete) endpoint.\n",
      operationId: 'actorRun_requestQueue_request_delete',
    },
  })
  .put('/v2/actor-runs/:runId/request-queue/requests/:requestId/lock', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Prolong lock on request in the default request queue of an Actor run',
      description:
        "Prolongs a request lock in the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Prolong lock on request in request queue](/api/v2/request-queue-request-lock-put) endpoint.\n",
      operationId: 'actorRun_requestQueue_request_lock_put',
    },
  })
  .delete('/v2/actor-runs/:runId/request-queue/requests/:requestId/lock', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Delete lock on request in the default request queue of an Actor run',
      description:
        "Deletes a request lock in the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Delete lock on request in request queue](/api/v2/request-queue-request-lock-delete) endpoint.\n",
      operationId: 'actorRun_requestQueue_request_lock_delete',
    },
  })
  .get('/v2/actor-runs/:runId/request-queue/head', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Get the default request queue head for an Actor run',
      description:
        "Returns the given number of first requests from the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Get request queue head](/api/v2/request-queue-head-get) endpoint.\n",
      operationId: 'actorRun_requestQueue_head_get',
    },
  })
  .post('/v2/actor-runs/:runId/request-queue/head/lock', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Default request queue', 'Actor Runtime API/Request queues'],
      summary: 'Get and lock the default request queue head for an Actor run',
      description:
        "Returns the given number of first requests from the default request queue of the Actor run\nand locks them for the given time.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Get and lock request queue head](/api/v2/request-queue-head-lock-post) endpoint.\n",
      operationId: 'actorRun_requestQueue_head_lock_post',
    },
  })
  .get('/v2/actor-runs/:runId/log', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Get log of an Actor run',
      description:
        "Retrieves Actor run's logs.\n\nThis endpoint is a shortcut for getting the run's log. Same as [Get Actor build or run log](/api/v2/log-get) endpoint.\n",
      operationId: 'actorRun_log_get',
    },
  })
  .get('/v2/actor-builds', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actorBuilds_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor builds', 'Actor Runtime API/Actor builds'],
      summary: "Get list of user's Actor builds",
      description:
        'Gets a list of all builds for a user. The response is a JSON array of\nobjects, where each object contains basic information about a single build.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\n\nBy default, the records are sorted by the `startedAt` field in ascending\norder. Therefore, you can use pagination to incrementally fetch all builds while\nnew ones are still being started. To sort the records in descending order, use\nthe `desc=1` parameter.\n',
      operationId: 'actorBuilds_get',
    },
  })
  .get('/v2/actor-builds/:buildId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.actorBuild_getParams,
    query: V2Model.actorBuild_getQuery,
    response: {
      200: V2Model.actorBuild_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor builds', 'Actor Runtime API/Actor builds'],
      summary: 'Get Actor build',
      description:
        'Gets an object that contains all the details about a specific build of an\nActor.\n\nBy passing the optional `waitForFinish` parameter the API endpoint will\nsynchronously wait for the build to finish. This is useful to avoid periodic\npolling when waiting for an Actor build to finish.\n\nThis endpoint does not require the authentication token. Instead, calls are authenticated using a hard-to-guess ID of the build. However,\nif you access the endpoint without the token, certain attributes, such as `usageUsd` and `usageTotalUsd`, will be hidden.\n',
      operationId: 'actorBuild_get',
    },
  })
  .delete('/v2/actor-builds/:buildId', () => { throw new Error('Not implemented') }, {
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor builds', 'Actor Runtime API/Actor builds'],
      summary: 'Delete Actor build',
      description:
        'Delete the build. The build that is the current default build for the Actor\ncannot be deleted.\n\nOnly users with build permissions for the Actor can delete builds.\n',
      operationId: 'actorBuild_delete',
    },
  })
  .post('/v2/actor-builds/:buildId/abort', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actorBuild_abort_postResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor builds', 'Actor Runtime API/Actor builds'],
      summary: 'Abort Actor build',
      description:
        'Aborts an Actor build and returns an object that contains all the details\nabout the build.\n\nOnly builds that are starting or running are aborted. For builds with status\n`FINISHED`, `FAILED`, `ABORTING` and `TIMED-OUT` this call does nothing.\n',
      operationId: 'actorBuild_abort_post',
    },
  })
  .get('/v2/actor-builds/:buildId/log', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Actor builds', 'Actor Runtime API/Actor builds'],
      summary: "Get Actor build's log",
      description:
        "Retrieves Actor build's logs.\n\nThis endpoint is a shortcut for getting the build's log. Same as [Get Actor build or run log](/api/v2/log-get) endpoint.\n",
      operationId: 'actorBuild_log_get',
    },
  })
  .get('/v2/actor-builds/:buildId/openapi.json', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.actorBuild_openapi_json_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actor builds'],
      summary: 'Get OpenAPI definition of Actor build',
      description:
        "Get the OpenAPI definition for Actor builds. Two similar endpoints are available:\n\n- [Get OpenAPI definition of Actor build](/api/v2/actor-openapi-json-get) (`/v2/actors/{actorId}/builds/{buildId}/openapi.json`): Requires both `actorId` and `buildId`. Use `default` as the `buildId` to get the OpenAPI schema for the default Actor build.\n- [Get OpenAPI definition of Actor build](/api/v2/actor-build-openapi-json-get) (`/v2/actor-builds/{buildId}/openapi.json`): Requires only `buildId`.\n\nGet the OpenAPI definition for a specific Actor build.\n\nThis endpoint doesn't require the authentication token if the Actor is public or if the build's owner has\n[general resource access](https://docs.apify.com/account/collaboration/general-resource-access) set to\n**Anyone with ID can read**. Otherwise, the token must have access to the build.\n\n:::note\n\nYou can also use the [Get OpenAPI definition of Actor build](/api/v2/actor-openapi-json-get) endpoint (`/v2/actors/{actorId}/builds/{buildId}/openapi.json`) to get the OpenAPI definition for a build.\n\n:::\n",
      operationId: 'actorBuild_openapi_json_get',
    },
  })
  .get('/v2/actor-oauth-accounts/:connectionId/accounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.actorOAuthAccounts_getParams,
    response: {
      200: V2Model.actorOAuthAccounts_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors'],
      summary: 'Get list of Actor OAuth accounts',
      description:
        'Gets the accounts you connected through the Actor OAuth connection, including their OAuth tokens. Only accounts\nthat finished authorization are returned.\n\nThere are at most 5 accounts per user and connection, so the list is not paginated.\n',
      operationId: 'actorOAuthAccounts_get',
    },
  })
  .get('/v2/actor-oauth-accounts/:connectionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.actorOAuthAccount_getParams,
    response: {
      200: V2Model.actorOAuthAccount_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Actors'],
      summary: 'Get Actor OAuth account',
      description:
        "Gets an account connected through an Actor OAuth connection, including its OAuth tokens.\n\nThis endpoint only accepts the API token of an Actor run (the `APIFY_TOKEN` environment variable of the run).\nThe run must belong to the Actor that the account's OAuth connection is configured on, and the account must\nbelong to the user the run's token acts for. Any other token gets a `403` error.\n",
      operationId: 'actorOAuthAccount_get',
    },
  })
  .get('/v2/key-value-stores', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.keyValueStores_getQuery,
    response: {
      200: V2Model.keyValueStores_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Storage/Key-value stores', 'Actor Runtime API/Key-value stores'],
      summary: 'Get list of key-value stores',
      description:
        'Gets the list of key-value stores owned by the user.\n\nThe response is a list of objects, where each objects contains a basic\ninformation about a single key-value store.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 array elements.\n\nBy default, the records are sorted by the `createdAt` field in ascending\norder, therefore you can use pagination to incrementally fetch all key-value stores\nwhile new ones are still being created. To sort the records in descending order, use\nthe `desc=1` parameter.\n',
      operationId: 'keyValueStores_get',
    },
  })
  .post('/v2/key-value-stores', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.keyValueStores_postQuery,
    response: {
      200: V2Model.keyValueStores_postResponse200,
      201: V2Model.keyValueStores_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Storage/Key-value stores', 'Actor Runtime API/Key-value stores'],
      summary: 'Create key-value store',
      description:
        'Creates a key-value store and returns its object. The response is the same\nobject as returned by the [Get key-value store](/api/v2/key-value-store-get)\nendpoint.\n\nKeep in mind that data stored under unnamed store follows [data retention\nperiod](https://docs.apify.com/platform/storage#data-retention).\n\nIt creates a store with the given name if the parameter name is used.\nIf there is another store with the same name, the endpoint does not create a\nnew one and returns the existing object instead.\n',
      operationId: 'keyValueStores_post',
    },
  })
  .get('/v2/key-value-stores/:storeId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Get key-value store',
      description:
        'Gets an object that contains all the details about a specific key-value\nstore.\n',
      operationId: 'keyValueStore_get',
    },
  })
  .put('/v2/key-value-stores/:storeId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Update key-value store',
      description:
        "Updates a key-value store's name and general resource access level using a value specified by a JSON object\npassed in the PUT payload.\n\nThe response is the updated key-value store object, as returned by the [Get key-value store](/api/v2/key-value-store-get) API endpoint.\n",
      operationId: 'keyValueStore_put',
    },
  })
  .delete('/v2/key-value-stores/:storeId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Delete key-value store',
      description: 'Deletes a key-value store.',
      operationId: 'keyValueStore_delete',
    },
  })
  .get('/v2/key-value-stores/:storeId/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.keyValueStore_keys_getParams,
    query: V2Model.keyValueStore_keys_getQuery,
    detail: {
      tags: [],
      summary: 'Get list of key-value store keys',
      description:
        'Returns a list of objects describing keys of a given key-value store, as\nwell as some information about the values (e.g. size).\n\nThis endpoint is paginated using `exclusiveStartKey` and `limit` parameters\n- see [Pagination](/api/v2#using-key) for more details.\n',
      operationId: 'keyValueStore_keys_get',
    },
  })
  .get('/v2/key-value-stores/:storeId/records', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.keyValueStore_records_getQuery,
    detail: {
      tags: [],
      summary: 'Download key-value store records',
      description:
        'Downloads all records from the key-value store as a ZIP archive.\nEach record is stored as a separate file in the archive, with the filename equal to the record key.\n\nYou can optionally filter the records by `collection` or `prefix` to download only a subset of the store.\n',
      operationId: 'keyValueStore_records_get',
    },
  })
  .get('/v2/key-value-stores/:storeId/records/:recordKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.keyValueStore_record_getParams,
    query: V2Model.keyValueStore_record_getQuery,
    detail: {
      tags: [],
      summary: 'Get key-value store record',
      description:
        'Gets a value stored in the key-value store under a specific key.\n\nThe response body has the same `Content-Encoding` header as it was set in\n[Set key-value store record](/api/v2/key-value-store-record-put).\n\nIf the request does not define the `Accept-Encoding` HTTP header with the\nright encoding, the record will be decompressed.\n\nMost HTTP clients support decompression by default. After using the HTTP\nclient with decompression support, the `Accept-Encoding` header is set by\nthe client and body is decompressed automatically.\n\nPlease note that for security reasons, Apify API can perform small modifications\nto HTML documents before they are served via this endpoint. To fetch the raw HTML\ncontent without any modifications, use the `attachment` query parameter.\n',
      operationId: 'keyValueStore_record_get',
    },
  })
  .put('/v2/key-value-stores/:storeId/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Set key-value store record',
      description:
        'Stores a value under a specific key to the key-value store.\n\nThe value is passed as the PUT payload and it is stored with a MIME content\ntype defined by the `Content-Type` header and with encoding defined by the\n`Content-Encoding` header.\n\nTo save bandwidth, storage, and speed up your upload, send the request\npayload compressed with Gzip compression and add the `Content-Encoding: gzip`\nheader. It is possible to set up another compression type with `Content-Encoding`\nrequest header.\n\nBelow is a list of supported `Content-Encoding` types.\n\n* Brotli compression: `Content-Encoding: br`\n* Gzip compression: `Content-Encoding: gzip`\n* Zstandard compression: `Content-Encoding: zstd`\n* Deflate compression: `Content-Encoding: deflate`\n',
      operationId: 'keyValueStore_record_put',
    },
  })
  .post('/v2/key-value-stores/:storeId/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Set key-value store record (POST)',
      description:
        'Stores a value under a specific key to the key-value store.\n\nThis endpoint is an alias for the [Set key-value store record](/api/v2/key-value-store-record-put) endpoint and behaves identically.\n',
      operationId: 'keyValueStore_record_post',
    },
  })
  .delete('/v2/key-value-stores/:storeId/records/:recordKey', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Delete key-value store record',
      description: 'Removes a record specified by a key from the key-value store.',
      operationId: 'keyValueStore_record_delete',
    },
  })
  .head('/v2/key-value-stores/:storeId/records/:recordKey', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), '<<': t.Void() },
    detail: {
      tags: [],
      summary: 'Check if key-value store record exists',
      description: 'Check if a value is stored in the key-value store under a specific key.\n',
      operationId: 'keyValueStore_record_head',
    },
  })
  .get('/v2/datasets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.datasets_getQuery,
    response: {
      200: V2Model.datasets_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Storage/Datasets', 'Actor Runtime API/Datasets'],
      summary: 'Get list of datasets',
      description:
        "Lists all of a user's datasets.\n\nThe response is a JSON array of objects,\nwhere each object contains basic information about one dataset.\n\nBy default, the objects are sorted by the `createdAt` field in ascending\norder, therefore you can use pagination to incrementally fetch all datasets while new\nones are still being created. To sort them in descending order, use `desc=1`\nparameter. The endpoint supports pagination using `limit` and `offset`\nparameters and it will not return more than 1000 array elements.\n",
      operationId: 'datasets_get',
    },
  })
  .post('/v2/datasets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.datasets_postQuery,
    response: {
      200: V2Model.datasets_postResponse200,
      201: V2Model.datasets_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Storage/Datasets', 'Actor Runtime API/Datasets'],
      summary: 'Create dataset',
      description:
        'Creates a dataset and returns its object.\nKeep in mind that data stored under unnamed dataset follows [data retention period](https://docs.apify.com/platform/storage#data-retention).\nIt creates a dataset with the given name if the parameter name is used.\nIf a dataset with the given name already exists then returns its object.\n',
      operationId: 'datasets_post',
    },
  })
  .get('/v2/datasets/:datasetId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Get dataset',
      description:
        'Returns dataset object for given dataset ID.\n\nThis does not return dataset items, only information about the storage itself.\nTo retrieve dataset items, use the [Get dataset items](/api/v2/dataset-items-get) endpoint.\n\n:::note\n\nKeep in mind that attributes `itemCount` and `cleanItemCount` are not propagated right away after data are pushed into a dataset.\n\n:::\n\nThere is a short period (up to 5 seconds) during which these counters may not match with exact counts in dataset items.\n',
      operationId: 'dataset_get',
    },
  })
  .put('/v2/datasets/:datasetId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Update dataset',
      description:
        "Updates a dataset's name and general resource access level using a value specified by a JSON object passed in the PUT payload.\nThe response is the updated dataset object, as returned by the [Get dataset](/api/v2/dataset-get) API endpoint.\n",
      operationId: 'dataset_put',
    },
  })
  .delete('/v2/datasets/:datasetId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Delete dataset',
      description: 'Deletes a specific dataset.',
      operationId: 'dataset_delete',
    },
  })
  .get('/v2/datasets/:datasetId/items', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Storage/Datasets', 'Actor Runtime API/Datasets'],
      summary: 'Get dataset items',
      description:
        'Returns data stored in the dataset in a desired format.\n\n### Response format\n\nThe format of the response depends on <code>format</code> query parameter.\n\nThe <code>format</code> parameter can have one of the following values:\n<code>json</code>, <code>jsonl</code>, <code>xml</code>, <code>html</code>,\n<code>csv</code>, <code>xlsx</code> and <code>rss</code>.\n\nThe following table describes how each format is treated.\n\n<table>\n  <tr>\n    <th>Format</th>\n    <th>Items</th>\n  </tr>\n  <tr>\n    <td><code>json</code></td>\n    <td rowspan="3">The response is a JSON, JSONL or XML array of raw item objects.</td>\n  </tr>\n  <tr>\n    <td><code>jsonl</code></td>\n  </tr>\n  <tr>\n    <td><code>xml</code></td>\n  </tr>\n  <tr>\n    <td><code>html</code></td>\n    <td rowspan="3">The response is a HTML, CSV or XLSX table, where columns correspond to the\n    properties of the item and rows correspond to each dataset item.</td>\n  </tr>\n  <tr>\n    <td><code>csv</code></td>\n  </tr>\n  <tr>\n    <td><code>xlsx</code></td>\n  </tr>\n  <tr>\n    <td><code>rss</code></td>\n    <td colspan="2">The response is a RSS file. Each item is displayed as child elements of one\n    <code>&lt;item&gt;</code>.</td>\n  </tr>\n</table>\n\nNote that CSV, XLSX and HTML tables are limited to 2000 columns and the column names cannot be longer than 200 characters.\nJSON, XML and RSS formats do not have such restrictions.\n\n### Hidden fields\n\nThe top-level fields starting with the `#` character are considered hidden.\nThese are useful to store debugging information and can be omitted from the output by providing the `skipHidden=1` or `clean=1` query parameters.\nFor example, if you store the following object to the dataset:\n\n```\n{\n    productName: "iPhone Xs",\n    description: "Welcome to the big screens."\n    #debug: {\n        url: "https://www.apple.com/lae/iphone-xs/",\n        crawledAt: "2019-01-21T16:06:03.683Z"\n    }\n}\n```\n\nThe `#debug` field will be considered as hidden and can be omitted from the\nresults. This is useful to\nprovide nice cleaned data to end users, while keeping debugging info\navailable if needed. The Dataset object\nreturned by the API contains the number of such clean items in the`dataset.cleanItemCount` property.\n\n### XML format extension\n\nWhen exporting results to XML or RSS formats, the names of object properties become XML tags and the corresponding values become tag\'s children. For example, the following JavaScript object:\n\n```\n{\n    name: "Paul Newman",\n    address: [\n        { type: "home", street: "21st", city: "Chicago" },\n        { type: "office", street: null, city: null }\n    ]\n}\n```\n\nwill be transformed to the following XML snippet:\n\n```\n<name>Paul Newman</name>\n<address>\n  <type>home</type>\n  <street>21st</street>\n  <city>Chicago</city>\n</address>\n<address>\n  <type>office</type>\n  <street/>\n  <city/>\n</address>\n```\n\nIf the JavaScript object contains a property named `@` then its sub-properties are exported as attributes of the parent XML\nelement.\nIf the parent XML element does not have any child elements then its value is taken from a JavaScript object property named `#`.\n\nFor example, the following JavaScript object:\n\n```\n{\n  "address": [{\n    "@": {\n      "type": "home"\n    },\n    "street": "21st",\n    "city": "Chicago"\n  },\n  {\n    "@": {\n      "type": "office"\n    },\n    "#": \'unknown\'\n  }]\n}\n```\n\nwill be transformed to the following XML snippet:\n\n```\n<address type="home">\n  <street>21st</street>\n  <city>Chicago</city>\n</address>\n<address type="office">unknown</address>\n```\n\nThis feature is also useful to customize your RSS feeds generated for various websites.\n\nBy default the whole result is wrapped in a `<items>` element and each page object is wrapped in a `<item>` element.\nYou can change this using <code>xmlRoot</code> and <code>xmlRow</code> url parameters.\n\n### Pagination\n\nThe generated response supports [pagination](#/introduction/pagination).\nThe pagination is always performed with the granularity of a single item, regardless whether <code>unwind</code> parameter was provided.\nBy default, the **Items** in the response are sorted by the time they were stored to the database, therefore you can use pagination to incrementally fetch the items as they are being added.\nNo limit exists to how many items can be returned in one response.\n\nIf you specify `desc=1` query parameter, the results are returned in the reverse order than they were stored (i.e. from newest to oldest items).\nNote that only the order of **Items** is reversed, but not the order of the `unwind` array elements.\n',
      operationId: 'dataset_items_get',
    },
  })
  .post('/v2/datasets/:datasetId/items', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.dataset_items_postParams,
    headers: V2Model.dataset_items_postHeaders,
    detail: {
      tags: ['Storage/Datasets', 'Actor Runtime API/Datasets'],
      summary: 'Store items in dataset',
      description:
        "Appends an item or an array of items to the end of the dataset.\nThe POST payload is a JSON object or a JSON array of objects to save into the dataset.\n\nIf the data you attempt to store in the dataset is invalid (meaning any of the items received by the API fails the validation), the whole request is discarded and the API will return a response with status code 400.\nFor more information about dataset schema validation, see [Dataset schema](https://docs.apify.com/platform/actors/development/actor-definition/dataset-schema/validation).\n\n**IMPORTANT:** The limit of request payload size for the dataset is 5 MB. If the array exceeds the size, you'll need to split it into a number of smaller arrays.\n\nTo save bandwidth and speed up your upload, you can send the request payload compressed and set the `Content-Encoding` header accordingly.\n\nBelow is a list of supported `Content-Encoding` types.\n\n* Brotli: `Content-Encoding: br`\n* Gzip: `Content-Encoding: gzip`\n* Zstandard: `Content-Encoding: zstd`\n* Deflate: `Content-Encoding: deflate`\n",
      operationId: 'dataset_items_post',
    },
  })
  .head('/v2/datasets/:datasetId/items', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), '<<': t.Void() },
    detail: {
      tags: [],
      summary: 'Get dataset items headers',
      description:
        'Returns only the HTTP headers for the dataset items endpoint, without the response body.\nThis is useful to check pagination metadata or verify access without downloading the full dataset.\n',
      operationId: 'dataset_items_head',
    },
  })
  .get('/v2/datasets/:datasetId/statistics', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Storage/Datasets', 'Actor Runtime API/Datasets'],
      summary: 'Get dataset statistics',
      description:
        'Returns statistics for given dataset.\n\nProvides only [field statistics](https://docs.apify.com/platform/actors/development/actor-definition/dataset-schema/validation#dataset-field-statistics).\n',
      operationId: 'dataset_statistics_get',
    },
  })
  .get('/v2/request-queues', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.requestQueues_getQuery,
    response: {
      200: V2Model.requestQueues_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Storage/Request queues', 'Actor Runtime API/Request queues'],
      summary: 'Get list of request queues',
      description:
        "Lists all of a user's request queues. The response is a JSON array of\nobjects, where each object\ncontains basic information about one queue.\n\nBy default, the objects are sorted by the `createdAt` field in ascending order,\ntherefore you can use pagination to incrementally fetch all queues while new\nones are still being created. To sort them in descending order, use `desc=1`\nparameter. The endpoint supports pagination using `limit` and `offset`\nparameters and it will not return more than 1000\narray elements.\n",
      operationId: 'requestQueues_get',
    },
  })
  .post('/v2/request-queues', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.requestQueues_postQuery,
    response: {
      200: V2Model.requestQueues_postResponse200,
      201: V2Model.requestQueues_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Storage/Request queues', 'Actor Runtime API/Request queues'],
      summary: 'Create request queue',
      description:
        'Creates a request queue and returns its object.\nKeep in mind that requests stored under unnamed queue follows [data\nretention period](https://docs.apify.com/platform/storage#data-retention).\n\nIt creates a queue of given name if the parameter name is used. If a queue\nwith the given name already exists then the endpoint returns\nits object.\n',
      operationId: 'requestQueues_post',
    },
  })
  .get('/v2/request-queues/:queueId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Get request queue',
      description: 'Returns queue object for given queue ID.',
      operationId: 'requestQueue_get',
    },
  })
  .put('/v2/request-queues/:queueId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Update request queue',
      description:
        "Updates a request queue's name and general resource access level using a value specified by a JSON object\npassed in the PUT payload.\n\nThe response is the updated request queue object, as returned by the\n[Get request queue](/api/v2/request-queue-get) API endpoint.\n",
      operationId: 'requestQueue_put',
    },
  })
  .delete('/v2/request-queues/:queueId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Delete request queue',
      description: 'Deletes given queue.',
      operationId: 'requestQueue_delete',
    },
  })
  .post('/v2/request-queues/:queueId/requests/batch', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Storage/Request queues', 'Actor Runtime API/Request queues'],
      summary: 'Batch add requests to request queue',
      description:
        'Adds requests to the queue in batch. The maximum requests in batch is limited\nto 25. The response contains an array of unprocessed and processed requests.\nIf any add operation fails because the request queue rate limit is exceeded\nor an internal failure occurs,\nthe failed request is returned in the unprocessedRequests response\nparameter.\nYou can resend these requests to add. It is recommended to use an\nexponential backoff algorithm for these retries.\nIf a request with the same `uniqueKey` was already present in the queue,\nthen it returns an ID of the existing request.\n',
      operationId: 'requestQueue_requests_batch_post',
    },
  })
  .delete('/v2/request-queues/:queueId/requests/batch', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.requestQueue_requests_batch_deleteHeaders,
    detail: {
      tags: [],
      summary: 'Batch delete requests from request queue',
      description:
        'Batch-deletes given requests from the queue. The number of requests in a\nbatch is limited to 25. The response contains an array of unprocessed and\nprocessed requests.\nIf any delete operation fails because the request queue rate limit is\nexceeded or an internal failure occurs,\nthe failed request is returned in the `unprocessedRequests` response\nparameter.\nYou can re-send these delete requests. It is recommended to use an\nexponential backoff algorithm for these retries.\nEach request is identified by its ID or uniqueKey parameter. You can use\neither of them to identify the request.\n',
      operationId: 'requestQueue_requests_batch_delete',
    },
  })
  .post('/v2/request-queues/:queueId/requests/unlock', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Unlock requests in request queue',
      description:
        'Unlocks requests in the queue that are currently locked by the client.\n\n* If the client is within an Actor run, it unlocks all requests locked by that specific run plus all requests locked by the same clientKey.\n* If the client is outside of an Actor run, it unlocks all requests locked using the same clientKey.\n',
      operationId: 'requestQueue_requests_unlock_post',
    },
  })
  .get('/v2/request-queues/:queueId/requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.requestQueue_requests_getQuery,
    detail: {
      tags: [],
      summary: 'List requests in request queue',
      description:
        'Returns a list of requests. This endpoint is paginated using\ncursor (pagination by `exclusiveStartId` is deprecated) and limit parameters.\n',
      operationId: 'requestQueue_requests_get',
    },
  })
  .post('/v2/request-queues/:queueId/requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.requestQueue_requests_postQuery,
    detail: {
      tags: [],
      summary: 'Add request to request queue',
      description:
        'Adds request to the queue. Response contains ID of the request and info if\nrequest was already present in the queue or handled.\n\nIf request with same `uniqueKey` was already present in the queue then\nreturns an ID of existing request.\n',
      operationId: 'requestQueue_requests_post',
    },
  })
  .get('/v2/request-queues/:queueId/requests/:requestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.requestQueue_request_getParams,
    detail: {
      tags: ['Storage/Request queues/Requests', 'Actor Runtime API/Request queues'],
      summary: 'Get request from request queue',
      description: 'Returns request from queue.',
      operationId: 'requestQueue_request_get',
    },
  })
  .put('/v2/request-queues/:queueId/requests/:requestId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Storage/Request queues/Requests', 'Actor Runtime API/Request queues'],
      summary: 'Update request in request queue',
      description:
        'Updates a request in a queue. Mark request as handled by setting\n`request.handledAt = new Date()`.\nIf `handledAt` is set, the request will be removed from head of the queue (and unlocked, if applicable).\n',
      operationId: 'requestQueue_request_put',
    },
  })
  .delete('/v2/request-queues/:queueId/requests/:requestId', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Delete request from request queue',
      description: 'Deletes given request from queue.',
      operationId: 'requestQueue_request_delete',
    },
  })
  .get('/v2/request-queues/:queueId/head', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.requestQueue_head_getParams,
    query: V2Model.requestQueue_head_getQuery,
    detail: {
      tags: [],
      summary: 'Get request queue head',
      description:
        'Returns given number of first requests from the queue.\n\nThe response contains the `hadMultipleClients` boolean field which indicates\nthat the queue was accessed by more than one client (with unique or empty\n`clientKey`).\nThis field is used by [Apify SDK](https://sdk.apify.com) to determine\nwhether the local cache is consistent with the request queue, and thus\noptimize performance of certain operations.\n',
      operationId: 'requestQueue_head_get',
    },
  })
  .post('/v2/request-queues/:queueId/head/lock', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.requestQueue_head_lock_postQuery,
    detail: {
      tags: ['Storage/Request queues/Requests locks', 'Actor Runtime API/Request queues'],
      summary: 'Get and lock request queue head',
      description:
        'Returns the given number of first requests from the queue and locks them for\nthe given time.\n\nIf this endpoint locks the request, no other client or run will be able to get and\nlock these requests.\n\nThe response contains the `hadMultipleClients` boolean field which indicates\nthat the queue was accessed by more than one client (with unique or empty\n`clientKey`).\n',
      operationId: 'requestQueue_head_lock_post',
    },
  })
  .put('/v2/request-queues/:queueId/requests/:requestId/lock', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.requestQueue_request_lock_putQuery,
    detail: {
      tags: [],
      summary: 'Prolong lock on request in request queue',
      description:
        'Prolongs request lock. The request lock can be prolonged only by the client\nthat has locked it using [Get and lock head\noperation](#/request-queue-head-lock-post).\n\nThe clientKey identifier is used for locking and unlocking requests.\nYou can delete or prolong the lock only for requests that were locked by the same client key or from the same Actor run.\n',
      operationId: 'requestQueue_request_lock_put',
    },
  })
  .delete('/v2/request-queues/:queueId/requests/:requestId/lock', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.requestQueue_request_lock_deleteQuery,
    detail: {
      tags: [],
      summary: 'Delete lock on request in request queue',
      description:
        'Deletes a request lock. The request lock can be deleted only by the client\nthat has locked it using [Get and lock head\noperation](#/request-queue-head-lock-post).\n\nThe clientKey identifier is used for locking and unlocking requests.\nYou can delete or prolong the lock only for requests that were locked by the same client key or from the same Actor run.\n',
      operationId: 'requestQueue_request_lock_delete',
    },
  })
  .get('/v2/webhooks', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.webhooks_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: 'Get list of webhooks',
      description:
        'Gets the list of webhooks that the user created.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\nBy default, the records are sorted by the `createdAt` field in ascending\norder. To sort the records in descending order, use the `desc=1`\nparameter.\n',
      operationId: 'webhooks_get',
    },
  })
  .post('/v2/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.webhooks_postBody,
    response: {
      201: V2Model.webhooks_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: V2Model.webhooks_postResponse404,
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: 'Create webhook',
      description:
        'Creates a new webhook with settings provided by the webhook object passed as\nJSON in the payload.\nThe response is the created webhook object.\n\nTo avoid duplicating a webhook, use the `idempotencyKey` parameter in the\nrequest body.\nMultiple calls to create a webhook with the same `idempotencyKey` will only\ncreate the webhook with the first call and return the existing webhook on\nsubsequent calls.\nIdempotency keys must be unique, so use a UUID or another random string with\nenough entropy.\n\nTo assign the new webhook to an Actor or task, the request body must contain\n`requestUrl`, `eventTypes`, and `condition` properties.\n\n* `requestUrl` is the webhook\'s target URL, to which data is sent as a POST\nrequest with a JSON payload.\n* `eventTypes` is a list of events that will trigger the webhook, e.g. when\nthe Actor run succeeds.\n* `condition` should be an object containing the ID of the Actor or task to\nwhich the webhook will be assigned.\n* `payloadTemplate` is a JSON-like string, whose syntax is extended with the\nuse of variables.\n* `headersTemplate` is a JSON-like string, whose syntax is extended with the\nuse of variables. Following values will be re-written to defaults: "host",\n"Content-Type", "X-Apify-Webhook", "X-Apify-Webhook-Dispatch-Id",\n"X-Apify-Request-Origin"\n* `description` is an optional string.\n* `shouldInterpolateStrings` is a boolean indicating whether to interpolate\nvariables contained inside strings in the `payloadTemplate`\n\n```\n    "isAdHoc" : false,\n    "requestUrl" : "https://example.com",\n    "eventTypes" : [\n        "ACTOR.RUN.SUCCEEDED",\n        "ACTOR.RUN.ABORTED"\n    ],\n    "condition" : {\n        "actorId": "5sTMwDQywwsLzKRRh",\n        "actorTaskId" : "W9bs9JE9v7wprjAnJ"\n    },\n    "payloadTemplate": "",\n    "headersTemplate": "",\n    "description": "my awesome webhook",\n    "shouldInterpolateStrings": false,\n```\n\n**Important**: The request must specify the `Content-Type: application/json`\nHTTP header.\n',
      operationId: 'webhooks_post',
    },
  })
  .get('/v2/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.webhook_getParams,
    response: {
      200: V2Model.webhook_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: 'Get webhook',
      description: 'Gets webhook object with all details.',
      operationId: 'webhook_get',
    },
  })
  .put('/v2/webhooks/:webhookId', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.webhook_putBody,
    response: {
      200: V2Model.webhook_putResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: 'Update webhook',
      description:
        "Updates a webhook using values specified by a webhook object passed as JSON\nin the POST payload.\nIf the object does not define a specific property, its value will not be\nupdated.\n\nThe response is the full webhook object as returned by the\n[Get webhook](/api/v2/webhook-get) endpoint.\n\nThe request needs to specify the `Content-Type: application/json` HTTP\nheader!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\nFor details, see [Authentication](/api/v2#authentication).\n",
      operationId: 'webhook_put',
    },
  })
  .delete('/v2/webhooks/:webhookId', () => { throw new Error('Not implemented') }, {
    response: {
      204: V2Model.webhook_deleteResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: 'Delete webhook',
      description: 'Deletes a webhook.',
      operationId: 'webhook_delete',
    },
  })
  .post('/v2/webhooks/:webhookId/test', () => { throw new Error('Not implemented') }, {
    response: {
      201: V2Model.webhook_test_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: 'Test webhook',
      description: 'Tests a webhook. Creates a webhook dispatch with a dummy payload.',
      operationId: 'webhook_test_post',
    },
  })
  .get('/v2/webhooks/:webhookId/dispatches', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.webhook_webhookDispatches_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: "Get list of webhook's dispatches",
      description: "Gets a given webhook's list of dispatches.",
      operationId: 'webhook_webhookDispatches_get',
    },
  })
  .get('/v2/webhook-dispatches', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.webhookDispatches_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Webhooks/Webhook dispatches', 'Actor Runtime API/Webhooks'],
      summary: 'Get list of webhook dispatches',
      description:
        'Gets the list of webhook dispatches that the user have.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\nBy default, the records are sorted by the `createdAt` field in ascending\norder. To sort the records in descending order, use the `desc=1`\nparameter.\n',
      operationId: 'webhookDispatches_get',
    },
  })
  .get('/v2/webhook-dispatches/:dispatchId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.webhookDispatch_getParams,
    response: {
      200: V2Model.webhookDispatch_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Webhooks/Webhook dispatches', 'Actor Runtime API/Webhooks'],
      summary: 'Get webhook dispatch',
      description: 'Gets webhook dispatch object with all details.',
      operationId: 'webhookDispatch_get',
    },
  })
  .get('/v2/schedules', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.schedules_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Get list of schedules',
      description:
        'Gets the list of schedules that the user created.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters.\nIt will not return more than 1000 records.\n\nBy default, the records are sorted by the `createdAt` field in ascending\norder. To sort the records in descending order, use the `desc=1` parameter.\n',
      operationId: 'schedules_get',
    },
  })
  .post('/v2/schedules', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.schedules_postBody,
    response: {
      201: V2Model.schedules_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Create schedule',
      description:
        "Creates a new schedule with settings provided by the schedule object passed\nas JSON in the payload. The response is the created schedule object.\n\nThe request needs to specify the `Content-Type: application/json` HTTP header!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\nFor details, see [Authentication](/api/v2#authentication).\n",
      operationId: 'schedules_post',
    },
  })
  .get('/v2/schedules/:scheduleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.schedule_getParams,
    response: {
      200: V2Model.schedule_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Get schedule',
      description: 'Gets the schedule object with all details.',
      operationId: 'schedule_get',
    },
  })
  .put('/v2/schedules/:scheduleId', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.schedule_putBody,
    response: {
      200: V2Model.schedule_putResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Update schedule',
      description:
        "Updates a schedule using values specified by a schedule object passed as\nJSON in the POST payload. If the object does not define a specific property,\nits value will not be updated.\n\nThe response is the full schedule object as returned by the\n[Get schedule](/api/v2/schedule-get) endpoint.\n\n**The request needs to specify the `Content-Type: application/json` HTTP\nheader!**\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\nFor details, see [Authentication](/api/v2#authentication).\n",
      operationId: 'schedule_put',
    },
  })
  .delete('/v2/schedules/:scheduleId', () => { throw new Error('Not implemented') }, {
    response: {
      204: V2Model.schedule_deleteResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Delete schedule',
      description: 'Deletes a schedule.',
      operationId: 'schedule_delete',
    },
  })
  .post('/v2/schedules/:scheduleId/invoke', () => { throw new Error('Not implemented') }, {
    response: {
      201: V2Model.schedule_invoke_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Invoke schedule',
      description:
        "Immediately runs all actions of the schedule, the same way as the **Run now** button in Apify Console.\n\nThe invocation is recorded in the [schedule log](/api/v2/schedule-log-get). It doesn't change the schedule's\n`lastRunAt` or `nextRunAt`. The response doesn't contain the started runs.\n",
      operationId: 'schedule_invoke_post',
    },
  })
  .get('/v2/schedules/:scheduleId/log', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.schedule_log_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Get schedule log',
      description:
        'Gets the schedule log as a JSON array containing information about up to a\n1000 invocations of the schedule.\n',
      operationId: 'schedule_log_get',
    },
  })
  .get('/v2/store', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.store_getQuery,
    response: {
      200: V2Model.store_getResponse200,
      400: V2Model.store_getResponse400,
      401: V2Model.store_getResponse401,
      405: V2Model.store_getResponse405,
      429: V2Model.store_getResponse429,
    },
    detail: {
      tags: ['Store'],
      summary: 'Get list of Actors in Store',
      description:
        'Gets the list of public Actors in Apify Store. You can use `search`\nparameter to search Actors by string in title, name, description, username\nand readme.\nIf you need detailed info about a specific Actor, use the [Get Actor](/api/v2/actor-get) endpoint.\n\nWithout `search`, the endpoint supports pagination using the `limit` and\n`offset` parameters. It will not return more than 1,000 records per page.\n\nWith `search`, results are ranked by relevance and returned as a single\npage of at most 100 records. `offset` is ignored and there is no second\npage. `total` and `count` equal the number of returned items. To narrow\nthe results, use `category`, `username` or `pricingModel`.\n',
      operationId: 'store_get',
    },
  })
  .get('/v2/logs/:buildOrRunId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.log_getParams,
    query: V2Model.log_getQuery,
    detail: {
      tags: ['Logs', 'Actor Runtime API/Logs'],
      summary: 'Get Actor build or run log',
      description: 'Retrieves logs for a specific Actor build or run.\n',
      operationId: 'log_get',
      security: [{ httpBearer: [] }, { apiKey: [] }, {}],
    },
  })
  .get('/v2/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.user_getParams,
    response: {
      200: V2Model.user_getResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users', 'Actor Runtime API/Users'],
      summary: 'Get public user data',
      description:
        'Returns public information about a specific user account, similar to what\ncan be seen on public profile pages (e.g. https://apify.com/apify).\n\nThis operation requires no authentication token.\n\nWhen the request is authenticated with an API token of the requested user account, or with a token\nthat impersonates it, the response also contains the private information, the same as in\n[Get private user data](/api/v2/users-me-get). Tokens with limited permissions never receive it.\n',
      operationId: 'user_get',
    },
  })
  .get('/v2/users/me', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.users_me_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users', 'Actor Runtime API/Users'],
      summary: 'Get private user data',
      description:
        'Returns information about the current user account, including both public\nand private information.\n\nThe user account is identified by the provided authentication token.\n\nThe fields `plan`, `email` and `profile` are omitted when this endpoint is accessed from Actor run.\n',
      operationId: 'users_me_get',
    },
  })
  .get('/v2/users/me/usage/monthly', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.users_me_usage_monthly_getQuery,
    response: {
      200: V2Model.users_me_usage_monthly_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users/Usage'],
      summary: "Get user's monthly usage",
      description:
        "Returns a complete summary of your usage for the current monthly usage cycle,\nan overall sum, as well as a daily breakdown of usage. It is the same\ninformation you will see on your account's [Billing > Historical usage page](https://console.apify.com/billing/historical-usage). The information\nincludes your use of Actors, compute, data transfer, and storage.\n\nUsing the `date` parameter will show your usage in the monthly usage cycle that\nincludes that date.\n",
      operationId: 'users_me_usage_monthly_get',
    },
  })
  .get('/v2/users/me/limits', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.users_me_limits_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users/Usage'],
      summary: "Get user's limits",
      description:
        "Returns a complete summary of your account's limits. It is the same\ninformation you will see on your account's [Limits page](https://console.apify.com/billing#/limits). The returned data\nincludes the current usage cycle, a summary of your limits, and your current usage.\n",
      operationId: 'users_me_limits_get',
    },
  })
  .put('/v2/users/me/limits', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.users_me_limits_putBody,
    response: {
      201: V2Model.users_me_limits_putResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users/Usage'],
      summary: "Update user's limits",
      description:
        "Updates the account's limits manageable on your account's [Limits page](https://console.apify.com/billing#/limits).\nSpecifically the: `maxMonthlyUsageUsd` and `dataRetentionDays` limits (see request body schema for more details).\n",
      operationId: 'users_me_limits_put',
    },
  })
  .get('/v2/users/:userId/usage/monthly', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.users_usage_monthly_getParams,
    query: V2Model.users_usage_monthly_getQuery,
    response: {
      200: V2Model.users_usage_monthly_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users/Usage'],
      summary: "Get user's monthly usage by ID",
      description:
        "Returns the same summary of monthly usage as [Get user's monthly usage](/api/v2/users-me-usage-monthly-get),\nfor an account given by its ID or username.\n\nYou can only access your own account, or the organization your API token belongs to. API tokens with\nlimited permissions can't use this endpoint.\n\nUsing the `date` parameter will show the usage in the monthly usage cycle that\nincludes that date.\n",
      operationId: 'users_usage_monthly_get',
    },
  })
  .get('/v2/users/:userId/limits', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.users_limits_getParams,
    response: {
      200: V2Model.users_limits_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users/Usage'],
      summary: "Get user's limits by ID",
      description:
        "Returns the same summary of limits as [Get user's limits](/api/v2/users-me-limits-get), for an account given by\nits ID or username.\n\nYou can only access your own account, or the organization your API token belongs to. API tokens with\nlimited permissions can't use this endpoint.\n",
      operationId: 'users_limits_get',
    },
  })
  .put('/v2/users/:userId/limits', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.users_limits_putParams,
    body: V2Model.users_limits_putBody,
    response: {
      201: V2Model.users_limits_putResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users/Usage'],
      summary: "Update user's limits by ID",
      description:
        "Updates the same limits as [Update user's limits](/api/v2/users-me-limits-put), for an account given by its ID\nor username.\n\nYou can only access your own account, or the organization your API token belongs to. API tokens with\nlimited permissions can't use this endpoint.\nFor an organization, you also need the permission to manage the organization.\n",
      operationId: 'users_limits_put',
    },
  })
  .get('/v2/integrations/git', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.integrations_git_getResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Get git provider integrations',
      description:
        'Gets your connected git provider accounts (GitHub App, GitLab and Bitbucket), each with the workspaces you can\ncreate a repository in. Only authorized accounts are returned, and accounts whose access was revoked are left\nout.\n\nUse the `id` of an integration as the `providerId` in the\n[Create git repository](/api/v2/integrations-git-create-repo-post) and\n[Register deployment key](/api/v2/integrations-git-register-deployment-key-post) endpoints.\n',
      operationId: 'integrations_git_get',
    },
  })
  .post('/v2/integrations/git/:providerId/create-repo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.integrations_git_createRepo_postParams,
    body: V2Model.integrations_git_createRepo_postBody,
    response: {
      201: V2Model.integrations_git_createRepo_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Create git repository',
      description:
        'Creates a repository through a connected git account and commits the initial files into it, either the given\n`files` or the files of an Actor template archive (`templateArchiveUrl`).\n',
      operationId: 'integrations_git_createRepo_post',
    },
  })
  .post('/v2/integrations/git/:providerId/register-deployment-key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.integrations_git_registerDeploymentKey_postParams,
    body: V2Model.integrations_git_registerDeploymentKey_postBody,
    response: {
      201: V2Model.integrations_git_registerDeploymentKey_postResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Register deployment key',
      description:
        "Registers the Actor's deployment key (a read-only SSH key generated for every Actor) on a repository through a\nconnected git account, so that Apify can clone the repository when building the Actor.\n\nYou need write access to the Actor. The repository's host must match the provider of the connected account.\nIf the key is already registered on the repository, nothing changes. On GitHub, registering the key on another\nrepository removes it from the previously linked one.\n",
      operationId: 'integrations_git_registerDeploymentKey_post',
    },
  })
  .get('/v2/browser-info', () => { throw new Error('Not implemented') }, {
    detail: { tags: [], operationId: 'tools_browser_info_get' },
  })
  .put('/v2/browser-info', () => { throw new Error('Not implemented') }, {
    detail: { tags: [], summary: 'Get browser info (PUT)', operationId: 'tools_browser_info_put' },
  })
  .post('/v2/browser-info', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Get browser info (POST)',
      operationId: 'tools_browser_info_post',
    },
  })
  .delete('/v2/browser-info', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: [],
      summary: 'Get browser info (DELETE)',
      operationId: 'tools_browser_info_delete',
    },
  })
  .post('/v2/tools/encode-and-sign', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.tools_encode_and_sign_postBody,
    response: {
      200: V2Model.tools_encode_and_sign_postResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Tools/Encoding'],
      summary: 'Encode and sign object',
      description:
        "Encodes and signs any JSON object. The encoded value includes a signature\ntied to the authenticated user's ID, which can later be verified using the\ndecode-and-verify endpoint.\n\n**Important**: The request must specify the `Content-Type: application/json`\nHTTP header.\n",
      operationId: 'tools_encode_and_sign_post',
    },
  })
  .post('/v2/tools/decode-and-verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.tools_decode_and_verify_postBody,
    response: {
      200: V2Model.tools_decode_and_verify_postResponse200,
      400: t.Void(),
      405: t.Void(),
      413: t.Void(),
      415: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Tools/Encoding'],
      summary: 'Decode and verify object',
      description:
        'Decodes and verifies an encoded value previously created by the\nencode-and-sign endpoint. Returns the original decoded object along with\ninformation about the user who encoded it and whether that user is verified.\n\n**Important**: The request must specify the `Content-Type: application/json`\nHTTP header.\n',
      operationId: 'tools_decode_and_verify_post',
    },
  })
