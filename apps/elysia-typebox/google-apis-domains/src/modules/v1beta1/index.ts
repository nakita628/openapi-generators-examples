import { Elysia } from 'elysia'
import {
  AuthorizationCodeSchema,
  ContactSchema,
  ContactSettingsSchema,
  CustomDnsSchema,
  DnsSettingsSchema,
  DomainSchema,
  DsRecordSchema,
  GlueRecordSchema,
  GoogleDomainsDnsSchema,
  ImportDomainRequestSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListRegistrationsResponseSchema,
  LocationSchema,
  ManagementSettingsSchema,
  MoneySchema,
  OperationSchema,
  PostalAddressSchema,
  RegisterDomainRequestSchema,
  RegisterParametersSchema,
  RegistrationSchema,
  RetrieveImportableDomainsResponseSchema,
  RetrieveRegisterParametersResponseSchema,
  RetrieveTransferParametersResponseSchema,
  SearchDomainsResponseSchema,
  StatusSchema,
  TransferDomainRequestSchema,
  TransferParametersSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AuthorizationCode: AuthorizationCodeSchema,
    Contact: ContactSchema,
    ContactSettings: ContactSettingsSchema,
    CustomDns: CustomDnsSchema,
    DnsSettings: DnsSettingsSchema,
    Domain: DomainSchema,
    DsRecord: DsRecordSchema,
    GlueRecord: GlueRecordSchema,
    GoogleDomainsDns: GoogleDomainsDnsSchema,
    ImportDomainRequest: ImportDomainRequestSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListRegistrationsResponse: ListRegistrationsResponseSchema,
    Location: LocationSchema,
    ManagementSettings: ManagementSettingsSchema,
    Money: MoneySchema,
    Operation: OperationSchema,
    PostalAddress: PostalAddressSchema,
    RegisterDomainRequest: RegisterDomainRequestSchema,
    RegisterParameters: RegisterParametersSchema,
    Registration: RegistrationSchema,
    RetrieveImportableDomainsResponse: RetrieveImportableDomainsResponseSchema,
    RetrieveRegisterParametersResponse: RetrieveRegisterParametersResponseSchema,
    RetrieveTransferParametersResponse: RetrieveTransferParametersResponseSchema,
    SearchDomainsResponse: SearchDomainsResponseSchema,
    Status: StatusSchema,
    TransferDomainRequest: TransferDomainRequestSchema,
    TransferParameters: TransferParametersSchema,
  })
  .get('/v1beta1/:location/registrations:retrieveImportableDomains', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsRegistrationsRetrieveImportableDomainsParams,
    query: V1beta1Model.domainsProjectsLocationsRegistrationsRetrieveImportableDomainsQuery,
    response: { 200: 'RetrieveImportableDomainsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists domain names from [Google Domains](https://domains.google/) that can be imported to Cloud Domains using the `ImportDomain` method. Since individual users can own domains in Google Domains, the list of domains returned depends on the individual user making the call. Domains already managed by Cloud Domains are not returned.',
      operationId: 'domains.projects.locations.registrations.retrieveImportableDomains',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:location/registrations:retrieveRegisterParameters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsRegistrationsRetrieveRegisterParametersParams,
    query: V1beta1Model.domainsProjectsLocationsRegistrationsRetrieveRegisterParametersQuery,
    response: { 200: 'RetrieveRegisterParametersResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Gets parameters needed to register a new domain name, including price and up-to-date availability. Use the returned values to call `RegisterDomain`.',
      operationId: 'domains.projects.locations.registrations.retrieveRegisterParameters',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:location/registrations:retrieveTransferParameters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsRegistrationsRetrieveTransferParametersParams,
    query: V1beta1Model.domainsProjectsLocationsRegistrationsRetrieveTransferParametersQuery,
    response: { 200: 'RetrieveTransferParametersResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Gets parameters needed to transfer a domain name from another registrar to Cloud Domains. For domains already managed by [Google Domains](https://domains.google/), use `ImportDomain` instead. Use the returned values to call `TransferDomain`.',
      operationId: 'domains.projects.locations.registrations.retrieveTransferParameters',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:location/registrations:searchDomains', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsRegistrationsSearchDomainsParams,
    query: V1beta1Model.domainsProjectsLocationsRegistrationsSearchDomainsQuery,
    response: { 200: 'SearchDomainsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Searches for available domain names similar to the provided query. Availability results from this method are approximate; call `RetrieveRegisterParameters` on a domain before registering to confirm availability.',
      operationId: 'domains.projects.locations.registrations.searchDomains',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:location', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsRegistrationsGetParams,
    query: V1beta1Model.domainsProjectsLocationsRegistrationsGetQuery,
    response: { 200: 'Registration' },
    detail: {
      tags: ['projects'],
      description: 'Gets the details of a `Registration` resource.',
      operationId: 'domains.projects.locations.registrations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:location', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsRegistrationsDeleteParams,
    query: V1beta1Model.domainsProjectsLocationsRegistrationsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a `Registration` resource. This method works on any `Registration` resource using [Subscription or Commitment billing](/domains/pricing#billing-models), provided that the resource was created at least 1 day in the past. For `Registration` resources using [Monthly billing](/domains/pricing#billing-models), this method works if: * `state` is `EXPORTED` with `expire_time` in the past * `state` is `REGISTRATION_FAILED` * `state` is `TRANSFER_FAILED` When an active registration is successfully deleted, you can continue to use the domain in [Google Domains](https://domains.google/) until it expires. The calling user becomes the domain's sole owner in Google Domains, and permissions for the domain are subsequently managed there. The domain does not renew automatically unless the new owner sets up billing in Google Domains.",
      operationId: 'domains.projects.locations.registrations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:location', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsRegistrationsPatchParams,
    query: V1beta1Model.domainsProjectsLocationsRegistrationsPatchQuery,
    body: 'Registration',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Updates select fields of a `Registration` resource, notably `labels`. To update other fields, use the appropriate custom update method: * To update management settings, see `ConfigureManagementSettings` * To update DNS configuration, see `ConfigureDnsSettings` * To update contact information, see `ConfigureContactSettings`',
      operationId: 'domains.projects.locations.registrations.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:location/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsListParams,
    query: V1beta1Model.domainsProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'domains.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:location/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsOperationsListParams,
    query: V1beta1Model.domainsProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'domains.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:location/registrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsRegistrationsListParams,
    query: V1beta1Model.domainsProjectsLocationsRegistrationsListQuery,
    response: { 200: 'ListRegistrationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the `Registration` resources in a project.',
      operationId: 'domains.projects.locations.registrations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:location/registrations:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsRegistrationsImportParams,
    query: V1beta1Model.domainsProjectsLocationsRegistrationsImportQuery,
    body: 'ImportDomainRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Imports a domain name from [Google Domains](https://domains.google/) for use in Cloud Domains. To transfer a domain from another registrar, use the `TransferDomain` method instead. Since individual users can own domains in Google Domains, the calling user must have ownership permission on the domain.',
      operationId: 'domains.projects.locations.registrations.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:location/registrations:register', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsRegistrationsRegisterParams,
    query: V1beta1Model.domainsProjectsLocationsRegistrationsRegisterQuery,
    body: 'RegisterDomainRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Registers a new domain name and creates a corresponding `Registration` resource. Call `RetrieveRegisterParameters` first to check availability of the domain name and determine parameters like price that are needed to build a call to this method. A successful call creates a `Registration` resource in state `REGISTRATION_PENDING`, which resolves to `ACTIVE` within 1-2 minutes, indicating that the domain was successfully registered. If the resource ends up in state `REGISTRATION_FAILED`, it indicates that the domain was not registered successfully, and you can safely delete the resource and retry registration.',
      operationId: 'domains.projects.locations.registrations.register',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:location/registrations:transfer', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.domainsProjectsLocationsRegistrationsTransferParams,
    query: V1beta1Model.domainsProjectsLocationsRegistrationsTransferQuery,
    body: 'TransferDomainRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Transfers a domain name from another registrar to Cloud Domains. For domains already managed by [Google Domains](https://domains.google/), use `ImportDomain` instead. Before calling this method, go to the domain's current registrar to unlock the domain for transfer and retrieve the domain's transfer authorization code. Then call `RetrieveTransferParameters` to confirm that the domain is unlocked and to get values needed to build a call to this method. A successful call creates a `Registration` resource in state `TRANSFER_PENDING`. It can take several days to complete the transfer process. The registrant can often speed up this process by approving the transfer through the current registrar, either by clicking a link in an email from the registrar or by visiting the registrar's website. A few minutes after transfer approval, the resource transitions to state `ACTIVE`, indicating that the transfer was successful. If the transfer is rejected or the request expires without being approved, the resource can end up in state `TRANSFER_FAILED`. If transfer fails, you can safely delete the resource and retry the transfer.",
      operationId: 'domains.projects.locations.registrations.transfer',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
