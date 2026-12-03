import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActionResponseSchema = type({
  'pslOutput?': type('string').describe('The output of the underlying PSL operation.'),
}).describe('The object encapsulating the output of an operation affecting the PATROL Agent.')

export type ActionResponse = typeof ActionResponseSchema.infer

export const DeviceSummarySchema = type({
  'agentId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the PATROL Agent the device is attached to.',
  ),
  'agentName?': type('string').describe('The name of the PATROL Agent the device is attached to.'),
  'ambientTemperature?': type('number').describe('The ambient temperature of the device.'),
  'collectTime?': type('string').describe(
    'The collection time of the heating margin (as an Epoch time, in seconds).<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'deviceTSMOKey?': type('string').describe('The TSMOKey of the device.'),
  'deviceUrl?': type('string').describe('The link to the device details.'),
  'heatingMargin?': type('number').describe(
    'The heating margin of the device.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginUnit?': type('string').describe(
    'The unit in which the heating margin of the device is being expressed.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the device.',
  ),
  'name?': type('string').describe('The ID of the device.'),
  'powerConsumption?': type('number').describe('The power consumption of the device.'),
  'powerConsumptionUnit?': type('string').describe(
    'The unit in which the power consumption of the device is being expressed.',
  ),
  'productVersion?': type('string').describe(
    "The Hardware Sentry KM version of the device's Monitor.<br><u>Note</u>:This field will only be present if a value could be found.",
  ),
  'serverId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the server the device is attached to.',
  ),
  'serverName?': type('string').describe('The name of the server the device is attached to.'),
  'sid?': type('string').describe('The SID of the device.'),
  'type?': type.enumerated(
    'DEFAULT',
    'ESX_HOST',
    'VIRTUAL_MACHINE',
    'VIRTUAL_CENTER',
    'XEN_HOST',
    'XEN_MASTER_SERVER',
    'XEN_VIRTUAL_MACHINE',
    'XENAPP_CONTROLLER',
    'XENAPP_MACHINE',
    'VBLOCK_ESX',
    'VBLOCK_VIRTUAL_MACHINE',
    'VBLOCK_SWITCH',
    'VBLOCK_STORAGE',
    'VBLOCK_CHASSIS',
    'VBLOCK_BLADE',
    'VBLOCK_ENV',
    'AIX_BOX',
    'AIX_HARD_PARTITION',
    'AIX_POOL',
    'AIX_LPAR',
    'AIX_WPAR',
    'SOL_SYSTEM',
    'SOL_FRAME',
    'SOL_ZONE',
    'SOL_LDOM',
    'REDHAT_KVM_HOST',
    'REDHAT_KVM_GUEST_INSTANCE',
    'REDHAT_XEN_HOST',
    'REDHAT_VM',
    'HP_SYSTEM',
    'HP_NPAR',
    'HP_VPAR',
    'HP_INT_VM',
    'HP_INT_HOST',
    'MS_HOST',
    'MS_VM',
    'AZURE_VIRTUALMACHINE',
    'AMAZON_EC2',
    'OS400_HOST',
    'DOCKER_HOST',
    'DOCKER_NODE',
    'DOCKER_CONTAINER',
    'ROUTER',
    'HUB',
    'PRINTER',
    'REPEATER',
    'WORKSTATION',
    'NTSERVER',
    'PRINETSERVER',
    'RMONPROBE',
    'WEBSERVER',
    'DBSERVER',
    'MAILSERVER',
    'FIREWALL',
    'OTHERS',
    'APPSERVER',
    'DEDICATEDAGENT',
    'REMOTEAGENT',
    'LAYER_3_SWITCH',
    'CENTRAL_OFFICE_SWITCH',
    'ACCESS_SERVER',
    'I_O',
    'WEB_CACHING',
    'MANAGEMENT',
    'BLOCK_SERVER',
    'FILE_SERVER',
    'MOBILE_USER_DEVICE',
    'BRIDGE_OR_EXTENDER',
    'GATEWAY',
    'LOADBALANCER',
    'MAINFRAME',
    'SANSWITCH',
    'SANHUB',
    'SANBRIDGE',
    'SANROUTER',
    'SANDIRECTOR',
    'RAIDSTORAGEDEVICE',
    'VIRTUAL_TAPE_LIBRARY',
    'JBOD',
    'STORAGESUBSYSTEM',
    'STORAGE_VIRTUALIZER',
    'MEDIA_LIBRARY',
    'EXTENDERNODE',
    'NAS_HEAD',
    'SELFCONTAINED_NAS',
    'UPS',
    'IP_PHONE',
    'MANAGEMENT_CONTROLLER',
    'CHASSIS_MANAGER',
    'HOSTBASED_RAID_CONTROLLER',
    'STORAGE_DEVICE_ENCLOSURE',
    'DESKTOP',
    'LAPTOP',
    'VIRTUAL_LIBRARY_SYSTEM',
    'BLADE_SYSTEM',
    'BLADE_SERVER',
    'VPN_CONCENTRATOR',
    'PROXY_SERVER',
    'LAYER_3_PROXY_SERVER',
    'WAN_ACCELERATOR',
    'SAN_PROCESSOR',
    'VIRTUAL_SERVER_RHL',
    'VIRTUAL_SERVER_WINDOWS',
    'ESXi',
    'VIRTUAL_SERVER',
    'HYPERVISOR',
    'AWS_AMI',
    'MS_AZURE',
    'UNKNOWN',
  ),
  'updateTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The data collection time (as an Epoch time, in seconds).'),
})

export type DeviceSummary = typeof DeviceSummarySchema.infer

export const ApplicationSummarySchema = type({
  'costUnit?': type('string').describe(
    'The currency in which all energy cost values are being expressed.',
  ),
  'deviceSummaries?': type(DeviceSummarySchema)
    .array()
    .describe(
      'The list of devices attached to the application.<br><u>Note</u>: when using the <b>Applications</b> service, this list is always empty. It is populated only when using the <b>Application Details</b> service.',
    ),
  'emittedCo2Unit?': type('string').describe(
    'The unit in which all CO<sub>2</sub> emission values are being expressed.',
  ),
  'energyConsumptionUnit?': type('string').describe(
    'The unit in which all energy consumption values are being expressed.',
  ),
  'heatingMargin?': type('number').describe(
    'The lowest heating margin among the heating margins of the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginCoverage?': type('number').describe(
    'The percentage of devices attached to the application, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginDeviceName?': type('string').describe(
    'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginDeviceUrl?': type('string').describe(
    'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginUnit?': type('string').describe(
    'The unit in which the heating margin of the application is being expressed.',
  ),
  'historyParentIdKey?': type('string').describe(
    'The name of the key used to identify the application in the history table.',
  ),
  'id?': type('string').describe('The ID of the application.'),
  'name?': type('string').describe('The name of the application.'),
  'numberOfDevices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of devices attached to the application.',
  ),
  'oneDayConfidence?': type('number').describe(
    'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
  ),
  'oneDayCost?': type('number').describe(
    'The daily cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneDayEmittedCo2?': type('number').describe(
    'The quantity of CO<sub>2</sub> emitted by the devices attached to the application during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneDayEnergyConsumption?': type('number').describe(
    'The quantity of energy consumed by the devices attached to the application during one day.',
  ),
  'oneMonthConfidence?': type('number').describe(
    'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
  ),
  'oneMonthCost?': type('number').describe(
    'The monthly cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneMonthEmittedCo2?': type('number').describe(
    'The quantity of CO<sub>2</sub> emitted by the devices attached to the application during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneMonthEnergyConsumption?': type('number').describe(
    'The quantity of energy consumed by the devices attached to the application during one month.',
  ),
  'oneYearConfidence?': type('number').describe(
    'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
  ),
  'oneYearCost?': type('number').describe(
    'The yearly cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneYearEmittedCo2?': type('number').describe(
    'The quantity of CO<sub>2</sub> emitted by the devices attached to the application in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneYearEnergyConsumption?': type('number').describe(
    'The quantity of energy consumed by the devices attached to the application during one year.',
  ),
  'totalPowerConsumption?': type('number').describe(
    'The total power consumption of the devices attached to the application.',
  ),
  'totalPowerConsumptionUnit?': type('string').describe(
    'The unit in which the total power consumption of the devices attached to the application is being expressed.',
  ),
  'updateTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The data collection time (as an Epoch time, in seconds).'),
  'url?': type('string').describe('The link to the application details.'),
})

export type ApplicationSummary = typeof ApplicationSummarySchema.infer

export const DeviceAgentSchema = type({
  'connectionStatus?': type('string').describe("The status of the PATROL Agent's connection."),
  'id?': type('string').describe('The ID of the PATROL Agent.'),
  'name?': type('string').describe('The FQDN of the PATROL Agent.'),
  'os?': type('string').describe('The operating system the PATROL Agent is running on.'),
  'port?': type('string').describe('The port the PATROL Agent is running on.'),
  'url?': type('string').describe("The link to the 'Monitors' tab of the PATROL Agent."),
  'version?': type('string').describe('The version of the PATROL Agent.'),
}).describe('Contains all information regarding a specific PATROL Agent.')

export type DeviceAgent = typeof DeviceAgentSchema.infer

export const ErrorResponseSchema = type({
  'code?': type('string').describe("The error's business identifier."),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the error.'),
  'message?': type('string').describe('The error message.'),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const GlobalSummarySchema = type({
  'co2Emission?': type('number').describe(
    'The CO<sub>2</sub> emissions for all devices. This value can be updated by users with sufficient permissions.',
  ),
  'co2EmissionUnit?': type('string').describe(
    'The unit in which the CO<sub>2</sub> emission is being expressed.',
  ),
  'editable?': type('boolean').describe(
    "If <em>true</em>, indicates that you do not have sufficient rights to update the global settings. However, you may still have sufficient rights to update a specific group's setting.",
  ),
  'energyCost?': type('number').describe(
    'The electricity rate for all devices. This value can be updated by users with sufficient permissions.',
  ),
  'energyCostUnit?': type('string').describe(
    'The unit in which the electricity rate is being expressed.',
  ),
  'groupNameFilter?': type('string').describe(
    'Regular expression used to filter the groups for which the power consumption will be reported.',
  ),
  'heatingMargin?': type('number').describe(
    'The lowest heating margin among the heating margins of all the devices.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginCoverage?': type('number').describe(
    'The percentage of devices whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginDeviceName?': type('string').describe(
    'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginDeviceUrl?': type('string').describe(
    'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginUnit?': type('string').describe(
    'The unit in which the heating margin is being expressed.',
  ),
  'id?': type('string').describe('The ID of the global summary (this ID will always be "global").'),
  'totalPowerConsumption?': type('number').describe(
    'The total power consumption of all the devices.',
  ),
  'totalPowerConsumptionUnit?': type('string').describe(
    'The unit in which the total power consumption is being expressed.',
  ),
  'updateTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The data collection time (as an Epoch time, in seconds).'),
})

export type GlobalSummary = typeof GlobalSummarySchema.infer

export const GroupConfigurationSchema = type({
  'co2Emission?': type('number').describe('Updates the CO<sub>2</sub> emission (unit: kg/kWh).'),
  'energyCost?': type('number').describe('Updates the electricity rate (unit: $/kWh).'),
  'groupNameFilter?': type('string').describe(
    'Updates the regular expression used to filter the groups for which the power consumption should be reported.',
  ),
}).describe(
  "The deserialized form of the <b>Energy Footprint Update</b> service's request payload.",
)

export type GroupConfiguration = typeof GroupConfigurationSchema.infer

export const GroupSummarySchema = type({
  'ambientTemperature?': type('number').describe(
    'The average ambient temperature based on the ambient temperatures of the devices attached to the group.',
  ),
  'ambientTemperatureUnit?': type('string').describe(
    'The unit in which the ambient temperature value is being expressed.',
  ),
  'co2Emission?': type('number').describe(
    'The CO<sub>2</sub> emissions for all devices attached to the group. This value can be updated by users with sufficient permissions.',
  ),
  'co2EmissionUnit?': type('string').describe(
    'The unit in which the user-defined CO<sub>2</sub> emission value is being expressed.',
  ),
  'costUnit?': type('string').describe(
    'The currency in which all energy cost values are being expressed.',
  ),
  'deviceSummaries?': type(DeviceSummarySchema).array(),
  'editable?': type('boolean').describe(
    'The name of the key used to identify the group in the history table.',
  ),
  'emittedCo2Unit?': type('string').describe(
    'The unit in which all emitted CO<sub>2</sub> quantities are being expressed.',
  ),
  'energyConsumptionUnit?': type('string').describe(
    'The unit in which all energy consumption values are being expressed.',
  ),
  'energyCost?': type('number').describe(
    'The electricity rate for all devices attached to the group. This value can be updated by users with sufficient permissions.',
  ),
  'energyCostUnit?': type('string').describe(
    'The unit in which th euser-defined electricity rate value is being expressed.',
  ),
  'heatingMargin?': type('number').describe(
    'The lowest heating margin among the heating margins of the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginCoverage?': type('number').describe(
    'The percentage of devices attached to the group, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginDeviceName?': type('string').describe(
    'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginDeviceUrl?': type('string').describe(
    'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginUnit?': type('string').describe(
    'The unit in which the heating margin of the group is being expressed.',
  ),
  'historyParentIdKey?': 'string',
  'id?': type('string').describe('The ID of the group.'),
  'name?': type('string').describe('The name of the group.'),
  'numberOfDevices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of devices attached to the group.',
  ),
  'oneDayConfidence?': type('number').describe(
    'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
  ),
  'oneDayCost?': type('number').describe(
    'The daily cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneDayEmittedCo2?': type('number').describe(
    'The quantity of CO<sub>2</sub> emitted by the devices attached to the group during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneDayEnergyConsumption?': type('number').describe(
    'The quantity of energy consumed by the devices attached to the group during one day.',
  ),
  'oneMonthConfidence?': type('number').describe(
    'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
  ),
  'oneMonthCost?': type('number').describe(
    'The monthly cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneMonthEmittedCo2?': type('number').describe(
    'The quantity of CO<sub>2</sub> emitted by the devices attached to the group during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneMonthEnergyConsumption?': type('number').describe(
    'The quantity of energy consumed by the devices attached to the group during one month.',
  ),
  'oneYearConfidence?': type('number').describe(
    'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
  ),
  'oneYearCost?': type('number').describe(
    'The yearly cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneYearEmittedCo2?': type('number').describe(
    'The quantity of CO<sub>2</sub> emitted by the devices attached to the group in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneYearEnergyConsumption?': type('number').describe(
    'The quantity of energy consumed by the devices attached to the group during one year.',
  ),
  'serverId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the server the group is attached to.',
  ),
  'totalPowerConsumption?': type('number').describe(
    'The total power consumption of the devices attached to the group.',
  ),
  'totalPowerConsumptionUnit?': type('string').describe(
    'The unit in which the total power consumption of the devices attached to the group is being expressed.',
  ),
  'updateTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The data collection time (as an Epoch time, in seconds).'),
  'url?': type('string').describe('The link to the group details.'),
})

export type GroupSummary = typeof GroupSummarySchema.infer

export const ReinitializeActionConfigurationSchema = type({
  'resetAlertActions?': type('0 | 1').describe(
    'When set to <em>1</em>, removes all manually set Alert Actions and reverts to basic default actions i.e. trigger a PATROL event and annotate a parameter graph.',
  ),
  'resetAlertAfterNTimes?': type('0 | 1').describe(
    'When set to <em>1</em>, resets the number of times thresholds can be breached before triggering an alert to their default values (1 time) for numeric, discrete, connector status and present parameters.',
  ),
  'resetDebugMode?': type('0 | 1').describe(
    'When set to <em>1</em>, deactivates the debug mode when it was manually enabled.',
  ),
  'resetDiscoveryAndPollingIntervals?': type('0 | 1').describe(
    'When set to <em>1</em>, removes all user-defined frequencies for discovery and polling processes to their default values (respectively 1 hour and 2 minutes).',
  ),
  'resetJavaSettings?': type('0 | 1').describe(
    'When set to <em>1</em>, removes the custom Java settings (path and credentials). The KM will try to automatically find a suitable JRE.',
  ),
  'resetOtherAlertSettings?': type('0 | 1').describe(
    'When set to <em>1</em>, reverts any manually performed configuration changes to the default Hardware Sentry values.',
  ),
  'resetRemovedPausedObjectList?': type('0 | 1').describe(
    'When set to <em>1</em>, reactivates the monitoring of all paused or removed objects.',
  ),
  'resetReportSettings?': type('0 | 1').describe(
    'When set to <em>1</em>, clears the report schedule.',
  ),
  'resetThresholds?': type('0 | 1').describe('When set to <em>1</em>, resets all thresholds.'),
}).describe("The deserialized form of the <b>Reinitialize</b> service's request payload.")

export type ReinitializeActionConfiguration = typeof ReinitializeActionConfigurationSchema.infer

export const ResultPageSchema = type({
  'items?': type(type({})).array().describe('The list of currently accessible results.'),
  'restrictedRights?': type('boolean').describe(
    'If <em>true</em>, indicates that you are denied access to part of, or all the results.',
  ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The total number of accessible results, including the results not listed in <em>items</em>.',
    ),
}).describe('Encapsulates a list of results.')

export type ResultPage = typeof ResultPageSchema.infer

export const ServiceSummarySchema = type({
  'costUnit?': type('string').describe(
    'The currency in which all energy cost values are being expressed.',
  ),
  'deviceSummaries?': type(DeviceSummarySchema)
    .array()
    .describe(
      'The list of devices attached to the service.<br><u>Note</u>: when using the <b>Services</b> service, this list is always empty. It is populated only when using the <b>Service Details</b> service.',
    ),
  'emittedCo2Unit?': type('string').describe(
    'The unit in which all CO<sub>2</sub> emission values are being expressed.',
  ),
  'energyConsumptionUnit?': type('string').describe(
    'The unit in which all energy consumption values are being expressed.',
  ),
  'heatingMargin?': type('number').describe(
    'The lowest heating margin among the heating margins of the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginCoverage?': type('number').describe(
    'The percentage of devices attached to the service, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginDeviceName?': type('string').describe(
    'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginDeviceUrl?': type('string').describe(
    'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
  ),
  'heatingMarginUnit?': type('string').describe(
    'The unit in which the heating margin of the service is being expressed.',
  ),
  'historyParentIdKey?': type('string').describe(
    'The name of the key used to identify the service in the history table.',
  ),
  'id?': type('string').describe('The ID of the service.'),
  'name?': type('string').describe('The name of the service.'),
  'numberOfDevices?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of devices attached to the service.',
  ),
  'oneDayConfidence?': type('number').describe(
    'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
  ),
  'oneDayCost?': type('number').describe(
    'The daily cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneDayEmittedCo2?': type('number').describe(
    'The quantity of CO<sub>2</sub> emitted by the devices attached to the service during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneDayEnergyConsumption?': type('number').describe(
    'The quantity of energy consumed by the devices attached to the service during one day.',
  ),
  'oneMonthConfidence?': type('number').describe(
    'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
  ),
  'oneMonthCost?': type('number').describe(
    'The monthly cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneMonthEmittedCo2?': type('number').describe(
    'The quantity of CO<sub>2</sub> emitted by the devices attached to the service during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneMonthEnergyConsumption?': type('number').describe(
    'The quantity of energy consumed by the devices attached to the service during one month.',
  ),
  'oneYearConfidence?': type('number').describe(
    'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
  ),
  'oneYearCost?': type('number').describe(
    'The yearly cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneYearEmittedCo2?': type('number').describe(
    'The quantity of CO<sub>2</sub> emitted by the devices attached to the service in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
  ),
  'oneYearEnergyConsumption?': type('number').describe(
    'The quantity of energy consumed by the devices attached to the service during one year.',
  ),
  'providerId?': type('string').describe('The ID of the server providing the service.'),
  'totalPowerConsumption?': type('number').describe(
    'The total power consumption of the devices attached to the service.',
  ),
  'totalPowerConsumptionUnit?': type('string').describe(
    'The unit in which the total power consumption of the devices attached to the service is being expressed.',
  ),
  'updateTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The data collection time (as an Epoch time, in seconds).'),
  'url?': type('string').describe('The link to the service details.'),
})

export type ServiceSummary = typeof ServiceSummarySchema.infer

export const CookieSecurityScheme = { in: 'header', name: 'Cookie', type: 'apiKey' }

export const postHardwareActionsDeviceIdCollectNowHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ monitorClass: 'string' })['~standard'] },
})

export const postHardwareActionsDeviceIdRediscoverHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postHardwareActionsDeviceIdReinitializeHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ReinitializeActionConfigurationSchema['~standard'] },
})

export const postHardwareActionsDeviceIdRemoveHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ monitorClass: 'string', monitorSid: 'string' })['~standard'] },
})

export const postHardwareActionsDeviceIdResetErrorCountHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ monitorClass: 'string', monitorSid: 'string' })['~standard'] },
})

export const getHardwareApplicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'direction?': "'asc' | 'desc'",
      'sort?': 'string',
    })['~standard'],
  },
})

export const getHardwareApplicationsApplicationIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
})

export const getHardwareDeviceMonitorsDeviceIdHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getHardwareDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'direction?': "'asc' | 'desc'",
      'sort?': 'string',
      'groupId?': 'string',
      'applicationId?': 'string',
      'serviceId?': 'string',
    })['~standard'],
  },
})

export const getHardwareDevicesSummaryHandler = defineHandler({})

export const getHardwareDevicesDeviceIdHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getHardwareDevicesDeviceIdAgentHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getHardwareDevicesDeviceIdAgentDevicesHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getHardwareDevicesDeviceIdParameterHistoryHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      parameterName: 'string',
      monitorType: 'string',
      'from?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'to?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'monitorSid?': 'string',
    })['~standard'],
  },
})

export const getHardwareEnergyUsageDeviceIdHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'rollPeriod?': "'ONE_DAY' | 'ONE_WEEK' | 'ONE_MONTH' | 'SIX_MONTHS' | 'ONE_YEAR'",
      'basis?': "'MONTHLY' | 'DAILY' | 'HOURLY'",
    })['~standard'],
  },
})

export const getHardwareGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'direction?': "'asc' | 'desc'",
      'sort?': 'string',
    })['~standard'],
  },
})

export const getHardwareGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
})

export const putHardwareGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  json: { '~standard': GroupConfigurationSchema['~standard'] },
})

export const getHardwareHeatingMarginDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'covered?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'direction?': "'asc' | 'desc'",
      'sort?': 'string',
      'groupId?': 'string',
      'applicationId?': 'string',
      'serviceId?': 'string',
    })['~standard'],
  },
})

export const getHardwareHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'groupId?': 'string',
      'applicationId?': 'string',
      'serviceId?': 'string',
      'from?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'to?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getHardwareSearchDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      searchTerms: 'string',
      'groupId?': 'string',
      'applicationId?': 'string',
      'serviceId?': 'string',
      'page?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getHardwareServicesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'direction?': "'asc' | 'desc'",
      'sort?': 'string',
    })['~standard'],
  },
})

export const getHardwareServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
})
