import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AliasSchema,
  AliasesSchema,
  AspSchema,
  AspsSchema,
  AuxiliaryMessageSchema,
  BatchChangeChromeOsDeviceStatusResponseSchema,
  BatchCreatePrintServersResponseSchema,
  BatchCreatePrintersResponseSchema,
  BatchDeletePrintServersResponseSchema,
  BatchDeletePrintersResponseSchema,
  BuildingAddressSchema,
  BuildingCoordinatesSchema,
  BuildingSchema,
  BuildingsSchema,
  CalendarResourceSchema,
  CalendarResourcesSchema,
  ChannelSchema,
  ChromeOsDeviceSchema,
  ChromeOsDevicesSchema,
  CreatePrintServerRequestSchema,
  CreatePrinterRequestSchema,
  CustomerPostalAddressSchema,
  CustomerSchema,
  DirectoryChromeosdevicesCommandSchema,
  DirectoryChromeosdevicesIssueCommandResponseSchema,
  DomainAliasSchema,
  DomainAliasesSchema,
  Domains2Schema,
  DomainsSchema,
  EmptySchema,
  FeatureSchema,
  FeaturesSchema,
  GroupSchema,
  GroupsSchema,
  ListPrintServersResponseSchema,
  ListPrinterModelsResponseSchema,
  ListPrintersResponseSchema,
  MemberSchema,
  MembersHasMemberSchema,
  MembersSchema,
  MobileDeviceSchema,
  MobileDevicesSchema,
  OrgUnitSchema,
  OrgUnitsSchema,
  OsUpdateStatusSchema,
  PrintServerSchema,
  PrinterSchema,
  PrivilegesSchema,
  RoleAssignmentSchema,
  RoleAssignmentsSchema,
  RoleSchema,
  RolesSchema,
  SchemaSchema,
  SchemasSchema,
  TokenSchema,
  TokensSchema,
  UserCustomPropertiesSchema,
  UserNameSchema,
  UserPhotoSchema,
  UserSchema,
  UsersSchema,
  VerificationCodesSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeos: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        'includeChildOrgunits?': 'boolean',
        'maxResults?': 'number.integer >= 1',
        'orderBy?':
          "'annotatedLocation' | 'annotatedUser' | 'lastSync' | 'notes' | 'serialNumber' | 'status'",
        'orgUnitPath?': 'string',
        'pageToken?': 'string',
        'projection?': "'BASIC' | 'FULL'",
        'query?': 'string',
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(ChromeOsDevicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOu: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        orgUnitPath: 'string',
        'deviceIds?': type('string[]').describe('Chrome OS devices to be moved to OU'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        deviceId: 'string',
        'projection?': "'BASIC' | 'FULL'",
      }),
    )
    .output(ChromeOsDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        deviceId: 'string',
        'projection?': "'BASIC' | 'FULL'",
        'activeTimeRanges?': type(
          type({
            'activeTime?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('Duration of usage in milliseconds.'),
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of usage'),
          }),
        )
          .array()
          .describe('A list of active time ranges (Read-only).'),
        'annotatedAssetId?': type('string').describe(
          'The asset identifier as noted by an administrator or specified during enrollment.',
        ),
        'annotatedLocation?': type('string').describe(
          'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
        ),
        'annotatedUser?': type('string').describe(
          'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
        ),
        'autoUpdateExpiration?': type('string').describe(
          '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
        ),
        'bootMode?': type('string').describe(
          "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
        ),
        'cpuInfo?': type(
          type({
            'architecture?': type('string').describe('The CPU architecture.'),
            'logicalCpus?': type(
              type({
                'cStates?': type(
                  type({
                    'displayName?': type('string').describe('Name of the state.'),
                    'sessionDuration?': type('string').describe(
                      'Time spent in the state since the last reboot.',
                    ),
                  }).describe(
                    'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                  ),
                )
                  .array()
                  .describe(
                    'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                  ),
                'currentScalingFrequencyKhz?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Current frequency the CPU is running at.'),
                'idleDuration?': type('string').describe('Idle time since last boot.'),
                'maxScalingFrequencyKhz?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Maximum frequency the CPU is allowed to run at, by policy.'),
              }).describe('Status of a single logical CPU.'),
            )
              .array()
              .describe('Information for the Logical CPUs'),
            'maxClockSpeedKhz?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The max CPU clock speed in kHz.'),
            'model?': type('string').describe('The CPU model name.'),
          }).describe('CPU specs for a CPU.'),
        )
          .array()
          .describe('Information regarding CPU specs in the device.'),
        'cpuStatusReports?': type(
          type({
            'cpuTemperatureInfo?': type(
              type({
                'label?': type('string').describe('CPU label'),
                'temperature?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Temperature in Celsius degrees.'),
              }),
            )
              .array()
              .describe('A list of CPU temperature samples.'),
            'cpuUtilizationPercentageInfo?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).array(),
            'reportTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date and time the report was received.'),
          }),
        )
          .array()
          .describe('Reports of CPU utilization and temperature (Read-only)'),
        'deprovisionReason?': type(
          "'DEPROVISION_REASON_UNSPECIFIED' | 'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_UPGRADE' | 'DEPROVISION_REASON_DOMAIN_MOVE' | 'DEPROVISION_REASON_SERVICE_EXPIRATION' | 'DEPROVISION_REASON_OTHER' | 'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_RETIRING_DEVICE' | 'DEPROVISION_REASON_UPGRADE_TRANSFER' | 'DEPROVISION_REASON_NOT_REQUIRED' | 'DEPROVISION_REASON_REPAIR_CENTER'",
        ).describe('(Read-only) Deprovision reason.'),
        'deviceFiles?': type(
          type({
            'createTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date and time the file was created'),
            'downloadUrl?': type('string').describe('File download URL'),
            'name?': type('string').describe('File name'),
            'type?': type('string').describe('File type'),
          }),
        )
          .array()
          .describe('A list of device files to download (Read-only)'),
        'deviceLicenseType?': type(
          "'deviceLicenseTypeUnspecified' | 'enterprise' | 'enterpriseUpgrade' | 'educationUpgrade' | 'education' | 'kioskUpgrade'",
        ).describe('Output only. Device license type.'),
        'diskVolumeReports?': type(
          type({
            'volumeInfo?': type(
              type({
                'storageFree?': type('string').describe('Free disk space [in bytes]'),
                'storageTotal?': type('string').describe('Total disk space [in bytes]'),
                'volumeId?': type('string').describe('Volume id'),
              }),
            )
              .array()
              .describe('Disk volumes'),
          }),
        )
          .array()
          .describe('Reports of disk space and other info about mounted/connected volumes.'),
        'dockMacAddress?': type('string').describe(
          '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'ethernetMacAddress?': type('string').describe(
          "The device's MAC address on the ethernet network interface.",
        ),
        'ethernetMacAddress0?': type('string').describe(
          '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
        ),
        'firmwareVersion?': type('string').describe("The Chrome device's firmware version."),
        'firstEnrollmentTime?': type('string').describe(
          'Date and time for the first time the device was enrolled.',
        ),
        'kind?': type('string').describe(
          'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
        ),
        'lastDeprovisionTimestamp?': type('string').describe(
          '(Read-only) Date and time for the last deprovision of the device.',
        ),
        'lastEnrollmentTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date and time the device was last enrolled (Read-only)'),
        'lastKnownNetwork?': type(
          type({
            'ipAddress?': type('string').describe('The IP address.'),
            'wanIpAddress?': type('string').describe('The WAN IP address.'),
          }).describe('Information for an ip address.'),
        )
          .array()
          .describe('Contains last known network (Read-only)'),
        'lastSync?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
        ),
        'macAddress?': type('string').describe(
          "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
        ),
        'manufactureDate?': type('string').describe(
          '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
        ),
        'meid?': type('string').describe(
          "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
        ),
        'model?': type('string').describe(
          "The device's model information. If the device does not have this information, this property is not included in the response.",
        ),
        'notes?': type('string').describe(
          "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
        ),
        'orderNumber?': type('string').describe(
          "The device's order number. Only devices directly purchased from Google have an order number.",
        ),
        'orgUnitId?': type('string').describe(
          'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
        ),
        'orgUnitPath?': type('string').describe(
          "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
        ),
        'osUpdateStatus?': OsUpdateStatusSchema.describe(
          'The status of the OS updates for the device.',
        ),
        'osVersion?': type('string').describe("The Chrome device's operating system version."),
        'platformVersion?': type('string').describe("The Chrome device's platform version."),
        'recentUsers?': type(
          type({
            'email?': type('string').describe(
              "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
            ),
            'type?': type('string').describe('The type of the user.'),
          }).describe('A list of recent device users, in descending order, by last login time.'),
        )
          .array()
          .describe('A list of recent device users, in descending order, by last login time.'),
        'screenshotFiles?': type(
          type({
            'createTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date and time the file was created'),
            'downloadUrl?': type('string').describe('File download URL'),
            'name?': type('string').describe('File name'),
            'type?': type('string').describe('File type'),
          }),
        )
          .array()
          .describe(
            'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
          ),
        'serialNumber?': type('string').describe(
          "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
        ),
        'status?': type('string').describe('The status of the device.'),
        'supportEndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Final date the device will be supported (Read-only)'),
        'systemRamFreeReports?': type(
          type({
            'reportTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date and time the report was received.'),
            'systemRamFreeInfo?': 'string[]',
          }),
        )
          .array()
          .describe('Reports of amounts of available RAM memory (Read-only)'),
        'systemRamTotal?': type('string').describe(
          'Total RAM on the device [in bytes] (Read-only)',
        ),
        'tpmVersionInfo?': type({
          'family?': type('string').describe(
            'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
          ),
          'firmwareVersion?': type('string').describe('TPM firmware version.'),
          'manufacturer?': type('string').describe('TPM manufacturer code.'),
          'specLevel?': type('string').describe(
            'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
          ),
          'tpmModel?': type('string').describe('TPM model number.'),
          'vendorSpecific?': type('string').describe(
            'Vendor-specific information such as Vendor ID.',
          ),
        }).describe('Trusted Platform Module (TPM) (Read-only)'),
        'willAutoRenew?': type('boolean').describe(
          'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
        ),
      }),
    )
    .output(ChromeOsDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        deviceId: 'string',
        'projection?': "'BASIC' | 'FULL'",
        'activeTimeRanges?': type(
          type({
            'activeTime?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('Duration of usage in milliseconds.'),
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of usage'),
          }),
        )
          .array()
          .describe('A list of active time ranges (Read-only).'),
        'annotatedAssetId?': type('string').describe(
          'The asset identifier as noted by an administrator or specified during enrollment.',
        ),
        'annotatedLocation?': type('string').describe(
          'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
        ),
        'annotatedUser?': type('string').describe(
          'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
        ),
        'autoUpdateExpiration?': type('string').describe(
          '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
        ),
        'bootMode?': type('string').describe(
          "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
        ),
        'cpuInfo?': type(
          type({
            'architecture?': type('string').describe('The CPU architecture.'),
            'logicalCpus?': type(
              type({
                'cStates?': type(
                  type({
                    'displayName?': type('string').describe('Name of the state.'),
                    'sessionDuration?': type('string').describe(
                      'Time spent in the state since the last reboot.',
                    ),
                  }).describe(
                    'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                  ),
                )
                  .array()
                  .describe(
                    'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                  ),
                'currentScalingFrequencyKhz?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Current frequency the CPU is running at.'),
                'idleDuration?': type('string').describe('Idle time since last boot.'),
                'maxScalingFrequencyKhz?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Maximum frequency the CPU is allowed to run at, by policy.'),
              }).describe('Status of a single logical CPU.'),
            )
              .array()
              .describe('Information for the Logical CPUs'),
            'maxClockSpeedKhz?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The max CPU clock speed in kHz.'),
            'model?': type('string').describe('The CPU model name.'),
          }).describe('CPU specs for a CPU.'),
        )
          .array()
          .describe('Information regarding CPU specs in the device.'),
        'cpuStatusReports?': type(
          type({
            'cpuTemperatureInfo?': type(
              type({
                'label?': type('string').describe('CPU label'),
                'temperature?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Temperature in Celsius degrees.'),
              }),
            )
              .array()
              .describe('A list of CPU temperature samples.'),
            'cpuUtilizationPercentageInfo?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).array(),
            'reportTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date and time the report was received.'),
          }),
        )
          .array()
          .describe('Reports of CPU utilization and temperature (Read-only)'),
        'deprovisionReason?': type(
          "'DEPROVISION_REASON_UNSPECIFIED' | 'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_UPGRADE' | 'DEPROVISION_REASON_DOMAIN_MOVE' | 'DEPROVISION_REASON_SERVICE_EXPIRATION' | 'DEPROVISION_REASON_OTHER' | 'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_RETIRING_DEVICE' | 'DEPROVISION_REASON_UPGRADE_TRANSFER' | 'DEPROVISION_REASON_NOT_REQUIRED' | 'DEPROVISION_REASON_REPAIR_CENTER'",
        ).describe('(Read-only) Deprovision reason.'),
        'deviceFiles?': type(
          type({
            'createTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date and time the file was created'),
            'downloadUrl?': type('string').describe('File download URL'),
            'name?': type('string').describe('File name'),
            'type?': type('string').describe('File type'),
          }),
        )
          .array()
          .describe('A list of device files to download (Read-only)'),
        'deviceLicenseType?': type(
          "'deviceLicenseTypeUnspecified' | 'enterprise' | 'enterpriseUpgrade' | 'educationUpgrade' | 'education' | 'kioskUpgrade'",
        ).describe('Output only. Device license type.'),
        'diskVolumeReports?': type(
          type({
            'volumeInfo?': type(
              type({
                'storageFree?': type('string').describe('Free disk space [in bytes]'),
                'storageTotal?': type('string').describe('Total disk space [in bytes]'),
                'volumeId?': type('string').describe('Volume id'),
              }),
            )
              .array()
              .describe('Disk volumes'),
          }),
        )
          .array()
          .describe('Reports of disk space and other info about mounted/connected volumes.'),
        'dockMacAddress?': type('string').describe(
          '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'ethernetMacAddress?': type('string').describe(
          "The device's MAC address on the ethernet network interface.",
        ),
        'ethernetMacAddress0?': type('string').describe(
          '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
        ),
        'firmwareVersion?': type('string').describe("The Chrome device's firmware version."),
        'firstEnrollmentTime?': type('string').describe(
          'Date and time for the first time the device was enrolled.',
        ),
        'kind?': type('string').describe(
          'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
        ),
        'lastDeprovisionTimestamp?': type('string').describe(
          '(Read-only) Date and time for the last deprovision of the device.',
        ),
        'lastEnrollmentTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date and time the device was last enrolled (Read-only)'),
        'lastKnownNetwork?': type(
          type({
            'ipAddress?': type('string').describe('The IP address.'),
            'wanIpAddress?': type('string').describe('The WAN IP address.'),
          }).describe('Information for an ip address.'),
        )
          .array()
          .describe('Contains last known network (Read-only)'),
        'lastSync?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
        ),
        'macAddress?': type('string').describe(
          "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
        ),
        'manufactureDate?': type('string').describe(
          '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
        ),
        'meid?': type('string').describe(
          "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
        ),
        'model?': type('string').describe(
          "The device's model information. If the device does not have this information, this property is not included in the response.",
        ),
        'notes?': type('string').describe(
          "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
        ),
        'orderNumber?': type('string').describe(
          "The device's order number. Only devices directly purchased from Google have an order number.",
        ),
        'orgUnitId?': type('string').describe(
          'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
        ),
        'orgUnitPath?': type('string').describe(
          "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
        ),
        'osUpdateStatus?': OsUpdateStatusSchema.describe(
          'The status of the OS updates for the device.',
        ),
        'osVersion?': type('string').describe("The Chrome device's operating system version."),
        'platformVersion?': type('string').describe("The Chrome device's platform version."),
        'recentUsers?': type(
          type({
            'email?': type('string').describe(
              "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
            ),
            'type?': type('string').describe('The type of the user.'),
          }).describe('A list of recent device users, in descending order, by last login time.'),
        )
          .array()
          .describe('A list of recent device users, in descending order, by last login time.'),
        'screenshotFiles?': type(
          type({
            'createTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date and time the file was created'),
            'downloadUrl?': type('string').describe('File download URL'),
            'name?': type('string').describe('File name'),
            'type?': type('string').describe('File type'),
          }),
        )
          .array()
          .describe(
            'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
          ),
        'serialNumber?': type('string').describe(
          "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
        ),
        'status?': type('string').describe('The status of the device.'),
        'supportEndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Final date the device will be supported (Read-only)'),
        'systemRamFreeReports?': type(
          type({
            'reportTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date and time the report was received.'),
            'systemRamFreeInfo?': 'string[]',
          }),
        )
          .array()
          .describe('Reports of amounts of available RAM memory (Read-only)'),
        'systemRamTotal?': type('string').describe(
          'Total RAM on the device [in bytes] (Read-only)',
        ),
        'tpmVersionInfo?': type({
          'family?': type('string').describe(
            'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
          ),
          'firmwareVersion?': type('string').describe('TPM firmware version.'),
          'manufacturer?': type('string').describe('TPM manufacturer code.'),
          'specLevel?': type('string').describe(
            'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
          ),
          'tpmModel?': type('string').describe('TPM model number.'),
          'vendorSpecific?': type('string').describe(
            'Vendor-specific information such as Vendor ID.',
          ),
        }).describe('Trusted Platform Module (TPM) (Read-only)'),
        'willAutoRenew?': type('boolean').describe(
          'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
        ),
      }),
    )
    .output(ChromeOsDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        deviceId: 'string',
        commandId: 'string',
      }),
    )
    .output(DirectoryChromeosdevicesCommandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdIssueCommand: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        deviceId: 'string',
        'commandType?': type(
          "'COMMAND_TYPE_UNSPECIFIED' | 'REBOOT' | 'TAKE_A_SCREENSHOT' | 'SET_VOLUME' | 'WIPE_USERS' | 'REMOTE_POWERWASH' | 'DEVICE_START_CRD_SESSION' | 'CAPTURE_LOGS' | 'FETCH_SUPPORT_PACKET'",
        ).describe('The type of command.'),
        'payload?': type('string').describe(
          'The payload for the command, provide it only if command supports it. The following commands support adding payload: * `SET_VOLUME`: Payload is a stringified JSON object in the form: { "volume": 50 }. The volume has to be an integer in the range [0,100]. * `DEVICE_START_CRD_SESSION`: Payload is optionally a stringified JSON object in the form: { "ackedUserPresence": true }. `ackedUserPresence` is a boolean. By default, `ackedUserPresence` is set to `false`. To start a Chrome Remote Desktop session for an active device, set `ackedUserPresence` to `true`. * `REBOOT`: Payload is a stringified JSON object in the form: { "user_session_delay_seconds": 300 }. The delay has to be in the range [0, 300]. * `FETCH_SUPPORT_PACKET`: Payload is optionally a stringified JSON object in the form: {"supportPacketDetails":{ "issueCaseId": optional_support_case_id_string, "issueDescription": optional_issue_description_string, "requestedDataCollectors": []}} The list of available `data_collector_enums` are as following: Chrome System Information (1), Crash IDs (2), Memory Details (3), UI Hierarchy (4), Additional ChromeOS Platform Logs (5), Device Event (6), Intel WiFi NICs Debug Dump (7), Touch Events (8), Lacros (9), Lacros System Information (10), ChromeOS Flex Logs (11), DBus Details (12), ChromeOS Network Routes (13), ChromeOS Shill (Connection Manager) Logs (14), Policies (15), ChromeOS System State and Logs (16), ChromeOS System Logs (17), ChromeOS Chrome User Logs (18), ChromeOS Bluetooth (19), ChromeOS Connected Input Devices (20), ChromeOS Traffic Counters (21), ChromeOS Virtual Keyboard (22), ChromeOS Network Health (23). See more details in [help article](https://support.google.com/chrome/a?p=remote-log).',
        ),
      }),
    )
    .output(DirectoryChromeosdevicesIssueCommandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdAction: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        resourceId: 'string',
        'action?': type('string').describe('Action to be taken on the Chrome OS device.'),
        'deprovisionReason?': type('string').describe(
          'Only used when the action is `deprovision`. With the `deprovision` action, this field is required. *Note*: The deprovision reason is audited because it might have implications on licenses for perpetual subscription customers.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatus: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        'changeChromeOsDeviceStatusAction?': type(
          "'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_UNSPECIFIED' | 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION' | 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DISABLE' | 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_REENABLE'",
        ).describe(
          'Required. The action to take on the ChromeOS device in order to change its status.',
        ),
        'deprovisionReason?': type(
          "'DEPROVISION_REASON_UNSPECIFIED' | 'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_UPGRADE' | 'DEPROVISION_REASON_DOMAIN_MOVE' | 'DEPROVISION_REASON_SERVICE_EXPIRATION' | 'DEPROVISION_REASON_OTHER' | 'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_RETIRING_DEVICE' | 'DEPROVISION_REASON_UPGRADE_TRANSFER' | 'DEPROVISION_REASON_NOT_REQUIRED' | 'DEPROVISION_REASON_REPAIR_CENTER'",
        ).describe(
          "Optional. The reason behind a device deprovision. Must be provided if 'changeChromeOsDeviceStatusAction' is set to 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION'. Otherwise, omit this field.",
        ),
        'deviceIds?': type('string[]').describe(
          'Required. List of the IDs of the ChromeOS devices to change. Maximum 50.',
        ),
      }),
    )
    .output(BatchChangeChromeOsDeviceStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesMobile: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'orderBy?':
          "'deviceId' | 'email' | 'lastSync' | 'model' | 'name' | 'os' | 'status' | 'type'",
        'pageToken?': 'string',
        'projection?': "'BASIC' | 'FULL'",
        'query?': 'string',
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
      }),
    )
    .output(MobileDevicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        resourceId: 'string',
        'projection?': "'BASIC' | 'FULL'",
      }),
    )
    .output(MobileDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        resourceId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdAction: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        resourceId: 'string',
        'action?': type('string').describe('The action to be performed on the device.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdOrgunits: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        'orgUnitPath?': 'string',
        'type?': "'all' | 'children' | 'allIncludingParent'",
      }),
    )
    .output(OrgUnitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdOrgunits: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        'blockInheritance?': type('boolean').describe(
          'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
        ),
        'description?': type('string').describe('Description of the organizational unit.'),
        'etag?': type('string').describe('ETag of the resource.'),
        'kind?': type('string').describe(
          'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
        ),
        'name?': type('string').describe(
          "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
        ),
        'orgUnitId?': type('string').describe('The unique ID of the organizational unit.'),
        'orgUnitPath?': type('string').describe(
          "The full path to the organizational unit. The `orgUnitPath` is a derived property. When listed, it is derived from `parentOrgunitPath` and organizational unit's `name`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an `orgUnitPath`, either update the name of the organization or the `parentOrgunitPath`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](/admin-sdk/directory/v1/guides/manage-users.html#update_user).",
        ),
        'parentOrgUnitId?': type('string').describe(
          'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
        ),
        'parentOrgUnitPath?': type('string').describe(
          "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
        ),
      }),
    )
    .output(OrgUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        orgUnitPath: 'string',
      }),
    )
    .output(OrgUnitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        orgUnitPath: 'string',
        'blockInheritance?': type('boolean').describe(
          'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
        ),
        'description?': type('string').describe('Description of the organizational unit.'),
        'etag?': type('string').describe('ETag of the resource.'),
        'kind?': type('string').describe(
          'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
        ),
        'name?': type('string').describe(
          "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
        ),
        'orgUnitId?': type('string').describe('The unique ID of the organizational unit.'),
        'parentOrgUnitId?': type('string').describe(
          'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
        ),
        'parentOrgUnitPath?': type('string').describe(
          "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
        ),
      }),
    )
    .output(OrgUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        orgUnitPath: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        orgUnitPath: 'string',
        'blockInheritance?': type('boolean').describe(
          'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
        ),
        'description?': type('string').describe('Description of the organizational unit.'),
        'etag?': type('string').describe('ETag of the resource.'),
        'kind?': type('string').describe(
          'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
        ),
        'name?': type('string').describe(
          "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
        ),
        'orgUnitId?': type('string').describe('The unique ID of the organizational unit.'),
        'parentOrgUnitId?': type('string').describe(
          'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
        ),
        'parentOrgUnitPath?': type('string').describe(
          "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
        ),
      }),
    )
    .output(OrgUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdSchemas: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
      }),
    )
    .output(SchemasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdSchemas: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        'displayName?': type('string').describe('Display name for the schema.'),
        'etag?': type('string').describe('The ETag of the resource.'),
        'kind?': type('string').describe('Kind of resource this is.'),
        'schemaId?': type('string').describe('The unique identifier of the schema (Read-only)'),
        'schemaName?': type('string').describe(
          "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
        ),
      }),
    )
    .output(SchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        schemaKey: 'string',
      }),
    )
    .output(SchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        schemaKey: 'string',
        'displayName?': type('string').describe('Display name for the schema.'),
        'etag?': type('string').describe('The ETag of the resource.'),
        'kind?': type('string').describe('Kind of resource this is.'),
        'schemaId?': type('string').describe('The unique identifier of the schema (Read-only)'),
        'schemaName?': type('string').describe(
          "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
        ),
      }),
    )
    .output(SchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        schemaKey: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        schemaKey: 'string',
        'displayName?': type('string').describe('Display name for the schema.'),
        'etag?': type('string').describe('The ETag of the resource.'),
        'kind?': type('string').describe('Kind of resource this is.'),
        'schemaId?': type('string').describe('The unique identifier of the schema (Read-only)'),
        'schemaName?': type('string').describe(
          "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
        ),
      }),
    )
    .output(SchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomainaliases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'parentDomainName?': 'string',
      }),
    )
    .output(DomainAliasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerDomainaliases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'creationTime?': type('string').describe(
          'The creation time of the domain alias. (Read-only).',
        ),
        'domainAliasName?': type('string').describe('The domain alias name.'),
        'etag?': type('string').describe('ETag of the resource.'),
        'kind?': type('string').describe('Kind of resource this is.'),
        'parentDomainName?': type('string').describe(
          'The parent domain name that the domain alias is associated with. This can either be a primary or secondary domain name within a customer.',
        ),
        'verified?': type('boolean').describe(
          'Indicates the verification state of a domain alias. (Read-only)',
        ),
      }),
    )
    .output(DomainAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        domainAliasName: 'string',
      }),
    )
    .output(DomainAliasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        domainAliasName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomains: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
      }),
    )
    .output(Domains2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerDomains: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'creationTime?': type('string').describe(
          'Creation time of the domain. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format. (Read-only).',
        ),
        'domainAliases?': type(DomainAliasSchema)
          .array()
          .describe('A list of domain alias objects. (Read-only)'),
        'domainName?': type('string').describe('The domain name of the customer.'),
        'etag?': type('string').describe('ETag of the resource.'),
        'isPrimary?': type('boolean').describe(
          'Indicates if the domain is a primary domain (Read-only).',
        ),
        'kind?': type('string').describe('Kind of resource this is.'),
        'verified?': type('boolean').describe(
          'Indicates the verification state of a domain. (Read-only).',
        ),
      }),
    )
    .output(DomainsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomainsDomainName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        domainName: 'string',
      }),
    )
    .output(DomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerDomainsDomainName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        domainName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesBuildings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'pageToken?': 'string',
      }),
    )
    .output(BuildingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesBuildings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'coordinatesSource?': "'CLIENT_SPECIFIED' | 'RESOLVED_FROM_ADDRESS' | 'SOURCE_UNSPECIFIED'",
        'address?': BuildingAddressSchema.describe(
          'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
        ),
        'buildingId?': type('string').describe(
          'Unique identifier for the building. The maximum length is 100 characters.',
        ),
        'buildingName?': type('string').describe(
          'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
        ),
        'coordinates?': BuildingCoordinatesSchema.describe(
          'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
        ),
        'description?': type('string').describe(
          'A brief description of the building. For example, "Chelsea Market".',
        ),
        'etags?': type('string').describe('ETag of the resource.'),
        'floorNames?': type('string[]').describe(
          'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
        ),
        'kind?': type('string').describe('Kind of resource this is.'),
      }),
    )
    .output(BuildingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        buildingId: 'string',
      }),
    )
    .output(BuildingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        buildingId: 'string',
        'coordinatesSource?': "'CLIENT_SPECIFIED' | 'RESOLVED_FROM_ADDRESS' | 'SOURCE_UNSPECIFIED'",
        'address?': BuildingAddressSchema.describe(
          'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
        ),
        'buildingName?': type('string').describe(
          'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
        ),
        'coordinates?': BuildingCoordinatesSchema.describe(
          'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
        ),
        'description?': type('string').describe(
          'A brief description of the building. For example, "Chelsea Market".',
        ),
        'etags?': type('string').describe('ETag of the resource.'),
        'floorNames?': type('string[]').describe(
          'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
        ),
        'kind?': type('string').describe('Kind of resource this is.'),
      }),
    )
    .output(BuildingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        buildingId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        buildingId: 'string',
        'coordinatesSource?': "'CLIENT_SPECIFIED' | 'RESOLVED_FROM_ADDRESS' | 'SOURCE_UNSPECIFIED'",
        'address?': BuildingAddressSchema.describe(
          'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
        ),
        'buildingName?': type('string').describe(
          'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
        ),
        'coordinates?': BuildingCoordinatesSchema.describe(
          'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
        ),
        'description?': type('string').describe(
          'A brief description of the building. For example, "Chelsea Market".',
        ),
        'etags?': type('string').describe('ETag of the resource.'),
        'floorNames?': type('string[]').describe(
          'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
        ),
        'kind?': type('string').describe('Kind of resource this is.'),
      }),
    )
    .output(BuildingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesCalendars: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'orderBy?': 'string',
        'pageToken?': 'string',
        'query?': 'string',
      }),
    )
    .output(CalendarResourcesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesCalendars: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'buildingId?': type('string').describe(
          'Unique ID for the building a resource is located in.',
        ),
        'capacity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Capacity of a resource, number of seats in a room.',
        ),
        'etags?': type('string').describe('ETag of the resource.'),
        'featureInstances?': type('unknown').describe(
          'Instances of features for the calendar resource.',
        ),
        'floorName?': type('string').describe('Name of the floor a resource is located on.'),
        'floorSection?': type('string').describe(
          'Name of the section within a floor a resource is located in.',
        ),
        'generatedResourceName?': type('string').describe(
          'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
        ),
        'kind?': type('string').describe(
          'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
        ),
        'resourceCategory?': type('string').describe(
          'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
        ),
        'resourceDescription?': type('string').describe(
          'Description of the resource, visible only to admins.',
        ),
        'resourceEmail?': type('string').describe(
          'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
        ),
        'resourceId?': type('string').describe('The unique ID for the calendar resource.'),
        'resourceName?': type('string').describe(
          'The name of the calendar resource. For example, "Training Room 1A".',
        ),
        'resourceType?': type('string').describe(
          'The type of the calendar resource, intended for non-room resources.',
        ),
        'userVisibleDescription?': type('string').describe(
          'Description of the resource, visible to users and admins.',
        ),
      }),
    )
    .output(CalendarResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        calendarResourceId: 'string',
      }),
    )
    .output(CalendarResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        calendarResourceId: 'string',
        'buildingId?': type('string').describe(
          'Unique ID for the building a resource is located in.',
        ),
        'capacity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Capacity of a resource, number of seats in a room.',
        ),
        'etags?': type('string').describe('ETag of the resource.'),
        'featureInstances?': type('unknown').describe(
          'Instances of features for the calendar resource.',
        ),
        'floorName?': type('string').describe('Name of the floor a resource is located on.'),
        'floorSection?': type('string').describe(
          'Name of the section within a floor a resource is located in.',
        ),
        'generatedResourceName?': type('string').describe(
          'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
        ),
        'kind?': type('string').describe(
          'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
        ),
        'resourceCategory?': type('string').describe(
          'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
        ),
        'resourceDescription?': type('string').describe(
          'Description of the resource, visible only to admins.',
        ),
        'resourceEmail?': type('string').describe(
          'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
        ),
        'resourceId?': type('string').describe('The unique ID for the calendar resource.'),
        'resourceName?': type('string').describe(
          'The name of the calendar resource. For example, "Training Room 1A".',
        ),
        'resourceType?': type('string').describe(
          'The type of the calendar resource, intended for non-room resources.',
        ),
        'userVisibleDescription?': type('string').describe(
          'Description of the resource, visible to users and admins.',
        ),
      }),
    )
    .output(CalendarResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        calendarResourceId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        calendarResourceId: 'string',
        'buildingId?': type('string').describe(
          'Unique ID for the building a resource is located in.',
        ),
        'capacity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Capacity of a resource, number of seats in a room.',
        ),
        'etags?': type('string').describe('ETag of the resource.'),
        'featureInstances?': type('unknown').describe(
          'Instances of features for the calendar resource.',
        ),
        'floorName?': type('string').describe('Name of the floor a resource is located on.'),
        'floorSection?': type('string').describe(
          'Name of the section within a floor a resource is located in.',
        ),
        'generatedResourceName?': type('string').describe(
          'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
        ),
        'kind?': type('string').describe(
          'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
        ),
        'resourceCategory?': type('string').describe(
          'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
        ),
        'resourceDescription?': type('string').describe(
          'Description of the resource, visible only to admins.',
        ),
        'resourceEmail?': type('string').describe(
          'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
        ),
        'resourceId?': type('string').describe('The unique ID for the calendar resource.'),
        'resourceName?': type('string').describe(
          'The name of the calendar resource. For example, "Training Room 1A".',
        ),
        'resourceType?': type('string').describe(
          'The type of the calendar resource, intended for non-room resources.',
        ),
        'userVisibleDescription?': type('string').describe(
          'Description of the resource, visible to users and admins.',
        ),
      }),
    )
    .output(CalendarResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesFeatures: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'pageToken?': 'string',
      }),
    )
    .output(FeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesFeatures: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'etags?': type('string').describe('ETag of the resource.'),
        'kind?': type('string').describe('Kind of resource this is.'),
        'name?': type('string').describe('The name of the feature.'),
      }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        featureKey: 'string',
      }),
    )
    .output(FeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        featureKey: 'string',
        'etags?': type('string').describe('ETag of the resource.'),
        'kind?': type('string').describe('Kind of resource this is.'),
        'name?': type('string').describe('The name of the feature.'),
      }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        featureKey: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        featureKey: 'string',
        'etags?': type('string').describe('ETag of the resource.'),
        'kind?': type('string').describe('Kind of resource this is.'),
        'name?': type('string').describe('The name of the feature.'),
      }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRename: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        oldName: 'string',
        'newName?': type('string').describe('New name of the feature.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRoleassignments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'includeIndirectRoleAssignments?': 'boolean',
        'maxResults?': 'number.integer >= 1 & number.integer <= 200',
        'pageToken?': 'string',
        'roleId?': 'string',
        'userKey?': 'string',
      }),
    )
    .output(RoleAssignmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerRoleassignments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'assignedTo?': type('string').describe(
          'The unique ID of the entity this role is assigned to—either the `user_id` of a user, the `group_id` of a group, or the `uniqueId` of a service account as defined in [Identity and Access Management (IAM)](https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts).',
        ),
        'assigneeType?': type("'user' | 'group'").describe(
          'Output only. The type of the assignee (`USER` or `GROUP`).',
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'kind?': type('string').describe(
          'The type of the API resource. This is always `admin#directory#roleAssignment`.',
        ),
        'orgUnitId?': type('string').describe(
          'If the role is restricted to an organization unit, this contains the ID for the organization unit the exercise of this role is restricted to.',
        ),
        'roleAssignmentId?': type('string').describe('ID of this roleAssignment.'),
        'roleId?': type('string').describe('The ID of the role that is assigned.'),
        'scopeType?': type('string').describe('The scope in which this role is assigned.'),
      }),
    )
    .output(RoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        roleAssignmentId: 'string',
      }),
    )
    .output(RoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        roleAssignmentId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRoles: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'pageToken?': 'string',
      }),
    )
    .output(RolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerRoles: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        'etag?': type('string').describe('ETag of the resource.'),
        'isSuperAdminRole?': type('boolean').describe(
          'Returns `true` if the role is a super admin role.',
        ),
        'isSystemRole?': type('boolean').describe(
          'Returns `true` if this is a pre-defined system role.',
        ),
        'kind?': type('string').describe(
          'The type of the API resource. This is always `admin#directory#role`.',
        ),
        'roleDescription?': type('string').describe('A short description of the role.'),
        'roleId?': type('string').describe('ID of the role.'),
        'roleName?': type('string').describe('Name of the role.'),
        'rolePrivileges?': type(
          type({
            'privilegeName?': type('string').describe('The name of the privilege.'),
            'serviceId?': type('string').describe(
              'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
            ),
          }),
        )
          .array()
          .describe('The set of privileges that are granted to this role.'),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRolesALLPrivileges: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
      }),
    )
    .output(PrivilegesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        roleId: 'string',
      }),
    )
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        roleId: 'string',
        'etag?': type('string').describe('ETag of the resource.'),
        'isSuperAdminRole?': type('boolean').describe(
          'Returns `true` if the role is a super admin role.',
        ),
        'isSystemRole?': type('boolean').describe(
          'Returns `true` if this is a pre-defined system role.',
        ),
        'kind?': type('string').describe(
          'The type of the API resource. This is always `admin#directory#role`.',
        ),
        'roleDescription?': type('string').describe('A short description of the role.'),
        'roleName?': type('string').describe('Name of the role.'),
        'rolePrivileges?': type(
          type({
            'privilegeName?': type('string').describe('The name of the privilege.'),
            'serviceId?': type('string').describe(
              'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
            ),
          }),
        )
          .array()
          .describe('The set of privileges that are granted to this role.'),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        roleId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customer: 'string',
        roleId: 'string',
        'etag?': type('string').describe('ETag of the resource.'),
        'isSuperAdminRole?': type('boolean').describe(
          'Returns `true` if the role is a super admin role.',
        ),
        'isSystemRole?': type('boolean').describe(
          'Returns `true` if this is a pre-defined system role.',
        ),
        'kind?': type('string').describe(
          'The type of the API resource. This is always `admin#directory#role`.',
        ),
        'roleDescription?': type('string').describe('A short description of the role.'),
        'roleName?': type('string').describe('Name of the role.'),
        'rolePrivileges?': type(
          type({
            'privilegeName?': type('string').describe('The name of the privilege.'),
            'serviceId?': type('string').describe(
              'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
            ),
          }),
        )
          .array()
          .describe('The set of privileges that are granted to this role.'),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomersCustomerKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerKey: 'string',
      }),
    )
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomersCustomerKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerKey: 'string',
        'alternateEmail?': type('string').describe(
          "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
        ),
        'customerCreationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("The customer's creation time (Readonly)"),
        'customerDomain?': type('string').describe(
          "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          "The unique ID for the customer's Google Workspace account. (Readonly)",
        ),
        'kind?': type('string').describe(
          'Identifies the resource as a customer. Value: `admin#directory#customer`',
        ),
        'language?': type('string').describe(
          "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
        ),
        'phoneNumber?': type('string').describe(
          "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
        ),
        'postalAddress?': CustomerPostalAddressSchema.describe(
          "The customer's postal address information.",
        ),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomersCustomerKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerKey: 'string',
        'alternateEmail?': type('string').describe(
          "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
        ),
        'customerCreationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("The customer's creation time (Readonly)"),
        'customerDomain?': type('string').describe(
          "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          "The unique ID for the customer's Google Workspace account. (Readonly)",
        ),
        'kind?': type('string').describe(
          'Identifies the resource as a customer. Value: `admin#directory#customer`',
        ),
        'language?': type('string').describe(
          "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
        ),
        'phoneNumber?': type('string').describe(
          "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
        ),
        'postalAddress?': CustomerPostalAddressSchema.describe(
          "The customer's postal address information.",
        ),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1Groups: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'customer?': 'string',
        'domain?': 'string',
        'maxResults?': 'number.integer >= 1',
        'orderBy?': "'email'",
        'pageToken?': 'string',
        'query?': 'string',
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'userKey?': 'string',
      }),
    )
    .output(GroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1Groups: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'adminCreated?': type('boolean').describe(
          'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
        ),
        'aliases?': type('string[]').describe(
          "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
        ),
        'description?': type('string').describe(
          'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
        ),
        'directMembersCount?': type('string').describe(
          'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
        ),
        'email?': type('string').describe(
          "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
        ),
        'kind?': type('string').describe(
          'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
        ),
        'name?': type('string').describe("The group's display name."),
        'nonEditableAliases?': type('string[]').describe(
          "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
        'adminCreated?': type('boolean').describe(
          'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
        ),
        'aliases?': type('string[]').describe(
          "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
        ),
        'description?': type('string').describe(
          'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
        ),
        'directMembersCount?': type('string').describe(
          'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
        ),
        'email?': type('string').describe(
          "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
        ),
        'kind?': type('string').describe(
          'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
        ),
        'name?': type('string').describe("The group's display name."),
        'nonEditableAliases?': type('string[]').describe(
          "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
        'adminCreated?': type('boolean').describe(
          'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
        ),
        'aliases?': type('string[]').describe(
          "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
        ),
        'description?': type('string').describe(
          'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
        ),
        'directMembersCount?': type('string').describe(
          'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
        ),
        'email?': type('string').describe(
          "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
        ),
        'kind?': type('string').describe(
          'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
        ),
        'name?': type('string').describe("The group's display name."),
        'nonEditableAliases?': type('string[]').describe(
          "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyAliases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
      }),
    )
    .output(AliasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1GroupsGroupKeyAliases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
        'alias?': 'string',
        'etag?': 'string',
        'id?': 'string',
        'kind?': 'string',
        'primaryEmail?': 'string',
      }),
    )
    .output(AliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1GroupsGroupKeyAliasesAlias: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
        alias: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
        memberKey: 'string',
      }),
    )
    .output(MembersHasMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyMembers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
        'includeDerivedMembership?': 'boolean',
        'maxResults?': 'number.integer >= 1',
        'pageToken?': 'string',
        'roles?': 'string',
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1GroupsGroupKeyMembers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
        'delivery_settings?': type('string').describe(
          'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
        ),
        'email?': type('string').describe(
          "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
        ),
        'kind?': type('string').describe(
          'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
        ),
        'role?': type('string').describe(
          "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
        ),
        'status?': type('string').describe('Status of member (Immutable)'),
        'type?': type('string').describe('The type of group member.'),
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
        memberKey: 'string',
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
        memberKey: 'string',
        'delivery_settings?': type('string').describe(
          'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
        ),
        'email?': type('string').describe(
          "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
        ),
        'kind?': type('string').describe(
          'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
        ),
        'role?': type('string').describe(
          "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
        ),
        'status?': type('string').describe('Status of member (Immutable)'),
        'type?': type('string').describe('The type of group member.'),
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
        memberKey: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupKey: 'string',
        memberKey: 'string',
        'delivery_settings?': type('string').describe(
          'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
        ),
        'email?': type('string').describe(
          "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
        ),
        'kind?': type('string').describe(
          'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
        ),
        'role?': type('string').describe(
          "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
        ),
        'status?': type('string').describe('Status of member (Immutable)'),
        'type?': type('string').describe('The type of group member.'),
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1Users: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'customFieldMask?': 'string',
        'customer?': 'string',
        'domain?': 'string',
        'event?': "'add' | 'delete' | 'makeAdmin' | 'undelete' | 'update'",
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'orderBy?': "'email' | 'familyName' | 'givenName'",
        'pageToken?': 'string',
        'projection?': "'basic' | 'custom' | 'full'",
        'query?': 'string',
        'showDeleted?': 'string',
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'viewType?': "'admin_view' | 'domain_public'",
      }),
    )
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1Users: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'resolveConflictAccount?': 'boolean',
        'addresses?': type('unknown').describe(
          "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
        ),
        'agreedToTerms?': type('boolean').describe(
          'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
        ),
        'aliases?': type('string[]').describe(
          "Output only. The list of the user's alias email addresses.",
        ),
        'archived?': type('boolean').describe('Indicates if user is archived.'),
        'changePasswordAtNextLogin?': type('boolean').describe(
          "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
        ),
        'creationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("User's G Suite account creation time. (Read-only)"),
        'customSchemas?': type({ '[string]': UserCustomPropertiesSchema }).describe(
          "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
        ),
        'customerId?': type('string').describe(
          "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
        ),
        'deletionTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'emails?': type('unknown').describe(
          "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
        ),
        'etag?': type('string').describe('Output only. ETag of the resource.'),
        'externalIds?': type('unknown').describe(
          'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
        ),
        'gender?': type('unknown').describe(
          "The user's gender. The maximum allowed data size for this field is 1KB.",
        ),
        'hashFunction?': type('string').describe(
          'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
        ),
        'id?': type('string').describe(
          "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
        ),
        'ims?': type('unknown').describe(
          "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
        ),
        'includeInGlobalAddressList?': type('boolean').describe(
          "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
        ),
        'ipWhitelisted?': type('boolean').describe(
          "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
        ),
        'isAdmin?': type('boolean').describe(
          'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
        ),
        'isDelegatedAdmin?': type('boolean').describe(
          'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
        ),
        'isEnforcedIn2Sv?': type('boolean').describe(
          'Output only. Is 2-step verification enforced (Read-only)',
        ),
        'isEnrolledIn2Sv?': type('boolean').describe(
          'Output only. Is enrolled in 2-step verification (Read-only)',
        ),
        'isMailboxSetup?': type('boolean').describe(
          "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
        ),
        'keywords?': type('unknown').describe(
          "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
        ),
        'kind?': type('string').describe(
          'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
        ),
        'languages?': type('unknown').describe(
          "The user's languages. The maximum allowed data size for this field is 1KB.",
        ),
        'lastLoginTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("User's last login time. (Read-only)"),
        'locations?': type('unknown').describe(
          "The user's locations. The maximum allowed data size for this field is 10KB.",
        ),
        'name?': UserNameSchema.describe(
          'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
        ),
        'nonEditableAliases?': type('string[]').describe(
          "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
        ),
        'notes?': type('unknown').describe('Notes for the user.'),
        'orgUnitPath?': type('string').describe(
          'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
        ),
        'organizations?': type('unknown').describe(
          'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
        ),
        'password?': type('string').describe("User's password"),
        'phones?': type('unknown').describe(
          "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
        ),
        'posixAccounts?': type('unknown').describe(
          'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
        ),
        'primaryEmail?': type('string').describe(
          "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
        ),
        'recoveryEmail?': type('string').describe('Recovery email of the user.'),
        'recoveryPhone?': type('string').describe(
          'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
        ),
        'relations?': type('unknown').describe(
          "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
        ),
        'sshPublicKeys?': type('unknown').describe('A list of SSH public keys.'),
        'suspended?': type('boolean').describe('Indicates if user is suspended.'),
        'suspensionReason?': type('string').describe(
          'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
        ),
        'thumbnailPhotoEtag?': type('string').describe(
          "Output only. ETag of the user's photo (Read-only)",
        ),
        'thumbnailPhotoUrl?': type('string').describe(
          "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
        ),
        'websites?': type('unknown').describe(
          "The user's websites. The maximum allowed data size for this field is 2KB.",
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersWatch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'customFieldMask?': 'string',
        'customer?': 'string',
        'domain?': 'string',
        'event?': "'add' | 'delete' | 'makeAdmin' | 'undelete' | 'update'",
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'orderBy?': "'email' | 'familyName' | 'givenName'",
        'pageToken?': 'string',
        'projection?': "'basic' | 'custom' | 'full'",
        'query?': 'string',
        'showDeleted?': 'string',
        'sortOrder?': "'ASCENDING' | 'DESCENDING'",
        'viewType?': "'admin_view' | 'domain_public'",
        'address?': type('string').describe(
          'The address where notifications are delivered for this channel.',
        ),
        'expiration?': type('string').describe(
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
        ),
        'id?': type('string').describe(
          'A UUID or similar unique string that identifies this channel.',
        ),
        'kind?': type('string').describe(
          'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
        ),
        'params?': type({ '[string]': 'string' }).describe(
          'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
        ),
        'payload?': type('boolean').describe(
          'A Boolean value to indicate whether payload is wanted. Optional.',
        ),
        'resourceId?': type('string').describe(
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
        ),
        'resourceUri?': type('string').describe(
          'A version-specific identifier for the watched resource.',
        ),
        'token?': type('string').describe(
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
        ),
        'type?': type('string').describe('The type of delivery mechanism used for this channel.'),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        'customFieldMask?': 'string',
        'projection?': "'basic' | 'custom' | 'full'",
        'viewType?': "'admin_view' | 'domain_public'",
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        'addresses?': type('unknown').describe(
          "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
        ),
        'agreedToTerms?': type('boolean').describe(
          'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
        ),
        'aliases?': type('string[]').describe(
          "Output only. The list of the user's alias email addresses.",
        ),
        'archived?': type('boolean').describe('Indicates if user is archived.'),
        'changePasswordAtNextLogin?': type('boolean').describe(
          "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
        ),
        'creationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("User's G Suite account creation time. (Read-only)"),
        'customSchemas?': type({ '[string]': UserCustomPropertiesSchema }).describe(
          "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
        ),
        'customerId?': type('string').describe(
          "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
        ),
        'deletionTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'emails?': type('unknown').describe(
          "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
        ),
        'etag?': type('string').describe('Output only. ETag of the resource.'),
        'externalIds?': type('unknown').describe(
          'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
        ),
        'gender?': type('unknown').describe(
          "The user's gender. The maximum allowed data size for this field is 1KB.",
        ),
        'hashFunction?': type('string').describe(
          'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
        ),
        'id?': type('string').describe(
          "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
        ),
        'ims?': type('unknown').describe(
          "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
        ),
        'includeInGlobalAddressList?': type('boolean').describe(
          "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
        ),
        'ipWhitelisted?': type('boolean').describe(
          "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
        ),
        'isAdmin?': type('boolean').describe(
          'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
        ),
        'isDelegatedAdmin?': type('boolean').describe(
          'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
        ),
        'isEnforcedIn2Sv?': type('boolean').describe(
          'Output only. Is 2-step verification enforced (Read-only)',
        ),
        'isEnrolledIn2Sv?': type('boolean').describe(
          'Output only. Is enrolled in 2-step verification (Read-only)',
        ),
        'isMailboxSetup?': type('boolean').describe(
          "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
        ),
        'keywords?': type('unknown').describe(
          "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
        ),
        'kind?': type('string').describe(
          'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
        ),
        'languages?': type('unknown').describe(
          "The user's languages. The maximum allowed data size for this field is 1KB.",
        ),
        'lastLoginTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("User's last login time. (Read-only)"),
        'locations?': type('unknown').describe(
          "The user's locations. The maximum allowed data size for this field is 10KB.",
        ),
        'name?': UserNameSchema.describe(
          'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
        ),
        'nonEditableAliases?': type('string[]').describe(
          "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
        ),
        'notes?': type('unknown').describe('Notes for the user.'),
        'orgUnitPath?': type('string').describe(
          'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
        ),
        'organizations?': type('unknown').describe(
          'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
        ),
        'password?': type('string').describe("User's password"),
        'phones?': type('unknown').describe(
          "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
        ),
        'posixAccounts?': type('unknown').describe(
          'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
        ),
        'primaryEmail?': type('string').describe(
          "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
        ),
        'recoveryEmail?': type('string').describe('Recovery email of the user.'),
        'recoveryPhone?': type('string').describe(
          'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
        ),
        'relations?': type('unknown').describe(
          "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
        ),
        'sshPublicKeys?': type('unknown').describe('A list of SSH public keys.'),
        'suspended?': type('boolean').describe('Indicates if user is suspended.'),
        'suspensionReason?': type('string').describe(
          'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
        ),
        'thumbnailPhotoEtag?': type('string').describe(
          "Output only. ETag of the user's photo (Read-only)",
        ),
        'thumbnailPhotoUrl?': type('string').describe(
          "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
        ),
        'websites?': type('unknown').describe(
          "The user's websites. The maximum allowed data size for this field is 2KB.",
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        'addresses?': type('unknown').describe(
          "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
        ),
        'agreedToTerms?': type('boolean').describe(
          'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
        ),
        'aliases?': type('string[]').describe(
          "Output only. The list of the user's alias email addresses.",
        ),
        'archived?': type('boolean').describe('Indicates if user is archived.'),
        'changePasswordAtNextLogin?': type('boolean').describe(
          "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
        ),
        'creationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("User's G Suite account creation time. (Read-only)"),
        'customSchemas?': type({ '[string]': UserCustomPropertiesSchema }).describe(
          "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
        ),
        'customerId?': type('string').describe(
          "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
        ),
        'deletionTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'emails?': type('unknown').describe(
          "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
        ),
        'etag?': type('string').describe('Output only. ETag of the resource.'),
        'externalIds?': type('unknown').describe(
          'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
        ),
        'gender?': type('unknown').describe(
          "The user's gender. The maximum allowed data size for this field is 1KB.",
        ),
        'hashFunction?': type('string').describe(
          'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
        ),
        'id?': type('string').describe(
          "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
        ),
        'ims?': type('unknown').describe(
          "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
        ),
        'includeInGlobalAddressList?': type('boolean').describe(
          "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
        ),
        'ipWhitelisted?': type('boolean').describe(
          "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
        ),
        'isAdmin?': type('boolean').describe(
          'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
        ),
        'isDelegatedAdmin?': type('boolean').describe(
          'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
        ),
        'isEnforcedIn2Sv?': type('boolean').describe(
          'Output only. Is 2-step verification enforced (Read-only)',
        ),
        'isEnrolledIn2Sv?': type('boolean').describe(
          'Output only. Is enrolled in 2-step verification (Read-only)',
        ),
        'isMailboxSetup?': type('boolean').describe(
          "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
        ),
        'keywords?': type('unknown').describe(
          "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
        ),
        'kind?': type('string').describe(
          'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
        ),
        'languages?': type('unknown').describe(
          "The user's languages. The maximum allowed data size for this field is 1KB.",
        ),
        'lastLoginTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("User's last login time. (Read-only)"),
        'locations?': type('unknown').describe(
          "The user's locations. The maximum allowed data size for this field is 10KB.",
        ),
        'name?': UserNameSchema.describe(
          'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
        ),
        'nonEditableAliases?': type('string[]').describe(
          "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
        ),
        'notes?': type('unknown').describe('Notes for the user.'),
        'orgUnitPath?': type('string').describe(
          'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
        ),
        'organizations?': type('unknown').describe(
          'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
        ),
        'password?': type('string').describe("User's password"),
        'phones?': type('unknown').describe(
          "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
        ),
        'posixAccounts?': type('unknown').describe(
          'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
        ),
        'primaryEmail?': type('string').describe(
          "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
        ),
        'recoveryEmail?': type('string').describe('Recovery email of the user.'),
        'recoveryPhone?': type('string').describe(
          'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
        ),
        'relations?': type('unknown').describe(
          "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
        ),
        'sshPublicKeys?': type('unknown').describe('A list of SSH public keys.'),
        'suspended?': type('boolean').describe('Indicates if user is suspended.'),
        'suspensionReason?': type('string').describe(
          'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
        ),
        'thumbnailPhotoEtag?': type('string').describe(
          "Output only. ETag of the user's photo (Read-only)",
        ),
        'thumbnailPhotoUrl?': type('string').describe(
          "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
        ),
        'websites?': type('unknown').describe(
          "The user's websites. The maximum allowed data size for this field is 2KB.",
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyAliases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        'event?': "'add' | 'delete'",
      }),
    )
    .output(AliasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyAliases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        'alias?': 'string',
        'etag?': 'string',
        'id?': 'string',
        'kind?': 'string',
        'primaryEmail?': 'string',
      }),
    )
    .output(AliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyAliasesWatch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        'event?': "'add' | 'delete'",
        'address?': type('string').describe(
          'The address where notifications are delivered for this channel.',
        ),
        'expiration?': type('string').describe(
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
        ),
        'id?': type('string').describe(
          'A UUID or similar unique string that identifies this channel.',
        ),
        'kind?': type('string').describe(
          'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
        ),
        'params?': type({ '[string]': 'string' }).describe(
          'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
        ),
        'payload?': type('boolean').describe(
          'A Boolean value to indicate whether payload is wanted. Optional.',
        ),
        'resourceId?': type('string').describe(
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
        ),
        'resourceUri?': type('string').describe(
          'A version-specific identifier for the watched resource.',
        ),
        'token?': type('string').describe(
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
        ),
        'type?': type('string').describe('The type of delivery mechanism used for this channel.'),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyAliasesAlias: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        alias: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyAsps: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
      }),
    )
    .output(AspsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyAspsCodeId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        codeId: 'number.integer',
      }),
    )
    .output(AspSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyAspsCodeId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        codeId: 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyMakeAdmin: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        'status?': type('boolean').describe('Indicates the administrator status of the user.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
      }),
    )
    .output(UserPhotoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        'etag?': type('string').describe('ETag of the resource.'),
        'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Height of the photo in pixels.',
        ),
        'id?': type('string').describe('The ID the API uses to uniquely identify the user.'),
        'kind?': type('string').describe(
          'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
        ),
        'mimeType?': type('string').describe(
          'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
        ),
        'photoData?': type('string').describe(
          "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
        ),
        'primaryEmail?': type('string').describe("The user's primary email address."),
        'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Width of the photo in pixels.',
        ),
      }),
    )
    .output(UserPhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        'etag?': type('string').describe('ETag of the resource.'),
        'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Height of the photo in pixels.',
        ),
        'id?': type('string').describe('The ID the API uses to uniquely identify the user.'),
        'kind?': type('string').describe(
          'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
        ),
        'mimeType?': type('string').describe(
          'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
        ),
        'photoData?': type('string').describe(
          "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
        ),
        'primaryEmail?': type('string').describe("The user's primary email address."),
        'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Width of the photo in pixels.',
        ),
      }),
    )
    .output(UserPhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeySignOut: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyTokens: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
      }),
    )
    .output(TokensSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyTokensClientId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        clientId: 'string',
      }),
    )
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyTokensClientId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        clientId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOff: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyUndelete: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
        'orgUnitPath?': type('string').describe('OrgUnit of User'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyVerificationCodes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
      }),
    )
    .output(VerificationCodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyVerificationCodesGenerate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyVerificationCodesInvalidate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userKey: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(PrintServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'createTime?': type('string').describe(
          'Output only. Time when the print server was created.',
        ),
        'description?': type('string').describe(
          'Editable. Description of the print server (as shown in the Admin console).',
        ),
        'displayName?': type('string').describe(
          'Editable. Display name of the print server (as shown in the Admin console).',
        ),
        'id?': type('string').describe(
          'Immutable. ID of the print server. Leave empty when creating.',
        ),
        'orgUnitId?': type('string').describe(
          "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
        ),
        'uri?': type('string').describe('Editable. Print server URI.'),
      }),
    )
    .output(PrintServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1ParentChromePrintServers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'orgUnitId?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListPrintServersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintServers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'createTime?': type('string').describe(
          'Output only. Time when the print server was created.',
        ),
        'description?': type('string').describe(
          'Editable. Description of the print server (as shown in the Admin console).',
        ),
        'displayName?': type('string').describe(
          'Editable. Display name of the print server (as shown in the Admin console).',
        ),
        'id?': type('string').describe(
          'Immutable. ID of the print server. Leave empty when creating.',
        ),
        'name?': type('string').describe(
          'Immutable. Resource name of the print server. Leave empty when creating. Format: `customers/{customer.id}/printServers/{print_server.id}`',
        ),
        'orgUnitId?': type('string').describe(
          "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
        ),
        'uri?': type('string').describe('Editable. Print server URI.'),
      }),
    )
    .output(PrintServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'requests?': type(CreatePrintServerRequestSchema)
          .array()
          .describe(
            'Required. A list of `PrintServer` resources to be created (max `50` per batch).',
          ),
      }),
    )
    .output(BatchCreatePrintServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'printServerIds?': type('string[]').describe(
          'A list of print server IDs that should be deleted (max `100` per batch).',
        ),
      }),
    )
    .output(BatchDeletePrintServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1ParentChromePrinters: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'orgUnitId?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListPrintersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrinters: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'auxiliaryMessages?': type(AuxiliaryMessageSchema)
          .array()
          .describe(
            'Output only. Auxiliary messages about issues with the printer configuration if any.',
          ),
        'createTime?': type('string').describe('Output only. Time when printer was created.'),
        'description?': type('string').describe('Editable. Description of printer.'),
        'displayName?': type('string').describe('Editable. Name of printer.'),
        'id?': type('string').describe('Id of the printer. (During printer creation leave empty)'),
        'makeAndModel?': type('string').describe(
          'Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.',
        ),
        'name?': type('string').describe(
          'The resource name of the Printer object, in the format customers/{customer-id}/printers/{printer-id} (During printer creation leave empty)',
        ),
        'orgUnitId?': type('string').describe(
          'Organization Unit that owns this printer (Only can be set during Printer creation)',
        ),
        'uri?': type('string').describe('Editable. Printer URI.'),
        'useDriverlessConfig?': type('boolean').describe(
          "Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored",
        ),
      }),
    )
    .output(PrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintersBatchCreatePrinters: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'requests?': type(CreatePrinterRequestSchema)
          .array()
          .describe('A list of Printers to be created. Max 50 at a time.'),
      }),
    )
    .output(BatchCreatePrintersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintersBatchDeletePrinters: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'printerIds?': type('string[]').describe(
          'A list of Printer.id that should be deleted. Max 100 at a time.',
        ),
      }),
    )
    .output(BatchDeletePrintersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1ParentChromePrintersListPrinterModels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListPrinterModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ChannelsStop: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'address?': type('string').describe(
          'The address where notifications are delivered for this channel.',
        ),
        'expiration?': type('string').describe(
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
        ),
        'id?': type('string').describe(
          'A UUID or similar unique string that identifies this channel.',
        ),
        'kind?': type('string').describe(
          'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
        ),
        'params?': type({ '[string]': 'string' }).describe(
          'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
        ),
        'payload?': type('boolean').describe(
          'A Boolean value to indicate whether payload is wanted. Optional.',
        ),
        'resourceId?': type('string').describe(
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
        ),
        'resourceUri?': type('string').describe(
          'A version-specific identifier for the watched resource.',
        ),
        'token?': type('string').describe(
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
        ),
        'type?': type('string').describe('The type of delivery mechanism used for this channel.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
