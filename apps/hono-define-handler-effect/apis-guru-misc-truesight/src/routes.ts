import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActionResponseSchema = Schema.Struct({
  pslOutput: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The output of the underlying PSL operation.',
      jsonSchemaExamples: ['!!!SUCCESS!!!'],
    }),
  ),
}).annotate({
  description: 'The object encapsulating the output of an operation affecting the PATROL Agent.',
})

export type ActionResponse = Schema.Schema.Type<typeof ActionResponseSchema>

export const DeviceSummarySchema = Schema.Struct({
  agentId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the PATROL Agent the device is attached to.',
      jsonSchemaExamples: [42],
    }),
  ),
  agentName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the PATROL Agent the device is attached to.',
      jsonSchemaExamples: ['name.domain'],
    }),
  ),
  ambientTemperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The ambient temperature of the device.' }),
  ),
  collectTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The collection time of the heating margin (as an Epoch time, in seconds).<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  deviceTSMOKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The TSMOKey of the device.',
      jsonSchemaExamples: ['2+501040 462'],
    }),
  ),
  deviceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The link to the device details.',
      jsonSchemaExamples: ['#/hardware-sentry/devices/42/details'],
    }),
  ),
  heatingMargin: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The heating margin of the device.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unit in which the heating margin of the device is being expressed.<br><u>Note</u>:This field will only be present if a value could be found.',
      jsonSchemaExamples: ['Celsius degrees'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the device.',
      jsonSchemaExamples: [42],
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device.' })),
  powerConsumption: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The power consumption of the device.' }),
  ),
  powerConsumptionUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which the power consumption of the device is being expressed.',
    }),
  ),
  productVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Hardware Sentry KM version of the device's Monitor.<br><u>Note</u>:This field will only be present if a value could be found.",
    }),
  ),
  serverId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the server the device is attached to.',
      jsonSchemaExamples: [42],
    }),
  ),
  serverName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the server the device is attached to.',
      jsonSchemaExamples: ['name.domain'],
    }),
  ),
  sid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The SID of the device.',
      jsonSchemaExamples: ['cisco-c240-imc'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
  ),
  updateTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The data collection time (as an Epoch time, in seconds).' }),
  ),
})

export type DeviceSummary = Schema.Schema.Type<typeof DeviceSummarySchema>

export const ApplicationSummarySchema = Schema.Struct({
  costUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency in which all energy cost values are being expressed.',
    }),
  ),
  deviceSummaries: Schema.optionalKey(
    Schema.Array(DeviceSummarySchema).annotate({
      description:
        'The list of devices attached to the application.<br><u>Note</u>: when using the <b>Applications</b> service, this list is always empty. It is populated only when using the <b>Application Details</b> service.',
    }),
  ),
  emittedCo2Unit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which all CO<sub>2</sub> emission values are being expressed.',
    }),
  ),
  energyConsumptionUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which all energy consumption values are being expressed.',
    }),
  ),
  heatingMargin: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The lowest heating margin among the heating margins of the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginCoverage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percentage of devices attached to the application, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which the heating margin of the application is being expressed.',
    }),
  ),
  historyParentIdKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the key used to identify the application in the history table.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the application.',
      jsonSchemaExamples: ['42'],
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the application.' })),
  numberOfDevices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of devices attached to the application.',
    }),
  ),
  oneDayConfidence: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneDayCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The daily cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneDayEmittedCo2: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the application during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneDayEnergyConsumption: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of energy consumed by the devices attached to the application during one day.',
    }),
  ),
  oneMonthConfidence: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneMonthCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The monthly cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneMonthEmittedCo2: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the application during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneMonthEnergyConsumption: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of energy consumed by the devices attached to the application during one month.',
    }),
  ),
  oneYearConfidence: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneYearCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The yearly cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneYearEmittedCo2: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the application in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneYearEnergyConsumption: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of energy consumed by the devices attached to the application during one year.',
    }),
  ),
  totalPowerConsumption: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total power consumption of the devices attached to the application.',
    }),
  ),
  totalPowerConsumptionUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unit in which the total power consumption of the devices attached to the application is being expressed.',
    }),
  ),
  updateTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The data collection time (as an Epoch time, in seconds).' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The link to the application details.',
      jsonSchemaExamples: ['#/green-it/applications/349676/details'],
    }),
  ),
})

export type ApplicationSummary = Schema.Schema.Type<typeof ApplicationSummarySchema>

export const DeviceAgentSchema = Schema.Struct({
  connectionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status of the PATROL Agent's connection.",
      jsonSchemaExamples: ['Connection Active'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the PATROL Agent.',
      jsonSchemaExamples: ['9'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The FQDN of the PATROL Agent.',
      jsonSchemaExamples: ['name.domain'],
    }),
  ),
  os: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The operating system the PATROL Agent is running on.',
      jsonSchemaExamples: ['Linux'],
    }),
  ),
  port: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The port the PATROL Agent is running on.',
      jsonSchemaExamples: ['3181'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The link to the 'Monitors' tab of the PATROL Agent.",
      jsonSchemaExamples: ['#/devices/42/2/monitorTab'],
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the PATROL Agent.',
      jsonSchemaExamples: ['V11.3.02i'],
    }),
  ),
}).annotate({ description: 'Contains all information regarding a specific PATROL Agent.' })

export type DeviceAgent = Schema.Schema.Type<typeof DeviceAgentSchema>

export const ErrorResponseSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The error's business identifier.",
      jsonSchemaExamples: ['GENERAL_ERROR'],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp of the error.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message.',
      jsonSchemaExamples: ['No data found'],
    }),
  ),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const GlobalSummarySchema = Schema.Struct({
  co2Emission: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The CO<sub>2</sub> emissions for all devices. This value can be updated by users with sufficient permissions.',
    }),
  ),
  co2EmissionUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which the CO<sub>2</sub> emission is being expressed.',
    }),
  ),
  editable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If <em>true</em>, indicates that you do not have sufficient rights to update the global settings. However, you may still have sufficient rights to update a specific group's setting.",
    }),
  ),
  energyCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The electricity rate for all devices. This value can be updated by users with sufficient permissions.',
    }),
  ),
  energyCostUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which the electricity rate is being expressed.',
    }),
  ),
  groupNameFilter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Regular expression used to filter the groups for which the power consumption will be reported.',
      jsonSchemaExamples: ['Group [0-9]+'],
    }),
  ),
  heatingMargin: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The lowest heating margin among the heating margins of all the devices.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginCoverage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percentage of devices whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      jsonSchemaExamples: ['#/hardware-sentry/devices/3/details'],
    }),
  ),
  heatingMarginUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which the heating margin is being expressed.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the global summary (this ID will always be "global").',
    }),
  ),
  totalPowerConsumption: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total power consumption of all the devices.' }),
  ),
  totalPowerConsumptionUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which the total power consumption is being expressed.',
    }),
  ),
  updateTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The data collection time (as an Epoch time, in seconds).' }),
  ),
})

export type GlobalSummary = Schema.Schema.Type<typeof GlobalSummarySchema>

export const GroupConfigurationSchema = Schema.Struct({
  co2Emission: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Updates the CO<sub>2</sub> emission (unit: kg/kWh).',
      jsonSchemaExamples: [0.3],
    }),
  ),
  energyCost: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Updates the electricity rate (unit: $/kWh).',
      jsonSchemaExamples: [0.3],
    }),
  ),
  groupNameFilter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Updates the regular expression used to filter the groups for which the power consumption should be reported.',
      jsonSchemaExamples: ['Group [0-9]+'],
    }),
  ),
}).annotate({
  description:
    "The deserialized form of the <b>Energy Footprint Update</b> service's request payload.",
})

export type GroupConfiguration = Schema.Schema.Type<typeof GroupConfigurationSchema>

export const GroupSummarySchema = Schema.Struct({
  ambientTemperature: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The average ambient temperature based on the ambient temperatures of the devices attached to the group.',
    }),
  ),
  ambientTemperatureUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which the ambient temperature value is being expressed.',
    }),
  ),
  co2Emission: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The CO<sub>2</sub> emissions for all devices attached to the group. This value can be updated by users with sufficient permissions.',
    }),
  ),
  co2EmissionUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unit in which the user-defined CO<sub>2</sub> emission value is being expressed.',
    }),
  ),
  costUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency in which all energy cost values are being expressed.',
    }),
  ),
  deviceSummaries: Schema.optionalKey(Schema.Array(DeviceSummarySchema)),
  editable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The name of the key used to identify the group in the history table.',
    }),
  ),
  emittedCo2Unit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which all emitted CO<sub>2</sub> quantities are being expressed.',
    }),
  ),
  energyConsumptionUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which all energy consumption values are being expressed.',
    }),
  ),
  energyCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The electricity rate for all devices attached to the group. This value can be updated by users with sufficient permissions.',
    }),
  ),
  energyCostUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which th euser-defined electricity rate value is being expressed.',
    }),
  ),
  heatingMargin: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The lowest heating margin among the heating margins of the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginCoverage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percentage of devices attached to the group, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which the heating margin of the group is being expressed.',
    }),
  ),
  historyParentIdKey: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the group.', jsonSchemaExamples: ['42'] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the group.' })),
  numberOfDevices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of devices attached to the group.',
    }),
  ),
  oneDayConfidence: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneDayCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The daily cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneDayEmittedCo2: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the group during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneDayEnergyConsumption: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of energy consumed by the devices attached to the group during one day.',
    }),
  ),
  oneMonthConfidence: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneMonthCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The monthly cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneMonthEmittedCo2: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the group during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneMonthEnergyConsumption: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of energy consumed by the devices attached to the group during one month.',
    }),
  ),
  oneYearConfidence: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneYearCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The yearly cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneYearEmittedCo2: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the group in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneYearEnergyConsumption: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of energy consumed by the devices attached to the group during one year.',
    }),
  ),
  serverId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the server the group is attached to.',
      jsonSchemaExamples: [42],
    }),
  ),
  totalPowerConsumption: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total power consumption of the devices attached to the group.',
    }),
  ),
  totalPowerConsumptionUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unit in which the total power consumption of the devices attached to the group is being expressed.',
    }),
  ),
  updateTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The data collection time (as an Epoch time, in seconds).' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The link to the group details.',
      jsonSchemaExamples: ['#/green-it/groups/13/details'],
    }),
  ),
})

export type GroupSummary = Schema.Schema.Type<typeof GroupSummarySchema>

export const ReinitializeActionConfigurationSchema = Schema.Struct({
  resetAlertActions: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'When set to <em>1</em>, removes all manually set Alert Actions and reverts to basic default actions i.e. trigger a PATROL event and annotate a parameter graph.',
      jsonSchemaExamples: [1],
    }),
  ),
  resetAlertAfterNTimes: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'When set to <em>1</em>, resets the number of times thresholds can be breached before triggering an alert to their default values (1 time) for numeric, discrete, connector status and present parameters.',
      jsonSchemaExamples: [1],
    }),
  ),
  resetDebugMode: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'When set to <em>1</em>, deactivates the debug mode when it was manually enabled.',
      jsonSchemaExamples: [1],
    }),
  ),
  resetDiscoveryAndPollingIntervals: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'When set to <em>1</em>, removes all user-defined frequencies for discovery and polling processes to their default values (respectively 1 hour and 2 minutes).',
      jsonSchemaExamples: [1],
    }),
  ),
  resetJavaSettings: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'When set to <em>1</em>, removes the custom Java settings (path and credentials). The KM will try to automatically find a suitable JRE.',
      jsonSchemaExamples: [1],
    }),
  ),
  resetOtherAlertSettings: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'When set to <em>1</em>, reverts any manually performed configuration changes to the default Hardware Sentry values.',
      jsonSchemaExamples: [1],
    }),
  ),
  resetRemovedPausedObjectList: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'When set to <em>1</em>, reactivates the monitoring of all paused or removed objects.',
      jsonSchemaExamples: [1],
    }),
  ),
  resetReportSettings: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'When set to <em>1</em>, clears the report schedule.',
      jsonSchemaExamples: [1],
    }),
  ),
  resetThresholds: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'When set to <em>1</em>, resets all thresholds.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({
  description: "The deserialized form of the <b>Reinitialize</b> service's request payload.",
})

export type ReinitializeActionConfiguration = Schema.Schema.Type<
  typeof ReinitializeActionConfigurationSchema
>

export const ResultPageSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The list of currently accessible results.',
    }),
  ),
  restrictedRights: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If <em>true</em>, indicates that you are denied access to part of, or all the results.',
      jsonSchemaExamples: [false],
    }),
  ),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The total number of accessible results, including the results not listed in <em>items</em>.',
      }),
  ),
}).annotate({ description: 'Encapsulates a list of results.' })

export type ResultPage = Schema.Schema.Type<typeof ResultPageSchema>

export const ServiceSummarySchema = Schema.Struct({
  costUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency in which all energy cost values are being expressed.',
    }),
  ),
  deviceSummaries: Schema.optionalKey(
    Schema.Array(DeviceSummarySchema).annotate({
      description:
        'The list of devices attached to the service.<br><u>Note</u>: when using the <b>Services</b> service, this list is always empty. It is populated only when using the <b>Service Details</b> service.',
    }),
  ),
  emittedCo2Unit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which all CO<sub>2</sub> emission values are being expressed.',
    }),
  ),
  energyConsumptionUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which all energy consumption values are being expressed.',
    }),
  ),
  heatingMargin: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The lowest heating margin among the heating margins of the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginCoverage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percentage of devices attached to the service, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit in which the heating margin of the service is being expressed.',
    }),
  ),
  historyParentIdKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the key used to identify the service in the history table.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the service.',
      jsonSchemaExamples: ['2+mc.pncell_dev-tsim.internal.sentrysoftware.net.1f485a2f.0'],
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the service.' })),
  numberOfDevices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of devices attached to the service.',
    }),
  ),
  oneDayConfidence: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneDayCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The daily cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneDayEmittedCo2: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the service during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneDayEnergyConsumption: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of energy consumed by the devices attached to the service during one day.',
    }),
  ),
  oneMonthConfidence: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneMonthCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The monthly cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneMonthEmittedCo2: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the service during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneMonthEnergyConsumption: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of energy consumed by the devices attached to the service during one month.',
    }),
  ),
  oneYearConfidence: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneYearCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The yearly cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneYearEmittedCo2: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the service in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneYearEnergyConsumption: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of energy consumed by the devices attached to the service during one year.',
    }),
  ),
  providerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the server providing the service.',
      jsonSchemaExamples: ['42'],
    }),
  ),
  totalPowerConsumption: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total power consumption of the devices attached to the service.',
    }),
  ),
  totalPowerConsumptionUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unit in which the total power consumption of the devices attached to the service is being expressed.',
    }),
  ),
  updateTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The data collection time (as an Epoch time, in seconds).' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The link to the service details.',
      jsonSchemaExamples: [
        '#/green-it/services/2+mc.pncell_dev-tsim.internal.sentrysoftware.net.1f485a2f.0/details',
      ],
    }),
  ),
})

export type ServiceSummary = Schema.Schema.Type<typeof ServiceSummarySchema>

export const CookieSecurityScheme = { in: 'header', name: 'Cookie', type: 'apiKey' }

export const postHardwareActionsDeviceIdCollectNowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ monitorClass: Schema.String })),
})

export const postHardwareActionsDeviceIdRediscoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postHardwareActionsDeviceIdReinitializeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReinitializeActionConfigurationSchema),
})

export const postHardwareActionsDeviceIdRemoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ monitorClass: Schema.String, monitorSid: Schema.String }),
  ),
})

export const postHardwareActionsDeviceIdResetErrorCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ monitorClass: Schema.String, monitorSid: Schema.String }),
  ),
})

export const getHardwareApplicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
    }),
  ),
})

export const getHardwareApplicationsApplicationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String })),
})

export const getHardwareDeviceMonitorsDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getHardwareDevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      groupId: Schema.optionalKey(Schema.String),
      applicationId: Schema.optionalKey(Schema.String),
      serviceId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getHardwareDevicesSummaryHandler = defineHandler({})

export const getHardwareDevicesDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getHardwareDevicesDeviceIdAgentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getHardwareDevicesDeviceIdAgentDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getHardwareDevicesDeviceIdParameterHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      parameterName: Schema.String,
      monitorType: Schema.String,
      from: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      to: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      monitorSid: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getHardwareEnergyUsageDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rollPeriod: Schema.Literals([
        'ONE_DAY',
        'ONE_WEEK',
        'ONE_MONTH',
        'SIX_MONTHS',
        'ONE_YEAR',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ONE_DAY'))),
      basis: Schema.Literals(['MONTHLY', 'DAILY', 'HOURLY']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('HOURLY')),
      ),
    }),
  ),
})

export const getHardwareGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
    }),
  ),
})

export const getHardwareGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
})

export const putHardwareGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
  json: Schema.toStandardSchemaV1(GroupConfigurationSchema),
})

export const getHardwareHeatingMarginDevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      covered: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      groupId: Schema.optionalKey(Schema.String),
      applicationId: Schema.optionalKey(Schema.String),
      serviceId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getHardwareHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupId: Schema.optionalKey(Schema.String),
      applicationId: Schema.optionalKey(Schema.String),
      serviceId: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      to: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const getHardwareSearchDevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      searchTerms: Schema.String,
      groupId: Schema.optionalKey(Schema.String),
      applicationId: Schema.optionalKey(Schema.String),
      serviceId: Schema.optionalKey(Schema.String),
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
})

export const getHardwareServicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
    }),
  ),
})

export const getHardwareServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
})
