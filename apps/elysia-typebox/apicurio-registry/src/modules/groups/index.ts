import { Elysia, t } from 'elysia'
import {
  ArtifactIdSchema,
  ArtifactMetaDataSchema,
  ArtifactOwnerSchema,
  ArtifactReferenceSchema,
  ArtifactSearchResultsSchema,
  ArtifactStateSchema,
  ArtifactTypeSchema,
  AuthErrorSchema,
  CommentSchema,
  CreateGroupMetaDataSchema,
  EditableMetaDataSchema,
  ErrorSchema,
  GroupIdSchema,
  GroupMetaDataSchema,
  GroupSearchResultsSchema,
  NewCommentSchema,
  PropertiesSchema,
  RuleSchema,
  RuleTypeSchema,
  RuleViolationCauseSchema,
  RuleViolationErrorSchema,
  SearchedArtifactSchema,
  SearchedGroupSchema,
  SearchedVersionSchema,
  UpdateStateSchema,
  VersionMetaDataSchema,
  VersionSearchResultsSchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    ArtifactId: ArtifactIdSchema,
    ArtifactMetaData: ArtifactMetaDataSchema,
    ArtifactOwner: ArtifactOwnerSchema,
    ArtifactReference: ArtifactReferenceSchema,
    ArtifactSearchResults: ArtifactSearchResultsSchema,
    ArtifactState: ArtifactStateSchema,
    ArtifactType: ArtifactTypeSchema,
    AuthError: AuthErrorSchema,
    Comment: CommentSchema,
    CreateGroupMetaData: CreateGroupMetaDataSchema,
    EditableMetaData: EditableMetaDataSchema,
    Error: ErrorSchema,
    GroupId: GroupIdSchema,
    GroupMetaData: GroupMetaDataSchema,
    GroupSearchResults: GroupSearchResultsSchema,
    NewComment: NewCommentSchema,
    Properties: PropertiesSchema,
    Rule: RuleSchema,
    RuleType: RuleTypeSchema,
    RuleViolationCause: RuleViolationCauseSchema,
    RuleViolationError: RuleViolationErrorSchema,
    SearchedArtifact: SearchedArtifactSchema,
    SearchedGroup: SearchedGroupSchema,
    SearchedVersion: SearchedVersionSchema,
    UpdateState: UpdateStateSchema,
    VersionMetaData: VersionMetaDataSchema,
    VersionSearchResults: VersionSearchResultsSchema,
  })
  .put('/groups/:groupId/artifacts/:artifactId/state', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.updateArtifactStateParams,
    body: 'UpdateState',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Artifacts'],
      summary: 'Update artifact state',
      description:
        'Updates the state of the artifact.  For example, you can use this to mark the latest version of an artifact as `DEPRECATED`. The operation changes the state of the latest version of the artifact, even if this version is `DISABLED`. If multiple versions exist, only the most recent is changed.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'updateArtifactState',
    },
  })
  .get('/groups/:groupId/artifacts/:artifactId/versions/:version/meta', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getArtifactVersionMetaDataParams,
    response: {
      200: 'VersionMetaData',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Get artifact version metadata',
      description:
        "Retrieves the metadata for a single version of the artifact.  The version metadata is \na subset of the artifact metadata and only includes the metadata that is specific to\nthe version (for example, this doesn't include `modifiedOn`).\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No version with this `version` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n",
      operationId: 'getArtifactVersionMetaData',
    },
  })
  .put('/groups/:groupId/artifacts/:artifactId/versions/:version/meta', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.updateArtifactVersionMetaDataParams,
    body: 'EditableMetaData',
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metadata'],
      summary: 'Update artifact version metadata',
      description:
        "Updates the user-editable portion of the artifact version's metadata.  Only some of \nthe metadata fields are editable by the user.  For example, `description` is editable, \nbut `createdOn` is not.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No version with this `version` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n",
      operationId: 'updateArtifactVersionMetaData',
    },
  })
  .delete('/groups/:groupId/artifacts/:artifactId/versions/:version/meta', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteArtifactVersionMetaDataParams,
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metadata'],
      summary: 'Delete artifact version metadata',
      description:
        'Deletes the user-editable metadata properties of the artifact version.  Any properties\nthat are not user-editable are preserved.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No version with this `version` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'deleteArtifactVersionMetaData',
    },
  })
  .get('/groups/:groupId/artifacts/:artifactId/versions/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getArtifactVersionParams,
    query: GroupsModel.getArtifactVersionQuery,
    response: { 200: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Versions'],
      summary: 'Get artifact version',
      description:
        'Retrieves a single version of the artifact content.  Both the `artifactId` and the\nunique `version` number must be provided.  The `Content-Type` of the response depends \non the artifact type.  In most cases, this is `application/json`, but for some types \nit may be different (for example, `PROTOBUF`).\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No version with this `version` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'getArtifactVersion',
    },
  })
  .delete('/groups/:groupId/artifacts/:artifactId/versions/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteArtifactVersionParams,
    response: {
      204: t.Void(),
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      405: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Versions'],
      summary: 'Delete artifact version',
      description:
        "Deletes a single version of the artifact. Parameters `groupId`, `artifactId` and the unique `version`\nare needed. If this is the only version of the artifact, this operation is the same as \ndeleting the entire artifact.\n\nThis feature is disabled by default and it's discouraged for normal usage. To enable it, set the `apicurio.rest.artifact.deletion.enabled` property to true. This operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No version with this `version` exists (HTTP error `404`)\n * Feature is disabled (HTTP error `405`)\n * A server error occurred (HTTP error `500`)\n",
      operationId: 'deleteArtifactVersion',
    },
  })
  .put('/groups/:groupId/artifacts/:artifactId/versions/:version/state', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.updateArtifactVersionStateParams,
    body: 'UpdateState',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Versions'],
      summary: 'Update artifact version state',
      description:
        'Updates the state of a specific version of an artifact.  For example, you can use \nthis operation to disable a specific version.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No version with this `version` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'updateArtifactVersionState',
    },
  })
  .get('/groups/:groupId/artifacts/:artifactId/rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.listArtifactRulesParams,
    response: {
      200: GroupsModel.listArtifactRulesResponse200,
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Artifact rules'],
      summary: 'List artifact rules',
      description:
        'Returns a list of all rules configured for the artifact.  The set of rules determines\nhow the content of an artifact can evolve over time.  If no rules are configured for\nan artifact, the set of globally configured rules are used.  If no global rules \nare defined, there are no restrictions on content evolution.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)',
      operationId: 'listArtifactRules',
    },
  })
  .post('/groups/:groupId/artifacts/:artifactId/rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.createArtifactRuleParams,
    body: 'Rule',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Artifact rules'],
      summary: 'Create artifact rule',
      description:
        'Adds a rule to the list of rules that get applied to the artifact when adding new\nversions.  All configured rules must pass to successfully add a new artifact version.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* Rule (named in the request body) is unknown (HTTP error `400`)\n* A server error occurred (HTTP error `500`)',
      operationId: 'createArtifactRule',
    },
  })
  .delete('/groups/:groupId/artifacts/:artifactId/rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteArtifactRulesParams,
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Artifact rules'],
      summary: 'Delete artifact rules',
      description:
        'Deletes all of the rules configured for the artifact.  After this is done, the global\nrules apply to the artifact again.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)',
      operationId: 'deleteArtifactRules',
    },
  })
  .get('/groups/:groupId/artifacts/:artifactId/rules/:rule', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getArtifactRuleConfigParams,
    response: { 200: 'Rule', 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Artifact rules'],
      summary: 'Get artifact rule configuration',
      description:
        'Returns information about a single rule configured for an artifact.  This is useful\nwhen you want to know what the current configuration settings are for a specific rule.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No rule with this name/type is configured for this artifact (HTTP error `404`)\n* Invalid rule type (HTTP error `400`)\n* A server error occurred (HTTP error `500`)',
      operationId: 'getArtifactRuleConfig',
    },
  })
  .put('/groups/:groupId/artifacts/:artifactId/rules/:rule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.updateArtifactRuleConfigParams,
    body: 'Rule',
    response: { 200: 'Rule', 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Artifact rules'],
      summary: 'Update artifact rule configuration',
      description:
        'Updates the configuration of a single rule for the artifact.  The configuration data\nis specific to each rule type, so the configuration of the `COMPATIBILITY` rule \nis in a different format from the configuration of the `VALIDITY` rule.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No rule with this name/type is configured for this artifact (HTTP error `404`)\n* Invalid rule type (HTTP error `400`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'updateArtifactRuleConfig',
    },
  })
  .delete('/groups/:groupId/artifacts/:artifactId/rules/:rule', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteArtifactRuleParams,
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Artifact rules'],
      summary: 'Delete artifact rule',
      description:
        'Deletes a rule from the artifact.  This results in the rule no longer applying for\nthis artifact.  If this is the only rule configured for the artifact, this is the \nsame as deleting **all** rules, and the globally configured rules now apply to\nthis artifact.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No rule with this name/type is configured for this artifact (HTTP error `404`)\n* Invalid rule type (HTTP error `400`)\n* A server error occurred (HTTP error `500`)',
      operationId: 'deleteArtifactRule',
    },
  })
  .get(
    '/groups/:groupId/artifacts/:artifactId/versions/:version/references',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GroupsModel.getArtifactVersionReferencesParams,
      query: GroupsModel.getArtifactVersionReferencesQuery,
      response: {
        200: GroupsModel.getArtifactVersionReferencesResponse200,
        401: 'AuthError',
        403: 'AuthError',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Versions'],
        summary: 'Get artifact version references',
        description:
          'Retrieves all references for a single version of an artifact.  Both the `artifactId` and the\nunique `version` number must be provided.  Using the `refType` query parameter, it is possible\nto retrieve an array of either the inbound or outbound references.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No version with this `version` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
        operationId: 'getArtifactVersionReferences',
      },
    },
  )
  .get('/groups/:groupId/artifacts/:artifactId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getLatestArtifactParams,
    query: GroupsModel.getLatestArtifactQuery,
    response: { 200: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Artifacts'],
      summary: 'Get latest artifact',
      description:
        'Returns the latest version of the artifact in its raw form.  The `Content-Type` of the\nresponse depends on the artifact type.  In most cases, this is `application/json`, but \nfor some types it may be different (for example, `PROTOBUF`).\nIf the latest version of the artifact is marked as `DISABLED`, the next available non-disabled version will be used.\n\nThis operation may fail for one of the following reasons:\n\n* No artifact with this `artifactId` exists or all versions are `DISABLED` (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'getLatestArtifact',
    },
  })
  .put('/groups/:groupId/artifacts/:artifactId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.updateArtifactParams,
    headers: GroupsModel.updateArtifactHeaders,
    response: {
      200: 'ArtifactMetaData',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Artifacts'],
      summary: 'Update artifact',
      description:
        "Updates an artifact by uploading new content.  The body of the request can\nbe the raw content of the artifact or a JSON object containing both the raw content and\na set of references to other artifacts..  This is typically in JSON format for *most*\nof the supported types, but may be in another format for a few (for example, `PROTOBUF`).\nThe type of the content should be compatible with the artifact's type (it would be\nan error to update an `AVRO` artifact with new `OPENAPI` content, for example).\n\nThe update could fail for a number of reasons including:\n\n* Provided content (request body) was empty (HTTP error `400`)\n* No artifact with the `artifactId` exists (HTTP error `404`)\n* The new content violates one of the rules configured for the artifact (HTTP error `409`)\n* A server error occurred (HTTP error `500`)\n\nWhen successful, this creates a new version of the artifact, making it the most recent\n(and therefore official) version of the artifact.",
      operationId: 'updateArtifact',
    },
  })
  .delete('/groups/:groupId/artifacts/:artifactId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteArtifactParams,
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Artifacts'],
      summary: 'Delete artifact',
      description:
        'Deletes an artifact completely, resulting in all versions of the artifact also being\ndeleted.  This may fail for one of the following reasons:\n\n* No artifact with the `artifactId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)',
      operationId: 'deleteArtifact',
    },
  })
  .get('/groups/:groupId/artifacts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.listArtifactsInGroupParams,
    query: GroupsModel.listArtifactsInGroupQuery,
    response: { 200: 'ArtifactSearchResults', 401: 'AuthError', 403: 'AuthError', 500: 'Error' },
    detail: {
      tags: ['Artifacts'],
      summary: 'List artifacts in group',
      description: 'Returns a list of all artifacts in the group.  This list is paged.',
      operationId: 'listArtifactsInGroup',
    },
  })
  .post('/groups/:groupId/artifacts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.createArtifactParams,
    query: GroupsModel.createArtifactQuery,
    headers: GroupsModel.createArtifactHeaders,
    response: {
      200: 'ArtifactMetaData',
      400: 'Error',
      401: 'AuthError',
      403: 'AuthError',
      409: 'RuleViolationError',
      500: 'Error',
    },
    detail: {
      tags: ['Artifacts'],
      summary: 'Create artifact',
      description:
        "Creates a new artifact by posting the artifact content.  The body of the request should\nbe the raw content of the artifact.  This is typically in JSON format for *most* of the \nsupported types, but may be in another format for a few (for example, `PROTOBUF`).\n\nThe registry attempts to figure out what kind of artifact is being added from the\nfollowing supported list:\n\n* Avro (`AVRO`)\n* Protobuf (`PROTOBUF`)\n* JSON Schema (`JSON`)\n* Kafka Connect (`KCONNECT`)\n* OpenAPI (`OPENAPI`)\n* AsyncAPI (`ASYNCAPI`)\n* GraphQL (`GRAPHQL`)\n* Web Services Description Language (`WSDL`)\n* XML Schema (`XSD`)\n\nAlternatively, you can specify the artifact type using the `X-Registry-ArtifactType` \nHTTP request header, or include a hint in the request's `Content-Type`.  For example:\n\n```\nContent-Type: application/json; artifactType=AVRO\n```\n\nAn artifact is created using the content provided in the body of the request.  This\ncontent is created under a unique artifact ID that can be provided in the request\nusing the `X-Registry-ArtifactId` request header.  If not provided in the request,\nthe server generates a unique ID for the artifact.  It is typically recommended\nthat callers provide the ID, because this is typically a meaningful identifier, \nand for most use cases should be supplied by the caller.\n\nIf an artifact with the provided artifact ID already exists, the default behavior\nis for the server to reject the content with a 409 error.  However, the caller can\nsupply the `ifExists` query parameter to alter this default behavior. The `ifExists`\nquery parameter can have one of the following values:\n\n* `FAIL` (*default*) - server rejects the content with a 409 error\n* `UPDATE` - server updates the existing artifact and returns the new metadata\n* `RETURN` - server does not create or add content to the server, but instead \nreturns the metadata for the existing artifact\n* `RETURN_OR_UPDATE` - server returns an existing **version** that matches the \nprovided content if such a version exists, otherwise a new version is created\n\nThis operation may fail for one of the following reasons:\n\n* An invalid `ArtifactType` was indicated (HTTP error `400`)\n* No `ArtifactType` was indicated and the server could not determine one from the content (HTTP error `400`)\n* Provided content (request body) was empty (HTTP error `400`)\n* An artifact with the provided ID already exists (HTTP error `409`)\n* The content violates one of the configured global rules (HTTP error `409`)\n* A server error occurred (HTTP error `500`)\n",
      operationId: 'createArtifact',
    },
  })
  .delete('/groups/:groupId/artifacts', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteArtifactsInGroupParams,
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 500: 'Error' },
    detail: {
      tags: ['Artifacts'],
      summary: 'Delete artifacts in group',
      description: 'Deletes all of the artifacts that exist in a given group.',
      operationId: 'deleteArtifactsInGroup',
    },
  })
  .put('/groups/:groupId/artifacts/:artifactId/test', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.testUpdateArtifactParams,
    response: {
      204: t.Void(),
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      409: 'RuleViolationError',
      500: 'Error',
    },
    detail: {
      tags: ['Artifact rules'],
      summary: 'Test update artifact',
      description:
        "Tests whether an update to the artifact's content *would* succeed for the provided content.\nUltimately, this applies any rules configured for the artifact against the given content\nto determine whether the rules would pass or fail, but without actually updating the artifact\ncontent.\n\nThe body of the request should be the raw content of the artifact.  This is typically in \nJSON format for *most* of the supported types, but may be in another format for a few \n(for example, `PROTOBUF`).\n\nThe update could fail for a number of reasons including:\n\n* Provided content (request body) was empty (HTTP error `400`)\n* No artifact with the `artifactId` exists (HTTP error `404`)\n* The new content violates one of the rules configured for the artifact (HTTP error `409`)\n* The provided artifact type is not recognized (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n\nWhen successful, this operation simply returns a *No Content* response.  This response\nindicates that the content is valid against the configured content rules for the \nartifact (or the global rules if no artifact rules are enabled).",
      operationId: 'testUpdateArtifact',
    },
  })
  .get('/groups/:groupId/artifacts/:artifactId/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.listArtifactVersionsParams,
    query: GroupsModel.listArtifactVersionsQuery,
    response: {
      200: 'VersionSearchResults',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Versions'],
      summary: 'List artifact versions',
      description:
        'Returns a list of all versions of the artifact.  The result set is paged.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'listArtifactVersions',
    },
  })
  .post('/groups/:groupId/artifacts/:artifactId/versions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.createArtifactVersionParams,
    headers: GroupsModel.createArtifactVersionHeaders,
    response: {
      200: 'VersionMetaData',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      409: 'RuleViolationError',
      500: 'Error',
    },
    detail: {
      tags: ['Versions'],
      summary: 'Create artifact version',
      description:
        "Creates a new version of the artifact by uploading new content.  The configured rules for\nthe artifact are applied, and if they all pass, the new content is added as the most recent \nversion of the artifact.  If any of the rules fail, an error is returned.\n\nThe body of the request can be the raw content of the new artifact version, or the raw content \nand a set of references pointing to other artifacts, and the type\nof that content should match the artifact's type (for example if the artifact type is `AVRO`\nthen the content of the request should be an Apache Avro document).\n\nThis operation can fail for the following reasons:\n\n* Provided content (request body) was empty (HTTP error `400`)\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* The new content violates one of the rules configured for the artifact (HTTP error `409`)\n* A server error occurred (HTTP error `500`)\n",
      operationId: 'createArtifactVersion',
    },
  })
  .get('/groups/:groupId/artifacts/:artifactId/owner', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getArtifactOwnerParams,
    response: {
      200: 'ArtifactOwner',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Get artifact owner',
      description:
        'Gets the owner of an artifact in the registry.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)',
      operationId: 'getArtifactOwner',
    },
  })
  .put('/groups/:groupId/artifacts/:artifactId/owner', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.updateArtifactOwnerParams,
    body: 'ArtifactOwner',
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metadata'],
      summary: 'Update artifact owner',
      description:
        'Changes the ownership of an artifact.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)',
      operationId: 'updateArtifactOwner',
    },
  })
  .get('/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupByIdParams,
    response: {
      200: 'GroupMetaData',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Groups'],
      summary: 'Get a group by the specified ID.',
      description:
        'Returns a group using the specified id.\n\nThis operation can fail for the following reasons:\n\n* No group exists with the specified ID (HTTP error `404`)\n* A server error occurred (HTTP error `500`)',
      operationId: 'getGroupById',
    },
  })
  .delete('/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteGroupByIdParams,
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Groups'],
      summary: 'Delete a group by the specified ID.',
      description:
        'Deletes a group by identifier.\n\nThis operation can fail for the following reasons:\n\n* A server error occurred (HTTP error `500`)\n* The group does not exist (HTTP error `404`)\n',
      operationId: 'deleteGroupById',
    },
  })
  .get('/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.listGroupsQuery,
    response: { 200: 'GroupSearchResults', 401: 'AuthError', 403: 'AuthError', 500: 'Error' },
    detail: {
      tags: ['Groups'],
      summary: 'List groups',
      description: 'Returns a list of all groups.  This list is paged.',
      operationId: 'listGroups',
    },
  })
  .post('/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateGroupMetaData',
    response: {
      200: 'GroupMetaData',
      400: 'Error',
      401: 'AuthError',
      403: 'AuthError',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Groups'],
      summary: 'Create a new group',
      description:
        "Creates a new group.\n\nThis operation can fail for the following reasons:\n\n* A server error occurred (HTTP error `500`)\n* The group already exist (HTTP error `409`)\n* Invalid group ID (e.g., reserved name 'default') (HTTP error `400`)\n",
      operationId: 'createGroup',
    },
  })
  .get('/groups/:groupId/artifacts/:artifactId/meta', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getArtifactMetaDataParams,
    response: {
      200: 'ArtifactMetaData',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Get artifact metadata',
      description:
        'Gets the metadata for an artifact in the registry, based on the latest version. If the latest version of the artifact is marked as `DISABLED`, the next available non-disabled version will be used. The returned metadata includes\nboth generated (read-only) and editable metadata (such as name and description).\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists  or all versions are `DISABLED` (HTTP error `404`)\n* A server error occurred (HTTP error `500`)',
      operationId: 'getArtifactMetaData',
    },
  })
  .put('/groups/:groupId/artifacts/:artifactId/meta', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.updateArtifactMetaDataParams,
    body: 'EditableMetaData',
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metadata'],
      summary: 'Update artifact metadata',
      description:
        "Updates the editable parts of the artifact's metadata.  Not all metadata fields can\nbe updated.  For example, `createdOn` and `createdBy` are both read-only properties.\n\nThis operation can fail for the following reasons:\n\n* No artifact with the `artifactId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)",
      operationId: 'updateArtifactMetaData',
    },
  })
  .post('/groups/:groupId/artifacts/:artifactId/meta', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getArtifactVersionMetaDataByContentParams,
    query: GroupsModel.getArtifactVersionMetaDataByContentQuery,
    response: {
      200: 'VersionMetaData',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Get artifact version metadata by content',
      description:
        'Gets the metadata for an artifact that matches the raw content.  Searches the registry\nfor a version of the given artifact matching the content provided in the body of the\nPOST.\n\nThis operation can fail for the following reasons:\n\n* Provided content (request body) was empty (HTTP error `400`)\n* No artifact with the `artifactId` exists (HTTP error `404`)\n* No artifact version matching the provided content exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'getArtifactVersionMetaDataByContent',
    },
  })
  .get('/groups/:groupId/artifacts/:artifactId/versions/:version/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getArtifactVersionCommentsParams,
    response: {
      200: GroupsModel.getArtifactVersionCommentsResponse200,
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Versions'],
      summary: 'Get artifact version comments',
      description:
        'Retrieves all comments for a version of an artifact.  Both the `artifactId` and the\nunique `version` number must be provided.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No version with this `version` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'getArtifactVersionComments',
    },
  })
  .post(
    '/groups/:groupId/artifacts/:artifactId/versions/:version/comments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: GroupsModel.addArtifactVersionCommentParams,
      body: 'NewComment',
      response: { 200: 'Comment', 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['Versions'],
        summary: 'Add new comment',
        description:
          'Adds a new comment to the artifact version.  Both the `artifactId` and the\nunique `version` number must be provided.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No version with this `version` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
        operationId: 'addArtifactVersionComment',
      },
    },
  )
  .put(
    '/groups/:groupId/artifacts/:artifactId/versions/:version/comments/:commentId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: GroupsModel.updateArtifactVersionCommentParams,
      body: 'NewComment',
      response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['Versions'],
        summary: 'Update a comment',
        description:
          'Updates the value of a single comment in an artifact version.  Only the owner of the\ncomment can modify it.  The `artifactId`, unique `version` number, and `commentId` \nmust be provided.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No version with this `version` exists (HTTP error `404`)\n* No comment with this `commentId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
        operationId: 'updateArtifactVersionComment',
      },
    },
  )
  .delete(
    '/groups/:groupId/artifacts/:artifactId/versions/:version/comments/:commentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: GroupsModel.deleteArtifactVersionCommentParams,
      response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['Versions'],
        summary: 'Delete a single comment',
        description:
          'Deletes a single comment in an artifact version.  Only the owner of the\ncomment can delete it.  The `artifactId`, unique `version` number, and `commentId` \nmust be provided.\n\nThis operation can fail for the following reasons:\n\n* No artifact with this `artifactId` exists (HTTP error `404`)\n* No version with this `version` exists (HTTP error `404`)\n* No comment with this `commentId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
        operationId: 'deleteArtifactVersionComment',
      },
    },
  )
