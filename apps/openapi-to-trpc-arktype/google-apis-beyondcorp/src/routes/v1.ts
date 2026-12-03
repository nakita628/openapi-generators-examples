import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllocatedConnectionSchema,
  EmptySchema,
  GoogleCloudBeyondcorpAppconnectionsV1AppConnectionApplicationEndpointSchema,
  GoogleCloudBeyondcorpAppconnectionsV1AppConnectionGatewaySchema,
  GoogleCloudBeyondcorpAppconnectionsV1ListAppConnectionsResponseSchema,
  GoogleCloudBeyondcorpAppconnectionsV1ResolveAppConnectionsResponseSchema,
  GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoSchema,
  GoogleCloudBeyondcorpAppconnectorsV1ListAppConnectorsResponseSchema,
  GoogleCloudBeyondcorpAppconnectorsV1ResolveInstanceConfigResponseSchema,
  GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema,
  GoogleCloudLocationListLocationsResponseSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  ListAppGatewaysResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AppConnectorReportStatus: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        appConnector: 'string',
        'requestId?': type('string').describe(
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
        'resourceInfo?': GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema.describe(
          'Required. Resource info of the connector.',
        ),
        'validateOnly?': type('boolean').describe(
          'Optional. If set, validates request by executing a dry-run which would not alter the resource in any way.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppConnectorResolveInstanceConfig: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        appConnector: 'string',
      }),
    )
    .output(GoogleCloudBeyondcorpAppconnectorsV1ResolveInstanceConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'requestId?': 'string',
        'validateOnly?': 'boolean',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'requestId?': 'string',
        'updateMask?': 'string',
        'validateOnly?': 'boolean',
        'createTime?': type('string').describe(
          'Output only. Timestamp when the resource was created.',
        ),
        'displayName?': type('string').describe(
          'Optional. An arbitrary user-provided name for the AppConnector. Cannot exceed 64 characters.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Resource labels to represent user provided metadata.',
        ),
        'principalInfo?':
          GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoSchema.describe(
            'Required. Principal information about the Identity of the AppConnector.',
          ),
        'resourceInfo?': GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema.describe(
          'Optional. Resource info of the connector.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'CREATED' | 'UPDATING' | 'DELETING' | 'DOWN'",
        ).describe('Output only. The current state of the AppConnector.'),
        'uid?': type('string').describe(
          'Output only. A unique identifier for the instance generated by the system.',
        ),
        'updateTime?': type('string').describe(
          'Output only. Timestamp when the resource was last modified.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudLocationListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAppConnections: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudBeyondcorpAppconnectionsV1ListAppConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAppConnections: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'appConnectionId?': 'string',
        'requestId?': 'string',
        'validateOnly?': 'boolean',
        'applicationEndpoint?':
          GoogleCloudBeyondcorpAppconnectionsV1AppConnectionApplicationEndpointSchema.describe(
            'Required. Address of the remote application endpoint for the BeyondCorp AppConnection.',
          ),
        'connectors?': type('string[]').describe(
          'Optional. List of [google.cloud.beyondcorp.v1main.Connector.name] that are authorised to be associated with this AppConnection.',
        ),
        'createTime?': type('string').describe(
          'Output only. Timestamp when the resource was created.',
        ),
        'displayName?': type('string').describe(
          'Optional. An arbitrary user-provided name for the AppConnection. Cannot exceed 64 characters.',
        ),
        'gateway?': GoogleCloudBeyondcorpAppconnectionsV1AppConnectionGatewaySchema.describe(
          'Optional. Gateway used by the AppConnection.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Resource labels to represent user provided metadata.',
        ),
        'name?': type('string').describe(
          'Required. Unique resource name of the AppConnection. The name is ignored when creating a AppConnection.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'CREATED' | 'UPDATING' | 'DELETING' | 'DOWN'",
        ).describe('Output only. The current state of the AppConnection.'),
        'type?': type("'TYPE_UNSPECIFIED' | 'TCP_PROXY'").describe(
          'Required. The type of network connectivity used by the AppConnection.',
        ),
        'uid?': type('string').describe(
          'Output only. A unique identifier for the instance generated by the system.',
        ),
        'updateTime?': type('string').describe(
          'Output only. Timestamp when the resource was last modified.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAppConnectionsResolve: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'appConnectorId?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudBeyondcorpAppconnectionsV1ResolveAppConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAppConnectors: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudBeyondcorpAppconnectorsV1ListAppConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAppConnectors: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'appConnectorId?': 'string',
        'requestId?': 'string',
        'validateOnly?': 'boolean',
        'createTime?': type('string').describe(
          'Output only. Timestamp when the resource was created.',
        ),
        'displayName?': type('string').describe(
          'Optional. An arbitrary user-provided name for the AppConnector. Cannot exceed 64 characters.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Resource labels to represent user provided metadata.',
        ),
        'name?': type('string').describe(
          'Required. Unique resource name of the AppConnector. The name is ignored when creating a AppConnector.',
        ),
        'principalInfo?':
          GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoSchema.describe(
            'Required. Principal information about the Identity of the AppConnector.',
          ),
        'resourceInfo?': GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema.describe(
          'Optional. Resource info of the connector.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'CREATED' | 'UPDATING' | 'DELETING' | 'DOWN'",
        ).describe('Output only. The current state of the AppConnector.'),
        'uid?': type('string').describe(
          'Output only. A unique identifier for the instance generated by the system.',
        ),
        'updateTime?': type('string').describe(
          'Output only. Timestamp when the resource was last modified.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAppGateways: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListAppGatewaysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAppGateways: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'appGatewayId?': 'string',
        'requestId?': 'string',
        'validateOnly?': 'boolean',
        'allocatedConnections?': type(AllocatedConnectionSchema)
          .array()
          .describe('Output only. A list of connections allocated for the Gateway'),
        'createTime?': type('string').describe(
          'Output only. Timestamp when the resource was created.',
        ),
        'displayName?': type('string').describe(
          'Optional. An arbitrary user-provided name for the AppGateway. Cannot exceed 64 characters.',
        ),
        'hostType?': type("'HOST_TYPE_UNSPECIFIED' | 'GCP_REGIONAL_MIG'").describe(
          'Required. The type of hosting used by the AppGateway.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Resource labels to represent user provided metadata.',
        ),
        'name?': type('string').describe(
          'Required. Unique resource name of the AppGateway. The name is ignored when creating an AppGateway.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'CREATED' | 'UPDATING' | 'DELETING' | 'DOWN'",
        ).describe('Output only. The current state of the AppGateway.'),
        'type?': type("'TYPE_UNSPECIFIED' | 'TCP_PROXY'").describe(
          'Required. The type of network connectivity used by the AppGateway.',
        ),
        'uid?': type('string').describe(
          'Output only. A unique identifier for the instance generated by the system.',
        ),
        'updateTime?': type('string').describe(
          'Output only. Timestamp when the resource was last modified.',
        ),
        'uri?': type('string').describe('Output only. Server-defined URI for this resource.'),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceGetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'options.requestedPolicyVersion?': 'number.integer',
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'policy?': GoogleIamV1PolicySchema.describe(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
        'updateMask?': type('string').describe(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'permissions?': type('string[]').describe(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
