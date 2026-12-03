import { Elysia } from 'elysia'
import {
  SasPortalAssignmentSchema,
  SasPortalChannelWithScoreSchema,
  SasPortalCreateSignedDeviceRequestSchema,
  SasPortalCustomerSchema,
  SasPortalDeploymentSchema,
  SasPortalDeviceSchema,
  SasPortalDeviceAirInterfaceSchema,
  SasPortalDeviceConfigSchema,
  SasPortalDeviceGrantSchema,
  SasPortalDeviceMetadataSchema,
  SasPortalDeviceModelSchema,
  SasPortalDpaMoveListSchema,
  SasPortalEmptySchema,
  SasPortalFrequencyRangeSchema,
  SasPortalGenerateSecretRequestSchema,
  SasPortalGenerateSecretResponseSchema,
  SasPortalGetPolicyRequestSchema,
  SasPortalInstallationParamsSchema,
  SasPortalListCustomersResponseSchema,
  SasPortalListDeploymentsResponseSchema,
  SasPortalListDevicesResponseSchema,
  SasPortalListNodesResponseSchema,
  SasPortalNodeSchema,
  SasPortalNrqzValidationSchema,
  SasPortalPolicySchema,
  SasPortalProvisionDeploymentRequestSchema,
  SasPortalProvisionDeploymentResponseSchema,
  SasPortalSetPolicyRequestSchema,
  SasPortalTestPermissionsRequestSchema,
  SasPortalTestPermissionsResponseSchema,
  SasPortalValidateInstallerRequestSchema,
  SasPortalValidateInstallerResponseSchema,
} from '../../components/schemas'
import { V1alpha1Model } from './model'

export const v1alpha1 = new Elysia()
  .model({
    SasPortalAssignment: SasPortalAssignmentSchema,
    SasPortalChannelWithScore: SasPortalChannelWithScoreSchema,
    SasPortalCreateSignedDeviceRequest: SasPortalCreateSignedDeviceRequestSchema,
    SasPortalCustomer: SasPortalCustomerSchema,
    SasPortalDeployment: SasPortalDeploymentSchema,
    SasPortalDevice: SasPortalDeviceSchema,
    SasPortalDeviceAirInterface: SasPortalDeviceAirInterfaceSchema,
    SasPortalDeviceConfig: SasPortalDeviceConfigSchema,
    SasPortalDeviceGrant: SasPortalDeviceGrantSchema,
    SasPortalDeviceMetadata: SasPortalDeviceMetadataSchema,
    SasPortalDeviceModel: SasPortalDeviceModelSchema,
    SasPortalDpaMoveList: SasPortalDpaMoveListSchema,
    SasPortalEmpty: SasPortalEmptySchema,
    SasPortalFrequencyRange: SasPortalFrequencyRangeSchema,
    SasPortalGenerateSecretRequest: SasPortalGenerateSecretRequestSchema,
    SasPortalGenerateSecretResponse: SasPortalGenerateSecretResponseSchema,
    SasPortalGetPolicyRequest: SasPortalGetPolicyRequestSchema,
    SasPortalInstallationParams: SasPortalInstallationParamsSchema,
    SasPortalListCustomersResponse: SasPortalListCustomersResponseSchema,
    SasPortalListDeploymentsResponse: SasPortalListDeploymentsResponseSchema,
    SasPortalListDevicesResponse: SasPortalListDevicesResponseSchema,
    SasPortalListNodesResponse: SasPortalListNodesResponseSchema,
    SasPortalNode: SasPortalNodeSchema,
    SasPortalNrqzValidation: SasPortalNrqzValidationSchema,
    SasPortalPolicy: SasPortalPolicySchema,
    SasPortalProvisionDeploymentRequest: SasPortalProvisionDeploymentRequestSchema,
    SasPortalProvisionDeploymentResponse: SasPortalProvisionDeploymentResponseSchema,
    SasPortalSetPolicyRequest: SasPortalSetPolicyRequestSchema,
    SasPortalTestPermissionsRequest: SasPortalTestPermissionsRequestSchema,
    SasPortalTestPermissionsResponse: SasPortalTestPermissionsResponseSchema,
    SasPortalValidateInstallerRequest: SasPortalValidateInstallerRequestSchema,
    SasPortalValidateInstallerResponse: SasPortalValidateInstallerResponseSchema,
  })
  .get('/v1alpha1/customers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.prodTtSasportalCustomersListQuery,
    response: { 200: 'SasPortalListCustomersResponse' },
    detail: {
      tags: ['customers'],
      description: 'Returns a list of requested customers.',
      operationId: 'prod_tt_sasportal.customers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .post('/v1alpha1/customers:provisionDeployment', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.prodTtSasportalCustomersProvisionDeploymentQuery,
    body: 'SasPortalProvisionDeploymentRequest',
    response: { 200: 'SasPortalProvisionDeploymentResponse' },
    detail: {
      tags: ['customers'],
      description:
        'Creates a new SAS deployment through the GCP workflow. Creates a SAS organization if an organization match is not found.',
      operationId: 'prod_tt_sasportal.customers.provisionDeployment',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .post('/v1alpha1/installer:generateSecret', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.prodTtSasportalInstallerGenerateSecretQuery,
    body: 'SasPortalGenerateSecretRequest',
    response: { 200: 'SasPortalGenerateSecretResponse' },
    detail: {
      tags: ['installer'],
      description: 'Generates a secret to be used with the ValidateInstaller.',
      operationId: 'prod_tt_sasportal.installer.generateSecret',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .post('/v1alpha1/installer:validate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.prodTtSasportalInstallerValidateQuery,
    body: 'SasPortalValidateInstallerRequest',
    response: { 200: 'SasPortalValidateInstallerResponse' },
    detail: {
      tags: ['installer'],
      description: 'Validates the identity of a Certified Professional Installer (CPI).',
      operationId: 'prod_tt_sasportal.installer.validate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .post('/v1alpha1/policies:get', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.prodTtSasportalPoliciesGetQuery,
    body: 'SasPortalGetPolicyRequest',
    response: { 200: 'SasPortalPolicy' },
    detail: {
      tags: ['policies'],
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
      operationId: 'prod_tt_sasportal.policies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .post('/v1alpha1/policies:set', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.prodTtSasportalPoliciesSetQuery,
    body: 'SasPortalSetPolicyRequest',
    response: { 200: 'SasPortalPolicy' },
    detail: {
      tags: ['policies'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy.',
      operationId: 'prod_tt_sasportal.policies.set',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .post('/v1alpha1/policies:test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.prodTtSasportalPoliciesTestQuery,
    body: 'SasPortalTestPermissionsRequest',
    response: { 200: 'SasPortalTestPermissionsResponse' },
    detail: {
      tags: ['policies'],
      description: 'Returns permissions that a caller has on the specified resource.',
      operationId: 'prod_tt_sasportal.policies.test',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.prodTtSasportalNodesNodesGetParams,
    query: V1alpha1Model.prodTtSasportalNodesNodesGetQuery,
    response: { 200: 'SasPortalNode' },
    detail: {
      tags: ['nodes'],
      description: 'Returns a requested node.',
      operationId: 'prod_tt_sasportal.nodes.nodes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .delete('/v1alpha1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.prodTtSasportalNodesNodesDeleteParams,
    query: V1alpha1Model.prodTtSasportalNodesNodesDeleteQuery,
    response: { 200: 'SasPortalEmpty' },
    detail: {
      tags: ['nodes'],
      description: 'Deletes a node.',
      operationId: 'prod_tt_sasportal.nodes.nodes.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .patch('/v1alpha1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.prodTtSasportalNodesNodesPatchParams,
    query: V1alpha1Model.prodTtSasportalNodesNodesPatchQuery,
    body: 'SasPortalNode',
    response: { 200: 'SasPortalNode' },
    detail: {
      tags: ['nodes'],
      description: 'Updates an existing node.',
      operationId: 'prod_tt_sasportal.nodes.nodes.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.prodTtSasportalNodesNodesDeploymentsListParams,
    query: V1alpha1Model.prodTtSasportalNodesNodesDeploymentsListQuery,
    response: { 200: 'SasPortalListDeploymentsResponse' },
    detail: {
      tags: ['nodes'],
      description: 'Lists deployments.',
      operationId: 'prod_tt_sasportal.nodes.nodes.deployments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/deployments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.prodTtSasportalNodesNodesDeploymentsCreateParams,
    query: V1alpha1Model.prodTtSasportalNodesNodesDeploymentsCreateQuery,
    body: 'SasPortalDeployment',
    response: { 200: 'SasPortalDeployment' },
    detail: {
      tags: ['nodes'],
      description: 'Creates a new deployment.',
      operationId: 'prod_tt_sasportal.nodes.nodes.deployments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.prodTtSasportalNodesNodesDevicesListParams,
    query: V1alpha1Model.prodTtSasportalNodesNodesDevicesListQuery,
    response: { 200: 'SasPortalListDevicesResponse' },
    detail: {
      tags: ['nodes'],
      description: 'Lists devices under a node or customer.',
      operationId: 'prod_tt_sasportal.nodes.nodes.devices.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/devices', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.prodTtSasportalNodesNodesDevicesCreateParams,
    query: V1alpha1Model.prodTtSasportalNodesNodesDevicesCreateQuery,
    body: 'SasPortalDevice',
    response: { 200: 'SasPortalDevice' },
    detail: {
      tags: ['nodes'],
      description: 'Creates a device under a node or customer.',
      operationId: 'prod_tt_sasportal.nodes.nodes.devices.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/devices:createSigned', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.prodTtSasportalNodesNodesDevicesCreateSignedParams,
    query: V1alpha1Model.prodTtSasportalNodesNodesDevicesCreateSignedQuery,
    body: 'SasPortalCreateSignedDeviceRequest',
    response: { 200: 'SasPortalDevice' },
    detail: {
      tags: ['nodes'],
      description: 'Creates a signed device under a node or customer.',
      operationId: 'prod_tt_sasportal.nodes.nodes.devices.createSigned',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/nodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.prodTtSasportalNodesNodesNodesListParams,
    query: V1alpha1Model.prodTtSasportalNodesNodesNodesListQuery,
    response: { 200: 'SasPortalListNodesResponse' },
    detail: {
      tags: ['nodes'],
      description: 'Lists nodes.',
      operationId: 'prod_tt_sasportal.nodes.nodes.nodes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/nodes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.prodTtSasportalNodesNodesNodesCreateParams,
    query: V1alpha1Model.prodTtSasportalNodesNodesNodesCreateQuery,
    body: 'SasPortalNode',
    response: { 200: 'SasPortalNode' },
    detail: {
      tags: ['nodes'],
      description: 'Creates a new node.',
      operationId: 'prod_tt_sasportal.nodes.nodes.nodes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sasportal'],
          Oauth2c: ['https://www.googleapis.com/auth/sasportal'],
        },
      ],
    },
  })
