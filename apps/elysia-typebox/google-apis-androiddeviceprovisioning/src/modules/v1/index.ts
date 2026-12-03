import { Elysia } from 'elysia'
import {
  ClaimDeviceRequestSchema,
  ClaimDeviceResponseSchema,
  ClaimDevicesRequestSchema,
  CompanySchema,
  ConfigurationSchema,
  CreateCustomerRequestSchema,
  CustomerApplyConfigurationRequestSchema,
  CustomerListConfigurationsResponseSchema,
  CustomerListCustomersResponseSchema,
  CustomerListDevicesResponseSchema,
  CustomerListDpcsResponseSchema,
  CustomerRemoveConfigurationRequestSchema,
  CustomerUnclaimDeviceRequestSchema,
  DeviceSchema,
  DeviceClaimSchema,
  DeviceIdentifierSchema,
  DeviceMetadataSchema,
  DeviceReferenceSchema,
  DpcSchema,
  EmptySchema,
  FindDevicesByDeviceIdentifierRequestSchema,
  FindDevicesByDeviceIdentifierResponseSchema,
  FindDevicesByOwnerRequestSchema,
  FindDevicesByOwnerResponseSchema,
  GoogleWorkspaceAccountSchema,
  ListCustomersResponseSchema,
  ListVendorCustomersResponseSchema,
  ListVendorsResponseSchema,
  OperationSchema,
  PartnerClaimSchema,
  PartnerUnclaimSchema,
  StatusSchema,
  UnclaimDeviceRequestSchema,
  UnclaimDevicesRequestSchema,
  UpdateDeviceMetadataInBatchRequestSchema,
  UpdateDeviceMetadataRequestSchema,
  UpdateMetadataArgumentsSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ClaimDeviceRequest: ClaimDeviceRequestSchema,
    ClaimDeviceResponse: ClaimDeviceResponseSchema,
    ClaimDevicesRequest: ClaimDevicesRequestSchema,
    Company: CompanySchema,
    Configuration: ConfigurationSchema,
    CreateCustomerRequest: CreateCustomerRequestSchema,
    CustomerApplyConfigurationRequest: CustomerApplyConfigurationRequestSchema,
    CustomerListConfigurationsResponse: CustomerListConfigurationsResponseSchema,
    CustomerListCustomersResponse: CustomerListCustomersResponseSchema,
    CustomerListDevicesResponse: CustomerListDevicesResponseSchema,
    CustomerListDpcsResponse: CustomerListDpcsResponseSchema,
    CustomerRemoveConfigurationRequest: CustomerRemoveConfigurationRequestSchema,
    CustomerUnclaimDeviceRequest: CustomerUnclaimDeviceRequestSchema,
    Device: DeviceSchema,
    DeviceClaim: DeviceClaimSchema,
    DeviceIdentifier: DeviceIdentifierSchema,
    DeviceMetadata: DeviceMetadataSchema,
    DeviceReference: DeviceReferenceSchema,
    Dpc: DpcSchema,
    Empty: EmptySchema,
    FindDevicesByDeviceIdentifierRequest: FindDevicesByDeviceIdentifierRequestSchema,
    FindDevicesByDeviceIdentifierResponse: FindDevicesByDeviceIdentifierResponseSchema,
    FindDevicesByOwnerRequest: FindDevicesByOwnerRequestSchema,
    FindDevicesByOwnerResponse: FindDevicesByOwnerResponseSchema,
    GoogleWorkspaceAccount: GoogleWorkspaceAccountSchema,
    ListCustomersResponse: ListCustomersResponseSchema,
    ListVendorCustomersResponse: ListVendorCustomersResponseSchema,
    ListVendorsResponse: ListVendorsResponseSchema,
    Operation: OperationSchema,
    PartnerClaim: PartnerClaimSchema,
    PartnerUnclaim: PartnerUnclaimSchema,
    Status: StatusSchema,
    UnclaimDeviceRequest: UnclaimDeviceRequestSchema,
    UnclaimDevicesRequest: UnclaimDevicesRequestSchema,
    UpdateDeviceMetadataInBatchRequest: UpdateDeviceMetadataInBatchRequestSchema,
    UpdateDeviceMetadataRequest: UpdateDeviceMetadataRequestSchema,
    UpdateMetadataArguments: UpdateMetadataArgumentsSchema,
  })
  .get('/v1/customers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.androiddeviceprovisioningCustomersListQuery,
    response: { 200: 'CustomerListCustomersResponse' },
    detail: {
      tags: ['customers'],
      description: "Lists the user's customer accounts.",
      operationId: 'androiddeviceprovisioning.customers.list',
    },
  })
  .post(
    '/v1/partners/:metadataOwnerId/devices/:deviceId/metadata',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.androiddeviceprovisioningPartnersDevicesMetadataParams,
      query: V1Model.androiddeviceprovisioningPartnersDevicesMetadataQuery,
      body: 'UpdateDeviceMetadataRequest',
      response: { 200: 'DeviceMetadata' },
      detail: {
        tags: ['partners'],
        description: 'Updates reseller metadata associated with the device. Android devices only.',
        operationId: 'androiddeviceprovisioning.partners.devices.metadata',
      },
    },
  )
  .get('/v1/partners/:metadataOwnerId/customers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningPartnersCustomersListParams,
    query: V1Model.androiddeviceprovisioningPartnersCustomersListQuery,
    response: { 200: 'ListCustomersResponse' },
    detail: {
      tags: ['partners'],
      description:
        'Lists the customers that are enrolled to the reseller identified by the `partnerId` argument. This list includes customers that the reseller created and customers that enrolled themselves using the portal.',
      operationId: 'androiddeviceprovisioning.partners.customers.list',
    },
  })
  .post('/v1/partners/:metadataOwnerId/devices:claim', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningPartnersDevicesClaimParams,
    query: V1Model.androiddeviceprovisioningPartnersDevicesClaimQuery,
    body: 'ClaimDeviceRequest',
    response: { 200: 'ClaimDeviceResponse' },
    detail: {
      tags: ['partners'],
      description:
        'Claims a device for a customer and adds it to zero-touch enrollment. If the device is already claimed by another customer, the call returns an error.',
      operationId: 'androiddeviceprovisioning.partners.devices.claim',
    },
  })
  .post('/v1/partners/:metadataOwnerId/devices:claimAsync', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningPartnersDevicesClaimAsyncParams,
    query: V1Model.androiddeviceprovisioningPartnersDevicesClaimAsyncQuery,
    body: 'ClaimDevicesRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['partners'],
      description:
        'Claims a batch of devices for a customer asynchronously. Adds the devices to zero-touch enrollment. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
      operationId: 'androiddeviceprovisioning.partners.devices.claimAsync',
    },
  })
  .post('/v1/partners/:metadataOwnerId/devices:findByIdentifier', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningPartnersDevicesFindByIdentifierParams,
    query: V1Model.androiddeviceprovisioningPartnersDevicesFindByIdentifierQuery,
    body: 'FindDevicesByDeviceIdentifierRequest',
    response: { 200: 'FindDevicesByDeviceIdentifierResponse' },
    detail: {
      tags: ['partners'],
      description: 'Finds devices by hardware identifiers, such as IMEI.',
      operationId: 'androiddeviceprovisioning.partners.devices.findByIdentifier',
    },
  })
  .post('/v1/partners/:metadataOwnerId/devices:findByOwner', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningPartnersDevicesFindByOwnerParams,
    query: V1Model.androiddeviceprovisioningPartnersDevicesFindByOwnerQuery,
    body: 'FindDevicesByOwnerRequest',
    response: { 200: 'FindDevicesByOwnerResponse' },
    detail: {
      tags: ['partners'],
      description:
        "Finds devices claimed for customers. The results only contain devices registered to the reseller that's identified by the `partnerId` argument. The customer's devices purchased from other resellers don't appear in the results.",
      operationId: 'androiddeviceprovisioning.partners.devices.findByOwner',
    },
  })
  .post('/v1/partners/:metadataOwnerId/devices:unclaim', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningPartnersDevicesUnclaimParams,
    query: V1Model.androiddeviceprovisioningPartnersDevicesUnclaimQuery,
    body: 'UnclaimDeviceRequest',
    response: { 200: 'Empty' },
    detail: {
      tags: ['partners'],
      description: 'Unclaims a device from a customer and removes it from zero-touch enrollment.',
      operationId: 'androiddeviceprovisioning.partners.devices.unclaim',
    },
  })
  .post('/v1/partners/:metadataOwnerId/devices:unclaimAsync', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningPartnersDevicesUnclaimAsyncParams,
    query: V1Model.androiddeviceprovisioningPartnersDevicesUnclaimAsyncQuery,
    body: 'UnclaimDevicesRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['partners'],
      description:
        'Unclaims a batch of devices for a customer asynchronously. Removes the devices from zero-touch enrollment. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
      operationId: 'androiddeviceprovisioning.partners.devices.unclaimAsync',
    },
  })
  .post(
    '/v1/partners/:metadataOwnerId/devices:updateMetadataAsync',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.androiddeviceprovisioningPartnersDevicesUpdateMetadataAsyncParams,
      query: V1Model.androiddeviceprovisioningPartnersDevicesUpdateMetadataAsyncQuery,
      body: 'UpdateDeviceMetadataInBatchRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['partners'],
        description:
          'Updates the reseller metadata attached to a batch of devices. This method updates devices asynchronously and returns an `Operation` that can be used to track progress. Read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations). Android Devices only.',
        operationId: 'androiddeviceprovisioning.partners.devices.updateMetadataAsync',
      },
    },
  )
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningPartnersDevicesGetParams,
    query: V1Model.androiddeviceprovisioningPartnersDevicesGetQuery,
    response: { 200: 'Device' },
    detail: {
      tags: ['partners'],
      description: 'Gets a device.',
      operationId: 'androiddeviceprovisioning.partners.devices.get',
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningCustomersConfigurationsDeleteParams,
    query: V1Model.androiddeviceprovisioningCustomersConfigurationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['customers'],
      description:
        'Deletes an unused configuration. The API call fails if the customer has devices with the configuration applied.',
      operationId: 'androiddeviceprovisioning.customers.configurations.delete',
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningCustomersConfigurationsPatchParams,
    query: V1Model.androiddeviceprovisioningCustomersConfigurationsPatchQuery,
    body: 'Configuration',
    response: { 200: 'Configuration' },
    detail: {
      tags: ['customers'],
      description: "Updates a configuration's field values.",
      operationId: 'androiddeviceprovisioning.customers.configurations.patch',
    },
  })
  .get('/v1/:parent/configurations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningCustomersConfigurationsListParams,
    query: V1Model.androiddeviceprovisioningCustomersConfigurationsListQuery,
    response: { 200: 'CustomerListConfigurationsResponse' },
    detail: {
      tags: ['customers'],
      description: "Lists a customer's configurations.",
      operationId: 'androiddeviceprovisioning.customers.configurations.list',
    },
  })
  .post('/v1/:parent/configurations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningCustomersConfigurationsCreateParams,
    query: V1Model.androiddeviceprovisioningCustomersConfigurationsCreateQuery,
    body: 'Configuration',
    response: { 200: 'Configuration' },
    detail: {
      tags: ['customers'],
      description:
        'Creates a new configuration. Once created, a customer can apply the configuration to devices.',
      operationId: 'androiddeviceprovisioning.customers.configurations.create',
    },
  })
  .get('/v1/:parent/customers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningPartnersVendorsCustomersListParams,
    query: V1Model.androiddeviceprovisioningPartnersVendorsCustomersListQuery,
    response: { 200: 'ListVendorCustomersResponse' },
    detail: {
      tags: ['partners'],
      description: 'Lists the customers of the vendor.',
      operationId: 'androiddeviceprovisioning.partners.vendors.customers.list',
    },
  })
  .post('/v1/:parent/customers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningPartnersCustomersCreateParams,
    query: V1Model.androiddeviceprovisioningPartnersCustomersCreateQuery,
    body: 'CreateCustomerRequest',
    response: { 200: 'Company' },
    detail: {
      tags: ['partners'],
      description:
        'Creates a customer for zero-touch enrollment. After the method returns successfully, admin and owner roles can manage devices and EMM configs by calling API methods or using their zero-touch enrollment portal. The customer receives an email that welcomes them to zero-touch enrollment and explains how to sign into the portal.',
      operationId: 'androiddeviceprovisioning.partners.customers.create',
    },
  })
  .get('/v1/:parent/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningCustomersDevicesListParams,
    query: V1Model.androiddeviceprovisioningCustomersDevicesListQuery,
    response: { 200: 'CustomerListDevicesResponse' },
    detail: {
      tags: ['customers'],
      description: "Lists a customer's devices.",
      operationId: 'androiddeviceprovisioning.customers.devices.list',
    },
  })
  .post('/v1/:parent/devices:applyConfiguration', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningCustomersDevicesApplyConfigurationParams,
    query: V1Model.androiddeviceprovisioningCustomersDevicesApplyConfigurationQuery,
    body: 'CustomerApplyConfigurationRequest',
    response: { 200: 'Empty' },
    detail: {
      tags: ['customers'],
      description:
        'Applies a Configuration to the device to register the device for zero-touch enrollment. After applying a configuration to a device, the device automatically provisions itself on first boot, or next factory reset.',
      operationId: 'androiddeviceprovisioning.customers.devices.applyConfiguration',
    },
  })
  .post('/v1/:parent/devices:removeConfiguration', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningCustomersDevicesRemoveConfigurationParams,
    query: V1Model.androiddeviceprovisioningCustomersDevicesRemoveConfigurationQuery,
    body: 'CustomerRemoveConfigurationRequest',
    response: { 200: 'Empty' },
    detail: {
      tags: ['customers'],
      description: 'Removes a configuration from device.',
      operationId: 'androiddeviceprovisioning.customers.devices.removeConfiguration',
    },
  })
  .post('/v1/:parent/devices:unclaim', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningCustomersDevicesUnclaimParams,
    query: V1Model.androiddeviceprovisioningCustomersDevicesUnclaimQuery,
    body: 'CustomerUnclaimDeviceRequest',
    response: { 200: 'Empty' },
    detail: {
      tags: ['customers'],
      description:
        'Unclaims a device from a customer and removes it from zero-touch enrollment. After removing a device, a customer must contact their reseller to register the device into zero-touch enrollment again.',
      operationId: 'androiddeviceprovisioning.customers.devices.unclaim',
    },
  })
  .get('/v1/:parent/dpcs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningCustomersDpcsListParams,
    query: V1Model.androiddeviceprovisioningCustomersDpcsListQuery,
    response: { 200: 'CustomerListDpcsResponse' },
    detail: {
      tags: ['customers'],
      description: 'Lists the DPCs (device policy controllers) that support zero-touch enrollment.',
      operationId: 'androiddeviceprovisioning.customers.dpcs.list',
    },
  })
  .get('/v1/:parent/vendors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androiddeviceprovisioningPartnersVendorsListParams,
    query: V1Model.androiddeviceprovisioningPartnersVendorsListQuery,
    response: { 200: 'ListVendorsResponse' },
    detail: {
      tags: ['partners'],
      description: 'Lists the vendors of the partner.',
      operationId: 'androiddeviceprovisioning.partners.vendors.list',
    },
  })
