import { Elysia, t } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  InstanceSchema,
  InstanceCommunicationSchema,
  InstanceProtectSchema,
  InstanceRestrictionsSchema,
  OAuthApplicationSettingsSchema,
  OrganizationSettingsSchema,
} from '../../components/schemas'
import { InstanceModel } from './model'

export const instance = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    Instance: InstanceSchema,
    InstanceCommunication: InstanceCommunicationSchema,
    InstanceProtect: InstanceProtectSchema,
    InstanceRestrictions: InstanceRestrictionsSchema,
    OAuthApplicationSettings: OAuthApplicationSettingsSchema,
    OrganizationSettings: OrganizationSettingsSchema,
  })
  .get('/instance', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Instance' },
    detail: {
      tags: ['Instance Settings'],
      summary: 'Fetch the current instance',
      description: 'Fetches the current instance',
      operationId: 'GetInstance',
    },
  })
  .patch('/instance', ({ body }) => { throw new Error('Not implemented') }, {
    body: InstanceModel.UpdateInstanceBody,
    response: { 204: t.Void(), 422: 'ClerkErrors' },
    detail: {
      tags: ['Instance Settings'],
      summary: 'Update instance settings',
      description: 'Updates the settings of an instance',
      operationId: 'UpdateInstance',
    },
  })
  .patch('/instance/restrictions', ({ body }) => { throw new Error('Not implemented') }, {
    body: InstanceModel.UpdateInstanceRestrictionsBody,
    response: { 200: 'InstanceRestrictions', 402: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Instance Settings'],
      summary: 'Update instance restrictions',
      description: 'Updates the restriction settings of an instance',
      operationId: 'UpdateInstanceRestrictions',
    },
  })
  .get('/instance/protect', () => { throw new Error('Not implemented') }, {
    response: { 200: 'InstanceProtect' },
    detail: {
      tags: ['Instance Settings'],
      summary: 'Get instance protect settings',
      operationId: 'GetInstanceProtect',
    },
  })
  .patch('/instance/protect', ({ body }) => { throw new Error('Not implemented') }, {
    body: InstanceModel.UpdateInstanceProtectBody,
    response: { 200: 'InstanceProtect', 422: 'ClerkErrors' },
    detail: {
      tags: ['Instance Settings'],
      summary: 'Update instance protect settings',
      operationId: 'UpdateInstanceProtect',
    },
  })
  .get('/instance/communication', () => { throw new Error('Not implemented') }, {
    response: { 200: 'InstanceCommunication' },
    detail: {
      tags: ['Instance Settings'],
      summary: 'Get instance communication settings',
      description:
        'Retrieves the per-instance SMS communication settings, including the SMS country blocklist.',
      operationId: 'GetInstanceCommunication',
    },
  })
  .patch('/instance/communication', ({ body }) => { throw new Error('Not implemented') }, {
    body: InstanceModel.UpdateInstanceCommunicationBody,
    response: { 200: 'InstanceCommunication', 422: 'ClerkErrors' },
    detail: {
      tags: ['Instance Settings'],
      summary: 'Update instance communication settings',
      description:
        "Replaces the SMS country blocklist for this instance. Pass the full set of ISO 3166-1\nalpha-2 country codes that should be blocked; codes that aren't recognized as SMS-tier\ncountries are silently dropped from the persisted list. Omitting `blocked_country_codes`\nis a no-op.\n",
      operationId: 'UpdateInstanceCommunication',
    },
  })
  .get('/instance/oauth_application_settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OAuthApplicationSettings' },
    detail: {
      tags: ['Instance Settings'],
      summary: 'Get OAuth application settings',
      description:
        'Retrieves the settings for OAuth applications for the instance (dynamic client registration, JWT access tokens, etc.).',
      operationId: 'GetInstanceOAuthApplicationSettings',
    },
  })
  .patch('/instance/oauth_application_settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: InstanceModel.UpdateInstanceOAuthApplicationSettingsBody,
    response: { 200: 'OAuthApplicationSettings', 422: 'ClerkErrors' },
    detail: {
      tags: ['Instance Settings'],
      summary: 'Update OAuth application settings',
      description: 'Updates the OAuth application settings for the instance.',
      operationId: 'UpdateInstanceOAuthApplicationSettings',
    },
  })
  .post('/instance/change_domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: InstanceModel.ChangeProductionInstanceDomainBody,
    response: { 202: t.Void(), 400: 'ClerkErrors', 403: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Beta Features'],
      summary: 'Update production instance domain',
      description:
        "Change the domain of a production instance.\n\nChanging the domain requires updating the [DNS records](https://clerk.com/docs/deployments/overview#dns-records) accordingly, deploying new [SSL certificates](https://clerk.com/docs/deployments/overview#deploy-certificates), updating your Social Connection's redirect URLs and setting the new keys in your code.\n\nWARNING: Changing your domain will invalidate all current user sessions (i.e. users will be logged out). Also, while your application is being deployed, a small downtime is expected to occur.\n\nReturns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
      operationId: 'ChangeProductionInstanceDomain',
    },
  })
  .get('/instance/organization_settings', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'OrganizationSettings',
      402: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Instance Settings'],
      summary: 'Get instance organization settings',
      description: 'Retrieves the organization settings of the instance',
      operationId: 'GetInstanceOrganizationSettings',
    },
  })
  .patch('/instance/organization_settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: InstanceModel.UpdateInstanceOrganizationSettingsBody,
    response: {
      200: 'OrganizationSettings',
      400: 'ClerkErrors',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Instance Settings'],
      summary: 'Update instance organization settings',
      description: 'Updates the organization settings of the instance',
      operationId: 'UpdateInstanceOrganizationSettings',
    },
  })
