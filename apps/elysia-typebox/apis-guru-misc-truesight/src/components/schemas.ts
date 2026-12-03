import { t } from 'elysia'

export const ActionResponseSchema = t.Object(
  {
    pslOutput: t.Optional(
      t.String({
        example: '!!!SUCCESS!!!',
        description: 'The output of the underlying PSL operation.',
      }),
    ),
  },
  {
    description: 'The object encapsulating the output of an operation affecting the PATROL Agent.',
  },
)

export const DeviceSummarySchema = t.Object({
  agentId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 42,
      description: 'The ID of the PATROL Agent the device is attached to.',
    }),
  ),
  agentName: t.Optional(
    t.String({
      example: 'name.domain',
      description: 'The name of the PATROL Agent the device is attached to.',
    }),
  ),
  ambientTemperature: t.Optional(
    t.Number({ format: 'double', description: 'The ambient temperature of the device.' }),
  ),
  collectTime: t.Optional(
    t.String({
      description:
        'The collection time of the heating margin (as an Epoch time, in seconds).<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  deviceTSMOKey: t.Optional(
    t.String({ example: '2+501040 462', description: 'The TSMOKey of the device.' }),
  ),
  deviceUrl: t.Optional(
    t.String({
      example: '#/hardware-sentry/devices/42/details',
      description: 'The link to the device details.',
    }),
  ),
  heatingMargin: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The heating margin of the device.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginUnit: t.Optional(
    t.String({
      example: 'Celsius degrees',
      description:
        'The unit in which the heating margin of the device is being expressed.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 42,
      description: 'The ID of the device.',
    }),
  ),
  name: t.Optional(t.String({ description: 'The ID of the device.' })),
  powerConsumption: t.Optional(
    t.Number({ format: 'double', description: 'The power consumption of the device.' }),
  ),
  powerConsumptionUnit: t.Optional(
    t.String({
      description: 'The unit in which the power consumption of the device is being expressed.',
    }),
  ),
  productVersion: t.Optional(
    t.String({
      description:
        "The Hardware Sentry KM version of the device's Monitor.<br><u>Note</u>:This field will only be present if a value could be found.",
    }),
  ),
  serverId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 42,
      description: 'The ID of the server the device is attached to.',
    }),
  ),
  serverName: t.Optional(
    t.String({
      example: 'name.domain',
      description: 'The name of the server the device is attached to.',
    }),
  ),
  sid: t.Optional(t.String({ example: 'cisco-c240-imc', description: 'The SID of the device.' })),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  updateTimestamp: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The data collection time (as an Epoch time, in seconds).',
    }),
  ),
})

export const ApplicationSummarySchema = t.Object({
  costUnit: t.Optional(
    t.String({ description: 'The currency in which all energy cost values are being expressed.' }),
  ),
  deviceSummaries: t.Optional(
    t.Array(DeviceSummarySchema, {
      description:
        'The list of devices attached to the application.<br><u>Note</u>: when using the <b>Applications</b> service, this list is always empty. It is populated only when using the <b>Application Details</b> service.',
    }),
  ),
  emittedCo2Unit: t.Optional(
    t.String({
      description: 'The unit in which all CO<sub>2</sub> emission values are being expressed.',
    }),
  ),
  energyConsumptionUnit: t.Optional(
    t.String({
      description: 'The unit in which all energy consumption values are being expressed.',
    }),
  ),
  heatingMargin: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The lowest heating margin among the heating margins of the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginCoverage: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The percentage of devices attached to the application, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceName: t.Optional(
    t.String({
      description:
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceUrl: t.Optional(
    t.String({
      description:
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginUnit: t.Optional(
    t.String({
      description: 'The unit in which the heating margin of the application is being expressed.',
    }),
  ),
  historyParentIdKey: t.Optional(
    t.String({
      description: 'The name of the key used to identify the application in the history table.',
    }),
  ),
  id: t.Optional(t.String({ example: '42', description: 'The ID of the application.' })),
  name: t.Optional(t.String({ description: 'The name of the application.' })),
  numberOfDevices: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of devices attached to the application.',
    }),
  ),
  oneDayConfidence: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneDayCost: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The daily cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneDayEmittedCo2: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the application during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneDayEnergyConsumption: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of energy consumed by the devices attached to the application during one day.',
    }),
  ),
  oneMonthConfidence: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneMonthCost: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The monthly cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneMonthEmittedCo2: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the application during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneMonthEnergyConsumption: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of energy consumed by the devices attached to the application during one month.',
    }),
  ),
  oneYearConfidence: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneYearCost: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The yearly cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneYearEmittedCo2: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the application in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneYearEnergyConsumption: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of energy consumed by the devices attached to the application during one year.',
    }),
  ),
  totalPowerConsumption: t.Optional(
    t.Number({
      format: 'double',
      description: 'The total power consumption of the devices attached to the application.',
    }),
  ),
  totalPowerConsumptionUnit: t.Optional(
    t.String({
      description:
        'The unit in which the total power consumption of the devices attached to the application is being expressed.',
    }),
  ),
  updateTimestamp: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The data collection time (as an Epoch time, in seconds).',
    }),
  ),
  url: t.Optional(
    t.String({
      example: '#/green-it/applications/349676/details',
      description: 'The link to the application details.',
    }),
  ),
})

export const DeviceAgentSchema = t.Object(
  {
    connectionStatus: t.Optional(
      t.String({
        example: 'Connection Active',
        description: "The status of the PATROL Agent's connection.",
      }),
    ),
    id: t.Optional(t.String({ example: '9', description: 'The ID of the PATROL Agent.' })),
    name: t.Optional(
      t.String({ example: 'name.domain', description: 'The FQDN of the PATROL Agent.' }),
    ),
    os: t.Optional(
      t.String({
        example: 'Linux',
        description: 'The operating system the PATROL Agent is running on.',
      }),
    ),
    port: t.Optional(
      t.String({ example: '3181', description: 'The port the PATROL Agent is running on.' }),
    ),
    url: t.Optional(
      t.String({
        example: '#/devices/42/2/monitorTab',
        description: "The link to the 'Monitors' tab of the PATROL Agent.",
      }),
    ),
    version: t.Optional(
      t.String({ example: 'V11.3.02i', description: 'The version of the PATROL Agent.' }),
    ),
  },
  { description: 'Contains all information regarding a specific PATROL Agent.' },
)

export const ErrorResponseSchema = t.Object({
  code: t.Optional(
    t.String({ example: 'GENERAL_ERROR', description: "The error's business identifier." }),
  ),
  date: t.Optional(t.Date({ description: 'The timestamp of the error.' })),
  message: t.Optional(t.String({ example: 'No data found', description: 'The error message.' })),
})

export const GlobalSummarySchema = t.Object({
  co2Emission: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The CO<sub>2</sub> emissions for all devices. This value can be updated by users with sufficient permissions.',
    }),
  ),
  co2EmissionUnit: t.Optional(
    t.String({ description: 'The unit in which the CO<sub>2</sub> emission is being expressed.' }),
  ),
  editable: t.Optional(
    t.Boolean({
      description:
        "If <em>true</em>, indicates that you do not have sufficient rights to update the global settings. However, you may still have sufficient rights to update a specific group's setting.",
    }),
  ),
  energyCost: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The electricity rate for all devices. This value can be updated by users with sufficient permissions.',
    }),
  ),
  energyCostUnit: t.Optional(
    t.String({ description: 'The unit in which the electricity rate is being expressed.' }),
  ),
  groupNameFilter: t.Optional(
    t.String({
      example: 'Group [0-9]+',
      description:
        'Regular expression used to filter the groups for which the power consumption will be reported.',
    }),
  ),
  heatingMargin: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The lowest heating margin among the heating margins of all the devices.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginCoverage: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The percentage of devices whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceName: t.Optional(
    t.String({
      description:
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceUrl: t.Optional(
    t.String({
      example: '#/hardware-sentry/devices/3/details',
      description:
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginUnit: t.Optional(
    t.String({ description: 'The unit in which the heating margin is being expressed.' }),
  ),
  id: t.Optional(
    t.String({ description: 'The ID of the global summary (this ID will always be "global").' }),
  ),
  totalPowerConsumption: t.Optional(
    t.Number({ format: 'double', description: 'The total power consumption of all the devices.' }),
  ),
  totalPowerConsumptionUnit: t.Optional(
    t.String({ description: 'The unit in which the total power consumption is being expressed.' }),
  ),
  updateTimestamp: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The data collection time (as an Epoch time, in seconds).',
    }),
  ),
})

export const GroupConfigurationSchema = t.Object(
  {
    co2Emission: t.Optional(
      t.Number({
        format: 'double',
        example: 0.3,
        description: 'Updates the CO<sub>2</sub> emission (unit: kg/kWh).',
      }),
    ),
    energyCost: t.Optional(
      t.Number({
        format: 'double',
        example: 0.3,
        description: 'Updates the electricity rate (unit: $/kWh).',
      }),
    ),
    groupNameFilter: t.Optional(
      t.String({
        example: 'Group [0-9]+',
        description:
          'Updates the regular expression used to filter the groups for which the power consumption should be reported.',
      }),
    ),
  },
  {
    description:
      "The deserialized form of the <b>Energy Footprint Update</b> service's request payload.",
  },
)

export const GroupSummarySchema = t.Object({
  ambientTemperature: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The average ambient temperature based on the ambient temperatures of the devices attached to the group.',
    }),
  ),
  ambientTemperatureUnit: t.Optional(
    t.String({
      description: 'The unit in which the ambient temperature value is being expressed.',
    }),
  ),
  co2Emission: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The CO<sub>2</sub> emissions for all devices attached to the group. This value can be updated by users with sufficient permissions.',
    }),
  ),
  co2EmissionUnit: t.Optional(
    t.String({
      description:
        'The unit in which the user-defined CO<sub>2</sub> emission value is being expressed.',
    }),
  ),
  costUnit: t.Optional(
    t.String({ description: 'The currency in which all energy cost values are being expressed.' }),
  ),
  deviceSummaries: t.Optional(t.Array(DeviceSummarySchema)),
  editable: t.Optional(
    t.Boolean({
      description: 'The name of the key used to identify the group in the history table.',
    }),
  ),
  emittedCo2Unit: t.Optional(
    t.String({
      description: 'The unit in which all emitted CO<sub>2</sub> quantities are being expressed.',
    }),
  ),
  energyConsumptionUnit: t.Optional(
    t.String({
      description: 'The unit in which all energy consumption values are being expressed.',
    }),
  ),
  energyCost: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The electricity rate for all devices attached to the group. This value can be updated by users with sufficient permissions.',
    }),
  ),
  energyCostUnit: t.Optional(
    t.String({
      description: 'The unit in which th euser-defined electricity rate value is being expressed.',
    }),
  ),
  heatingMargin: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The lowest heating margin among the heating margins of the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginCoverage: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The percentage of devices attached to the group, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceName: t.Optional(
    t.String({
      description:
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceUrl: t.Optional(
    t.String({
      description:
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginUnit: t.Optional(
    t.String({
      description: 'The unit in which the heating margin of the group is being expressed.',
    }),
  ),
  historyParentIdKey: t.Optional(t.String()),
  id: t.Optional(t.String({ example: '42', description: 'The ID of the group.' })),
  name: t.Optional(t.String({ description: 'The name of the group.' })),
  numberOfDevices: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of devices attached to the group.',
    }),
  ),
  oneDayConfidence: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneDayCost: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The daily cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneDayEmittedCo2: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the group during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneDayEnergyConsumption: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of energy consumed by the devices attached to the group during one day.',
    }),
  ),
  oneMonthConfidence: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneMonthCost: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The monthly cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneMonthEmittedCo2: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the group during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneMonthEnergyConsumption: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of energy consumed by the devices attached to the group during one month.',
    }),
  ),
  oneYearConfidence: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneYearCost: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The yearly cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneYearEmittedCo2: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the group in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneYearEnergyConsumption: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of energy consumed by the devices attached to the group during one year.',
    }),
  ),
  serverId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 42,
      description: 'The ID of the server the group is attached to.',
    }),
  ),
  totalPowerConsumption: t.Optional(
    t.Number({
      format: 'double',
      description: 'The total power consumption of the devices attached to the group.',
    }),
  ),
  totalPowerConsumptionUnit: t.Optional(
    t.String({
      description:
        'The unit in which the total power consumption of the devices attached to the group is being expressed.',
    }),
  ),
  updateTimestamp: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The data collection time (as an Epoch time, in seconds).',
    }),
  ),
  url: t.Optional(
    t.String({
      example: '#/green-it/groups/13/details',
      description: 'The link to the group details.',
    }),
  ),
})

export const ReinitializeActionConfigurationSchema = t.Object(
  {
    resetAlertActions: t.Optional(
      t.UnionEnum([0, 1], {
        example: 1,
        description:
          'When set to <em>1</em>, removes all manually set Alert Actions and reverts to basic default actions i.e. trigger a PATROL event and annotate a parameter graph.',
        default: undefined,
      }),
    ),
    resetAlertAfterNTimes: t.Optional(
      t.UnionEnum([0, 1], {
        example: 1,
        description:
          'When set to <em>1</em>, resets the number of times thresholds can be breached before triggering an alert to their default values (1 time) for numeric, discrete, connector status and present parameters.',
        default: undefined,
      }),
    ),
    resetDebugMode: t.Optional(
      t.UnionEnum([0, 1], {
        example: 1,
        description:
          'When set to <em>1</em>, deactivates the debug mode when it was manually enabled.',
        default: undefined,
      }),
    ),
    resetDiscoveryAndPollingIntervals: t.Optional(
      t.UnionEnum([0, 1], {
        example: 1,
        description:
          'When set to <em>1</em>, removes all user-defined frequencies for discovery and polling processes to their default values (respectively 1 hour and 2 minutes).',
        default: undefined,
      }),
    ),
    resetJavaSettings: t.Optional(
      t.UnionEnum([0, 1], {
        example: 1,
        description:
          'When set to <em>1</em>, removes the custom Java settings (path and credentials). The KM will try to automatically find a suitable JRE.',
        default: undefined,
      }),
    ),
    resetOtherAlertSettings: t.Optional(
      t.UnionEnum([0, 1], {
        example: 1,
        description:
          'When set to <em>1</em>, reverts any manually performed configuration changes to the default Hardware Sentry values.',
        default: undefined,
      }),
    ),
    resetRemovedPausedObjectList: t.Optional(
      t.UnionEnum([0, 1], {
        example: 1,
        description:
          'When set to <em>1</em>, reactivates the monitoring of all paused or removed objects.',
        default: undefined,
      }),
    ),
    resetReportSettings: t.Optional(
      t.UnionEnum([0, 1], {
        example: 1,
        description: 'When set to <em>1</em>, clears the report schedule.',
        default: undefined,
      }),
    ),
    resetThresholds: t.Optional(
      t.UnionEnum([0, 1], {
        example: 1,
        description: 'When set to <em>1</em>, resets all thresholds.',
        default: undefined,
      }),
    ),
  },
  { description: "The deserialized form of the <b>Reinitialize</b> service's request payload." },
)

export const ResultPageSchema = t.Object(
  {
    items: t.Optional(
      t.Array(t.Object({}), { description: 'The list of currently accessible results.' }),
    ),
    restrictedRights: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If <em>true</em>, indicates that you are denied access to part of, or all the results.',
      }),
    ),
    total: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The total number of accessible results, including the results not listed in <em>items</em>.',
      }),
    ),
  },
  { description: 'Encapsulates a list of results.' },
)

export const ServiceSummarySchema = t.Object({
  costUnit: t.Optional(
    t.String({ description: 'The currency in which all energy cost values are being expressed.' }),
  ),
  deviceSummaries: t.Optional(
    t.Array(DeviceSummarySchema, {
      description:
        'The list of devices attached to the service.<br><u>Note</u>: when using the <b>Services</b> service, this list is always empty. It is populated only when using the <b>Service Details</b> service.',
    }),
  ),
  emittedCo2Unit: t.Optional(
    t.String({
      description: 'The unit in which all CO<sub>2</sub> emission values are being expressed.',
    }),
  ),
  energyConsumptionUnit: t.Optional(
    t.String({
      description: 'The unit in which all energy consumption values are being expressed.',
    }),
  ),
  heatingMargin: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The lowest heating margin among the heating margins of the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginCoverage: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The percentage of devices attached to the service, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceName: t.Optional(
    t.String({
      description:
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginDeviceUrl: t.Optional(
    t.String({
      description:
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    }),
  ),
  heatingMarginUnit: t.Optional(
    t.String({
      description: 'The unit in which the heating margin of the service is being expressed.',
    }),
  ),
  historyParentIdKey: t.Optional(
    t.String({
      description: 'The name of the key used to identify the service in the history table.',
    }),
  ),
  id: t.Optional(
    t.String({
      example: '2+mc.pncell_dev-tsim.internal.sentrysoftware.net.1f485a2f.0',
      description: 'The ID of the service.',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the service.' })),
  numberOfDevices: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of devices attached to the service.',
    }),
  ),
  oneDayConfidence: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneDayCost: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The daily cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneDayEmittedCo2: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the service during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneDayEnergyConsumption: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of energy consumed by the devices attached to the service during one day.',
    }),
  ),
  oneMonthConfidence: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneMonthCost: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The monthly cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneMonthEmittedCo2: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the service during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneMonthEnergyConsumption: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of energy consumed by the devices attached to the service during one month.',
    }),
  ),
  oneYearConfidence: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    }),
  ),
  oneYearCost: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The yearly cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneYearEmittedCo2: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the service in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
    }),
  ),
  oneYearEnergyConsumption: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The quantity of energy consumed by the devices attached to the service during one year.',
    }),
  ),
  providerId: t.Optional(
    t.String({ example: '42', description: 'The ID of the server providing the service.' }),
  ),
  totalPowerConsumption: t.Optional(
    t.Number({
      format: 'double',
      description: 'The total power consumption of the devices attached to the service.',
    }),
  ),
  totalPowerConsumptionUnit: t.Optional(
    t.String({
      description:
        'The unit in which the total power consumption of the devices attached to the service is being expressed.',
    }),
  ),
  updateTimestamp: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The data collection time (as an Epoch time, in seconds).',
    }),
  ),
  url: t.Optional(
    t.String({
      example:
        '#/green-it/services/2+mc.pncell_dev-tsim.internal.sentrysoftware.net.1f485a2f.0/details',
      description: 'The link to the service details.',
    }),
  ),
})
