import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AliasSchema,
  AliasesSchema,
  AspSchema,
  AspsSchema,
  BatchChangeChromeOsDeviceStatusRequestSchema,
  BatchChangeChromeOsDeviceStatusResponseSchema,
  BatchCreatePrintServersRequestSchema,
  BatchCreatePrintServersResponseSchema,
  BatchCreatePrintersRequestSchema,
  BatchCreatePrintersResponseSchema,
  BatchDeletePrintServersRequestSchema,
  BatchDeletePrintServersResponseSchema,
  BatchDeletePrintersRequestSchema,
  BatchDeletePrintersResponseSchema,
  BuildingSchema,
  BuildingsSchema,
  CalendarResourceSchema,
  CalendarResourcesSchema,
  ChannelSchema,
  ChromeOsDeviceSchema,
  ChromeOsDeviceActionSchema,
  ChromeOsDevicesSchema,
  ChromeOsMoveDevicesToOuSchema,
  CustomerSchema,
  DirectoryChromeosdevicesCommandSchema,
  DirectoryChromeosdevicesIssueCommandRequestSchema,
  DirectoryChromeosdevicesIssueCommandResponseSchema,
  DomainAliasSchema,
  DomainAliasesSchema,
  DomainsSchema,
  Domains2Schema,
  EmptySchema,
  FeatureSchema,
  FeatureRenameSchema,
  FeaturesSchema,
  GroupSchema,
  GroupsSchema,
  ListPrintServersResponseSchema,
  ListPrinterModelsResponseSchema,
  ListPrintersResponseSchema,
  MemberSchema,
  MembersSchema,
  MembersHasMemberSchema,
  MobileDeviceSchema,
  MobileDeviceActionSchema,
  MobileDevicesSchema,
  OrgUnitSchema,
  OrgUnitsSchema,
  PrintServerSchema,
  PrinterSchema,
  PrivilegesSchema,
  RoleSchema,
  RoleAssignmentSchema,
  RoleAssignmentsSchema,
  RolesSchema,
  SchemaSchema,
  SchemasSchema,
  TokenSchema,
  TokensSchema,
  UserSchema,
  UserMakeAdminSchema,
  UserPhotoSchema,
  UserUndeleteSchema,
  UsersSchema,
  VerificationCodesSchema,
} from '../components'

export const adminHandler = new Hono()
  .get(
    '/admin/directory/v1/customer/:customerId/devices/chromeos',
    describeRoute({
      description: 'Retrieves a paginated list of Chrome OS devices within an account.',
      operationId: 'directory.chromeosdevices.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChromeOsDevicesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos.readonly'],
        },
      ],
      tags: ['chromeosdevices'],
    }),
    validator('param', z.object({ customerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeChildOrgunits: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        orderBy: z
          .enum([
            'annotatedLocation',
            'annotatedUser',
            'lastSync',
            'notes',
            'serialNumber',
            'status',
          ])
          .exactOptional(),
        orgUnitPath: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
        query: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/moveDevicesToOu',
    describeRoute({
      description:
        'Moves or inserts multiple Chrome OS devices to an organizational unit. You can move up to 50 devices at once.',
      operationId: 'directory.chromeosdevices.moveDevicesToOu',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
        },
      ],
      tags: ['chromeosdevices'],
    }),
    validator('param', z.object({ customerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        orgUnitPath: z.string(),
      }),
    ),
    validator('json', ChromeOsMoveDevicesToOuSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:deviceId',
    describeRoute({
      description: "Retrieves a Chrome OS device's properties.",
      operationId: 'directory.chromeosdevices.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChromeOsDeviceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos.readonly'],
        },
      ],
      tags: ['chromeosdevices'],
    }),
    validator('param', z.object({ customerId: z.string(), deviceId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:deviceId',
    describeRoute({
      description:
        "Updates a device's updatable properties, such as `annotatedUser`, `annotatedLocation`, `notes`, `orgUnitPath`, or `annotatedAssetId`.",
      operationId: 'directory.chromeosdevices.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChromeOsDeviceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
        },
      ],
      tags: ['chromeosdevices'],
    }),
    validator('param', z.object({ customerId: z.string(), deviceId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
      }),
    ),
    validator('json', ChromeOsDeviceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:deviceId',
    describeRoute({
      description:
        "Updates a device's updatable properties, such as `annotatedUser`, `annotatedLocation`, `notes`, `orgUnitPath`, or `annotatedAssetId`. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).",
      operationId: 'directory.chromeosdevices.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChromeOsDeviceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
        },
      ],
      tags: ['chromeosdevices'],
    }),
    validator('param', z.object({ customerId: z.string(), deviceId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
      }),
    ),
    validator('json', ChromeOsDeviceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:deviceId/commands/:commandId',
    describeRoute({
      description: 'Gets command data a specific command issued to the device.',
      operationId: 'admin.customer.devices.chromeos.commands.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DirectoryChromeosdevicesCommandSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos.readonly'],
        },
      ],
      tags: ['customer'],
    }),
    validator(
      'param',
      z.object({ customerId: z.string(), deviceId: z.string(), commandId: z.string() }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:deviceId:issueCommand',
    describeRoute({
      description: 'Issues a command for the device to execute.',
      operationId: 'admin.customer.devices.chromeos.issueCommand',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(DirectoryChromeosdevicesIssueCommandResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
        },
      ],
      tags: ['customer'],
    }),
    validator('param', z.object({ customerId: z.string(), deviceId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', DirectoryChromeosdevicesIssueCommandRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:resourceId/action',
    describeRoute({
      description:
        'Use [BatchChangeChromeOsDeviceStatus](/admin-sdk/directory/reference/rest/v1/customer.devices.chromeos/batchChangeStatus) instead. Takes an action that affects a Chrome OS Device. This includes deprovisioning, disabling, and re-enabling devices. *Warning:* * Deprovisioning a device will stop device policy syncing and remove device-level printers. After a device is deprovisioned, it must be wiped before it can be re-enrolled. * Lost or stolen devices should use the disable action. * Re-enabling a disabled device will consume a device license. If you do not have sufficient licenses available when completing the re-enable action, you will receive an error. For more information about deprovisioning and disabling devices, visit the [help center](https://support.google.com/chrome/a/answer/3523633).',
      operationId: 'directory.chromeosdevices.action',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
        },
      ],
      tags: ['chromeosdevices'],
    }),
    validator('param', z.object({ customerId: z.string(), resourceId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ChromeOsDeviceActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/chromeos:batchChangeStatus',
    describeRoute({
      description:
        'Changes the status of a batch of ChromeOS devices. For more information about changing a ChromeOS device state [Repair, repurpose, or retire ChromeOS devices](https://support.google.com/chrome/a/answer/3523633).',
      operationId: 'admin.customer.devices.chromeos.batchChangeStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BatchChangeChromeOsDeviceStatusResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
        },
      ],
      tags: ['customer'],
    }),
    validator('param', z.object({ customerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', BatchChangeChromeOsDeviceStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/devices/mobile',
    describeRoute({
      description:
        'Retrieves a paginated list of all user-owned mobile devices for an account. To retrieve a list that includes company-owned devices, use the Cloud Identity [Devices API](https://cloud.google.com/identity/docs/concepts/overview-devices) instead. This method times out after 60 minutes. For more information, see [Troubleshoot error codes](https://developers.google.com/admin-sdk/directory/v1/guides/troubleshoot-error-codes).',
      operationId: 'directory.mobiledevices.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MobileDevicesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.mobile'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.mobile'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.mobile.action'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.mobile.action'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.mobile.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.mobile.readonly'],
        },
      ],
      tags: ['mobiledevices'],
    }),
    validator('param', z.object({ customerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        orderBy: z
          .enum(['deviceId', 'email', 'lastSync', 'model', 'name', 'os', 'status', 'type'])
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
        query: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/devices/mobile/:resourceId',
    describeRoute({
      description: "Retrieves a mobile device's properties.",
      operationId: 'directory.mobiledevices.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MobileDeviceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.mobile'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.mobile'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.mobile.action'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.mobile.action'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.mobile.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.mobile.readonly'],
        },
      ],
      tags: ['mobiledevices'],
    }),
    validator('param', z.object({ customerId: z.string(), resourceId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/devices/mobile/:resourceId',
    describeRoute({
      description: 'Removes a mobile device.',
      operationId: 'directory.mobiledevices.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.mobile'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.mobile'],
        },
      ],
      tags: ['mobiledevices'],
    }),
    validator('param', z.object({ customerId: z.string(), resourceId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/mobile/:resourceId/action',
    describeRoute({
      description:
        'Takes an action that affects a mobile device. For example, remotely wiping a device.',
      operationId: 'directory.mobiledevices.action',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.mobile'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.mobile'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.mobile.action'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.mobile.action'],
        },
      ],
      tags: ['mobiledevices'],
    }),
    validator('param', z.object({ customerId: z.string(), resourceId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', MobileDeviceActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/orgunits',
    describeRoute({
      description: 'Retrieves a list of all organizational units for an account.',
      operationId: 'directory.orgunits.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrgUnitsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.orgunit.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.orgunit.readonly'],
        },
      ],
      tags: ['orgunits'],
    }),
    validator('param', z.object({ customerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        orgUnitPath: z.string().exactOptional(),
        type: z.enum(['all', 'children', 'allIncludingParent']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customerId/orgunits',
    describeRoute({
      description: 'Adds an organizational unit.',
      operationId: 'directory.orgunits.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrgUnitSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
        },
      ],
      tags: ['orgunits'],
    }),
    validator('param', z.object({ customerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrgUnitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/orgunits/:orgUnitPath',
    describeRoute({
      description: 'Retrieves an organizational unit.',
      operationId: 'directory.orgunits.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrgUnitSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.orgunit.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.orgunit.readonly'],
        },
      ],
      tags: ['orgunits'],
    }),
    validator('param', z.object({ customerId: z.string(), orgUnitPath: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/directory/v1/customer/:customerId/orgunits/:orgUnitPath',
    describeRoute({
      description: 'Updates an organizational unit.',
      operationId: 'directory.orgunits.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrgUnitSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
        },
      ],
      tags: ['orgunits'],
    }),
    validator('param', z.object({ customerId: z.string(), orgUnitPath: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrgUnitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/orgunits/:orgUnitPath',
    describeRoute({
      description: 'Removes an organizational unit.',
      operationId: 'directory.orgunits.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
        },
      ],
      tags: ['orgunits'],
    }),
    validator('param', z.object({ customerId: z.string(), orgUnitPath: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/customer/:customerId/orgunits/:orgUnitPath',
    describeRoute({
      description:
        'Updates an organizational unit. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch)',
      operationId: 'directory.orgunits.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrgUnitSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
        },
      ],
      tags: ['orgunits'],
    }),
    validator('param', z.object({ customerId: z.string(), orgUnitPath: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrgUnitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/schemas',
    describeRoute({
      description: 'Retrieves all schemas for a customer.',
      operationId: 'directory.schemas.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchemasSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.userschema'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.userschema'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.userschema.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.userschema.readonly'],
        },
      ],
      tags: ['schemas'],
    }),
    validator('param', z.object({ customerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customerId/schemas',
    describeRoute({
      description: 'Creates a schema.',
      operationId: 'directory.schemas.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchemaSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.userschema'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.userschema'],
        },
      ],
      tags: ['schemas'],
    }),
    validator('param', z.object({ customerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', SchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/schemas/:schemaKey',
    describeRoute({
      description: 'Retrieves a schema.',
      operationId: 'directory.schemas.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchemaSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.userschema'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.userschema'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.userschema.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.userschema.readonly'],
        },
      ],
      tags: ['schemas'],
    }),
    validator('param', z.object({ customerId: z.string(), schemaKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/directory/v1/customer/:customerId/schemas/:schemaKey',
    describeRoute({
      description: 'Updates a schema.',
      operationId: 'directory.schemas.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchemaSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.userschema'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.userschema'],
        },
      ],
      tags: ['schemas'],
    }),
    validator('param', z.object({ customerId: z.string(), schemaKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', SchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/schemas/:schemaKey',
    describeRoute({
      description: 'Deletes a schema.',
      operationId: 'directory.schemas.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.userschema'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.userschema'],
        },
      ],
      tags: ['schemas'],
    }),
    validator('param', z.object({ customerId: z.string(), schemaKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/customer/:customerId/schemas/:schemaKey',
    describeRoute({
      description: 'Patches a schema.',
      operationId: 'directory.schemas.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchemaSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.userschema'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.userschema'],
        },
      ],
      tags: ['schemas'],
    }),
    validator('param', z.object({ customerId: z.string(), schemaKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', SchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/domainaliases',
    describeRoute({
      description: 'Lists the domain aliases of the customer.',
      operationId: 'directory.domainAliases.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DomainAliasesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain.readonly'],
        },
      ],
      tags: ['domainAliases'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parentDomainName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customer/domainaliases',
    describeRoute({
      description: 'Inserts a domain alias of the customer.',
      operationId: 'directory.domainAliases.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DomainAliasSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain'],
        },
      ],
      tags: ['domainAliases'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', DomainAliasSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/domainaliases/:domainAliasName',
    describeRoute({
      description: 'Retrieves a domain alias of the customer.',
      operationId: 'directory.domainAliases.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DomainAliasSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain.readonly'],
        },
      ],
      tags: ['domainAliases'],
    }),
    validator('param', z.object({ customer: z.string(), domainAliasName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/customer/:customer/domainaliases/:domainAliasName',
    describeRoute({
      description: 'Deletes a domain Alias of the customer.',
      operationId: 'directory.domainAliases.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain'],
        },
      ],
      tags: ['domainAliases'],
    }),
    validator('param', z.object({ customer: z.string(), domainAliasName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/domains',
    describeRoute({
      description: 'Lists the domains of the customer.',
      operationId: 'directory.domains.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(Domains2Schema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain.readonly'],
        },
      ],
      tags: ['domains'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customer/domains',
    describeRoute({
      description: 'Inserts a domain of the customer.',
      operationId: 'directory.domains.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DomainsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain'],
        },
      ],
      tags: ['domains'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', DomainsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/domains/:domainName',
    describeRoute({
      description: 'Retrieves a domain of the customer.',
      operationId: 'directory.domains.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DomainsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain.readonly'],
        },
      ],
      tags: ['domains'],
    }),
    validator('param', z.object({ customer: z.string(), domainName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/customer/:customer/domains/:domainName',
    describeRoute({
      description: 'Deletes a domain of the customer.',
      operationId: 'directory.domains.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain'],
        },
      ],
      tags: ['domains'],
    }),
    validator('param', z.object({ customer: z.string(), domainName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/resources/buildings',
    describeRoute({
      description: 'Retrieves a list of buildings for an account.',
      operationId: 'directory.resources.buildings.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildingsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customer/resources/buildings',
    describeRoute({
      description: 'Inserts a building.',
      operationId: 'directory.resources.buildings.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildingSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        coordinatesSource: z
          .enum(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED'])
          .exactOptional(),
      }),
    ),
    validator('json', BuildingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/resources/buildings/:buildingId',
    describeRoute({
      description: 'Retrieves a building.',
      operationId: 'directory.resources.buildings.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildingSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), buildingId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/directory/v1/customer/:customer/resources/buildings/:buildingId',
    describeRoute({
      description: 'Updates a building.',
      operationId: 'directory.resources.buildings.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildingSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), buildingId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        coordinatesSource: z
          .enum(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED'])
          .exactOptional(),
      }),
    ),
    validator('json', BuildingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/customer/:customer/resources/buildings/:buildingId',
    describeRoute({
      description: 'Deletes a building.',
      operationId: 'directory.resources.buildings.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), buildingId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/customer/:customer/resources/buildings/:buildingId',
    describeRoute({
      description: 'Patches a building.',
      operationId: 'directory.resources.buildings.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildingSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), buildingId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        coordinatesSource: z
          .enum(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED'])
          .exactOptional(),
      }),
    ),
    validator('json', BuildingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/resources/calendars',
    describeRoute({
      description: 'Retrieves a list of calendar resources for an account.',
      operationId: 'directory.resources.calendars.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarResourcesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customer/resources/calendars',
    describeRoute({
      description: 'Inserts a calendar resource.',
      operationId: 'directory.resources.calendars.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarResourceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CalendarResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/resources/calendars/:calendarResourceId',
    describeRoute({
      description: 'Retrieves a calendar resource.',
      operationId: 'directory.resources.calendars.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarResourceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), calendarResourceId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/directory/v1/customer/:customer/resources/calendars/:calendarResourceId',
    describeRoute({
      description:
        'Updates a calendar resource. This method supports patch semantics, meaning you only need to include the fields you wish to update. Fields that are not present in the request will be preserved.',
      operationId: 'directory.resources.calendars.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarResourceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), calendarResourceId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CalendarResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/customer/:customer/resources/calendars/:calendarResourceId',
    describeRoute({
      description: 'Deletes a calendar resource.',
      operationId: 'directory.resources.calendars.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), calendarResourceId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/customer/:customer/resources/calendars/:calendarResourceId',
    describeRoute({
      description: 'Patches a calendar resource.',
      operationId: 'directory.resources.calendars.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarResourceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), calendarResourceId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CalendarResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/resources/features',
    describeRoute({
      description: 'Retrieves a list of features for an account.',
      operationId: 'directory.resources.features.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FeaturesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customer/resources/features',
    describeRoute({
      description: 'Inserts a feature.',
      operationId: 'directory.resources.features.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FeatureSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', FeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/resources/features/:featureKey',
    describeRoute({
      description: 'Retrieves a feature.',
      operationId: 'directory.resources.features.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FeatureSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), featureKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/directory/v1/customer/:customer/resources/features/:featureKey',
    describeRoute({
      description: 'Updates a feature.',
      operationId: 'directory.resources.features.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FeatureSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), featureKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', FeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/customer/:customer/resources/features/:featureKey',
    describeRoute({
      description: 'Deletes a feature.',
      operationId: 'directory.resources.features.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), featureKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/customer/:customer/resources/features/:featureKey',
    describeRoute({
      description: 'Patches a feature.',
      operationId: 'directory.resources.features.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FeatureSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), featureKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', FeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customer/resources/features/:oldName/rename',
    describeRoute({
      description: 'Renames a feature.',
      operationId: 'directory.resources.features.rename',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
        },
      ],
      tags: ['resources'],
    }),
    validator('param', z.object({ customer: z.string(), oldName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', FeatureRenameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/roleassignments',
    describeRoute({
      description: 'Retrieves a paginated list of all roleAssignments.',
      operationId: 'directory.roleAssignments.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleAssignmentsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly'],
        },
      ],
      tags: ['roleAssignments'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeIndirectRoleAssignments: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        roleId: z.string().exactOptional(),
        userKey: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customer/roleassignments',
    describeRoute({
      description: 'Creates a role assignment.',
      operationId: 'directory.roleAssignments.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleAssignmentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
      ],
      tags: ['roleAssignments'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', RoleAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/roleassignments/:roleAssignmentId',
    describeRoute({
      description: 'Retrieves a role assignment.',
      operationId: 'directory.roleAssignments.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleAssignmentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly'],
        },
      ],
      tags: ['roleAssignments'],
    }),
    validator('param', z.object({ customer: z.string(), roleAssignmentId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/customer/:customer/roleassignments/:roleAssignmentId',
    describeRoute({
      description: 'Deletes a role assignment.',
      operationId: 'directory.roleAssignments.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
      ],
      tags: ['roleAssignments'],
    }),
    validator('param', z.object({ customer: z.string(), roleAssignmentId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/roles',
    describeRoute({
      description: 'Retrieves a paginated list of all the roles in a domain.',
      operationId: 'directory.roles.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RolesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly'],
        },
      ],
      tags: ['roles'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/customer/:customer/roles',
    describeRoute({
      description: 'Creates a role.',
      operationId: 'directory.roles.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
      ],
      tags: ['roles'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/roles/ALL/privileges',
    describeRoute({
      description: 'Retrieves a paginated list of all privileges for a customer.',
      operationId: 'directory.privileges.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrivilegesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly'],
        },
      ],
      tags: ['privileges'],
    }),
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customer/:customer/roles/:roleId',
    describeRoute({
      description: 'Retrieves a role.',
      operationId: 'directory.roles.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly'],
        },
      ],
      tags: ['roles'],
    }),
    validator('param', z.object({ customer: z.string(), roleId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/directory/v1/customer/:customer/roles/:roleId',
    describeRoute({
      description: 'Updates a role.',
      operationId: 'directory.roles.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
      ],
      tags: ['roles'],
    }),
    validator('param', z.object({ customer: z.string(), roleId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/customer/:customer/roles/:roleId',
    describeRoute({
      description: 'Deletes a role.',
      operationId: 'directory.roles.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
      ],
      tags: ['roles'],
    }),
    validator('param', z.object({ customer: z.string(), roleId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/customer/:customer/roles/:roleId',
    describeRoute({
      description: 'Patches a role.',
      operationId: 'directory.roles.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
      ],
      tags: ['roles'],
    }),
    validator('param', z.object({ customer: z.string(), roleId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/customers/:customerKey',
    describeRoute({
      description: 'Retrieves a customer.',
      operationId: 'directory.customers.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.customer'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.customer'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.customer.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.customer.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ customerKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/directory/v1/customers/:customerKey',
    describeRoute({
      description: 'Updates a customer.',
      operationId: 'directory.customers.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.customer'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.customer'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ customerKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/customers/:customerKey',
    describeRoute({
      description: 'Patches a customer.',
      operationId: 'directory.customers.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.customer'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.customer'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ customerKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/groups',
    describeRoute({
      description: 'Retrieves all groups of a domain or of a user given a userKey (paginated).',
      operationId: 'directory.groups.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.readonly'],
        },
      ],
      tags: ['groups'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        orderBy: z.literal('email').exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        userKey: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/groups',
    describeRoute({
      description: 'Creates a group.',
      operationId: 'directory.groups.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
      ],
      tags: ['groups'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/groups/:groupKey',
    describeRoute({
      description: "Retrieves a group's properties.",
      operationId: 'directory.groups.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.readonly'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', z.object({ groupKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/directory/v1/groups/:groupKey',
    describeRoute({
      description: "Updates a group's properties.",
      operationId: 'directory.groups.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', z.object({ groupKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/groups/:groupKey',
    describeRoute({
      description: 'Deletes a group.',
      operationId: 'directory.groups.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', z.object({ groupKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/groups/:groupKey',
    describeRoute({
      description:
        "Updates a group's properties. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).",
      operationId: 'directory.groups.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', z.object({ groupKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/groups/:groupKey/aliases',
    describeRoute({
      description: 'Lists all aliases for a group.',
      operationId: 'directory.groups.aliases.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AliasesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.readonly'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', z.object({ groupKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/groups/:groupKey/aliases',
    describeRoute({
      description: 'Adds an alias for the group.',
      operationId: 'directory.groups.aliases.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AliasSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', z.object({ groupKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AliasSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/groups/:groupKey/aliases/:alias',
    describeRoute({
      description: 'Removes an alias.',
      operationId: 'directory.groups.aliases.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', z.object({ groupKey: z.string(), alias: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/groups/:groupKey/hasMember/:memberKey',
    describeRoute({
      description:
        "Checks whether the given user is a member of the group. Membership can be direct or nested, but if nested, the `memberKey` and `groupKey` must be entities in the same domain or an `Invalid input` error is returned. To check for nested memberships that include entities outside of the group's domain, use the [`checkTransitiveMembership()`](https://cloud.google.com/identity/docs/reference/rest/v1/groups.memberships/checkTransitiveMembership) method in the Cloud Identity Groups API.",
      operationId: 'directory.members.hasMember',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MembersHasMemberSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.member'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.member'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.member.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.member.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.readonly'],
        },
      ],
      tags: ['members'],
    }),
    validator('param', z.object({ groupKey: z.string(), memberKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/groups/:groupKey/members',
    describeRoute({
      description:
        'Retrieves a paginated list of all members in a group. This method times out after 60 minutes. For more information, see [Troubleshoot error codes](https://developers.google.com/admin-sdk/directory/v1/guides/troubleshoot-error-codes).',
      operationId: 'directory.members.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MembersSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.member'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.member'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.member.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.member.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.readonly'],
        },
      ],
      tags: ['members'],
    }),
    validator('param', z.object({ groupKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeDerivedMembership: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        roles: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/groups/:groupKey/members',
    describeRoute({
      description: 'Adds a user to the specified group.',
      operationId: 'directory.members.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MemberSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.member'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.member'],
        },
      ],
      tags: ['members'],
    }),
    validator('param', z.object({ groupKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', MemberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/groups/:groupKey/members/:memberKey',
    describeRoute({
      description: "Retrieves a group member's properties.",
      operationId: 'directory.members.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MemberSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.member'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.member'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.member.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.member.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.readonly'],
        },
      ],
      tags: ['members'],
    }),
    validator('param', z.object({ groupKey: z.string(), memberKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/directory/v1/groups/:groupKey/members/:memberKey',
    describeRoute({
      description: 'Updates the membership of a user in the specified group.',
      operationId: 'directory.members.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MemberSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.member'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.member'],
        },
      ],
      tags: ['members'],
    }),
    validator('param', z.object({ groupKey: z.string(), memberKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', MemberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/groups/:groupKey/members/:memberKey',
    describeRoute({
      description: 'Removes a member from a group.',
      operationId: 'directory.members.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.member'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.member'],
        },
      ],
      tags: ['members'],
    }),
    validator('param', z.object({ groupKey: z.string(), memberKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/groups/:groupKey/members/:memberKey',
    describeRoute({
      description:
        'Updates the membership properties of a user in the specified group. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).',
      operationId: 'directory.members.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MemberSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group.member'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group.member'],
        },
      ],
      tags: ['members'],
    }),
    validator('param', z.object({ groupKey: z.string(), memberKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', MemberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/users',
    describeRoute({
      description: 'Retrieves a paginated list of either deleted users or all users in a domain.',
      operationId: 'directory.users.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UsersSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customFieldMask: z.string().exactOptional(),
        customer: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        event: z.enum(['add', 'delete', 'makeAdmin', 'undelete', 'update']).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        orderBy: z.enum(['email', 'familyName', 'givenName']).exactOptional(),
        pageToken: z.string().exactOptional(),
        projection: z.enum(['basic', 'custom', 'full']).exactOptional(),
        query: z.string().exactOptional(),
        showDeleted: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        viewType: z.enum(['admin_view', 'domain_public']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/users',
    describeRoute({
      description:
        'Creates a user. Mutate calls immediately following user creation might sometimes fail as the user isn\'t fully created due to propagation delay in our backends. Check the error details for the "User creation is not complete" message to see if this is the case. Retrying the calls after some time can help in this case.',
      operationId: 'directory.users.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resolveConflictAccount: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/users/watch',
    describeRoute({
      description: 'Watches for changes in users list.',
      operationId: 'directory.users.watch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customFieldMask: z.string().exactOptional(),
        customer: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        event: z.enum(['add', 'delete', 'makeAdmin', 'undelete', 'update']).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        orderBy: z.enum(['email', 'familyName', 'givenName']).exactOptional(),
        pageToken: z.string().exactOptional(),
        projection: z.enum(['basic', 'custom', 'full']).exactOptional(),
        query: z.string().exactOptional(),
        showDeleted: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        viewType: z.enum(['admin_view', 'domain_public']).exactOptional(),
      }),
    ),
    validator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/users/:userKey',
    describeRoute({
      description: 'Retrieves a user.',
      operationId: 'directory.users.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customFieldMask: z.string().exactOptional(),
        projection: z.enum(['basic', 'custom', 'full']).exactOptional(),
        viewType: z.enum(['admin_view', 'domain_public']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/directory/v1/users/:userKey',
    describeRoute({
      description:
        "Updates a user. This method supports patch semantics, meaning that you only need to include the fields you wish to update. Fields that are not present in the request will be preserved, and fields set to `null` will be cleared. For repeating fields that contain arrays, individual items in the array can't be patched piecemeal; they must be supplied in the request body with the desired values for all items. See the [user accounts guide](https://developers.google.com/admin-sdk/directory/v1/guides/manage-users#update_user) for more information.",
      operationId: 'directory.users.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/users/:userKey',
    describeRoute({
      description: 'Deletes a user.',
      operationId: 'directory.users.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/users/:userKey',
    describeRoute({
      description:
        "Updates a user using patch semantics. The update method should be used instead, because it also supports patch semantics and has better performance. If you're mapping an external identity to a Google identity, use the [`update`](https://developers.google.com/admin-sdk/directory/v1/reference/users/update) method instead of the `patch` method. This method is unable to clear fields that contain repeated objects (`addresses`, `phones`, etc). Use the update method instead.",
      operationId: 'directory.users.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/users/:userKey/aliases',
    describeRoute({
      description: 'Lists all aliases for a user.',
      operationId: 'directory.users.aliases.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AliasesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.alias'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.alias'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.alias.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.alias.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        event: z.enum(['add', 'delete']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/users/:userKey/aliases',
    describeRoute({
      description: 'Adds an alias.',
      operationId: 'directory.users.aliases.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AliasSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.alias'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.alias'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AliasSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/users/:userKey/aliases/watch',
    describeRoute({
      description: 'Watches for changes in users list.',
      operationId: 'directory.users.aliases.watch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.alias'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.alias'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.alias.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.alias.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        event: z.enum(['add', 'delete']).exactOptional(),
      }),
    ),
    validator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/users/:userKey/aliases/:alias',
    describeRoute({
      description: 'Removes an alias.',
      operationId: 'directory.users.aliases.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.alias'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.alias'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string(), alias: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/users/:userKey/asps',
    describeRoute({
      description: 'Lists the ASPs issued by a user.',
      operationId: 'directory.asps.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AspsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
      tags: ['asps'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/users/:userKey/asps/:codeId',
    describeRoute({
      description: 'Gets information about an ASP issued by a user.',
      operationId: 'directory.asps.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AspSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
      tags: ['asps'],
    }),
    validator(
      'param',
      z.object({
        userKey: z.string(),
        codeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/users/:userKey/asps/:codeId',
    describeRoute({
      description: 'Deletes an ASP issued by a user.',
      operationId: 'directory.asps.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
      tags: ['asps'],
    }),
    validator(
      'param',
      z.object({
        userKey: z.string(),
        codeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/users/:userKey/makeAdmin',
    describeRoute({
      description: 'Makes a user a super administrator.',
      operationId: 'directory.users.makeAdmin',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', UserMakeAdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/users/:userKey/photos/thumbnail',
    describeRoute({
      description: "Retrieves the user's photo.",
      operationId: 'directory.users.photos.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPhotoSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/directory/v1/users/:userKey/photos/thumbnail',
    describeRoute({
      description: 'Adds a photo for the user.',
      operationId: 'directory.users.photos.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPhotoSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', UserPhotoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/users/:userKey/photos/thumbnail',
    describeRoute({
      description: "Removes the user's photo.",
      operationId: 'directory.users.photos.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/users/:userKey/photos/thumbnail',
    describeRoute({
      description:
        'Adds a photo for the user. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).',
      operationId: 'directory.users.photos.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPhotoSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', UserPhotoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/users/:userKey/signOut',
    describeRoute({
      description:
        'Signs a user out of all web and device sessions and reset their sign-in cookies. User will have to sign in by authenticating again.',
      operationId: 'directory.users.signOut',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/users/:userKey/tokens',
    describeRoute({
      description: 'Returns the set of tokens specified user has issued to 3rd party applications.',
      operationId: 'directory.tokens.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TokensSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
      tags: ['tokens'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/users/:userKey/tokens/:clientId',
    describeRoute({
      description: 'Gets information about an access token issued by a user.',
      operationId: 'directory.tokens.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TokenSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
      tags: ['tokens'],
    }),
    validator('param', z.object({ userKey: z.string(), clientId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/users/:userKey/tokens/:clientId',
    describeRoute({
      description: 'Deletes all access tokens issued by a user for an application.',
      operationId: 'directory.tokens.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
      tags: ['tokens'],
    }),
    validator('param', z.object({ userKey: z.string(), clientId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/users/:userKey/twoStepVerification/turnOff',
    describeRoute({
      description: 'Turns off 2-Step Verification for user.',
      operationId: 'directory.twoStepVerification.turnOff',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
      tags: ['twoStepVerification'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/users/:userKey/undelete',
    describeRoute({
      description: 'Undeletes a deleted user.',
      operationId: 'directory.users.undelete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', UserUndeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/users/:userKey/verificationCodes',
    describeRoute({
      description:
        'Returns the current set of valid backup verification codes for the specified user.',
      operationId: 'directory.verificationCodes.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VerificationCodesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
      tags: ['verificationCodes'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/users/:userKey/verificationCodes/generate',
    describeRoute({
      description: 'Generates new backup verification codes for the user.',
      operationId: 'directory.verificationCodes.generate',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
      tags: ['verificationCodes'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/users/:userKey/verificationCodes/invalidate',
    describeRoute({
      description: 'Invalidates the current backup verification codes for the user.',
      operationId: 'directory.verificationCodes.invalidate',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
      tags: ['verificationCodes'],
    }),
    validator('param', z.object({ userKey: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/:name',
    describeRoute({
      description: "Returns a print server's configuration.",
      operationId: 'admin.customers.chrome.printServers.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrintServerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/directory/v1/:name',
    describeRoute({
      description: 'Deletes a print server.',
      operationId: 'admin.customers.chrome.printServers.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/directory/v1/:name',
    describeRoute({
      description: "Updates a print server's configuration.",
      operationId: 'admin.customers.chrome.printServers.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrintServerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
      }),
    ),
    validator('json', PrintServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/:parent/chrome/printServers',
    describeRoute({
      description: 'Lists print server configurations.',
      operationId: 'admin.customers.chrome.printServers.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListPrintServersResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printServers',
    describeRoute({
      description: 'Creates a print server.',
      operationId: 'admin.customers.chrome.printServers.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrintServerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', PrintServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printServers:batchCreatePrintServers',
    describeRoute({
      description: 'Creates multiple print servers.',
      operationId: 'admin.customers.chrome.printServers.batchCreatePrintServers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BatchCreatePrintServersResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', BatchCreatePrintServersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printServers:batchDeletePrintServers',
    describeRoute({
      description: 'Deletes multiple print servers.',
      operationId: 'admin.customers.chrome.printServers.batchDeletePrintServers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BatchDeletePrintServersResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', BatchDeletePrintServersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/:parent/chrome/printers',
    describeRoute({
      description: 'List printers configs.',
      operationId: 'admin.customers.chrome.printers.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListPrintersResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printers',
    describeRoute({
      description: 'Creates a printer under given Organization Unit.',
      operationId: 'admin.customers.chrome.printers.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrinterSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', PrinterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printers:batchCreatePrinters',
    describeRoute({
      description: 'Creates printers under given Organization Unit.',
      operationId: 'admin.customers.chrome.printers.batchCreatePrinters',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BatchCreatePrintersResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', BatchCreatePrintersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printers:batchDeletePrinters',
    describeRoute({
      description: 'Deletes printers in batch.',
      operationId: 'admin.customers.chrome.printers.batchDeletePrinters',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BatchDeletePrintersResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', BatchDeletePrintersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/directory/v1/:parent/chrome/printers:listPrinterModels',
    describeRoute({
      description: 'Lists the supported printer models.',
      operationId: 'admin.customers.chrome.printers.listPrinterModels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListPrinterModelsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/directory_v1/channels/stop',
    describeRoute({
      description: 'Stops watching resources through this channel.',
      operationId: 'admin.channels.stop',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.alias'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.alias'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.alias.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.alias.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['channels'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
