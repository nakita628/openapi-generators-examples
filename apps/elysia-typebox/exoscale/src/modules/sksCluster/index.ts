import { Elysia } from 'elysia'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  InstancePoolRefSchema,
  InstanceTypeRefSchema,
  KubeletImageGcSchema,
  NetworkingSchema,
  NvidiaMigProfileA3024gbSchema,
  NvidiaMigProfileB300269gbSchema,
  NvidiaMigProfileRtxpro600096gbSchema,
  NvidiaMigProfilesSchema,
  OperationSchema,
  PrivateNetworkRefSchema,
  SecurityGroupRefSchema,
  SksAuditSchema,
  SksAuditBearerTokenSchema,
  SksAuditCreateSchema,
  SksAuditEndpointSchema,
  SksAuditInitialBackoffSchema,
  SksAuditUpdateSchema,
  SksClusterSchema,
  SksClusterLabelsSchema,
  SksNodepoolSchema,
  SksNodepoolLabelsSchema,
  SksNodepoolTaintSchema,
  SksNodepoolTaintsSchema,
  SksOidcSchema,
  TemplateRefSchema,
} from '../../components/schemas'
import { SksClusterModel } from './model'

export const sksCluster = new Elysia()
  .model({
    AntiAffinityGroupRef: AntiAffinityGroupRefSchema,
    DeployTargetRef: DeployTargetRefSchema,
    InstancePoolRef: InstancePoolRefSchema,
    InstanceTypeRef: InstanceTypeRefSchema,
    KubeletImageGc: KubeletImageGcSchema,
    Networking: NetworkingSchema,
    NvidiaMigProfileA3024gb: NvidiaMigProfileA3024gbSchema,
    NvidiaMigProfileB300269gb: NvidiaMigProfileB300269gbSchema,
    NvidiaMigProfileRtxpro600096gb: NvidiaMigProfileRtxpro600096gbSchema,
    NvidiaMigProfiles: NvidiaMigProfilesSchema,
    Operation: OperationSchema,
    PrivateNetworkRef: PrivateNetworkRefSchema,
    SecurityGroupRef: SecurityGroupRefSchema,
    SksAudit: SksAuditSchema,
    SksAuditBearerToken: SksAuditBearerTokenSchema,
    SksAuditCreate: SksAuditCreateSchema,
    SksAuditEndpoint: SksAuditEndpointSchema,
    SksAuditInitialBackoff: SksAuditInitialBackoffSchema,
    SksAuditUpdate: SksAuditUpdateSchema,
    SksCluster: SksClusterSchema,
    SksClusterLabels: SksClusterLabelsSchema,
    SksNodepool: SksNodepoolSchema,
    SksNodepoolLabels: SksNodepoolLabelsSchema,
    SksNodepoolTaint: SksNodepoolTaintSchema,
    SksNodepoolTaints: SksNodepoolTaintsSchema,
    SksOidc: SksOidcSchema,
    TemplateRef: TemplateRefSchema,
  })
  .get('/sks-cluster/:id/nodepool/:sks-nodepool-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.getSksNodepoolParams,
    response: { 200: 'SksNodepool' },
    detail: {
      tags: ['nodepool'],
      summary: 'Retrieve SKS Nodepool details',
      operationId: 'get-sks-nodepool',
    },
  })
  .put('/sks-cluster/:id/nodepool/:sks-nodepool-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.updateSksNodepoolParams,
    body: SksClusterModel.updateSksNodepoolBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['nodepool'],
      summary: 'Update an SKS Nodepool',
      operationId: 'update-sks-nodepool',
    },
  })
  .delete('/sks-cluster/:id/nodepool/:sks-nodepool-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.deleteSksNodepoolParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['nodepool'],
      summary: 'Delete an SKS Nodepool',
      operationId: 'delete-sks-nodepool',
    },
  })
  .get('/sks-cluster/:id/authority/:authority/cert', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.getSksClusterAuthorityCertParams,
    response: { 200: SksClusterModel.getSksClusterAuthorityCertResponse200 },
    detail: {
      tags: ['cluster'],
      summary: 'Get the certificate for a SKS cluster authority',
      description:
        'This operation returns the certificate for the given SKS cluster authority encoded in base64.',
      operationId: 'get-sks-cluster-authority-cert',
    },
  })
  .put('/sks-cluster/:id/upgrade-service-level', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.upgradeSksClusterServiceLevelParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['cluster'],
      summary: 'Upgrade a SKS cluster to pro',
      operationId: 'upgrade-sks-cluster-service-level',
    },
  })
  .put('/sks-cluster/:id/rotate-csi-credentials', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.rotateSksCsiCredentialsParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['cluster'],
      summary: 'Rotate Exoscale CSI credentials',
      operationId: 'rotate-sks-csi-credentials',
    },
  })
  .get('/sks-cluster', () => { throw new Error('Not implemented') }, {
    response: { 200: SksClusterModel.listSksClustersResponse200 },
    detail: { tags: ['cluster'], summary: 'List SKS clusters', operationId: 'list-sks-clusters' },
  })
  .post('/sks-cluster', ({ body }) => { throw new Error('Not implemented') }, {
    body: SksClusterModel.createSksClusterBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['cluster'],
      summary: 'Create an SKS cluster',
      operationId: 'create-sks-cluster',
    },
  })
  .get('/sks-cluster/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.getSksClusterParams,
    response: { 200: 'SksCluster' },
    detail: {
      tags: ['cluster'],
      summary: 'Retrieve SKS cluster details',
      operationId: 'get-sks-cluster',
    },
  })
  .put('/sks-cluster/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.updateSksClusterParams,
    body: SksClusterModel.updateSksClusterBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['cluster'],
      summary: 'Update an SKS cluster',
      operationId: 'update-sks-cluster',
    },
  })
  .delete('/sks-cluster/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.deleteSksClusterParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['cluster'],
      summary: 'Delete an SKS cluster',
      operationId: 'delete-sks-cluster',
    },
  })
  .get('/sks-cluster/:id/inspection', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.getSksClusterInspectionParams,
    response: { 200: SksClusterModel.getSksClusterInspectionResponse200 },
    detail: {
      tags: ['cluster'],
      summary: 'Get the latest inspection result',
      description:
        'Helps troubleshoot common problems when deploying a kubernetes cluster. Inspections run every couple of minutes.',
      operationId: 'get-sks-cluster-inspection',
    },
  })
  .put('/sks-cluster/:id/rotate-ccm-credentials', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.rotateSksCcmCredentialsParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['cluster'],
      summary: 'Rotate Exoscale CCM credentials',
      operationId: 'rotate-sks-ccm-credentials',
    },
  })
  .put('/sks-cluster/:id/generate-karpenter-nodepool', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.generateSksKarpenterNodepoolParams,
    response: { 200: SksClusterModel.generateSksKarpenterNodepoolResponse200 },
    detail: {
      tags: ['cluster'],
      summary:
        'Generate a Karpenter NodePool manifest with minimal configuration for an SKS cluster',
      operationId: 'generate-sks-karpenter-nodepool',
    },
  })
  .put('/sks-cluster/:id/generate-karpenter-exoscale-nodeclass', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.generateSksKarpenterExoscaleNodeclassParams,
    response: { 200: SksClusterModel.generateSksKarpenterExoscaleNodeclassResponse200 },
    detail: {
      tags: ['cluster'],
      summary:
        'Generate a Karpenter ExoscaleNodeClass manifest for an SKS cluster, including its default security group and feature flags if present',
      operationId: 'generate-sks-karpenter-exoscale-nodeclass',
    },
  })
  .post('/sks-cluster/:id/nodepool', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.createSksNodepoolParams,
    body: SksClusterModel.createSksNodepoolBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['nodepool'],
      summary: 'Create a new SKS Nodepool',
      operationId: 'create-sks-nodepool',
    },
  })
  .put('/sks-cluster/:id/rotate-karpenter-credentials', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.rotateSksKarpenterCredentialsParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['cluster'],
      summary: 'Rotate Exoscale Karpenter credentials',
      operationId: 'rotate-sks-karpenter-credentials',
    },
  })
  .put('/sks-cluster/:id/rotate-operators-ca', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.rotateSksOperatorsCaParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['cluster'],
      summary: 'Rotate operators certificate authority',
      operationId: 'rotate-sks-operators-ca',
    },
  })
  .put('/sks-cluster/:id/upgrade', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SksClusterModel.upgradeSksClusterParams,
    body: SksClusterModel.upgradeSksClusterBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['cluster'],
      summary: 'Upgrade an SKS cluster',
      operationId: 'upgrade-sks-cluster',
    },
  })
