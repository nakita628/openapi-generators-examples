import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActionResponseSchema = v.pipe(
  v.partial(
    v.object({
      pslOutput: v.pipe(
        v.string(),
        v.description('The output of the underlying PSL operation.'),
        v.metadata({ examples: ['!!!SUCCESS!!!'] }),
      ),
    }),
  ),
  v.description('The object encapsulating the output of an operation affecting the PATROL Agent.'),
)

export type ActionResponse = v.InferOutput<typeof ActionResponseSchema>

export const DeviceSummarySchema = v.partial(
  v.object({
    agentId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the PATROL Agent the device is attached to.'),
      v.metadata({ examples: [42] }),
    ),
    agentName: v.pipe(
      v.string(),
      v.description('The name of the PATROL Agent the device is attached to.'),
      v.metadata({ examples: ['name.domain'] }),
    ),
    ambientTemperature: v.pipe(v.number(), v.description('The ambient temperature of the device.')),
    collectTime: v.pipe(
      v.string(),
      v.description(
        'The collection time of the heating margin (as an Epoch time, in seconds).<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    deviceTSMOKey: v.pipe(
      v.string(),
      v.description('The TSMOKey of the device.'),
      v.metadata({ examples: ['2+501040 462'] }),
    ),
    deviceUrl: v.pipe(
      v.string(),
      v.description('The link to the device details.'),
      v.metadata({ examples: ['#/hardware-sentry/devices/42/details'] }),
    ),
    heatingMargin: v.pipe(
      v.number(),
      v.description(
        'The heating margin of the device.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginUnit: v.pipe(
      v.string(),
      v.description(
        'The unit in which the heating margin of the device is being expressed.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
      v.metadata({ examples: ['Celsius degrees'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the device.'),
      v.metadata({ examples: [42] }),
    ),
    name: v.pipe(v.string(), v.description('The ID of the device.')),
    powerConsumption: v.pipe(v.number(), v.description('The power consumption of the device.')),
    powerConsumptionUnit: v.pipe(
      v.string(),
      v.description('The unit in which the power consumption of the device is being expressed.'),
    ),
    productVersion: v.pipe(
      v.string(),
      v.description(
        "The Hardware Sentry KM version of the device's Monitor.<br><u>Note</u>:This field will only be present if a value could be found.",
      ),
    ),
    serverId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the server the device is attached to.'),
      v.metadata({ examples: [42] }),
    ),
    serverName: v.pipe(
      v.string(),
      v.description('The name of the server the device is attached to.'),
      v.metadata({ examples: ['name.domain'] }),
    ),
    sid: v.pipe(
      v.string(),
      v.description('The SID of the device.'),
      v.metadata({ examples: ['cisco-c240-imc'] }),
    ),
    type: v.picklist([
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
    ]),
    updateTimestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The data collection time (as an Epoch time, in seconds).'),
    ),
  }),
)

export type DeviceSummary = v.InferOutput<typeof DeviceSummarySchema>

export const ApplicationSummarySchema = v.partial(
  v.object({
    costUnit: v.pipe(
      v.string(),
      v.description('The currency in which all energy cost values are being expressed.'),
    ),
    deviceSummaries: v.pipe(
      v.array(DeviceSummarySchema),
      v.description(
        'The list of devices attached to the application.<br><u>Note</u>: when using the <b>Applications</b> service, this list is always empty. It is populated only when using the <b>Application Details</b> service.',
      ),
    ),
    emittedCo2Unit: v.pipe(
      v.string(),
      v.description('The unit in which all CO<sub>2</sub> emission values are being expressed.'),
    ),
    energyConsumptionUnit: v.pipe(
      v.string(),
      v.description('The unit in which all energy consumption values are being expressed.'),
    ),
    heatingMargin: v.pipe(
      v.number(),
      v.description(
        'The lowest heating margin among the heating margins of the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginCoverage: v.pipe(
      v.number(),
      v.description(
        'The percentage of devices attached to the application, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginDeviceName: v.pipe(
      v.string(),
      v.description(
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginDeviceUrl: v.pipe(
      v.string(),
      v.description(
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginUnit: v.pipe(
      v.string(),
      v.description('The unit in which the heating margin of the application is being expressed.'),
    ),
    historyParentIdKey: v.pipe(
      v.string(),
      v.description('The name of the key used to identify the application in the history table.'),
    ),
    id: v.pipe(
      v.string(),
      v.description('The ID of the application.'),
      v.metadata({ examples: ['42'] }),
    ),
    name: v.pipe(v.string(), v.description('The name of the application.')),
    numberOfDevices: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of devices attached to the application.'),
    ),
    oneDayConfidence: v.pipe(
      v.number(),
      v.description(
        'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      ),
    ),
    oneDayCost: v.pipe(
      v.number(),
      v.description(
        'The daily cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneDayEmittedCo2: v.pipe(
      v.number(),
      v.description(
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the application during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneDayEnergyConsumption: v.pipe(
      v.number(),
      v.description(
        'The quantity of energy consumed by the devices attached to the application during one day.',
      ),
    ),
    oneMonthConfidence: v.pipe(
      v.number(),
      v.description(
        'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      ),
    ),
    oneMonthCost: v.pipe(
      v.number(),
      v.description(
        'The monthly cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneMonthEmittedCo2: v.pipe(
      v.number(),
      v.description(
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the application during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneMonthEnergyConsumption: v.pipe(
      v.number(),
      v.description(
        'The quantity of energy consumed by the devices attached to the application during one month.',
      ),
    ),
    oneYearConfidence: v.pipe(
      v.number(),
      v.description(
        'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      ),
    ),
    oneYearCost: v.pipe(
      v.number(),
      v.description(
        'The yearly cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneYearEmittedCo2: v.pipe(
      v.number(),
      v.description(
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the application in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneYearEnergyConsumption: v.pipe(
      v.number(),
      v.description(
        'The quantity of energy consumed by the devices attached to the application during one year.',
      ),
    ),
    totalPowerConsumption: v.pipe(
      v.number(),
      v.description('The total power consumption of the devices attached to the application.'),
    ),
    totalPowerConsumptionUnit: v.pipe(
      v.string(),
      v.description(
        'The unit in which the total power consumption of the devices attached to the application is being expressed.',
      ),
    ),
    updateTimestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The data collection time (as an Epoch time, in seconds).'),
    ),
    url: v.pipe(
      v.string(),
      v.description('The link to the application details.'),
      v.metadata({ examples: ['#/green-it/applications/349676/details'] }),
    ),
  }),
)

export type ApplicationSummary = v.InferOutput<typeof ApplicationSummarySchema>

export const DeviceAgentSchema = v.pipe(
  v.partial(
    v.object({
      connectionStatus: v.pipe(
        v.string(),
        v.description("The status of the PATROL Agent's connection."),
        v.metadata({ examples: ['Connection Active'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the PATROL Agent.'),
        v.metadata({ examples: ['9'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The FQDN of the PATROL Agent.'),
        v.metadata({ examples: ['name.domain'] }),
      ),
      os: v.pipe(
        v.string(),
        v.description('The operating system the PATROL Agent is running on.'),
        v.metadata({ examples: ['Linux'] }),
      ),
      port: v.pipe(
        v.string(),
        v.description('The port the PATROL Agent is running on.'),
        v.metadata({ examples: ['3181'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description("The link to the 'Monitors' tab of the PATROL Agent."),
        v.metadata({ examples: ['#/devices/42/2/monitorTab'] }),
      ),
      version: v.pipe(
        v.string(),
        v.description('The version of the PATROL Agent.'),
        v.metadata({ examples: ['V11.3.02i'] }),
      ),
    }),
  ),
  v.description('Contains all information regarding a specific PATROL Agent.'),
)

export type DeviceAgent = v.InferOutput<typeof DeviceAgentSchema>

export const ErrorResponseSchema = v.partial(
  v.object({
    code: v.pipe(
      v.string(),
      v.description("The error's business identifier."),
      v.metadata({ examples: ['GENERAL_ERROR'] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of the error.'),
    ),
    message: v.pipe(
      v.string(),
      v.description('The error message.'),
      v.metadata({ examples: ['No data found'] }),
    ),
  }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const GlobalSummarySchema = v.partial(
  v.object({
    co2Emission: v.pipe(
      v.number(),
      v.description(
        'The CO<sub>2</sub> emissions for all devices. This value can be updated by users with sufficient permissions.',
      ),
    ),
    co2EmissionUnit: v.pipe(
      v.string(),
      v.description('The unit in which the CO<sub>2</sub> emission is being expressed.'),
    ),
    editable: v.pipe(
      v.boolean(),
      v.description(
        "If <em>true</em>, indicates that you do not have sufficient rights to update the global settings. However, you may still have sufficient rights to update a specific group's setting.",
      ),
    ),
    energyCost: v.pipe(
      v.number(),
      v.description(
        'The electricity rate for all devices. This value can be updated by users with sufficient permissions.',
      ),
    ),
    energyCostUnit: v.pipe(
      v.string(),
      v.description('The unit in which the electricity rate is being expressed.'),
    ),
    groupNameFilter: v.pipe(
      v.string(),
      v.description(
        'Regular expression used to filter the groups for which the power consumption will be reported.',
      ),
      v.metadata({ examples: ['Group [0-9]+'] }),
    ),
    heatingMargin: v.pipe(
      v.number(),
      v.description(
        'The lowest heating margin among the heating margins of all the devices.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginCoverage: v.pipe(
      v.number(),
      v.description(
        'The percentage of devices whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginDeviceName: v.pipe(
      v.string(),
      v.description(
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginDeviceUrl: v.pipe(
      v.string(),
      v.description(
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
      v.metadata({ examples: ['#/hardware-sentry/devices/3/details'] }),
    ),
    heatingMarginUnit: v.pipe(
      v.string(),
      v.description('The unit in which the heating margin is being expressed.'),
    ),
    id: v.pipe(
      v.string(),
      v.description('The ID of the global summary (this ID will always be "global").'),
    ),
    totalPowerConsumption: v.pipe(
      v.number(),
      v.description('The total power consumption of all the devices.'),
    ),
    totalPowerConsumptionUnit: v.pipe(
      v.string(),
      v.description('The unit in which the total power consumption is being expressed.'),
    ),
    updateTimestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The data collection time (as an Epoch time, in seconds).'),
    ),
  }),
)

export type GlobalSummary = v.InferOutput<typeof GlobalSummarySchema>

export const GroupConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      co2Emission: v.pipe(
        v.number(),
        v.description('Updates the CO<sub>2</sub> emission (unit: kg/kWh).'),
        v.metadata({ examples: [0.3] }),
      ),
      energyCost: v.pipe(
        v.number(),
        v.description('Updates the electricity rate (unit: $/kWh).'),
        v.metadata({ examples: [0.3] }),
      ),
      groupNameFilter: v.pipe(
        v.string(),
        v.description(
          'Updates the regular expression used to filter the groups for which the power consumption should be reported.',
        ),
        v.metadata({ examples: ['Group [0-9]+'] }),
      ),
    }),
  ),
  v.description(
    "The deserialized form of the <b>Energy Footprint Update</b> service's request payload.",
  ),
)

export type GroupConfiguration = v.InferOutput<typeof GroupConfigurationSchema>

export const GroupSummarySchema = v.partial(
  v.object({
    ambientTemperature: v.pipe(
      v.number(),
      v.description(
        'The average ambient temperature based on the ambient temperatures of the devices attached to the group.',
      ),
    ),
    ambientTemperatureUnit: v.pipe(
      v.string(),
      v.description('The unit in which the ambient temperature value is being expressed.'),
    ),
    co2Emission: v.pipe(
      v.number(),
      v.description(
        'The CO<sub>2</sub> emissions for all devices attached to the group. This value can be updated by users with sufficient permissions.',
      ),
    ),
    co2EmissionUnit: v.pipe(
      v.string(),
      v.description(
        'The unit in which the user-defined CO<sub>2</sub> emission value is being expressed.',
      ),
    ),
    costUnit: v.pipe(
      v.string(),
      v.description('The currency in which all energy cost values are being expressed.'),
    ),
    deviceSummaries: v.array(DeviceSummarySchema),
    editable: v.pipe(
      v.boolean(),
      v.description('The name of the key used to identify the group in the history table.'),
    ),
    emittedCo2Unit: v.pipe(
      v.string(),
      v.description('The unit in which all emitted CO<sub>2</sub> quantities are being expressed.'),
    ),
    energyConsumptionUnit: v.pipe(
      v.string(),
      v.description('The unit in which all energy consumption values are being expressed.'),
    ),
    energyCost: v.pipe(
      v.number(),
      v.description(
        'The electricity rate for all devices attached to the group. This value can be updated by users with sufficient permissions.',
      ),
    ),
    energyCostUnit: v.pipe(
      v.string(),
      v.description(
        'The unit in which th euser-defined electricity rate value is being expressed.',
      ),
    ),
    heatingMargin: v.pipe(
      v.number(),
      v.description(
        'The lowest heating margin among the heating margins of the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginCoverage: v.pipe(
      v.number(),
      v.description(
        'The percentage of devices attached to the group, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginDeviceName: v.pipe(
      v.string(),
      v.description(
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginDeviceUrl: v.pipe(
      v.string(),
      v.description(
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginUnit: v.pipe(
      v.string(),
      v.description('The unit in which the heating margin of the group is being expressed.'),
    ),
    historyParentIdKey: v.string(),
    id: v.pipe(v.string(), v.description('The ID of the group.'), v.metadata({ examples: ['42'] })),
    name: v.pipe(v.string(), v.description('The name of the group.')),
    numberOfDevices: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of devices attached to the group.'),
    ),
    oneDayConfidence: v.pipe(
      v.number(),
      v.description(
        'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      ),
    ),
    oneDayCost: v.pipe(
      v.number(),
      v.description(
        'The daily cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneDayEmittedCo2: v.pipe(
      v.number(),
      v.description(
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the group during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneDayEnergyConsumption: v.pipe(
      v.number(),
      v.description(
        'The quantity of energy consumed by the devices attached to the group during one day.',
      ),
    ),
    oneMonthConfidence: v.pipe(
      v.number(),
      v.description(
        'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      ),
    ),
    oneMonthCost: v.pipe(
      v.number(),
      v.description(
        'The monthly cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneMonthEmittedCo2: v.pipe(
      v.number(),
      v.description(
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the group during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneMonthEnergyConsumption: v.pipe(
      v.number(),
      v.description(
        'The quantity of energy consumed by the devices attached to the group during one month.',
      ),
    ),
    oneYearConfidence: v.pipe(
      v.number(),
      v.description(
        'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      ),
    ),
    oneYearCost: v.pipe(
      v.number(),
      v.description(
        'The yearly cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneYearEmittedCo2: v.pipe(
      v.number(),
      v.description(
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the group in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneYearEnergyConsumption: v.pipe(
      v.number(),
      v.description(
        'The quantity of energy consumed by the devices attached to the group during one year.',
      ),
    ),
    serverId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the server the group is attached to.'),
      v.metadata({ examples: [42] }),
    ),
    totalPowerConsumption: v.pipe(
      v.number(),
      v.description('The total power consumption of the devices attached to the group.'),
    ),
    totalPowerConsumptionUnit: v.pipe(
      v.string(),
      v.description(
        'The unit in which the total power consumption of the devices attached to the group is being expressed.',
      ),
    ),
    updateTimestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The data collection time (as an Epoch time, in seconds).'),
    ),
    url: v.pipe(
      v.string(),
      v.description('The link to the group details.'),
      v.metadata({ examples: ['#/green-it/groups/13/details'] }),
    ),
  }),
)

export type GroupSummary = v.InferOutput<typeof GroupSummarySchema>

export const ReinitializeActionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      resetAlertActions: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description(
          'When set to <em>1</em>, removes all manually set Alert Actions and reverts to basic default actions i.e. trigger a PATROL event and annotate a parameter graph.',
        ),
        v.metadata({ examples: [1] }),
      ),
      resetAlertAfterNTimes: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description(
          'When set to <em>1</em>, resets the number of times thresholds can be breached before triggering an alert to their default values (1 time) for numeric, discrete, connector status and present parameters.',
        ),
        v.metadata({ examples: [1] }),
      ),
      resetDebugMode: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description(
          'When set to <em>1</em>, deactivates the debug mode when it was manually enabled.',
        ),
        v.metadata({ examples: [1] }),
      ),
      resetDiscoveryAndPollingIntervals: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description(
          'When set to <em>1</em>, removes all user-defined frequencies for discovery and polling processes to their default values (respectively 1 hour and 2 minutes).',
        ),
        v.metadata({ examples: [1] }),
      ),
      resetJavaSettings: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description(
          'When set to <em>1</em>, removes the custom Java settings (path and credentials). The KM will try to automatically find a suitable JRE.',
        ),
        v.metadata({ examples: [1] }),
      ),
      resetOtherAlertSettings: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description(
          'When set to <em>1</em>, reverts any manually performed configuration changes to the default Hardware Sentry values.',
        ),
        v.metadata({ examples: [1] }),
      ),
      resetRemovedPausedObjectList: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description(
          'When set to <em>1</em>, reactivates the monitoring of all paused or removed objects.',
        ),
        v.metadata({ examples: [1] }),
      ),
      resetReportSettings: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description('When set to <em>1</em>, clears the report schedule.'),
        v.metadata({ examples: [1] }),
      ),
      resetThresholds: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description('When set to <em>1</em>, resets all thresholds.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description("The deserialized form of the <b>Reinitialize</b> service's request payload."),
)

export type ReinitializeActionConfiguration = v.InferOutput<
  typeof ReinitializeActionConfigurationSchema
>

export const ResultPageSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(v.partial(v.object({}))),
        v.description('The list of currently accessible results.'),
      ),
      restrictedRights: v.pipe(
        v.boolean(),
        v.description(
          'If <em>true</em>, indicates that you are denied access to part of, or all the results.',
        ),
        v.metadata({ examples: [false] }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The total number of accessible results, including the results not listed in <em>items</em>.',
        ),
      ),
    }),
  ),
  v.description('Encapsulates a list of results.'),
)

export type ResultPage = v.InferOutput<typeof ResultPageSchema>

export const ServiceSummarySchema = v.partial(
  v.object({
    costUnit: v.pipe(
      v.string(),
      v.description('The currency in which all energy cost values are being expressed.'),
    ),
    deviceSummaries: v.pipe(
      v.array(DeviceSummarySchema),
      v.description(
        'The list of devices attached to the service.<br><u>Note</u>: when using the <b>Services</b> service, this list is always empty. It is populated only when using the <b>Service Details</b> service.',
      ),
    ),
    emittedCo2Unit: v.pipe(
      v.string(),
      v.description('The unit in which all CO<sub>2</sub> emission values are being expressed.'),
    ),
    energyConsumptionUnit: v.pipe(
      v.string(),
      v.description('The unit in which all energy consumption values are being expressed.'),
    ),
    heatingMargin: v.pipe(
      v.number(),
      v.description(
        'The lowest heating margin among the heating margins of the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginCoverage: v.pipe(
      v.number(),
      v.description(
        'The percentage of devices attached to the service, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginDeviceName: v.pipe(
      v.string(),
      v.description(
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginDeviceUrl: v.pipe(
      v.string(),
      v.description(
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      ),
    ),
    heatingMarginUnit: v.pipe(
      v.string(),
      v.description('The unit in which the heating margin of the service is being expressed.'),
    ),
    historyParentIdKey: v.pipe(
      v.string(),
      v.description('The name of the key used to identify the service in the history table.'),
    ),
    id: v.pipe(
      v.string(),
      v.description('The ID of the service.'),
      v.metadata({ examples: ['2+mc.pncell_dev-tsim.internal.sentrysoftware.net.1f485a2f.0'] }),
    ),
    name: v.pipe(v.string(), v.description('The name of the service.')),
    numberOfDevices: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of devices attached to the service.'),
    ),
    oneDayConfidence: v.pipe(
      v.number(),
      v.description(
        'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      ),
    ),
    oneDayCost: v.pipe(
      v.number(),
      v.description(
        'The daily cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneDayEmittedCo2: v.pipe(
      v.number(),
      v.description(
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the service during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneDayEnergyConsumption: v.pipe(
      v.number(),
      v.description(
        'The quantity of energy consumed by the devices attached to the service during one day.',
      ),
    ),
    oneMonthConfidence: v.pipe(
      v.number(),
      v.description(
        'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      ),
    ),
    oneMonthCost: v.pipe(
      v.number(),
      v.description(
        'The monthly cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneMonthEmittedCo2: v.pipe(
      v.number(),
      v.description(
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the service during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneMonthEnergyConsumption: v.pipe(
      v.number(),
      v.description(
        'The quantity of energy consumed by the devices attached to the service during one month.',
      ),
    ),
    oneYearConfidence: v.pipe(
      v.number(),
      v.description(
        'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      ),
    ),
    oneYearCost: v.pipe(
      v.number(),
      v.description(
        'The yearly cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneYearEmittedCo2: v.pipe(
      v.number(),
      v.description(
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the service in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
      ),
    ),
    oneYearEnergyConsumption: v.pipe(
      v.number(),
      v.description(
        'The quantity of energy consumed by the devices attached to the service during one year.',
      ),
    ),
    providerId: v.pipe(
      v.string(),
      v.description('The ID of the server providing the service.'),
      v.metadata({ examples: ['42'] }),
    ),
    totalPowerConsumption: v.pipe(
      v.number(),
      v.description('The total power consumption of the devices attached to the service.'),
    ),
    totalPowerConsumptionUnit: v.pipe(
      v.string(),
      v.description(
        'The unit in which the total power consumption of the devices attached to the service is being expressed.',
      ),
    ),
    updateTimestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The data collection time (as an Epoch time, in seconds).'),
    ),
    url: v.pipe(
      v.string(),
      v.description('The link to the service details.'),
      v.metadata({
        examples: [
          '#/green-it/services/2+mc.pncell_dev-tsim.internal.sentrysoftware.net.1f485a2f.0/details',
        ],
      }),
    ),
  }),
)

export type ServiceSummary = v.InferOutput<typeof ServiceSummarySchema>

export const CookieSecurityScheme = { in: 'header', name: 'Cookie', type: 'apiKey' }

export const postHardwareActionsDeviceIdCollectNowHandler = defineHandler({
  param: v.object({
    deviceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({ monitorClass: v.string() }),
})

export const postHardwareActionsDeviceIdRediscoverHandler = defineHandler({
  param: v.object({
    deviceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postHardwareActionsDeviceIdReinitializeHandler = defineHandler({
  param: v.object({
    deviceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: ReinitializeActionConfigurationSchema,
})

export const postHardwareActionsDeviceIdRemoveHandler = defineHandler({
  param: v.object({
    deviceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({ monitorClass: v.string(), monitorSid: v.string() }),
})

export const postHardwareActionsDeviceIdResetErrorCountHandler = defineHandler({
  param: v.object({
    deviceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({ monitorClass: v.string(), monitorSid: v.string() }),
})

export const getHardwareApplicationsHandler = defineHandler({
  query: v.object({
    page: v.optional(v.string(), '0'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
    sort: v.optional(v.string(), 'name'),
  }),
})

export const getHardwareApplicationsApplicationIdHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
})

export const getHardwareDeviceMonitorsDeviceIdHandler = defineHandler({
  param: v.object({
    deviceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getHardwareDevicesHandler = defineHandler({
  query: v.object({
    page: v.optional(v.string(), '0'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
    sort: v.optional(v.string(), 'name'),
    groupId: v.optional(v.string()),
    applicationId: v.optional(v.string()),
    serviceId: v.optional(v.string()),
  }),
})

export const getHardwareDevicesSummaryHandler = defineHandler({})

export const getHardwareDevicesDeviceIdHandler = defineHandler({
  param: v.object({
    deviceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getHardwareDevicesDeviceIdAgentHandler = defineHandler({
  param: v.object({
    deviceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getHardwareDevicesDeviceIdAgentDevicesHandler = defineHandler({
  param: v.object({
    deviceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getHardwareDevicesDeviceIdParameterHistoryHandler = defineHandler({
  param: v.object({
    deviceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    parameterName: v.string(),
    monitorType: v.string(),
    from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    monitorSid: v.optional(v.string()),
  }),
})

export const getHardwareEnergyUsageDeviceIdHandler = defineHandler({
  param: v.object({
    deviceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    rollPeriod: v.optional(
      v.picklist(['ONE_DAY', 'ONE_WEEK', 'ONE_MONTH', 'SIX_MONTHS', 'ONE_YEAR']),
      'ONE_DAY',
    ),
    basis: v.optional(v.picklist(['MONTHLY', 'DAILY', 'HOURLY']), 'HOURLY'),
  }),
})

export const getHardwareGroupsHandler = defineHandler({
  query: v.object({
    page: v.optional(v.string(), '0'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
    sort: v.optional(v.string(), 'name'),
  }),
})

export const getHardwareGroupsGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
})

export const putHardwareGroupsGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  json: GroupConfigurationSchema,
})

export const getHardwareHeatingMarginDevicesHandler = defineHandler({
  query: v.object({
    covered: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    page: v.optional(v.string(), '0'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
    sort: v.optional(v.string(), 'name'),
    groupId: v.optional(v.string()),
    applicationId: v.optional(v.string()),
    serviceId: v.optional(v.string()),
  }),
})

export const getHardwareHistoryHandler = defineHandler({
  query: v.partial(
    v.object({
      groupId: v.string(),
      applicationId: v.string(),
      serviceId: v.string(),
      from: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      to: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
})

export const getHardwareSearchDevicesHandler = defineHandler({
  query: v.object({
    searchTerms: v.string(),
    groupId: v.optional(v.string()),
    applicationId: v.optional(v.string()),
    serviceId: v.optional(v.string()),
    page: v.optional(v.string(), '0'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
})

export const getHardwareServicesHandler = defineHandler({
  query: v.object({
    page: v.optional(v.string(), '0'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
    sort: v.optional(v.string(), 'name'),
  }),
})

export const getHardwareServicesServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
})
