import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiDeploymentSchema,
  ApiSchema,
  ApiSpecSchema,
  ApiVersionSchema,
  ArtifactSchema,
  ListApiDeploymentRevisionsResponseSchema,
  ListApiDeploymentsResponseSchema,
  ListApiSpecRevisionsResponseSchema,
  ListApiSpecsResponseSchema,
  ListApiVersionsResponseSchema,
  ListApisResponseSchema,
  ListArtifactsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ProjectsProjectLocationsLocationApis: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
        'filter?': 'string',
      }),
    )
    .output(ListApisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApis: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        'apiId?': 'string',
        'name?': type('string').describe('Resource name.'),
        'displayName?': type('string').describe('Human-meaningful name.'),
        'description?': type('string').describe('A detailed description.'),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Creation timestamp.'),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Last update timestamp.'),
        'availability?': type('string').describe(
          'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
        ),
        'recommendedVersion?': type('string').describe(
          'The recommended version of the API. Format: apis/{api}/versions/{version}',
        ),
        'recommendedDeployment?': type('string').describe(
          'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        ),
        'annotations?': type({ '[string]': 'string' }).describe(
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        ),
      }),
    )
    .output(ApiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApi: t.procedure
    .input(type({ project: 'string', location: 'string', api: 'string' }))
    .output(ApiSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApi: t.procedure
    .input(type({ project: 'string', location: 'string', api: 'string', 'force?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApi: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        'updateMask?': 'string',
        'allowMissing?': 'boolean',
        'name?': type('string').describe('Resource name.'),
        'displayName?': type('string').describe('Human-meaningful name.'),
        'description?': type('string').describe('A detailed description.'),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Creation timestamp.'),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Last update timestamp.'),
        'availability?': type('string').describe(
          'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
        ),
        'recommendedVersion?': type('string').describe(
          'The recommended version of the API. Format: apis/{api}/versions/{version}',
        ),
        'recommendedDeployment?': type('string').describe(
          'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        ),
        'annotations?': type({ '[string]': 'string' }).describe(
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        ),
      }),
    )
    .output(ApiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiDeployments: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
        'filter?': 'string',
      }),
    )
    .output(ListApiDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiDeployments: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        'apiDeploymentId?': 'string',
        'name?': type('string').describe('Resource name.'),
        'displayName?': type('string').describe('Human-meaningful name.'),
        'description?': type('string').describe('A detailed description.'),
        'revisionId?': type('string').describe(
          'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
        ),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Creation timestamp; when the deployment resource was created.'),
        'revisionCreateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Output only. Revision creation timestamp; when the represented revision was created.',
        ),
        'revisionUpdateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Output only. Last update timestamp: when the represented revision was last modified.',
        ),
        'apiSpecRevision?': type('string').describe(
          'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
        ),
        'endpointUri?': type('string').describe(
          'The address where the deployment is serving. Changes to this value will update the revision.',
        ),
        'externalChannelUri?': type('string').describe(
          'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
        ),
        'intendedAudience?': type('string').describe(
          'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
        ),
        'accessGuidance?': type('string').describe(
          'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
        ),
        'annotations?': type({ '[string]': 'string' }).describe(
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        ),
      }),
    )
    .output(ApiDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: t.procedure
    .input(type({ project: 'string', location: 'string', api: 'string', deployment: 'string' }))
    .output(ApiDeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        deployment: 'string',
        'force?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        deployment: 'string',
        'updateMask?': 'string',
        'allowMissing?': 'boolean',
        'name?': type('string').describe('Resource name.'),
        'displayName?': type('string').describe('Human-meaningful name.'),
        'description?': type('string').describe('A detailed description.'),
        'revisionId?': type('string').describe(
          'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
        ),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Creation timestamp; when the deployment resource was created.'),
        'revisionCreateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Output only. Revision creation timestamp; when the represented revision was created.',
        ),
        'revisionUpdateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Output only. Last update timestamp: when the represented revision was last modified.',
        ),
        'apiSpecRevision?': type('string').describe(
          'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
        ),
        'endpointUri?': type('string').describe(
          'The address where the deployment is serving. Changes to this value will update the revision.',
        ),
        'externalChannelUri?': type('string').describe(
          'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
        ),
        'intendedAudience?': type('string').describe(
          'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
        ),
        'accessGuidance?': type('string').describe(
          'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
        ),
        'annotations?': type({ '[string]': 'string' }).describe(
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        ),
      }),
    )
    .output(ApiDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentDeleteRevision: t.procedure
    .input(type({ project: 'string', location: 'string', api: 'string', deployment: 'string' }))
    .output(ApiDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentListRevisions: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        deployment: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
      }),
    )
    .output(ListApiDeploymentRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentRollback: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        deployment: 'string',
        name: type('string').describe('Required. The deployment being rolled back.'),
        revisionId: type('string').describe(
          'Required. The revision ID to roll back to. It must be a revision of the same deployment.   Example: c7cfa2a8',
        ),
      }),
    )
    .output(ApiDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentTagRevision: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        deployment: 'string',
        name: type('string').describe(
          'Required. The name of the deployment to be tagged, including the revision ID.',
        ),
        tag: type('string').describe(
          'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
        ),
      }),
    )
    .output(ApiDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersions: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
        'filter?': 'string',
      }),
    )
    .output(ListApiVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersions: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        'apiVersionId?': 'string',
        'name?': type('string').describe('Resource name.'),
        'displayName?': type('string').describe('Human-meaningful name.'),
        'description?': type('string').describe('A detailed description.'),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Creation timestamp.'),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Last update timestamp.'),
        'state?': type('string').describe(
          'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        ),
        'annotations?': type({ '[string]': 'string' }).describe(
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        ),
      }),
    )
    .output(ApiVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersion: t.procedure
    .input(type({ project: 'string', location: 'string', api: 'string', version: 'string' }))
    .output(ApiVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersion: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        'force?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApiVersionsVersion: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        'updateMask?': 'string',
        'allowMissing?': 'boolean',
        'name?': type('string').describe('Resource name.'),
        'displayName?': type('string').describe('Human-meaningful name.'),
        'description?': type('string').describe('A detailed description.'),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Creation timestamp.'),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Last update timestamp.'),
        'state?': type('string').describe(
          'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        ),
        'annotations?': type({ '[string]': 'string' }).describe(
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        ),
      }),
    )
    .output(ApiVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
        'filter?': 'string',
      }),
    )
    .output(ListApiSpecsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        'apiSpecId?': 'string',
        'name?': type('string').describe('Resource name.'),
        'filename?': type('string').describe(
          'A possibly-hierarchical name used to refer to the spec from other specs.',
        ),
        'description?': type('string').describe('A detailed description.'),
        'revisionId?': type('string').describe(
          'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
        ),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Creation timestamp; when the spec resource was created.'),
        'revisionCreateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Output only. Revision creation timestamp; when the represented revision was created.',
        ),
        'revisionUpdateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Output only. Last update timestamp: when the represented revision was last modified.',
        ),
        'mimeType?': type('string').describe(
          'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
        ),
        'sizeBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
        ),
        'hash?': type('string').describe(
          "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
        ),
        'sourceUri?': type('string').describe(
          'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
        ),
        'contents?': type('string').describe(
          'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        ),
        'annotations?': type({ '[string]': 'string' }).describe(
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        ),
      }),
    )
    .output(ApiSpecSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      }),
    )
    .output(ApiSpecSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
        'force?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
        'updateMask?': 'string',
        'allowMissing?': 'boolean',
        'name?': type('string').describe('Resource name.'),
        'filename?': type('string').describe(
          'A possibly-hierarchical name used to refer to the spec from other specs.',
        ),
        'description?': type('string').describe('A detailed description.'),
        'revisionId?': type('string').describe(
          'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
        ),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Creation timestamp; when the spec resource was created.'),
        'revisionCreateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Output only. Revision creation timestamp; when the represented revision was created.',
        ),
        'revisionUpdateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Output only. Last update timestamp: when the represented revision was last modified.',
        ),
        'mimeType?': type('string').describe(
          'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
        ),
        'sizeBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
        ),
        'hash?': type('string').describe(
          "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
        ),
        'sourceUri?': type('string').describe(
          'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
        ),
        'contents?': type('string').describe(
          'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        ),
        'annotations?': type({ '[string]': 'string' }).describe(
          'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        ),
      }),
    )
    .output(ApiSpecSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecDeleteRevision: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      }),
    )
    .output(ApiSpecSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecGetContents: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecListRevisions: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
      }),
    )
    .output(ListApiSpecRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecRollback: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
        name: type('string').describe('Required. The spec being rolled back.'),
        revisionId: type('string').describe(
          'Required. The revision ID to roll back to. It must be a revision of the same spec.   Example: c7cfa2a8',
        ),
      }),
    )
    .output(ApiSpecSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecTagRevision: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        api: 'string',
        version: 'string',
        spec: 'string',
        name: type('string').describe(
          'Required. The name of the spec to be tagged, including the revision ID.',
        ),
        tag: type('string').describe(
          'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
        ),
      }),
    )
    .output(ApiSpecSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationArtifacts: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
        'filter?': 'string',
      }),
    )
    .output(ListArtifactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationArtifacts: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        'artifactId?': 'string',
        'name?': type('string').describe('Resource name.'),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Creation timestamp.'),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Last update timestamp.'),
        'mimeType?': type('string').describe(
          'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
        ),
        'sizeBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
        ),
        'hash?': type('string').describe(
          "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
        ),
        'contents?': type('string').describe(
          'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
        ),
      }),
    )
    .output(ArtifactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationArtifactsArtifact: t.procedure
    .input(type({ project: 'string', location: 'string', artifact: 'string' }))
    .output(ArtifactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectLocationsLocationArtifactsArtifact: t.procedure
    .input(
      type({
        project: 'string',
        location: 'string',
        artifact: 'string',
        'name?': type('string').describe('Resource name.'),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Creation timestamp.'),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. Last update timestamp.'),
        'mimeType?': type('string').describe(
          'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
        ),
        'sizeBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
        ),
        'hash?': type('string').describe(
          "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
        ),
        'contents?': type('string').describe(
          'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
        ),
      }),
    )
    .output(ArtifactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationArtifactsArtifact: t.procedure
    .input(type({ project: 'string', location: 'string', artifact: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationArtifactsArtifactGetContents: t.procedure
    .input(type({ project: 'string', location: 'string', artifact: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
