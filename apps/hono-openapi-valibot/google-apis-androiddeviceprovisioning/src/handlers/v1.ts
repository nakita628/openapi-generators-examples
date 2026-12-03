import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  DeviceMetadataSchema,
  EmptySchema,
  FindDevicesByDeviceIdentifierRequestSchema,
  FindDevicesByDeviceIdentifierResponseSchema,
  FindDevicesByOwnerRequestSchema,
  FindDevicesByOwnerResponseSchema,
  ListCustomersResponseSchema,
  ListVendorCustomersResponseSchema,
  ListVendorsResponseSchema,
  OperationSchema,
  UnclaimDeviceRequestSchema,
  UnclaimDevicesRequestSchema,
  UpdateDeviceMetadataInBatchRequestSchema,
  UpdateDeviceMetadataRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/customers',
    describeRoute({
      description: "Lists the user's customer accounts.",
      operationId: 'androiddeviceprovisioning.customers.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerListCustomersResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['customers'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partners/:metadataOwnerId/devices/:deviceId/metadata',
    describeRoute({
      description: 'Updates reseller metadata associated with the device. Android devices only.',
      operationId: 'androiddeviceprovisioning.partners.devices.metadata',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceMetadataSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ metadataOwnerId: v.string(), deviceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', UpdateDeviceMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partners/:partnerId/customers',
    describeRoute({
      description:
        'Lists the customers that are enrolled to the reseller identified by the `partnerId` argument. This list includes customers that the reseller created and customers that enrolled themselves using the portal.',
      operationId: 'androiddeviceprovisioning.partners.customers.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListCustomersResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ partnerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partners/:partnerId/devices:claim',
    describeRoute({
      description:
        'Claims a device for a customer and adds it to zero-touch enrollment. If the device is already claimed by another customer, the call returns an error.',
      operationId: 'androiddeviceprovisioning.partners.devices.claim',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClaimDeviceResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ partnerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ClaimDeviceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partners/:partnerId/devices:claimAsync',
    describeRoute({
      description:
        'Claims a batch of devices for a customer asynchronously. Adds the devices to zero-touch enrollment. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
      operationId: 'androiddeviceprovisioning.partners.devices.claimAsync',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ partnerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ClaimDevicesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partners/:partnerId/devices:findByIdentifier',
    describeRoute({
      description: 'Finds devices by hardware identifiers, such as IMEI.',
      operationId: 'androiddeviceprovisioning.partners.devices.findByIdentifier',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FindDevicesByDeviceIdentifierResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ partnerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', FindDevicesByDeviceIdentifierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partners/:partnerId/devices:findByOwner',
    describeRoute({
      description:
        "Finds devices claimed for customers. The results only contain devices registered to the reseller that's identified by the `partnerId` argument. The customer's devices purchased from other resellers don't appear in the results.",
      operationId: 'androiddeviceprovisioning.partners.devices.findByOwner',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FindDevicesByOwnerResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ partnerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', FindDevicesByOwnerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partners/:partnerId/devices:unclaim',
    describeRoute({
      description: 'Unclaims a device from a customer and removes it from zero-touch enrollment.',
      operationId: 'androiddeviceprovisioning.partners.devices.unclaim',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ partnerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', UnclaimDeviceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partners/:partnerId/devices:unclaimAsync',
    describeRoute({
      description:
        'Unclaims a batch of devices for a customer asynchronously. Removes the devices from zero-touch enrollment. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
      operationId: 'androiddeviceprovisioning.partners.devices.unclaimAsync',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ partnerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', UnclaimDevicesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partners/:partnerId/devices:updateMetadataAsync',
    describeRoute({
      description:
        'Updates the reseller metadata attached to a batch of devices. This method updates devices asynchronously and returns an `Operation` that can be used to track progress. Read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations). Android Devices only.',
      operationId: 'androiddeviceprovisioning.partners.devices.updateMetadataAsync',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ partnerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', UpdateDeviceMetadataInBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name',
    describeRoute({
      description: 'Gets a device.',
      operationId: 'androiddeviceprovisioning.partners.devices.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:name',
    describeRoute({
      description:
        'Deletes an unused configuration. The API call fails if the customer has devices with the configuration applied.',
      operationId: 'androiddeviceprovisioning.customers.configurations.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['customers'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/:name',
    describeRoute({
      description: "Updates a configuration's field values.",
      operationId: 'androiddeviceprovisioning.customers.configurations.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConfigurationSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['customers'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          updateMask: v.string(),
        }),
      ),
    ),
    validator('json', ConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/configurations',
    describeRoute({
      description: "Lists a customer's configurations.",
      operationId: 'androiddeviceprovisioning.customers.configurations.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerListConfigurationsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['customers'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent/configurations',
    describeRoute({
      description:
        'Creates a new configuration. Once created, a customer can apply the configuration to devices.',
      operationId: 'androiddeviceprovisioning.customers.configurations.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConfigurationSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['customers'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/customers',
    describeRoute({
      description: 'Lists the customers of the vendor.',
      operationId: 'androiddeviceprovisioning.partners.vendors.customers.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListVendorCustomersResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent/customers',
    describeRoute({
      description:
        'Creates a customer for zero-touch enrollment. After the method returns successfully, admin and owner roles can manage devices and EMM configs by calling API methods or using their zero-touch enrollment portal. The customer receives an email that welcomes them to zero-touch enrollment and explains how to sign into the portal.',
      operationId: 'androiddeviceprovisioning.partners.customers.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CompanySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', CreateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/devices',
    describeRoute({
      description: "Lists a customer's devices.",
      operationId: 'androiddeviceprovisioning.customers.devices.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomerListDevicesResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['customers'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.string(),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent/devices:applyConfiguration',
    describeRoute({
      description:
        'Applies a Configuration to the device to register the device for zero-touch enrollment. After applying a configuration to a device, the device automatically provisions itself on first boot, or next factory reset.',
      operationId: 'androiddeviceprovisioning.customers.devices.applyConfiguration',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['customers'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', CustomerApplyConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent/devices:removeConfiguration',
    describeRoute({
      description: 'Removes a configuration from device.',
      operationId: 'androiddeviceprovisioning.customers.devices.removeConfiguration',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['customers'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', CustomerRemoveConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent/devices:unclaim',
    describeRoute({
      description:
        'Unclaims a device from a customer and removes it from zero-touch enrollment. After removing a device, a customer must contact their reseller to register the device into zero-touch enrollment again.',
      operationId: 'androiddeviceprovisioning.customers.devices.unclaim',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['customers'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', CustomerUnclaimDeviceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/dpcs',
    describeRoute({
      description: 'Lists the DPCs (device policy controllers) that support zero-touch enrollment.',
      operationId: 'androiddeviceprovisioning.customers.dpcs.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomerListDpcsResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['customers'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/vendors',
    describeRoute({
      description: 'Lists the vendors of the partner.',
      operationId: 'androiddeviceprovisioning.partners.vendors.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListVendorsResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
