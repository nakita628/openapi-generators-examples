import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceleratorConfigSchema,
  AttachedDiskSchema,
  EmptySchema,
  GenerateServiceIdentityResponseSchema,
  GetGuestAttributesResponseSchema,
  ListAcceleratorTypesResponseSchema,
  ListLocationsResponseSchema,
  ListNodesResponseSchema,
  ListOperationsResponseSchema,
  ListRuntimeVersionsResponseSchema,
  NetworkConfigSchema,
  NetworkEndpointSchema,
  OperationSchema,
  RuntimeVersionSchema,
  SchedulingConfigSchema,
  ServiceAccountSchema,
  ShieldedInstanceConfigSchema,
  SymptomSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Name: t.procedure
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
    .output(RuntimeVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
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
  patchV2Name: t.procedure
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
        'updateMask?': 'string',
        'acceleratorConfig?': AcceleratorConfigSchema.describe(
          'The AccleratorConfig for the TPU Node.',
        ),
        'acceleratorType?': type('string').describe(
          'Required. The type of hardware accelerators associated with this node.',
        ),
        'apiVersion?': type(
          "'API_VERSION_UNSPECIFIED' | 'V1_ALPHA1' | 'V1' | 'V2_ALPHA1' | 'V2'",
        ).describe('Output only. The API version that created this Node.'),
        'cidrBlock?': type('string').describe(
          "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
        ),
        'createTime?': type('string').describe('Output only. The time when the node was created.'),
        'dataDisks?': type(AttachedDiskSchema)
          .array()
          .describe('The additional data disks for the Node.'),
        'description?': type('string').describe(
          'The user-supplied description of the TPU. Maximum of 512 characters.',
        ),
        'health?': type(
          "'HEALTH_UNSPECIFIED' | 'HEALTHY' | 'TIMEOUT' | 'UNHEALTHY_TENSORFLOW' | 'UNHEALTHY_MAINTENANCE'",
        ).describe('The health status of the TPU node.'),
        'healthDescription?': type('string').describe(
          'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
        ),
        'id?': type('string').describe('Output only. The unique identifier for the TPU Node.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Resource labels to represent user-provided metadata.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
        ),
        'networkConfig?': NetworkConfigSchema.describe('Network configurations for the TPU node.'),
        'networkEndpoints?': type(NetworkEndpointSchema)
          .array()
          .describe(
            'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
          ),
        'runtimeVersion?': type('string').describe(
          'Required. The runtime version running in the Node.',
        ),
        'schedulingConfig?': SchedulingConfigSchema.describe(
          'The scheduling options for this node.',
        ),
        'serviceAccount?': ServiceAccountSchema.describe(
          'The Google Cloud Platform Service Account to be used by the TPU node VMs. If None is specified, the default compute service account will be used.',
        ),
        'shieldedInstanceConfig?': ShieldedInstanceConfigSchema.describe(
          'Shielded Instance options.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'RESTARTING' | 'REIMAGING' | 'DELETING' | 'REPAIRING' | 'STOPPED' | 'STOPPING' | 'STARTING' | 'PREEMPTED' | 'TERMINATED' | 'HIDING' | 'HIDDEN' | 'UNHIDING'",
        ).describe('Output only. The current state for the TPU Node.'),
        'symptoms?': type(SymptomSchema)
          .array()
          .describe('Output only. The Symptoms that have occurred to the TPU Node.'),
        'tags?': type('string[]').describe(
          'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2NameLocations: t.procedure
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
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2NameOperations: t.procedure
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
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameCancel: t.procedure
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
  postV2NameGetGuestAttributes: t.procedure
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
        'queryPath?': type('string').describe('The guest attributes path to be queried.'),
        'workerIds?': type('string[]').describe(
          "The 0-based worker ID. If it is empty, all workers' GuestAttributes will be returned.",
        ),
      }),
    )
    .output(GetGuestAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameStart: t.procedure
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameStop: t.procedure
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentAcceleratorTypes: t.procedure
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
    .output(ListAcceleratorTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentNodes: t.procedure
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
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListNodesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentNodes: t.procedure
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
        'nodeId?': 'string',
        'acceleratorConfig?': AcceleratorConfigSchema.describe(
          'The AccleratorConfig for the TPU Node.',
        ),
        'acceleratorType?': type('string').describe(
          'Required. The type of hardware accelerators associated with this node.',
        ),
        'apiVersion?': type(
          "'API_VERSION_UNSPECIFIED' | 'V1_ALPHA1' | 'V1' | 'V2_ALPHA1' | 'V2'",
        ).describe('Output only. The API version that created this Node.'),
        'cidrBlock?': type('string').describe(
          "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
        ),
        'createTime?': type('string').describe('Output only. The time when the node was created.'),
        'dataDisks?': type(AttachedDiskSchema)
          .array()
          .describe('The additional data disks for the Node.'),
        'description?': type('string').describe(
          'The user-supplied description of the TPU. Maximum of 512 characters.',
        ),
        'health?': type(
          "'HEALTH_UNSPECIFIED' | 'HEALTHY' | 'TIMEOUT' | 'UNHEALTHY_TENSORFLOW' | 'UNHEALTHY_MAINTENANCE'",
        ).describe('The health status of the TPU node.'),
        'healthDescription?': type('string').describe(
          'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
        ),
        'id?': type('string').describe('Output only. The unique identifier for the TPU Node.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Resource labels to represent user-provided metadata.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
        ),
        'name?': type('string').describe('Output only. Immutable. The name of the TPU.'),
        'networkConfig?': NetworkConfigSchema.describe('Network configurations for the TPU node.'),
        'networkEndpoints?': type(NetworkEndpointSchema)
          .array()
          .describe(
            'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
          ),
        'runtimeVersion?': type('string').describe(
          'Required. The runtime version running in the Node.',
        ),
        'schedulingConfig?': SchedulingConfigSchema.describe(
          'The scheduling options for this node.',
        ),
        'serviceAccount?': ServiceAccountSchema.describe(
          'The Google Cloud Platform Service Account to be used by the TPU node VMs. If None is specified, the default compute service account will be used.',
        ),
        'shieldedInstanceConfig?': ShieldedInstanceConfigSchema.describe(
          'Shielded Instance options.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'RESTARTING' | 'REIMAGING' | 'DELETING' | 'REPAIRING' | 'STOPPED' | 'STOPPING' | 'STARTING' | 'PREEMPTED' | 'TERMINATED' | 'HIDING' | 'HIDDEN' | 'UNHIDING'",
        ).describe('Output only. The current state for the TPU Node.'),
        'symptoms?': type(SymptomSchema)
          .array()
          .describe('Output only. The Symptoms that have occurred to the TPU Node.'),
        'tags?': type('string[]').describe(
          'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentRuntimeVersions: t.procedure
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
    .output(ListRuntimeVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentGenerateServiceIdentity: t.procedure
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
      }),
    )
    .output(GenerateServiceIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
