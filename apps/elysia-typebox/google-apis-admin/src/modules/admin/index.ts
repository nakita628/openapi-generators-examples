import { Elysia, t } from 'elysia'
import {
  AliasSchema,
  AliasesSchema,
  AspSchema,
  AspsSchema,
  AuxiliaryMessageSchema,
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
  BuildingAddressSchema,
  BuildingCoordinatesSchema,
  BuildingsSchema,
  CalendarResourceSchema,
  CalendarResourcesSchema,
  ChangeChromeOsDeviceStatusResultSchema,
  ChangeChromeOsDeviceStatusSucceededSchema,
  ChannelSchema,
  ChromeOsDeviceSchema,
  ChromeOsDeviceActionSchema,
  ChromeOsDevicesSchema,
  ChromeOsMoveDevicesToOuSchema,
  CreatePrintServerRequestSchema,
  CreatePrinterRequestSchema,
  CustomerSchema,
  CustomerPostalAddressSchema,
  DirectoryChromeosdevicesCommandSchema,
  DirectoryChromeosdevicesCommandResultSchema,
  DomainAliasSchema,
  DomainAliasesSchema,
  DomainsSchema,
  Domains2Schema,
  EmptySchema,
  FailureInfoSchema,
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
  OsUpdateStatusSchema,
  PrintServerSchema,
  PrintServerFailureInfoSchema,
  PrinterSchema,
  PrinterModelSchema,
  PrivilegeSchema,
  PrivilegesSchema,
  RoleSchema,
  RoleAssignmentSchema,
  RoleAssignmentsSchema,
  RolesSchema,
  SchemaSchema,
  SchemaFieldSpecSchema,
  SchemasSchema,
  StatusSchema,
  TokenSchema,
  TokensSchema,
  UserSchema,
  UserCustomPropertiesSchema,
  UserMakeAdminSchema,
  UserNameSchema,
  UserPhotoSchema,
  UserUndeleteSchema,
  UsersSchema,
  VerificationCodeSchema,
  VerificationCodesSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    Alias: AliasSchema,
    Aliases: AliasesSchema,
    Asp: AspSchema,
    Asps: AspsSchema,
    AuxiliaryMessage: AuxiliaryMessageSchema,
    BatchChangeChromeOsDeviceStatusRequest: BatchChangeChromeOsDeviceStatusRequestSchema,
    BatchChangeChromeOsDeviceStatusResponse: BatchChangeChromeOsDeviceStatusResponseSchema,
    BatchCreatePrintServersRequest: BatchCreatePrintServersRequestSchema,
    BatchCreatePrintServersResponse: BatchCreatePrintServersResponseSchema,
    BatchCreatePrintersRequest: BatchCreatePrintersRequestSchema,
    BatchCreatePrintersResponse: BatchCreatePrintersResponseSchema,
    BatchDeletePrintServersRequest: BatchDeletePrintServersRequestSchema,
    BatchDeletePrintServersResponse: BatchDeletePrintServersResponseSchema,
    BatchDeletePrintersRequest: BatchDeletePrintersRequestSchema,
    BatchDeletePrintersResponse: BatchDeletePrintersResponseSchema,
    Building: BuildingSchema,
    BuildingAddress: BuildingAddressSchema,
    BuildingCoordinates: BuildingCoordinatesSchema,
    Buildings: BuildingsSchema,
    CalendarResource: CalendarResourceSchema,
    CalendarResources: CalendarResourcesSchema,
    ChangeChromeOsDeviceStatusResult: ChangeChromeOsDeviceStatusResultSchema,
    ChangeChromeOsDeviceStatusSucceeded: ChangeChromeOsDeviceStatusSucceededSchema,
    Channel: ChannelSchema,
    ChromeOsDevice: ChromeOsDeviceSchema,
    ChromeOsDeviceAction: ChromeOsDeviceActionSchema,
    ChromeOsDevices: ChromeOsDevicesSchema,
    ChromeOsMoveDevicesToOu: ChromeOsMoveDevicesToOuSchema,
    CreatePrintServerRequest: CreatePrintServerRequestSchema,
    CreatePrinterRequest: CreatePrinterRequestSchema,
    Customer: CustomerSchema,
    CustomerPostalAddress: CustomerPostalAddressSchema,
    DirectoryChromeosdevicesCommand: DirectoryChromeosdevicesCommandSchema,
    DirectoryChromeosdevicesCommandResult: DirectoryChromeosdevicesCommandResultSchema,
    DomainAlias: DomainAliasSchema,
    DomainAliases: DomainAliasesSchema,
    Domains: DomainsSchema,
    Domains2: Domains2Schema,
    Empty: EmptySchema,
    FailureInfo: FailureInfoSchema,
    Feature: FeatureSchema,
    FeatureRename: FeatureRenameSchema,
    Features: FeaturesSchema,
    Group: GroupSchema,
    Groups: GroupsSchema,
    ListPrintServersResponse: ListPrintServersResponseSchema,
    ListPrinterModelsResponse: ListPrinterModelsResponseSchema,
    ListPrintersResponse: ListPrintersResponseSchema,
    Member: MemberSchema,
    Members: MembersSchema,
    MembersHasMember: MembersHasMemberSchema,
    MobileDevice: MobileDeviceSchema,
    MobileDeviceAction: MobileDeviceActionSchema,
    MobileDevices: MobileDevicesSchema,
    OrgUnit: OrgUnitSchema,
    OrgUnits: OrgUnitsSchema,
    OsUpdateStatus: OsUpdateStatusSchema,
    PrintServer: PrintServerSchema,
    PrintServerFailureInfo: PrintServerFailureInfoSchema,
    Printer: PrinterSchema,
    PrinterModel: PrinterModelSchema,
    Privilege: PrivilegeSchema,
    Privileges: PrivilegesSchema,
    Role: RoleSchema,
    RoleAssignment: RoleAssignmentSchema,
    RoleAssignments: RoleAssignmentsSchema,
    Roles: RolesSchema,
    Schema: SchemaSchema,
    SchemaFieldSpec: SchemaFieldSpecSchema,
    Schemas: SchemasSchema,
    Status: StatusSchema,
    Token: TokenSchema,
    Tokens: TokensSchema,
    User: UserSchema,
    UserCustomProperties: UserCustomPropertiesSchema,
    UserMakeAdmin: UserMakeAdminSchema,
    UserName: UserNameSchema,
    UserPhoto: UserPhotoSchema,
    UserUndelete: UserUndeleteSchema,
    Users: UsersSchema,
    VerificationCode: VerificationCodeSchema,
    VerificationCodes: VerificationCodesSchema,
  })
  .get('/admin/directory/v1/customer/:customerId/devices/chromeos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryChromeosdevicesListParams,
    query: AdminModel.directoryChromeosdevicesListQuery,
    response: { 200: 'ChromeOsDevices' },
    detail: {
      tags: ['chromeosdevices'],
      description: 'Retrieves a paginated list of Chrome OS devices within an account.',
      operationId: 'directory.chromeosdevices.list',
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
    },
  })
  .post(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/moveDevicesToOu',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryChromeosdevicesMoveDevicesToOuParams,
      query: AdminModel.directoryChromeosdevicesMoveDevicesToOuQuery,
      body: 'ChromeOsMoveDevicesToOu',
      response: { 200: t.Void() },
      detail: {
        tags: ['chromeosdevices'],
        description:
          'Moves or inserts multiple Chrome OS devices to an organizational unit. You can move up to 50 devices at once.',
        operationId: 'directory.chromeosdevices.moveDevicesToOu',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          },
        ],
      },
    },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:resourceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryChromeosdevicesGetParams,
      query: AdminModel.directoryChromeosdevicesGetQuery,
      response: { 200: 'ChromeOsDevice' },
      detail: {
        tags: ['chromeosdevices'],
        description: "Retrieves a Chrome OS device's properties.",
        operationId: 'directory.chromeosdevices.get',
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
      },
    },
  )
  .put(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:resourceId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryChromeosdevicesUpdateParams,
      query: AdminModel.directoryChromeosdevicesUpdateQuery,
      body: 'ChromeOsDevice',
      response: { 200: 'ChromeOsDevice' },
      detail: {
        tags: ['chromeosdevices'],
        description:
          "Updates a device's updatable properties, such as `annotatedUser`, `annotatedLocation`, `notes`, `orgUnitPath`, or `annotatedAssetId`.",
        operationId: 'directory.chromeosdevices.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          },
        ],
      },
    },
  )
  .patch(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:resourceId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryChromeosdevicesPatchParams,
      query: AdminModel.directoryChromeosdevicesPatchQuery,
      body: 'ChromeOsDevice',
      response: { 200: 'ChromeOsDevice' },
      detail: {
        tags: ['chromeosdevices'],
        description:
          "Updates a device's updatable properties, such as `annotatedUser`, `annotatedLocation`, `notes`, `orgUnitPath`, or `annotatedAssetId`. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).",
        operationId: 'directory.chromeosdevices.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          },
        ],
      },
    },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:resourceId/commands/:commandId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.adminCustomerDevicesChromeosCommandsGetParams,
      query: AdminModel.adminCustomerDevicesChromeosCommandsGetQuery,
      response: { 200: 'DirectoryChromeosdevicesCommand' },
      detail: {
        tags: ['customer'],
        description: 'Gets command data a specific command issued to the device.',
        operationId: 'admin.customer.devices.chromeos.commands.get',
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
      },
    },
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:resourceId/action',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryChromeosdevicesActionParams,
      query: AdminModel.directoryChromeosdevicesActionQuery,
      body: 'ChromeOsDeviceAction',
      response: { 200: t.Void() },
      detail: {
        tags: ['chromeosdevices'],
        description:
          'Use [BatchChangeChromeOsDeviceStatus](/admin-sdk/directory/reference/rest/v1/customer.devices.chromeos/batchChangeStatus) instead. Takes an action that affects a Chrome OS Device. This includes deprovisioning, disabling, and re-enabling devices. *Warning:* * Deprovisioning a device will stop device policy syncing and remove device-level printers. After a device is deprovisioned, it must be wiped before it can be re-enrolled. * Lost or stolen devices should use the disable action. * Re-enabling a disabled device will consume a device license. If you do not have sufficient licenses available when completing the re-enable action, you will receive an error. For more information about deprovisioning and disabling devices, visit the [help center](https://support.google.com/chrome/a/answer/3523633).',
        operationId: 'directory.chromeosdevices.action',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          },
        ],
      },
    },
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/chromeos:batchChangeStatus',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.adminCustomerDevicesChromeosBatchChangeStatusParams,
      query: AdminModel.adminCustomerDevicesChromeosBatchChangeStatusQuery,
      body: 'BatchChangeChromeOsDeviceStatusRequest',
      response: { 200: 'BatchChangeChromeOsDeviceStatusResponse' },
      detail: {
        tags: ['customer'],
        description:
          'Changes the status of a batch of ChromeOS devices. For more information about changing a ChromeOS device state [Repair, repurpose, or retire ChromeOS devices](https://support.google.com/chrome/a/answer/3523633).',
        operationId: 'admin.customer.devices.chromeos.batchChangeStatus',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.chromeos'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/customer/:customerId/devices/mobile', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryMobiledevicesListParams,
    query: AdminModel.directoryMobiledevicesListQuery,
    response: { 200: 'MobileDevices' },
    detail: {
      tags: ['mobiledevices'],
      description:
        'Retrieves a paginated list of all user-owned mobile devices for an account. To retrieve a list that includes company-owned devices, use the Cloud Identity [Devices API](https://cloud.google.com/identity/docs/concepts/overview-devices) instead. This method times out after 60 minutes. For more information, see [Troubleshoot error codes](https://developers.google.com/admin-sdk/directory/v1/guides/troubleshoot-error-codes).',
      operationId: 'directory.mobiledevices.list',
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
    },
  })
  .get(
    '/admin/directory/v1/customer/:customerId/devices/mobile/:resourceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryMobiledevicesGetParams,
      query: AdminModel.directoryMobiledevicesGetQuery,
      response: { 200: 'MobileDevice' },
      detail: {
        tags: ['mobiledevices'],
        description: "Retrieves a mobile device's properties.",
        operationId: 'directory.mobiledevices.get',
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
      },
    },
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/devices/mobile/:resourceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryMobiledevicesDeleteParams,
      query: AdminModel.directoryMobiledevicesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['mobiledevices'],
        description: 'Removes a mobile device.',
        operationId: 'directory.mobiledevices.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.device.mobile'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.device.mobile'],
          },
        ],
      },
    },
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/mobile/:resourceId/action',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryMobiledevicesActionParams,
      query: AdminModel.directoryMobiledevicesActionQuery,
      body: 'MobileDeviceAction',
      response: { 200: t.Void() },
      detail: {
        tags: ['mobiledevices'],
        description:
          'Takes an action that affects a mobile device. For example, remotely wiping a device.',
        operationId: 'directory.mobiledevices.action',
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
      },
    },
  )
  .get('/admin/directory/v1/customer/:customerId/orgunits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryOrgunitsListParams,
    query: AdminModel.directoryOrgunitsListQuery,
    response: { 200: 'OrgUnits' },
    detail: {
      tags: ['orgunits'],
      description: 'Retrieves a list of all organizational units for an account.',
      operationId: 'directory.orgunits.list',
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
    },
  })
  .post('/admin/directory/v1/customer/:customerId/orgunits', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryOrgunitsInsertParams,
    query: AdminModel.directoryOrgunitsInsertQuery,
    body: 'OrgUnit',
    response: { 200: 'OrgUnit' },
    detail: {
      tags: ['orgunits'],
      description: 'Adds an organizational unit.',
      operationId: 'directory.orgunits.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
        },
      ],
    },
  })
  .get(
    '/admin/directory/v1/customer/:customerId/orgunits/:orgUnitPath',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryOrgunitsGetParams,
      query: AdminModel.directoryOrgunitsGetQuery,
      response: { 200: 'OrgUnit' },
      detail: {
        tags: ['orgunits'],
        description: 'Retrieves an organizational unit.',
        operationId: 'directory.orgunits.get',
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
      },
    },
  )
  .put(
    '/admin/directory/v1/customer/:customerId/orgunits/:orgUnitPath',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryOrgunitsUpdateParams,
      query: AdminModel.directoryOrgunitsUpdateQuery,
      body: 'OrgUnit',
      response: { 200: 'OrgUnit' },
      detail: {
        tags: ['orgunits'],
        description: 'Updates an organizational unit.',
        operationId: 'directory.orgunits.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
          },
        ],
      },
    },
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/orgunits/:orgUnitPath',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryOrgunitsDeleteParams,
      query: AdminModel.directoryOrgunitsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['orgunits'],
        description: 'Removes an organizational unit.',
        operationId: 'directory.orgunits.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
          },
        ],
      },
    },
  )
  .patch(
    '/admin/directory/v1/customer/:customerId/orgunits/:orgUnitPath',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryOrgunitsPatchParams,
      query: AdminModel.directoryOrgunitsPatchQuery,
      body: 'OrgUnit',
      response: { 200: 'OrgUnit' },
      detail: {
        tags: ['orgunits'],
        description:
          'Updates an organizational unit. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch)',
        operationId: 'directory.orgunits.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.orgunit'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/customer/:customerId/schemas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directorySchemasListParams,
    query: AdminModel.directorySchemasListQuery,
    response: { 200: 'Schemas' },
    detail: {
      tags: ['schemas'],
      description: 'Retrieves all schemas for a customer.',
      operationId: 'directory.schemas.list',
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
    },
  })
  .post('/admin/directory/v1/customer/:customerId/schemas', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directorySchemasInsertParams,
    query: AdminModel.directorySchemasInsertQuery,
    body: 'Schema',
    response: { 200: 'Schema' },
    detail: {
      tags: ['schemas'],
      description: 'Creates a schema.',
      operationId: 'directory.schemas.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.userschema'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.userschema'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/customer/:customerId/schemas/:schemaKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directorySchemasGetParams,
    query: AdminModel.directorySchemasGetQuery,
    response: { 200: 'Schema' },
    detail: {
      tags: ['schemas'],
      description: 'Retrieves a schema.',
      operationId: 'directory.schemas.get',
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
    },
  })
  .put(
    '/admin/directory/v1/customer/:customerId/schemas/:schemaKey',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directorySchemasUpdateParams,
      query: AdminModel.directorySchemasUpdateQuery,
      body: 'Schema',
      response: { 200: 'Schema' },
      detail: {
        tags: ['schemas'],
        description: 'Updates a schema.',
        operationId: 'directory.schemas.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.userschema'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.userschema'],
          },
        ],
      },
    },
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/schemas/:schemaKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directorySchemasDeleteParams,
      query: AdminModel.directorySchemasDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['schemas'],
        description: 'Deletes a schema.',
        operationId: 'directory.schemas.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.userschema'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.userschema'],
          },
        ],
      },
    },
  )
  .patch(
    '/admin/directory/v1/customer/:customerId/schemas/:schemaKey',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directorySchemasPatchParams,
      query: AdminModel.directorySchemasPatchQuery,
      body: 'Schema',
      response: { 200: 'Schema' },
      detail: {
        tags: ['schemas'],
        description: 'Patches a schema.',
        operationId: 'directory.schemas.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.userschema'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.userschema'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/customer/:customerId/domainaliases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryDomainAliasesListParams,
    query: AdminModel.directoryDomainAliasesListQuery,
    response: { 200: 'DomainAliases' },
    detail: {
      tags: ['domainAliases'],
      description: 'Lists the domain aliases of the customer.',
      operationId: 'directory.domainAliases.list',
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
    },
  })
  .post('/admin/directory/v1/customer/:customerId/domainaliases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryDomainAliasesInsertParams,
    query: AdminModel.directoryDomainAliasesInsertQuery,
    body: 'DomainAlias',
    response: { 200: 'DomainAlias' },
    detail: {
      tags: ['domainAliases'],
      description: 'Inserts a domain alias of the customer.',
      operationId: 'directory.domainAliases.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain'],
        },
      ],
    },
  })
  .get(
    '/admin/directory/v1/customer/:customerId/domainaliases/:domainAliasName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryDomainAliasesGetParams,
      query: AdminModel.directoryDomainAliasesGetQuery,
      response: { 200: 'DomainAlias' },
      detail: {
        tags: ['domainAliases'],
        description: 'Retrieves a domain alias of the customer.',
        operationId: 'directory.domainAliases.get',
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
      },
    },
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/domainaliases/:domainAliasName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryDomainAliasesDeleteParams,
      query: AdminModel.directoryDomainAliasesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['domainAliases'],
        description: 'Deletes a domain Alias of the customer.',
        operationId: 'directory.domainAliases.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/customer/:customerId/domains', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryDomainsListParams,
    query: AdminModel.directoryDomainsListQuery,
    response: { 200: 'Domains2' },
    detail: {
      tags: ['domains'],
      description: 'Lists the domains of the customer.',
      operationId: 'directory.domains.list',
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
    },
  })
  .post('/admin/directory/v1/customer/:customerId/domains', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryDomainsInsertParams,
    query: AdminModel.directoryDomainsInsertQuery,
    body: 'Domains',
    response: { 200: 'Domains' },
    detail: {
      tags: ['domains'],
      description: 'Inserts a domain of the customer.',
      operationId: 'directory.domains.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/customer/:customerId/domains/:domainName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryDomainsGetParams,
    query: AdminModel.directoryDomainsGetQuery,
    response: { 200: 'Domains' },
    detail: {
      tags: ['domains'],
      description: 'Retrieves a domain of the customer.',
      operationId: 'directory.domains.get',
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
    },
  })
  .delete(
    '/admin/directory/v1/customer/:customerId/domains/:domainName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryDomainsDeleteParams,
      query: AdminModel.directoryDomainsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['domains'],
        description: 'Deletes a domain of the customer.',
        operationId: 'directory.domains.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.domain'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.domain'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/customer/:customerId/resources/buildings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryResourcesBuildingsListParams,
    query: AdminModel.directoryResourcesBuildingsListQuery,
    response: { 200: 'Buildings' },
    detail: {
      tags: ['resources'],
      description: 'Retrieves a list of buildings for an account.',
      operationId: 'directory.resources.buildings.list',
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
    },
  })
  .post(
    '/admin/directory/v1/customer/:customerId/resources/buildings',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesBuildingsInsertParams,
      query: AdminModel.directoryResourcesBuildingsInsertQuery,
      body: 'Building',
      response: { 200: 'Building' },
      detail: {
        tags: ['resources'],
        description: 'Inserts a building.',
        operationId: 'directory.resources.buildings.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/resources/buildings/:buildingId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesBuildingsGetParams,
      query: AdminModel.directoryResourcesBuildingsGetQuery,
      response: { 200: 'Building' },
      detail: {
        tags: ['resources'],
        description: 'Retrieves a building.',
        operationId: 'directory.resources.buildings.get',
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
      },
    },
  )
  .put(
    '/admin/directory/v1/customer/:customerId/resources/buildings/:buildingId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesBuildingsUpdateParams,
      query: AdminModel.directoryResourcesBuildingsUpdateQuery,
      body: 'Building',
      response: { 200: 'Building' },
      detail: {
        tags: ['resources'],
        description: 'Updates a building.',
        operationId: 'directory.resources.buildings.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/resources/buildings/:buildingId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesBuildingsDeleteParams,
      query: AdminModel.directoryResourcesBuildingsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['resources'],
        description: 'Deletes a building.',
        operationId: 'directory.resources.buildings.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .patch(
    '/admin/directory/v1/customer/:customerId/resources/buildings/:buildingId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesBuildingsPatchParams,
      query: AdminModel.directoryResourcesBuildingsPatchQuery,
      body: 'Building',
      response: { 200: 'Building' },
      detail: {
        tags: ['resources'],
        description: 'Patches a building.',
        operationId: 'directory.resources.buildings.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/customer/:customerId/resources/calendars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryResourcesCalendarsListParams,
    query: AdminModel.directoryResourcesCalendarsListQuery,
    response: { 200: 'CalendarResources' },
    detail: {
      tags: ['resources'],
      description: 'Retrieves a list of calendar resources for an account.',
      operationId: 'directory.resources.calendars.list',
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
    },
  })
  .post(
    '/admin/directory/v1/customer/:customerId/resources/calendars',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesCalendarsInsertParams,
      query: AdminModel.directoryResourcesCalendarsInsertQuery,
      body: 'CalendarResource',
      response: { 200: 'CalendarResource' },
      detail: {
        tags: ['resources'],
        description: 'Inserts a calendar resource.',
        operationId: 'directory.resources.calendars.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/resources/calendars/:calendarResourceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesCalendarsGetParams,
      query: AdminModel.directoryResourcesCalendarsGetQuery,
      response: { 200: 'CalendarResource' },
      detail: {
        tags: ['resources'],
        description: 'Retrieves a calendar resource.',
        operationId: 'directory.resources.calendars.get',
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
      },
    },
  )
  .put(
    '/admin/directory/v1/customer/:customerId/resources/calendars/:calendarResourceId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesCalendarsUpdateParams,
      query: AdminModel.directoryResourcesCalendarsUpdateQuery,
      body: 'CalendarResource',
      response: { 200: 'CalendarResource' },
      detail: {
        tags: ['resources'],
        description:
          'Updates a calendar resource. This method supports patch semantics, meaning you only need to include the fields you wish to update. Fields that are not present in the request will be preserved.',
        operationId: 'directory.resources.calendars.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/resources/calendars/:calendarResourceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesCalendarsDeleteParams,
      query: AdminModel.directoryResourcesCalendarsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['resources'],
        description: 'Deletes a calendar resource.',
        operationId: 'directory.resources.calendars.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .patch(
    '/admin/directory/v1/customer/:customerId/resources/calendars/:calendarResourceId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesCalendarsPatchParams,
      query: AdminModel.directoryResourcesCalendarsPatchQuery,
      body: 'CalendarResource',
      response: { 200: 'CalendarResource' },
      detail: {
        tags: ['resources'],
        description: 'Patches a calendar resource.',
        operationId: 'directory.resources.calendars.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/customer/:customerId/resources/features', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryResourcesFeaturesListParams,
    query: AdminModel.directoryResourcesFeaturesListQuery,
    response: { 200: 'Features' },
    detail: {
      tags: ['resources'],
      description: 'Retrieves a list of features for an account.',
      operationId: 'directory.resources.features.list',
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
    },
  })
  .post(
    '/admin/directory/v1/customer/:customerId/resources/features',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesFeaturesInsertParams,
      query: AdminModel.directoryResourcesFeaturesInsertQuery,
      body: 'Feature',
      response: { 200: 'Feature' },
      detail: {
        tags: ['resources'],
        description: 'Inserts a feature.',
        operationId: 'directory.resources.features.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/resources/features/:featureKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesFeaturesGetParams,
      query: AdminModel.directoryResourcesFeaturesGetQuery,
      response: { 200: 'Feature' },
      detail: {
        tags: ['resources'],
        description: 'Retrieves a feature.',
        operationId: 'directory.resources.features.get',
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
      },
    },
  )
  .put(
    '/admin/directory/v1/customer/:customerId/resources/features/:featureKey',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesFeaturesUpdateParams,
      query: AdminModel.directoryResourcesFeaturesUpdateQuery,
      body: 'Feature',
      response: { 200: 'Feature' },
      detail: {
        tags: ['resources'],
        description: 'Updates a feature.',
        operationId: 'directory.resources.features.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/resources/features/:featureKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesFeaturesDeleteParams,
      query: AdminModel.directoryResourcesFeaturesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['resources'],
        description: 'Deletes a feature.',
        operationId: 'directory.resources.features.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .patch(
    '/admin/directory/v1/customer/:customerId/resources/features/:featureKey',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesFeaturesPatchParams,
      query: AdminModel.directoryResourcesFeaturesPatchQuery,
      body: 'Feature',
      response: { 200: 'Feature' },
      detail: {
        tags: ['resources'],
        description: 'Patches a feature.',
        operationId: 'directory.resources.features.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .post(
    '/admin/directory/v1/customer/:customerId/resources/features/:featureKey/rename',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryResourcesFeaturesRenameParams,
      query: AdminModel.directoryResourcesFeaturesRenameQuery,
      body: 'FeatureRename',
      response: { 200: t.Void() },
      detail: {
        tags: ['resources'],
        description: 'Renames a feature.',
        operationId: 'directory.resources.features.rename',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.resource.calendar'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/customer/:customerId/roleassignments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryRoleAssignmentsListParams,
    query: AdminModel.directoryRoleAssignmentsListQuery,
    response: { 200: 'RoleAssignments' },
    detail: {
      tags: ['roleAssignments'],
      description: 'Retrieves a paginated list of all roleAssignments.',
      operationId: 'directory.roleAssignments.list',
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
    },
  })
  .post(
    '/admin/directory/v1/customer/:customerId/roleassignments',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryRoleAssignmentsInsertParams,
      query: AdminModel.directoryRoleAssignmentsInsertQuery,
      body: 'RoleAssignment',
      response: { 200: 'RoleAssignment' },
      detail: {
        tags: ['roleAssignments'],
        description: 'Creates a role assignment.',
        operationId: 'directory.roleAssignments.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          },
        ],
      },
    },
  )
  .get(
    '/admin/directory/v1/customer/:customerId/roleassignments/:roleAssignmentId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryRoleAssignmentsGetParams,
      query: AdminModel.directoryRoleAssignmentsGetQuery,
      response: { 200: 'RoleAssignment' },
      detail: {
        tags: ['roleAssignments'],
        description: 'Retrieves a role assignment.',
        operationId: 'directory.roleAssignments.get',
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
      },
    },
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/roleassignments/:roleAssignmentId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryRoleAssignmentsDeleteParams,
      query: AdminModel.directoryRoleAssignmentsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['roleAssignments'],
        description: 'Deletes a role assignment.',
        operationId: 'directory.roleAssignments.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/customer/:customerId/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryRolesListParams,
    query: AdminModel.directoryRolesListQuery,
    response: { 200: 'Roles' },
    detail: {
      tags: ['roles'],
      description: 'Retrieves a paginated list of all the roles in a domain.',
      operationId: 'directory.roles.list',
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
    },
  })
  .post('/admin/directory/v1/customer/:customerId/roles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryRolesInsertParams,
    query: AdminModel.directoryRolesInsertQuery,
    body: 'Role',
    response: { 200: 'Role' },
    detail: {
      tags: ['roles'],
      description: 'Creates a role.',
      operationId: 'directory.roles.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/customer/:customerId/roles/ALL/privileges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryPrivilegesListParams,
    query: AdminModel.directoryPrivilegesListQuery,
    response: { 200: 'Privileges' },
    detail: {
      tags: ['privileges'],
      description: 'Retrieves a paginated list of all privileges for a customer.',
      operationId: 'directory.privileges.list',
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
    },
  })
  .get('/admin/directory/v1/customer/:customerId/roles/:roleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryRolesGetParams,
    query: AdminModel.directoryRolesGetQuery,
    response: { 200: 'Role' },
    detail: {
      tags: ['roles'],
      description: 'Retrieves a role.',
      operationId: 'directory.roles.get',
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
    },
  })
  .put('/admin/directory/v1/customer/:customerId/roles/:roleId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryRolesUpdateParams,
    query: AdminModel.directoryRolesUpdateQuery,
    body: 'Role',
    response: { 200: 'Role' },
    detail: {
      tags: ['roles'],
      description: 'Updates a role.',
      operationId: 'directory.roles.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
      ],
    },
  })
  .delete('/admin/directory/v1/customer/:customerId/roles/:roleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryRolesDeleteParams,
    query: AdminModel.directoryRolesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['roles'],
      description: 'Deletes a role.',
      operationId: 'directory.roles.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
        },
      ],
    },
  })
  .patch(
    '/admin/directory/v1/customer/:customerId/roles/:roleId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryRolesPatchParams,
      query: AdminModel.directoryRolesPatchQuery,
      body: 'Role',
      response: { 200: 'Role' },
      detail: {
        tags: ['roles'],
        description: 'Patches a role.',
        operationId: 'directory.roles.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.rolemanagement'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/customers/:customerKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryCustomersGetParams,
    query: AdminModel.directoryCustomersGetQuery,
    response: { 200: 'Customer' },
    detail: {
      tags: ['customers'],
      description: 'Retrieves a customer.',
      operationId: 'directory.customers.get',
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
    },
  })
  .put('/admin/directory/v1/customers/:customerKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryCustomersUpdateParams,
    query: AdminModel.directoryCustomersUpdateQuery,
    body: 'Customer',
    response: { 200: 'Customer' },
    detail: {
      tags: ['customers'],
      description: 'Updates a customer.',
      operationId: 'directory.customers.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.customer'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.customer'],
        },
      ],
    },
  })
  .patch('/admin/directory/v1/customers/:customerKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryCustomersPatchParams,
    query: AdminModel.directoryCustomersPatchQuery,
    body: 'Customer',
    response: { 200: 'Customer' },
    detail: {
      tags: ['customers'],
      description: 'Patches a customer.',
      operationId: 'directory.customers.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.customer'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.customer'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.directoryGroupsListQuery,
    response: { 200: 'Groups' },
    detail: {
      tags: ['groups'],
      description: 'Retrieves all groups of a domain or of a user given a userKey (paginated).',
      operationId: 'directory.groups.list',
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
    },
  })
  .post('/admin/directory/v1/groups', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.directoryGroupsInsertQuery,
    body: 'Group',
    response: { 200: 'Group' },
    detail: {
      tags: ['groups'],
      description: 'Creates a group.',
      operationId: 'directory.groups.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/groups/:groupKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryGroupsGetParams,
    query: AdminModel.directoryGroupsGetQuery,
    response: { 200: 'Group' },
    detail: {
      tags: ['groups'],
      description: "Retrieves a group's properties.",
      operationId: 'directory.groups.get',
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
    },
  })
  .put('/admin/directory/v1/groups/:groupKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryGroupsUpdateParams,
    query: AdminModel.directoryGroupsUpdateQuery,
    body: 'Group',
    response: { 200: 'Group' },
    detail: {
      tags: ['groups'],
      description: "Updates a group's properties.",
      operationId: 'directory.groups.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
      ],
    },
  })
  .delete('/admin/directory/v1/groups/:groupKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryGroupsDeleteParams,
    query: AdminModel.directoryGroupsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['groups'],
      description: 'Deletes a group.',
      operationId: 'directory.groups.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
      ],
    },
  })
  .patch('/admin/directory/v1/groups/:groupKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryGroupsPatchParams,
    query: AdminModel.directoryGroupsPatchQuery,
    body: 'Group',
    response: { 200: 'Group' },
    detail: {
      tags: ['groups'],
      description:
        "Updates a group's properties. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).",
      operationId: 'directory.groups.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/groups/:groupKey/aliases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryGroupsAliasesListParams,
    query: AdminModel.directoryGroupsAliasesListQuery,
    response: { 200: 'Aliases' },
    detail: {
      tags: ['groups'],
      description: 'Lists all aliases for a group.',
      operationId: 'directory.groups.aliases.list',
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
    },
  })
  .post('/admin/directory/v1/groups/:groupKey/aliases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryGroupsAliasesInsertParams,
    query: AdminModel.directoryGroupsAliasesInsertQuery,
    body: 'Alias',
    response: { 200: 'Alias' },
    detail: {
      tags: ['groups'],
      description: 'Adds an alias for the group.',
      operationId: 'directory.groups.aliases.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
      ],
    },
  })
  .delete('/admin/directory/v1/groups/:groupKey/aliases/:alias', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryGroupsAliasesDeleteParams,
    query: AdminModel.directoryGroupsAliasesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['groups'],
      description: 'Removes an alias.',
      operationId: 'directory.groups.aliases.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/groups/:groupKey/hasMember/:memberKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryMembersHasMemberParams,
    query: AdminModel.directoryMembersHasMemberQuery,
    response: { 200: 'MembersHasMember' },
    detail: {
      tags: ['members'],
      description:
        "Checks whether the given user is a member of the group. Membership can be direct or nested, but if nested, the `memberKey` and `groupKey` must be entities in the same domain or an `Invalid input` error is returned. To check for nested memberships that include entities outside of the group's domain, use the [`checkTransitiveMembership()`](https://cloud.google.com/identity/docs/reference/rest/v1/groups.memberships/checkTransitiveMembership) method in the Cloud Identity Groups API.",
      operationId: 'directory.members.hasMember',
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
    },
  })
  .get('/admin/directory/v1/groups/:groupKey/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryMembersListParams,
    query: AdminModel.directoryMembersListQuery,
    response: { 200: 'Members' },
    detail: {
      tags: ['members'],
      description:
        'Retrieves a paginated list of all members in a group. This method times out after 60 minutes. For more information, see [Troubleshoot error codes](https://developers.google.com/admin-sdk/directory/v1/guides/troubleshoot-error-codes).',
      operationId: 'directory.members.list',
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
    },
  })
  .post('/admin/directory/v1/groups/:groupKey/members', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryMembersInsertParams,
    query: AdminModel.directoryMembersInsertQuery,
    body: 'Member',
    response: { 200: 'Member' },
    detail: {
      tags: ['members'],
      description: 'Adds a user to the specified group.',
      operationId: 'directory.members.insert',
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
    },
  })
  .get('/admin/directory/v1/groups/:groupKey/members/:memberKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryMembersGetParams,
    query: AdminModel.directoryMembersGetQuery,
    response: { 200: 'Member' },
    detail: {
      tags: ['members'],
      description: "Retrieves a group member's properties.",
      operationId: 'directory.members.get',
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
    },
  })
  .put('/admin/directory/v1/groups/:groupKey/members/:memberKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryMembersUpdateParams,
    query: AdminModel.directoryMembersUpdateQuery,
    body: 'Member',
    response: { 200: 'Member' },
    detail: {
      tags: ['members'],
      description: 'Updates the membership of a user in the specified group.',
      operationId: 'directory.members.update',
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
    },
  })
  .delete('/admin/directory/v1/groups/:groupKey/members/:memberKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryMembersDeleteParams,
    query: AdminModel.directoryMembersDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['members'],
      description: 'Removes a member from a group.',
      operationId: 'directory.members.delete',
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
    },
  })
  .patch(
    '/admin/directory/v1/groups/:groupKey/members/:memberKey',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryMembersPatchParams,
      query: AdminModel.directoryMembersPatchQuery,
      body: 'Member',
      response: { 200: 'Member' },
      detail: {
        tags: ['members'],
        description:
          'Updates the membership properties of a user in the specified group. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).',
        operationId: 'directory.members.patch',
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
      },
    },
  )
  .get('/admin/directory/v1/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.directoryUsersListQuery,
    response: { 200: 'Users' },
    detail: {
      tags: ['users'],
      description: 'Retrieves a paginated list of either deleted users or all users in a domain.',
      operationId: 'directory.users.list',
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
    },
  })
  .post('/admin/directory/v1/users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.directoryUsersInsertQuery,
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description:
        'Creates a user. Mutate calls immediately following user creation might sometimes fail as the user isn\'t fully created due to propagation delay in our backends. Check the error details for the "User creation is not complete" message to see if this is the case. Retrying the calls after some time can help in this case.',
      operationId: 'directory.users.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
    },
  })
  .post('/admin/directory/v1/users/watch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.directoryUsersWatchQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['users'],
      description: 'Watches for changes in users list.',
      operationId: 'directory.users.watch',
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
    },
  })
  .get('/admin/directory/v1/users/:userKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersGetParams,
    query: AdminModel.directoryUsersGetQuery,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: 'Retrieves a user.',
      operationId: 'directory.users.get',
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
    },
  })
  .put('/admin/directory/v1/users/:userKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersUpdateParams,
    query: AdminModel.directoryUsersUpdateQuery,
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description:
        "Updates a user. This method supports patch semantics, meaning that you only need to include the fields you wish to update. Fields that are not present in the request will be preserved, and fields set to `null` will be cleared. For repeating fields that contain arrays, individual items in the array can't be patched piecemeal; they must be supplied in the request body with the desired values for all items. See the [user accounts guide](https://developers.google.com/admin-sdk/directory/v1/guides/manage-users#update_user) for more information.",
      operationId: 'directory.users.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
    },
  })
  .delete('/admin/directory/v1/users/:userKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersDeleteParams,
    query: AdminModel.directoryUsersDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Deletes a user.',
      operationId: 'directory.users.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
    },
  })
  .patch('/admin/directory/v1/users/:userKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersPatchParams,
    query: AdminModel.directoryUsersPatchQuery,
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description:
        "Updates a user using patch semantics. The update method should be used instead, because it also supports patch semantics and has better performance. If you're mapping an external identity to a Google identity, use the [`update`](https://developers.google.com/admin-sdk/directory/v1/reference/users/update) method instead of the `patch` method. This method is unable to clear fields that contain repeated objects (`addresses`, `phones`, etc). Use the update method instead.",
      operationId: 'directory.users.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/users/:userKey/aliases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersAliasesListParams,
    query: AdminModel.directoryUsersAliasesListQuery,
    response: { 200: 'Aliases' },
    detail: {
      tags: ['users'],
      description: 'Lists all aliases for a user.',
      operationId: 'directory.users.aliases.list',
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
    },
  })
  .post('/admin/directory/v1/users/:userKey/aliases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersAliasesInsertParams,
    query: AdminModel.directoryUsersAliasesInsertQuery,
    body: 'Alias',
    response: { 200: 'Alias' },
    detail: {
      tags: ['users'],
      description: 'Adds an alias.',
      operationId: 'directory.users.aliases.insert',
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
    },
  })
  .post('/admin/directory/v1/users/:userKey/aliases/watch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersAliasesWatchParams,
    query: AdminModel.directoryUsersAliasesWatchQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['users'],
      description: 'Watches for changes in users list.',
      operationId: 'directory.users.aliases.watch',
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
    },
  })
  .delete('/admin/directory/v1/users/:userKey/aliases/:alias', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersAliasesDeleteParams,
    query: AdminModel.directoryUsersAliasesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Removes an alias.',
      operationId: 'directory.users.aliases.delete',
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
    },
  })
  .get('/admin/directory/v1/users/:userKey/asps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryAspsListParams,
    query: AdminModel.directoryAspsListQuery,
    response: { 200: 'Asps' },
    detail: {
      tags: ['asps'],
      description: 'Lists the ASPs issued by a user.',
      operationId: 'directory.asps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/users/:userKey/asps/:codeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryAspsGetParams,
    query: AdminModel.directoryAspsGetQuery,
    response: { 200: 'Asp' },
    detail: {
      tags: ['asps'],
      description: 'Gets information about an ASP issued by a user.',
      operationId: 'directory.asps.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
    },
  })
  .delete('/admin/directory/v1/users/:userKey/asps/:codeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryAspsDeleteParams,
    query: AdminModel.directoryAspsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['asps'],
      description: 'Deletes an ASP issued by a user.',
      operationId: 'directory.asps.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
    },
  })
  .post('/admin/directory/v1/users/:userKey/makeAdmin', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersMakeAdminParams,
    query: AdminModel.directoryUsersMakeAdminQuery,
    body: 'UserMakeAdmin',
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Makes a user a super administrator.',
      operationId: 'directory.users.makeAdmin',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/users/:userKey/photos/thumbnail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersPhotosGetParams,
    query: AdminModel.directoryUsersPhotosGetQuery,
    response: { 200: 'UserPhoto' },
    detail: {
      tags: ['users'],
      description: "Retrieves the user's photo.",
      operationId: 'directory.users.photos.get',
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
    },
  })
  .put('/admin/directory/v1/users/:userKey/photos/thumbnail', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersPhotosUpdateParams,
    query: AdminModel.directoryUsersPhotosUpdateQuery,
    body: 'UserPhoto',
    response: { 200: 'UserPhoto' },
    detail: {
      tags: ['users'],
      description: 'Adds a photo for the user.',
      operationId: 'directory.users.photos.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
    },
  })
  .delete('/admin/directory/v1/users/:userKey/photos/thumbnail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersPhotosDeleteParams,
    query: AdminModel.directoryUsersPhotosDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description: "Removes the user's photo.",
      operationId: 'directory.users.photos.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
    },
  })
  .patch('/admin/directory/v1/users/:userKey/photos/thumbnail', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersPhotosPatchParams,
    query: AdminModel.directoryUsersPhotosPatchQuery,
    body: 'UserPhoto',
    response: { 200: 'UserPhoto' },
    detail: {
      tags: ['users'],
      description:
        'Adds a photo for the user. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).',
      operationId: 'directory.users.photos.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
    },
  })
  .post('/admin/directory/v1/users/:userKey/signOut', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersSignOutParams,
    query: AdminModel.directoryUsersSignOutQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description:
        'Signs a user out of all web and device sessions and reset their sign-in cookies. User will have to sign in by authenticating again.',
      operationId: 'directory.users.signOut',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/users/:userKey/tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryTokensListParams,
    query: AdminModel.directoryTokensListQuery,
    response: { 200: 'Tokens' },
    detail: {
      tags: ['tokens'],
      description: 'Returns the set of tokens specified user has issued to 3rd party applications.',
      operationId: 'directory.tokens.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/users/:userKey/tokens/:clientId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryTokensGetParams,
    query: AdminModel.directoryTokensGetQuery,
    response: { 200: 'Token' },
    detail: {
      tags: ['tokens'],
      description: 'Gets information about an access token issued by a user.',
      operationId: 'directory.tokens.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
    },
  })
  .delete('/admin/directory/v1/users/:userKey/tokens/:clientId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryTokensDeleteParams,
    query: AdminModel.directoryTokensDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['tokens'],
      description: 'Deletes all access tokens issued by a user for an application.',
      operationId: 'directory.tokens.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
    },
  })
  .post(
    '/admin/directory/v1/users/:userKey/twoStepVerification/turnOff',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryTwoStepVerificationTurnOffParams,
      query: AdminModel.directoryTwoStepVerificationTurnOffQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['twoStepVerification'],
        description: 'Turns off 2-Step Verification for user.',
        operationId: 'directory.twoStepVerification.turnOff',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          },
        ],
      },
    },
  )
  .post('/admin/directory/v1/users/:userKey/undelete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryUsersUndeleteParams,
    query: AdminModel.directoryUsersUndeleteQuery,
    body: 'UserUndelete',
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Undeletes a deleted user.',
      operationId: 'directory.users.undelete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/users/:userKey/verificationCodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.directoryVerificationCodesListParams,
    query: AdminModel.directoryVerificationCodesListQuery,
    response: { 200: 'VerificationCodes' },
    detail: {
      tags: ['verificationCodes'],
      description:
        'Returns the current set of valid backup verification codes for the specified user.',
      operationId: 'directory.verificationCodes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
        },
      ],
    },
  })
  .post(
    '/admin/directory/v1/users/:userKey/verificationCodes/generate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryVerificationCodesGenerateParams,
      query: AdminModel.directoryVerificationCodesGenerateQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['verificationCodes'],
        description: 'Generates new backup verification codes for the user.',
        operationId: 'directory.verificationCodes.generate',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          },
        ],
      },
    },
  )
  .post(
    '/admin/directory/v1/users/:userKey/verificationCodes/invalidate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.directoryVerificationCodesInvalidateParams,
      query: AdminModel.directoryVerificationCodesInvalidateQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['verificationCodes'],
        description: 'Invalidates the current backup verification codes for the user.',
        operationId: 'directory.verificationCodes.invalidate',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.directory.user.security'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user.security'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCustomersChromePrintServersGetParams,
    query: AdminModel.adminCustomersChromePrintServersGetQuery,
    response: { 200: 'PrintServer' },
    detail: {
      tags: ['customers'],
      description: "Returns a print server's configuration.",
      operationId: 'admin.customers.chrome.printServers.get',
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
    },
  })
  .delete('/admin/directory/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCustomersChromePrintServersDeleteParams,
    query: AdminModel.adminCustomersChromePrintServersDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['customers'],
      description: 'Deletes a print server.',
      operationId: 'admin.customers.chrome.printServers.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
      ],
    },
  })
  .patch('/admin/directory/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCustomersChromePrintServersPatchParams,
    query: AdminModel.adminCustomersChromePrintServersPatchQuery,
    body: 'PrintServer',
    response: { 200: 'PrintServer' },
    detail: {
      tags: ['customers'],
      description: "Updates a print server's configuration.",
      operationId: 'admin.customers.chrome.printServers.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
      ],
    },
  })
  .get('/admin/directory/v1/:parent/chrome/printServers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCustomersChromePrintServersListParams,
    query: AdminModel.adminCustomersChromePrintServersListQuery,
    response: { 200: 'ListPrintServersResponse' },
    detail: {
      tags: ['customers'],
      description: 'Lists print server configurations.',
      operationId: 'admin.customers.chrome.printServers.list',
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
    },
  })
  .post('/admin/directory/v1/:parent/chrome/printServers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCustomersChromePrintServersCreateParams,
    query: AdminModel.adminCustomersChromePrintServersCreateQuery,
    body: 'PrintServer',
    response: { 200: 'PrintServer' },
    detail: {
      tags: ['customers'],
      description: 'Creates a print server.',
      operationId: 'admin.customers.chrome.printServers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
      ],
    },
  })
  .post(
    '/admin/directory/v1/:parent/chrome/printServers:batchCreatePrintServers',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.adminCustomersChromePrintServersBatchCreatePrintServersParams,
      query: AdminModel.adminCustomersChromePrintServersBatchCreatePrintServersQuery,
      body: 'BatchCreatePrintServersRequest',
      response: { 200: 'BatchCreatePrintServersResponse' },
      detail: {
        tags: ['customers'],
        description: 'Creates multiple print servers.',
        operationId: 'admin.customers.chrome.printServers.batchCreatePrintServers',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          },
        ],
      },
    },
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printServers:batchDeletePrintServers',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.adminCustomersChromePrintServersBatchDeletePrintServersParams,
      query: AdminModel.adminCustomersChromePrintServersBatchDeletePrintServersQuery,
      body: 'BatchDeletePrintServersRequest',
      response: { 200: 'BatchDeletePrintServersResponse' },
      detail: {
        tags: ['customers'],
        description: 'Deletes multiple print servers.',
        operationId: 'admin.customers.chrome.printServers.batchDeletePrintServers',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/:parent/chrome/printers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCustomersChromePrintersListParams,
    query: AdminModel.adminCustomersChromePrintersListQuery,
    response: { 200: 'ListPrintersResponse' },
    detail: {
      tags: ['customers'],
      description: 'List printers configs.',
      operationId: 'admin.customers.chrome.printers.list',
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
    },
  })
  .post('/admin/directory/v1/:parent/chrome/printers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCustomersChromePrintersCreateParams,
    query: AdminModel.adminCustomersChromePrintersCreateQuery,
    body: 'Printer',
    response: { 200: 'Printer' },
    detail: {
      tags: ['customers'],
      description: 'Creates a printer under given Organization Unit.',
      operationId: 'admin.customers.chrome.printers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
        },
      ],
    },
  })
  .post(
    '/admin/directory/v1/:parent/chrome/printers:batchCreatePrinters',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.adminCustomersChromePrintersBatchCreatePrintersParams,
      query: AdminModel.adminCustomersChromePrintersBatchCreatePrintersQuery,
      body: 'BatchCreatePrintersRequest',
      response: { 200: 'BatchCreatePrintersResponse' },
      detail: {
        tags: ['customers'],
        description: 'Creates printers under given Organization Unit.',
        operationId: 'admin.customers.chrome.printers.batchCreatePrinters',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          },
        ],
      },
    },
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printers:batchDeletePrinters',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.adminCustomersChromePrintersBatchDeletePrintersParams,
      query: AdminModel.adminCustomersChromePrintersBatchDeletePrintersQuery,
      body: 'BatchDeletePrintersRequest',
      response: { 200: 'BatchDeletePrintersResponse' },
      detail: {
        tags: ['customers'],
        description: 'Deletes printers in batch.',
        operationId: 'admin.customers.chrome.printers.batchDeletePrinters',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/admin.chrome.printers'],
            Oauth2c: ['https://www.googleapis.com/auth/admin.chrome.printers'],
          },
        ],
      },
    },
  )
  .get('/admin/directory/v1/:parent/chrome/printers:listPrinterModels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCustomersChromePrintersListPrinterModelsParams,
    query: AdminModel.adminCustomersChromePrintersListPrinterModelsQuery,
    response: { 200: 'ListPrinterModelsResponse' },
    detail: {
      tags: ['customers'],
      description: 'Lists the supported printer models.',
      operationId: 'admin.customers.chrome.printers.listPrinterModels',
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
    },
  })
  .post('/admin/directory_v1/channels/stop', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.adminChannelsStopQuery,
    body: 'Channel',
    response: { 200: t.Void() },
    detail: {
      tags: ['channels'],
      description: 'Stops watching resources through this channel.',
      operationId: 'admin.channels.stop',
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
    },
  })
