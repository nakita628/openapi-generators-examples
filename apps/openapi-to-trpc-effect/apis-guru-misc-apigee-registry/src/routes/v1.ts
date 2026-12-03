import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApisResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          apiId: Schema.optionalKey(Schema.String),
          annotations: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            }),
          ),
          availability: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. Creation timestamp.', readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A detailed description.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-meaningful name.' }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
          recommendedDeployment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
            }),
          ),
          recommendedVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The recommended version of the API. Format: apis/{api}/versions/{version}',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. Last update timestamp.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, api: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          allowMissing: Schema.optionalKey(Schema.Boolean),
          annotations: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            }),
          ),
          availability: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. Creation timestamp.', readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A detailed description.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-meaningful name.' }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
          recommendedDeployment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
            }),
          ),
          recommendedVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The recommended version of the API. Format: apis/{api}/versions/{version}',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. Last update timestamp.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApiDeploymentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          apiDeploymentId: Schema.optionalKey(Schema.String),
          accessGuidance: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
            }),
          ),
          annotations: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            }),
          ),
          apiSpecRevision: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Output only. Creation timestamp; when the deployment resource was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A detailed description.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-meaningful name.' }),
          ),
          endpointUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The address where the deployment is serving. Changes to this value will update the revision.',
            }),
          ),
          externalChannelUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
            }),
          ),
          intendedAudience: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
          revisionCreateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Output only. Revision creation timestamp; when the represented revision was created.',
              readOnly: true,
            }),
          ),
          revisionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
              readOnly: true,
            }),
          ),
          revisionUpdateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Output only. Last update timestamp: when the represented revision was last modified.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiDeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiDeploymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          allowMissing: Schema.optionalKey(Schema.Boolean),
          accessGuidance: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
            }),
          ),
          annotations: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            }),
          ),
          apiSpecRevision: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Output only. Creation timestamp; when the deployment resource was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A detailed description.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-meaningful name.' }),
          ),
          endpointUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The address where the deployment is serving. Changes to this value will update the revision.',
            }),
          ),
          externalChannelUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
            }),
          ),
          intendedAudience: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
          revisionCreateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Output only. Revision creation timestamp; when the represented revision was created.',
              readOnly: true,
            }),
          ),
          revisionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
              readOnly: true,
            }),
          ),
          revisionUpdateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Output only. Last update timestamp: when the represented revision was last modified.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiDeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentDeleteRevision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiDeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentListRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApiDeploymentRevisionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentRollback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
          name: Schema.String.annotate({
            description: 'Required. The deployment being rolled back.',
          }),
          revisionId: Schema.String.annotate({
            description:
              'Required. The revision ID to roll back to. It must be a revision of the same deployment.   Example: c7cfa2a8',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiDeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentTagRevision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          deployment: Schema.String,
          name: Schema.String.annotate({
            description:
              'Required. The name of the deployment to be tagged, including the revision ID.',
          }),
          tag: Schema.String.annotate({
            description:
              'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiDeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApiVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          apiVersionId: Schema.optionalKey(Schema.String),
          annotations: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. Creation timestamp.', readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A detailed description.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-meaningful name.' }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. Last update timestamp.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApiVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          allowMissing: Schema.optionalKey(Schema.Boolean),
          annotations: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. Creation timestamp.', readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A detailed description.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-meaningful name.' }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. Last update timestamp.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApiSpecsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          apiSpecId: Schema.optionalKey(Schema.String),
          annotations: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            }),
          ),
          contents: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
              writeOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Output only. Creation timestamp; when the spec resource was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A detailed description.' }),
          ),
          filename: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A possibly-hierarchical name used to refer to the spec from other specs.',
            }),
          ),
          hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
              readOnly: true,
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
            }),
          ),
          mimeType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
          revisionCreateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Output only. Revision creation timestamp; when the represented revision was created.',
              readOnly: true,
            }),
          ),
          revisionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
              readOnly: true,
            }),
          ),
          revisionUpdateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Output only. Last update timestamp: when the represented revision was last modified.',
              readOnly: true,
            }),
          ),
          sizeBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
              readOnly: true,
            }),
          ),
          sourceUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiSpecSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiSpecSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          allowMissing: Schema.optionalKey(Schema.Boolean),
          annotations: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            }),
          ),
          contents: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
              writeOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Output only. Creation timestamp; when the spec resource was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A detailed description.' }),
          ),
          filename: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A possibly-hierarchical name used to refer to the spec from other specs.',
            }),
          ),
          hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
              readOnly: true,
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
            }),
          ),
          mimeType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
          revisionCreateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Output only. Revision creation timestamp; when the represented revision was created.',
              readOnly: true,
            }),
          ),
          revisionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
              readOnly: true,
            }),
          ),
          revisionUpdateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Output only. Last update timestamp: when the represented revision was last modified.',
              readOnly: true,
            }),
          ),
          sizeBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
              readOnly: true,
            }),
          ),
          sourceUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiSpecSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecDeleteRevision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiSpecSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecGetContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecListRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApiSpecRevisionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecRollback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
          name: Schema.String.annotate({ description: 'Required. The spec being rolled back.' }),
          revisionId: Schema.String.annotate({
            description:
              'Required. The revision ID to roll back to. It must be a revision of the same spec.   Example: c7cfa2a8',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiSpecSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecTagRevision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          api: Schema.String,
          version: Schema.String,
          spec: Schema.String,
          name: Schema.String.annotate({
            description: 'Required. The name of the spec to be tagged, including the revision ID.',
          }),
          tag: Schema.String.annotate({
            description:
              'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiSpecSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationArtifacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListArtifactsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationArtifacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          artifactId: Schema.optionalKey(Schema.String),
          contents: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
              writeOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. Creation timestamp.', readOnly: true }),
          ),
          hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
              readOnly: true,
            }),
          ),
          mimeType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
          sizeBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. Last update timestamp.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtifactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationArtifactsArtifact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, artifact: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtifactSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectLocationsLocationArtifactsArtifact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          location: Schema.String,
          artifact: Schema.String,
          contents: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
              writeOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. Creation timestamp.', readOnly: true }),
          ),
          hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
              readOnly: true,
            }),
          ),
          mimeType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
          sizeBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. Last update timestamp.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtifactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationArtifactsArtifact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, artifact: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationArtifactsArtifactGetContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, location: Schema.String, artifact: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
