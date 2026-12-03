import { Elysia, t } from 'elysia'
import {
  PortainerAccessPolicySchema,
  PortainerEcrDataSchema,
  PortainerGithubRegistryDataSchema,
  PortainerGitlabRegistryDataSchema,
  PortainerQuayRegistryDataSchema,
  PortainerRegistrySchema,
  PortainerRegistryAccessPoliciesSchema,
  PortainerRegistryAccessesSchema,
  PortainerRegistryManagementConfigurationSchema,
  PortainerRegistryTypeSchema,
  PortainerTLSConfigurationSchema,
  PortainerTeamAccessPoliciesSchema,
  PortainerUserAccessPoliciesSchema,
  RegistriesRegistryConfigurePayloadSchema,
  RegistriesRegistryCreatePayloadSchema,
  RegistriesRegistryPingPayloadSchema,
  RegistriesRegistryPingResponseSchema,
  RegistriesRegistryUpdatePayloadSchema,
} from '../../components/schemas'
import { RegistriesModel } from './model'

export const registries = new Elysia()
  .model({
    PortainerAccessPolicy: PortainerAccessPolicySchema,
    PortainerEcrData: PortainerEcrDataSchema,
    PortainerGithubRegistryData: PortainerGithubRegistryDataSchema,
    PortainerGitlabRegistryData: PortainerGitlabRegistryDataSchema,
    PortainerQuayRegistryData: PortainerQuayRegistryDataSchema,
    PortainerRegistry: PortainerRegistrySchema,
    PortainerRegistryAccessPolicies: PortainerRegistryAccessPoliciesSchema,
    PortainerRegistryAccesses: PortainerRegistryAccessesSchema,
    PortainerRegistryManagementConfiguration: PortainerRegistryManagementConfigurationSchema,
    PortainerRegistryType: PortainerRegistryTypeSchema,
    PortainerTLSConfiguration: PortainerTLSConfigurationSchema,
    PortainerTeamAccessPolicies: PortainerTeamAccessPoliciesSchema,
    PortainerUserAccessPolicies: PortainerUserAccessPoliciesSchema,
    RegistriesRegistryConfigurePayload: RegistriesRegistryConfigurePayloadSchema,
    RegistriesRegistryCreatePayload: RegistriesRegistryCreatePayloadSchema,
    RegistriesRegistryPingPayload: RegistriesRegistryPingPayloadSchema,
    RegistriesRegistryPingResponse: RegistriesRegistryPingResponseSchema,
    RegistriesRegistryUpdatePayload: RegistriesRegistryUpdatePayloadSchema,
  })
  .get('/registries', () => { throw new Error('Not implemented') }, {
    response: { 200: RegistriesModel.RegistryListResponse200, 500: t.Void() },
    detail: {
      tags: ['registries'],
      summary: 'List Registries',
      description:
        'List all registries based on the current user authorizations.\nWill return all registries if using an administrator account otherwise it\nwill only return authorized registries.\n**Access policy**: restricted',
      operationId: 'RegistryList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/registries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegistriesRegistryCreatePayload',
    response: { 200: 'PortainerRegistry', 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['registries'],
      summary: 'Create a new registry',
      description: 'Create a new registry.\n**Access policy**: restricted',
      operationId: 'RegistryCreate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/registries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RegistriesModel.RegistryInspectParams,
    response: {
      200: 'PortainerRegistry',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['registries'],
      summary: 'Inspect a registry',
      description: 'Retrieve details about a registry.\n**Access policy**: restricted',
      operationId: 'RegistryInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/registries/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RegistriesModel.RegistryUpdateParams,
    body: 'RegistriesRegistryUpdatePayload',
    response: {
      200: 'PortainerRegistry',
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['registries'],
      summary: 'Update a registry',
      description: 'Update a registry\n**Access policy**: restricted',
      operationId: 'RegistryUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/registries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RegistriesModel.RegistryDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['registries'],
      summary: 'Remove a registry',
      description: 'Remove a registry\n**Access policy**: restricted',
      operationId: 'RegistryDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/registries/:id/configure', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RegistriesModel.RegistryConfigureParams,
    body: 'RegistriesRegistryConfigurePayload',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['registries'],
      summary: 'Configures a registry',
      description: 'Configures a registry.\n**Access policy**: restricted',
      operationId: 'RegistryConfigure',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/registries/ping', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegistriesRegistryPingPayload',
    response: { 200: 'RegistriesRegistryPingResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['registries'],
      summary: 'Test registry connection',
      description:
        'Test connection to a registry with provided credentials\n**Access policy**: authenticated',
      operationId: 'RegistryPing',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
