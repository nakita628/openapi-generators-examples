import { Elysia } from 'elysia'
import {
  ApplianceClusterSchema,
  AuthoritySchema,
  EdgeClusterSchema,
  EmptySchema,
  GkeClusterSchema,
  GoogleRpcStatusSchema,
  KubernetesMetadataSchema,
  KubernetesResourceSchema,
  ListLocationsResponseSchema,
  ListMembershipsResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  MembershipSchema,
  MembershipEndpointSchema,
  MembershipStateSchema,
  MonitoringConfigSchema,
  MultiCloudClusterSchema,
  OnPremClusterSchema,
  OperationSchema,
  ResourceManifestSchema,
  ResourceOptionsSchema,
  ValidateExclusivityResponseSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    ApplianceCluster: ApplianceClusterSchema,
    Authority: AuthoritySchema,
    EdgeCluster: EdgeClusterSchema,
    Empty: EmptySchema,
    GkeCluster: GkeClusterSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
    KubernetesMetadata: KubernetesMetadataSchema,
    KubernetesResource: KubernetesResourceSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListMembershipsResponse: ListMembershipsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    Membership: MembershipSchema,
    MembershipEndpoint: MembershipEndpointSchema,
    MembershipState: MembershipStateSchema,
    MonitoringConfig: MonitoringConfigSchema,
    MultiCloudCluster: MultiCloudClusterSchema,
    OnPremCluster: OnPremClusterSchema,
    Operation: OperationSchema,
    ResourceManifest: ResourceManifestSchema,
    ResourceOptions: ResourceOptionsSchema,
    ValidateExclusivityResponse: ValidateExclusivityResponseSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.gkehubProjectsLocationsOperationsGetParams,
    query: V1beta1Model.gkehubProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'gkehub.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.gkehubProjectsLocationsOperationsDeleteParams,
    query: V1beta1Model.gkehubProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'gkehub.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.gkehubProjectsLocationsMembershipsPatchParams,
    query: V1beta1Model.gkehubProjectsLocationsMembershipsPatchQuery,
    body: 'Membership',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates an existing Membership.',
      operationId: 'gkehub.projects.locations.memberships.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.gkehubProjectsLocationsListParams,
    query: V1beta1Model.gkehubProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'gkehub.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.gkehubProjectsLocationsOperationsListParams,
    query: V1beta1Model.gkehubProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'gkehub.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.gkehubProjectsLocationsMembershipsListParams,
    query: V1beta1Model.gkehubProjectsLocationsMembershipsListQuery,
    response: { 200: 'ListMembershipsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Memberships in a given project and location.',
      operationId: 'gkehub.projects.locations.memberships.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/memberships', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.gkehubProjectsLocationsMembershipsCreateParams,
    query: V1beta1Model.gkehubProjectsLocationsMembershipsCreateQuery,
    body: 'Membership',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new Membership. **This is currently only supported for GKE clusters on Google Cloud**. To register other clusters, follow the instructions at https://cloud.google.com/anthos/multicluster-management/connect/registering-a-cluster.',
      operationId: 'gkehub.projects.locations.memberships.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/memberships:validateExclusivity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.gkehubProjectsLocationsMembershipsValidateExclusivityParams,
    query: V1beta1Model.gkehubProjectsLocationsMembershipsValidateExclusivityQuery,
    response: { 200: 'ValidateExclusivityResponse' },
    detail: {
      tags: ['projects'],
      description:
        'ValidateExclusivity validates the state of exclusivity in the cluster. The validation does not depend on an existing Hub membership resource.',
      operationId: 'gkehub.projects.locations.memberships.validateExclusivity',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
