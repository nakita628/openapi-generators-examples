import { Type, type Static } from 'typebox'

export const ActionResponseSchema = Type.Object(
  {
    pslOutput: Type.Optional(
      Type.String({
        description: 'The output of the underlying PSL operation.',
        examples: ['!!!SUCCESS!!!'],
      }),
    ),
  },
  {
    ref: 'ActionResponse',
    description: 'The object encapsulating the output of an operation affecting the PATROL Agent.',
  },
)

export type ActionResponse = Static<typeof ActionResponseSchema>

export const DeviceSummarySchema = Type.Object(
  {
    agentId: Type.Optional(
      Type.Integer({
        description: 'The ID of the PATROL Agent the device is attached to.',
        examples: [42],
      }),
    ),
    agentName: Type.Optional(
      Type.String({
        description: 'The name of the PATROL Agent the device is attached to.',
        examples: ['name.domain'],
      }),
    ),
    ambientTemperature: Type.Optional(
      Type.Number({ description: 'The ambient temperature of the device.' }),
    ),
    collectTime: Type.Optional(
      Type.String({
        description:
          'The collection time of the heating margin (as an Epoch time, in seconds).<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    deviceTSMOKey: Type.Optional(
      Type.String({ description: 'The TSMOKey of the device.', examples: ['2+501040 462'] }),
    ),
    deviceUrl: Type.Optional(
      Type.String({
        description: 'The link to the device details.',
        examples: ['#/hardware-sentry/devices/42/details'],
      }),
    ),
    heatingMargin: Type.Optional(
      Type.Number({
        description:
          'The heating margin of the device.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginUnit: Type.Optional(
      Type.String({
        description:
          'The unit in which the heating margin of the device is being expressed.<br><u>Note</u>:This field will only be present if a value could be found.',
        examples: ['Celsius degrees'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the device.', examples: [42] })),
    name: Type.Optional(Type.String({ description: 'The ID of the device.' })),
    powerConsumption: Type.Optional(
      Type.Number({ description: 'The power consumption of the device.' }),
    ),
    powerConsumptionUnit: Type.Optional(
      Type.String({
        description: 'The unit in which the power consumption of the device is being expressed.',
      }),
    ),
    productVersion: Type.Optional(
      Type.String({
        description:
          "The Hardware Sentry KM version of the device's Monitor.<br><u>Note</u>:This field will only be present if a value could be found.",
      }),
    ),
    serverId: Type.Optional(
      Type.Integer({
        description: 'The ID of the server the device is attached to.',
        examples: [42],
      }),
    ),
    serverName: Type.Optional(
      Type.String({
        description: 'The name of the server the device is attached to.',
        examples: ['name.domain'],
      }),
    ),
    sid: Type.Optional(
      Type.String({ description: 'The SID of the device.', examples: ['cisco-c240-imc'] }),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('DEFAULT'),
        Type.Literal('ESX_HOST'),
        Type.Literal('VIRTUAL_MACHINE'),
        Type.Literal('VIRTUAL_CENTER'),
        Type.Literal('XEN_HOST'),
        Type.Literal('XEN_MASTER_SERVER'),
        Type.Literal('XEN_VIRTUAL_MACHINE'),
        Type.Literal('XENAPP_CONTROLLER'),
        Type.Literal('XENAPP_MACHINE'),
        Type.Literal('VBLOCK_ESX'),
        Type.Literal('VBLOCK_VIRTUAL_MACHINE'),
        Type.Literal('VBLOCK_SWITCH'),
        Type.Literal('VBLOCK_STORAGE'),
        Type.Literal('VBLOCK_CHASSIS'),
        Type.Literal('VBLOCK_BLADE'),
        Type.Literal('VBLOCK_ENV'),
        Type.Literal('AIX_BOX'),
        Type.Literal('AIX_HARD_PARTITION'),
        Type.Literal('AIX_POOL'),
        Type.Literal('AIX_LPAR'),
        Type.Literal('AIX_WPAR'),
        Type.Literal('SOL_SYSTEM'),
        Type.Literal('SOL_FRAME'),
        Type.Literal('SOL_ZONE'),
        Type.Literal('SOL_LDOM'),
        Type.Literal('REDHAT_KVM_HOST'),
        Type.Literal('REDHAT_KVM_GUEST_INSTANCE'),
        Type.Literal('REDHAT_XEN_HOST'),
        Type.Literal('REDHAT_VM'),
        Type.Literal('HP_SYSTEM'),
        Type.Literal('HP_NPAR'),
        Type.Literal('HP_VPAR'),
        Type.Literal('HP_INT_VM'),
        Type.Literal('HP_INT_HOST'),
        Type.Literal('MS_HOST'),
        Type.Literal('MS_VM'),
        Type.Literal('AZURE_VIRTUALMACHINE'),
        Type.Literal('AMAZON_EC2'),
        Type.Literal('OS400_HOST'),
        Type.Literal('DOCKER_HOST'),
        Type.Literal('DOCKER_NODE'),
        Type.Literal('DOCKER_CONTAINER'),
        Type.Literal('ROUTER'),
        Type.Literal('HUB'),
        Type.Literal('PRINTER'),
        Type.Literal('REPEATER'),
        Type.Literal('WORKSTATION'),
        Type.Literal('NTSERVER'),
        Type.Literal('PRINETSERVER'),
        Type.Literal('RMONPROBE'),
        Type.Literal('WEBSERVER'),
        Type.Literal('DBSERVER'),
        Type.Literal('MAILSERVER'),
        Type.Literal('FIREWALL'),
        Type.Literal('OTHERS'),
        Type.Literal('APPSERVER'),
        Type.Literal('DEDICATEDAGENT'),
        Type.Literal('REMOTEAGENT'),
        Type.Literal('LAYER_3_SWITCH'),
        Type.Literal('CENTRAL_OFFICE_SWITCH'),
        Type.Literal('ACCESS_SERVER'),
        Type.Literal('I_O'),
        Type.Literal('WEB_CACHING'),
        Type.Literal('MANAGEMENT'),
        Type.Literal('BLOCK_SERVER'),
        Type.Literal('FILE_SERVER'),
        Type.Literal('MOBILE_USER_DEVICE'),
        Type.Literal('BRIDGE_OR_EXTENDER'),
        Type.Literal('GATEWAY'),
        Type.Literal('LOADBALANCER'),
        Type.Literal('MAINFRAME'),
        Type.Literal('SANSWITCH'),
        Type.Literal('SANHUB'),
        Type.Literal('SANBRIDGE'),
        Type.Literal('SANROUTER'),
        Type.Literal('SANDIRECTOR'),
        Type.Literal('RAIDSTORAGEDEVICE'),
        Type.Literal('VIRTUAL_TAPE_LIBRARY'),
        Type.Literal('JBOD'),
        Type.Literal('STORAGESUBSYSTEM'),
        Type.Literal('STORAGE_VIRTUALIZER'),
        Type.Literal('MEDIA_LIBRARY'),
        Type.Literal('EXTENDERNODE'),
        Type.Literal('NAS_HEAD'),
        Type.Literal('SELFCONTAINED_NAS'),
        Type.Literal('UPS'),
        Type.Literal('IP_PHONE'),
        Type.Literal('MANAGEMENT_CONTROLLER'),
        Type.Literal('CHASSIS_MANAGER'),
        Type.Literal('HOSTBASED_RAID_CONTROLLER'),
        Type.Literal('STORAGE_DEVICE_ENCLOSURE'),
        Type.Literal('DESKTOP'),
        Type.Literal('LAPTOP'),
        Type.Literal('VIRTUAL_LIBRARY_SYSTEM'),
        Type.Literal('BLADE_SYSTEM'),
        Type.Literal('BLADE_SERVER'),
        Type.Literal('VPN_CONCENTRATOR'),
        Type.Literal('PROXY_SERVER'),
        Type.Literal('LAYER_3_PROXY_SERVER'),
        Type.Literal('WAN_ACCELERATOR'),
        Type.Literal('SAN_PROCESSOR'),
        Type.Literal('VIRTUAL_SERVER_RHL'),
        Type.Literal('VIRTUAL_SERVER_WINDOWS'),
        Type.Literal('ESXi'),
        Type.Literal('VIRTUAL_SERVER'),
        Type.Literal('HYPERVISOR'),
        Type.Literal('AWS_AMI'),
        Type.Literal('MS_AZURE'),
        Type.Literal('UNKNOWN'),
      ]),
    ),
    updateTimestamp: Type.Optional(
      Type.Integer({ description: 'The data collection time (as an Epoch time, in seconds).' }),
    ),
  },
  { ref: 'DeviceSummary' },
)

export type DeviceSummary = Static<typeof DeviceSummarySchema>

export const ApplicationSummarySchema = Type.Object(
  {
    costUnit: Type.Optional(
      Type.String({
        description: 'The currency in which all energy cost values are being expressed.',
      }),
    ),
    deviceSummaries: Type.Optional(
      Type.Array(DeviceSummarySchema, {
        description:
          'The list of devices attached to the application.<br><u>Note</u>: when using the <b>Applications</b> service, this list is always empty. It is populated only when using the <b>Application Details</b> service.',
      }),
    ),
    emittedCo2Unit: Type.Optional(
      Type.String({
        description: 'The unit in which all CO<sub>2</sub> emission values are being expressed.',
      }),
    ),
    energyConsumptionUnit: Type.Optional(
      Type.String({
        description: 'The unit in which all energy consumption values are being expressed.',
      }),
    ),
    heatingMargin: Type.Optional(
      Type.Number({
        description:
          'The lowest heating margin among the heating margins of the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginCoverage: Type.Optional(
      Type.Number({
        description:
          'The percentage of devices attached to the application, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginDeviceName: Type.Optional(
      Type.String({
        description:
          'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginDeviceUrl: Type.Optional(
      Type.String({
        description:
          'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginUnit: Type.Optional(
      Type.String({
        description: 'The unit in which the heating margin of the application is being expressed.',
      }),
    ),
    historyParentIdKey: Type.Optional(
      Type.String({
        description: 'The name of the key used to identify the application in the history table.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the application.', examples: ['42'] })),
    name: Type.Optional(Type.String({ description: 'The name of the application.' })),
    numberOfDevices: Type.Optional(
      Type.Integer({ description: 'The number of devices attached to the application.' }),
    ),
    oneDayConfidence: Type.Optional(
      Type.Number({
        description:
          'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      }),
    ),
    oneDayCost: Type.Optional(
      Type.Number({
        description:
          'The daily cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneDayEmittedCo2: Type.Optional(
      Type.Number({
        description:
          'The quantity of CO<sub>2</sub> emitted by the devices attached to the application during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneDayEnergyConsumption: Type.Optional(
      Type.Number({
        description:
          'The quantity of energy consumed by the devices attached to the application during one day.',
      }),
    ),
    oneMonthConfidence: Type.Optional(
      Type.Number({
        description:
          'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      }),
    ),
    oneMonthCost: Type.Optional(
      Type.Number({
        description:
          'The monthly cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneMonthEmittedCo2: Type.Optional(
      Type.Number({
        description:
          'The quantity of CO<sub>2</sub> emitted by the devices attached to the application during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneMonthEnergyConsumption: Type.Optional(
      Type.Number({
        description:
          'The quantity of energy consumed by the devices attached to the application during one month.',
      }),
    ),
    oneYearConfidence: Type.Optional(
      Type.Number({
        description:
          'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      }),
    ),
    oneYearCost: Type.Optional(
      Type.Number({
        description:
          'The yearly cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneYearEmittedCo2: Type.Optional(
      Type.Number({
        description:
          'The quantity of CO<sub>2</sub> emitted by the devices attached to the application in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneYearEnergyConsumption: Type.Optional(
      Type.Number({
        description:
          'The quantity of energy consumed by the devices attached to the application during one year.',
      }),
    ),
    totalPowerConsumption: Type.Optional(
      Type.Number({
        description: 'The total power consumption of the devices attached to the application.',
      }),
    ),
    totalPowerConsumptionUnit: Type.Optional(
      Type.String({
        description:
          'The unit in which the total power consumption of the devices attached to the application is being expressed.',
      }),
    ),
    updateTimestamp: Type.Optional(
      Type.Integer({ description: 'The data collection time (as an Epoch time, in seconds).' }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The link to the application details.',
        examples: ['#/green-it/applications/349676/details'],
      }),
    ),
  },
  { ref: 'ApplicationSummary' },
)

export type ApplicationSummary = Static<typeof ApplicationSummarySchema>

export const DeviceAgentSchema = Type.Object(
  {
    connectionStatus: Type.Optional(
      Type.String({
        description: "The status of the PATROL Agent's connection.",
        examples: ['Connection Active'],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the PATROL Agent.', examples: ['9'] })),
    name: Type.Optional(
      Type.String({ description: 'The FQDN of the PATROL Agent.', examples: ['name.domain'] }),
    ),
    os: Type.Optional(
      Type.String({
        description: 'The operating system the PATROL Agent is running on.',
        examples: ['Linux'],
      }),
    ),
    port: Type.Optional(
      Type.String({ description: 'The port the PATROL Agent is running on.', examples: ['3181'] }),
    ),
    url: Type.Optional(
      Type.String({
        description: "The link to the 'Monitors' tab of the PATROL Agent.",
        examples: ['#/devices/42/2/monitorTab'],
      }),
    ),
    version: Type.Optional(
      Type.String({ description: 'The version of the PATROL Agent.', examples: ['V11.3.02i'] }),
    ),
  },
  {
    ref: 'DeviceAgent',
    description: 'Contains all information regarding a specific PATROL Agent.',
  },
)

export type DeviceAgent = Static<typeof DeviceAgentSchema>

export const ErrorResponseSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: "The error's business identifier.", examples: ['GENERAL_ERROR'] }),
    ),
    date: Type.Optional(
      Type.String({ format: 'date-time', description: 'The timestamp of the error.' }),
    ),
    message: Type.Optional(
      Type.String({ description: 'The error message.', examples: ['No data found'] }),
    ),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const GlobalSummarySchema = Type.Object(
  {
    co2Emission: Type.Optional(
      Type.Number({
        description:
          'The CO<sub>2</sub> emissions for all devices. This value can be updated by users with sufficient permissions.',
      }),
    ),
    co2EmissionUnit: Type.Optional(
      Type.String({
        description: 'The unit in which the CO<sub>2</sub> emission is being expressed.',
      }),
    ),
    editable: Type.Optional(
      Type.Boolean({
        description:
          "If <em>true</em>, indicates that you do not have sufficient rights to update the global settings. However, you may still have sufficient rights to update a specific group's setting.",
      }),
    ),
    energyCost: Type.Optional(
      Type.Number({
        description:
          'The electricity rate for all devices. This value can be updated by users with sufficient permissions.',
      }),
    ),
    energyCostUnit: Type.Optional(
      Type.String({ description: 'The unit in which the electricity rate is being expressed.' }),
    ),
    groupNameFilter: Type.Optional(
      Type.String({
        description:
          'Regular expression used to filter the groups for which the power consumption will be reported.',
        examples: ['Group [0-9]+'],
      }),
    ),
    heatingMargin: Type.Optional(
      Type.Number({
        description:
          'The lowest heating margin among the heating margins of all the devices.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginCoverage: Type.Optional(
      Type.Number({
        description:
          'The percentage of devices whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginDeviceName: Type.Optional(
      Type.String({
        description:
          'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginDeviceUrl: Type.Optional(
      Type.String({
        description:
          'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
        examples: ['#/hardware-sentry/devices/3/details'],
      }),
    ),
    heatingMarginUnit: Type.Optional(
      Type.String({ description: 'The unit in which the heating margin is being expressed.' }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the global summary (this ID will always be "global").',
      }),
    ),
    totalPowerConsumption: Type.Optional(
      Type.Number({ description: 'The total power consumption of all the devices.' }),
    ),
    totalPowerConsumptionUnit: Type.Optional(
      Type.String({
        description: 'The unit in which the total power consumption is being expressed.',
      }),
    ),
    updateTimestamp: Type.Optional(
      Type.Integer({ description: 'The data collection time (as an Epoch time, in seconds).' }),
    ),
  },
  { ref: 'GlobalSummary' },
)

export type GlobalSummary = Static<typeof GlobalSummarySchema>

export const GroupConfigurationSchema = Type.Object(
  {
    co2Emission: Type.Optional(
      Type.Number({
        description: 'Updates the CO<sub>2</sub> emission (unit: kg/kWh).',
        examples: [0.3],
      }),
    ),
    energyCost: Type.Optional(
      Type.Number({ description: 'Updates the electricity rate (unit: $/kWh).', examples: [0.3] }),
    ),
    groupNameFilter: Type.Optional(
      Type.String({
        description:
          'Updates the regular expression used to filter the groups for which the power consumption should be reported.',
        examples: ['Group [0-9]+'],
      }),
    ),
  },
  {
    ref: 'GroupConfiguration',
    description:
      "The deserialized form of the <b>Energy Footprint Update</b> service's request payload.",
  },
)

export type GroupConfiguration = Static<typeof GroupConfigurationSchema>

export const GroupSummarySchema = Type.Object(
  {
    ambientTemperature: Type.Optional(
      Type.Number({
        description:
          'The average ambient temperature based on the ambient temperatures of the devices attached to the group.',
      }),
    ),
    ambientTemperatureUnit: Type.Optional(
      Type.String({
        description: 'The unit in which the ambient temperature value is being expressed.',
      }),
    ),
    co2Emission: Type.Optional(
      Type.Number({
        description:
          'The CO<sub>2</sub> emissions for all devices attached to the group. This value can be updated by users with sufficient permissions.',
      }),
    ),
    co2EmissionUnit: Type.Optional(
      Type.String({
        description:
          'The unit in which the user-defined CO<sub>2</sub> emission value is being expressed.',
      }),
    ),
    costUnit: Type.Optional(
      Type.String({
        description: 'The currency in which all energy cost values are being expressed.',
      }),
    ),
    deviceSummaries: Type.Optional(Type.Array(DeviceSummarySchema)),
    editable: Type.Optional(
      Type.Boolean({
        description: 'The name of the key used to identify the group in the history table.',
      }),
    ),
    emittedCo2Unit: Type.Optional(
      Type.String({
        description: 'The unit in which all emitted CO<sub>2</sub> quantities are being expressed.',
      }),
    ),
    energyConsumptionUnit: Type.Optional(
      Type.String({
        description: 'The unit in which all energy consumption values are being expressed.',
      }),
    ),
    energyCost: Type.Optional(
      Type.Number({
        description:
          'The electricity rate for all devices attached to the group. This value can be updated by users with sufficient permissions.',
      }),
    ),
    energyCostUnit: Type.Optional(
      Type.String({
        description:
          'The unit in which th euser-defined electricity rate value is being expressed.',
      }),
    ),
    heatingMargin: Type.Optional(
      Type.Number({
        description:
          'The lowest heating margin among the heating margins of the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginCoverage: Type.Optional(
      Type.Number({
        description:
          'The percentage of devices attached to the group, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginDeviceName: Type.Optional(
      Type.String({
        description:
          'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginDeviceUrl: Type.Optional(
      Type.String({
        description:
          'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginUnit: Type.Optional(
      Type.String({
        description: 'The unit in which the heating margin of the group is being expressed.',
      }),
    ),
    historyParentIdKey: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ description: 'The ID of the group.', examples: ['42'] })),
    name: Type.Optional(Type.String({ description: 'The name of the group.' })),
    numberOfDevices: Type.Optional(
      Type.Integer({ description: 'The number of devices attached to the group.' }),
    ),
    oneDayConfidence: Type.Optional(
      Type.Number({
        description:
          'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      }),
    ),
    oneDayCost: Type.Optional(
      Type.Number({
        description:
          'The daily cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneDayEmittedCo2: Type.Optional(
      Type.Number({
        description:
          'The quantity of CO<sub>2</sub> emitted by the devices attached to the group during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneDayEnergyConsumption: Type.Optional(
      Type.Number({
        description:
          'The quantity of energy consumed by the devices attached to the group during one day.',
      }),
    ),
    oneMonthConfidence: Type.Optional(
      Type.Number({
        description:
          'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      }),
    ),
    oneMonthCost: Type.Optional(
      Type.Number({
        description:
          'The monthly cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneMonthEmittedCo2: Type.Optional(
      Type.Number({
        description:
          'The quantity of CO<sub>2</sub> emitted by the devices attached to the group during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneMonthEnergyConsumption: Type.Optional(
      Type.Number({
        description:
          'The quantity of energy consumed by the devices attached to the group during one month.',
      }),
    ),
    oneYearConfidence: Type.Optional(
      Type.Number({
        description:
          'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      }),
    ),
    oneYearCost: Type.Optional(
      Type.Number({
        description:
          'The yearly cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneYearEmittedCo2: Type.Optional(
      Type.Number({
        description:
          'The quantity of CO<sub>2</sub> emitted by the devices attached to the group in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneYearEnergyConsumption: Type.Optional(
      Type.Number({
        description:
          'The quantity of energy consumed by the devices attached to the group during one year.',
      }),
    ),
    serverId: Type.Optional(
      Type.Integer({
        description: 'The ID of the server the group is attached to.',
        examples: [42],
      }),
    ),
    totalPowerConsumption: Type.Optional(
      Type.Number({
        description: 'The total power consumption of the devices attached to the group.',
      }),
    ),
    totalPowerConsumptionUnit: Type.Optional(
      Type.String({
        description:
          'The unit in which the total power consumption of the devices attached to the group is being expressed.',
      }),
    ),
    updateTimestamp: Type.Optional(
      Type.Integer({ description: 'The data collection time (as an Epoch time, in seconds).' }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The link to the group details.',
        examples: ['#/green-it/groups/13/details'],
      }),
    ),
  },
  { ref: 'GroupSummary' },
)

export type GroupSummary = Static<typeof GroupSummarySchema>

export const ReinitializeActionConfigurationSchema = Type.Object(
  {
    resetAlertActions: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'When set to <em>1</em>, removes all manually set Alert Actions and reverts to basic default actions i.e. trigger a PATROL event and annotate a parameter graph.',
        examples: [1],
      }),
    ),
    resetAlertAfterNTimes: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'When set to <em>1</em>, resets the number of times thresholds can be breached before triggering an alert to their default values (1 time) for numeric, discrete, connector status and present parameters.',
        examples: [1],
      }),
    ),
    resetDebugMode: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'When set to <em>1</em>, deactivates the debug mode when it was manually enabled.',
        examples: [1],
      }),
    ),
    resetDiscoveryAndPollingIntervals: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'When set to <em>1</em>, removes all user-defined frequencies for discovery and polling processes to their default values (respectively 1 hour and 2 minutes).',
        examples: [1],
      }),
    ),
    resetJavaSettings: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'When set to <em>1</em>, removes the custom Java settings (path and credentials). The KM will try to automatically find a suitable JRE.',
        examples: [1],
      }),
    ),
    resetOtherAlertSettings: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'When set to <em>1</em>, reverts any manually performed configuration changes to the default Hardware Sentry values.',
        examples: [1],
      }),
    ),
    resetRemovedPausedObjectList: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'When set to <em>1</em>, reactivates the monitoring of all paused or removed objects.',
        examples: [1],
      }),
    ),
    resetReportSettings: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'When set to <em>1</em>, clears the report schedule.',
        examples: [1],
      }),
    ),
    resetThresholds: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'When set to <em>1</em>, resets all thresholds.',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'ReinitializeActionConfiguration',
    description: "The deserialized form of the <b>Reinitialize</b> service's request payload.",
  },
)

export type ReinitializeActionConfiguration = Static<typeof ReinitializeActionConfigurationSchema>

export const ResultPageSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The list of currently accessible results.' }),
    ),
    restrictedRights: Type.Optional(
      Type.Boolean({
        description:
          'If <em>true</em>, indicates that you are denied access to part of, or all the results.',
        examples: [false],
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        description:
          'The total number of accessible results, including the results not listed in <em>items</em>.',
      }),
    ),
  },
  { ref: 'ResultPage', description: 'Encapsulates a list of results.' },
)

export type ResultPage = Static<typeof ResultPageSchema>

export const ServiceSummarySchema = Type.Object(
  {
    costUnit: Type.Optional(
      Type.String({
        description: 'The currency in which all energy cost values are being expressed.',
      }),
    ),
    deviceSummaries: Type.Optional(
      Type.Array(DeviceSummarySchema, {
        description:
          'The list of devices attached to the service.<br><u>Note</u>: when using the <b>Services</b> service, this list is always empty. It is populated only when using the <b>Service Details</b> service.',
      }),
    ),
    emittedCo2Unit: Type.Optional(
      Type.String({
        description: 'The unit in which all CO<sub>2</sub> emission values are being expressed.',
      }),
    ),
    energyConsumptionUnit: Type.Optional(
      Type.String({
        description: 'The unit in which all energy consumption values are being expressed.',
      }),
    ),
    heatingMargin: Type.Optional(
      Type.Number({
        description:
          'The lowest heating margin among the heating margins of the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginCoverage: Type.Optional(
      Type.Number({
        description:
          'The percentage of devices attached to the service, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginDeviceName: Type.Optional(
      Type.String({
        description:
          'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginDeviceUrl: Type.Optional(
      Type.String({
        description:
          'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      }),
    ),
    heatingMarginUnit: Type.Optional(
      Type.String({
        description: 'The unit in which the heating margin of the service is being expressed.',
      }),
    ),
    historyParentIdKey: Type.Optional(
      Type.String({
        description: 'The name of the key used to identify the service in the history table.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the service.',
        examples: ['2+mc.pncell_dev-tsim.internal.sentrysoftware.net.1f485a2f.0'],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the service.' })),
    numberOfDevices: Type.Optional(
      Type.Integer({ description: 'The number of devices attached to the service.' }),
    ),
    oneDayConfidence: Type.Optional(
      Type.Number({
        description:
          'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      }),
    ),
    oneDayCost: Type.Optional(
      Type.Number({
        description:
          'The daily cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneDayEmittedCo2: Type.Optional(
      Type.Number({
        description:
          'The quantity of CO<sub>2</sub> emitted by the devices attached to the service during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneDayEnergyConsumption: Type.Optional(
      Type.Number({
        description:
          'The quantity of energy consumed by the devices attached to the service during one day.',
      }),
    ),
    oneMonthConfidence: Type.Optional(
      Type.Number({
        description:
          'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      }),
    ),
    oneMonthCost: Type.Optional(
      Type.Number({
        description:
          'The monthly cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneMonthEmittedCo2: Type.Optional(
      Type.Number({
        description:
          'The quantity of CO<sub>2</sub> emitted by the devices attached to the service during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneMonthEnergyConsumption: Type.Optional(
      Type.Number({
        description:
          'The quantity of energy consumed by the devices attached to the service during one month.',
      }),
    ),
    oneYearConfidence: Type.Optional(
      Type.Number({
        description:
          'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
      }),
    ),
    oneYearCost: Type.Optional(
      Type.Number({
        description:
          'The yearly cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneYearEmittedCo2: Type.Optional(
      Type.Number({
        description:
          'The quantity of CO<sub>2</sub> emitted by the devices attached to the service in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
      }),
    ),
    oneYearEnergyConsumption: Type.Optional(
      Type.Number({
        description:
          'The quantity of energy consumed by the devices attached to the service during one year.',
      }),
    ),
    providerId: Type.Optional(
      Type.String({ description: 'The ID of the server providing the service.', examples: ['42'] }),
    ),
    totalPowerConsumption: Type.Optional(
      Type.Number({
        description: 'The total power consumption of the devices attached to the service.',
      }),
    ),
    totalPowerConsumptionUnit: Type.Optional(
      Type.String({
        description:
          'The unit in which the total power consumption of the devices attached to the service is being expressed.',
      }),
    ),
    updateTimestamp: Type.Optional(
      Type.Integer({ description: 'The data collection time (as an Epoch time, in seconds).' }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The link to the service details.',
        examples: [
          '#/green-it/services/2+mc.pncell_dev-tsim.internal.sentrysoftware.net.1f485a2f.0/details',
        ],
      }),
    ),
  },
  { ref: 'ServiceSummary' },
)

export type ServiceSummary = Static<typeof ServiceSummarySchema>

export const CookieSecurityScheme = { in: 'header', name: 'Cookie', type: 'apiKey' }
