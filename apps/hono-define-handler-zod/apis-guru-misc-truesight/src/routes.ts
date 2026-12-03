import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActionResponseSchema = z
  .object({
    pslOutput: z
      .string()
      .meta({
        description: 'The output of the underlying PSL operation.',
        examples: ['!!!SUCCESS!!!'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The object encapsulating the output of an operation affecting the PATROL Agent.',
  })

export type ActionResponse = z.infer<typeof ActionResponseSchema>

export const DeviceSummarySchema = z.object({
  agentId: z
    .int32()
    .meta({ description: 'The ID of the PATROL Agent the device is attached to.', examples: [42] })
    .exactOptional(),
  agentName: z
    .string()
    .meta({
      description: 'The name of the PATROL Agent the device is attached to.',
      examples: ['name.domain'],
    })
    .exactOptional(),
  ambientTemperature: z
    .number()
    .meta({ description: 'The ambient temperature of the device.' })
    .exactOptional(),
  collectTime: z
    .string()
    .meta({
      description:
        'The collection time of the heating margin (as an Epoch time, in seconds).<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  deviceTSMOKey: z
    .string()
    .meta({ description: 'The TSMOKey of the device.', examples: ['2+501040 462'] })
    .exactOptional(),
  deviceUrl: z
    .string()
    .meta({
      description: 'The link to the device details.',
      examples: ['#/hardware-sentry/devices/42/details'],
    })
    .exactOptional(),
  heatingMargin: z
    .number()
    .meta({
      description:
        'The heating margin of the device.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginUnit: z
    .string()
    .meta({
      description:
        'The unit in which the heating margin of the device is being expressed.<br><u>Note</u>:This field will only be present if a value could be found.',
      examples: ['Celsius degrees'],
    })
    .exactOptional(),
  id: z
    .int32()
    .meta({ description: 'The ID of the device.', examples: [42] })
    .exactOptional(),
  name: z.string().meta({ description: 'The ID of the device.' }).exactOptional(),
  powerConsumption: z
    .number()
    .meta({ description: 'The power consumption of the device.' })
    .exactOptional(),
  powerConsumptionUnit: z
    .string()
    .meta({
      description: 'The unit in which the power consumption of the device is being expressed.',
    })
    .exactOptional(),
  productVersion: z
    .string()
    .meta({
      description:
        "The Hardware Sentry KM version of the device's Monitor.<br><u>Note</u>:This field will only be present if a value could be found.",
    })
    .exactOptional(),
  serverId: z
    .int32()
    .meta({ description: 'The ID of the server the device is attached to.', examples: [42] })
    .exactOptional(),
  serverName: z
    .string()
    .meta({
      description: 'The name of the server the device is attached to.',
      examples: ['name.domain'],
    })
    .exactOptional(),
  sid: z
    .string()
    .meta({ description: 'The SID of the device.', examples: ['cisco-c240-imc'] })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  updateTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The data collection time (as an Epoch time, in seconds).' })
    .exactOptional(),
})

export type DeviceSummary = z.infer<typeof DeviceSummarySchema>

export const ApplicationSummarySchema = z.object({
  costUnit: z
    .string()
    .meta({ description: 'The currency in which all energy cost values are being expressed.' })
    .exactOptional(),
  deviceSummaries: z
    .array(DeviceSummarySchema)
    .meta({
      description:
        'The list of devices attached to the application.<br><u>Note</u>: when using the <b>Applications</b> service, this list is always empty. It is populated only when using the <b>Application Details</b> service.',
    })
    .exactOptional(),
  emittedCo2Unit: z
    .string()
    .meta({
      description: 'The unit in which all CO<sub>2</sub> emission values are being expressed.',
    })
    .exactOptional(),
  energyConsumptionUnit: z
    .string()
    .meta({ description: 'The unit in which all energy consumption values are being expressed.' })
    .exactOptional(),
  heatingMargin: z
    .number()
    .meta({
      description:
        'The lowest heating margin among the heating margins of the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginCoverage: z
    .number()
    .meta({
      description:
        'The percentage of devices attached to the application, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginDeviceName: z
    .string()
    .meta({
      description:
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginDeviceUrl: z
    .string()
    .meta({
      description:
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginUnit: z
    .string()
    .meta({
      description: 'The unit in which the heating margin of the application is being expressed.',
    })
    .exactOptional(),
  historyParentIdKey: z
    .string()
    .meta({
      description: 'The name of the key used to identify the application in the history table.',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The ID of the application.', examples: ['42'] })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the application.' }).exactOptional(),
  numberOfDevices: z
    .int32()
    .meta({ description: 'The number of devices attached to the application.' })
    .exactOptional(),
  oneDayConfidence: z
    .number()
    .meta({
      description:
        'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    })
    .exactOptional(),
  oneDayCost: z
    .number()
    .meta({
      description:
        'The daily cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneDayEmittedCo2: z
    .number()
    .meta({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the application during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneDayEnergyConsumption: z
    .number()
    .meta({
      description:
        'The quantity of energy consumed by the devices attached to the application during one day.',
    })
    .exactOptional(),
  oneMonthConfidence: z
    .number()
    .meta({
      description:
        'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    })
    .exactOptional(),
  oneMonthCost: z
    .number()
    .meta({
      description:
        'The monthly cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneMonthEmittedCo2: z
    .number()
    .meta({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the application during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneMonthEnergyConsumption: z
    .number()
    .meta({
      description:
        'The quantity of energy consumed by the devices attached to the application during one month.',
    })
    .exactOptional(),
  oneYearConfidence: z
    .number()
    .meta({
      description:
        'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    })
    .exactOptional(),
  oneYearCost: z
    .number()
    .meta({
      description:
        'The yearly cost of the energy consumed by the devices attached to the application.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneYearEmittedCo2: z
    .number()
    .meta({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the application in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneYearEnergyConsumption: z
    .number()
    .meta({
      description:
        'The quantity of energy consumed by the devices attached to the application during one year.',
    })
    .exactOptional(),
  totalPowerConsumption: z
    .number()
    .meta({
      description: 'The total power consumption of the devices attached to the application.',
    })
    .exactOptional(),
  totalPowerConsumptionUnit: z
    .string()
    .meta({
      description:
        'The unit in which the total power consumption of the devices attached to the application is being expressed.',
    })
    .exactOptional(),
  updateTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The data collection time (as an Epoch time, in seconds).' })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'The link to the application details.',
      examples: ['#/green-it/applications/349676/details'],
    })
    .exactOptional(),
})

export type ApplicationSummary = z.infer<typeof ApplicationSummarySchema>

export const DeviceAgentSchema = z
  .object({
    connectionStatus: z
      .string()
      .meta({
        description: "The status of the PATROL Agent's connection.",
        examples: ['Connection Active'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the PATROL Agent.', examples: ['9'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The FQDN of the PATROL Agent.', examples: ['name.domain'] })
      .exactOptional(),
    os: z
      .string()
      .meta({
        description: 'The operating system the PATROL Agent is running on.',
        examples: ['Linux'],
      })
      .exactOptional(),
    port: z
      .string()
      .meta({ description: 'The port the PATROL Agent is running on.', examples: ['3181'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: "The link to the 'Monitors' tab of the PATROL Agent.",
        examples: ['#/devices/42/2/monitorTab'],
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The version of the PATROL Agent.', examples: ['V11.3.02i'] })
      .exactOptional(),
  })
  .meta({ description: 'Contains all information regarding a specific PATROL Agent.' })

export type DeviceAgent = z.infer<typeof DeviceAgentSchema>

export const ErrorResponseSchema = z.object({
  code: z
    .string()
    .meta({ description: "The error's business identifier.", examples: ['GENERAL_ERROR'] })
    .exactOptional(),
  date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp of the error.' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'The error message.', examples: ['No data found'] })
    .exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const GlobalSummarySchema = z.object({
  co2Emission: z
    .number()
    .meta({
      description:
        'The CO<sub>2</sub> emissions for all devices. This value can be updated by users with sufficient permissions.',
    })
    .exactOptional(),
  co2EmissionUnit: z
    .string()
    .meta({ description: 'The unit in which the CO<sub>2</sub> emission is being expressed.' })
    .exactOptional(),
  editable: z
    .boolean()
    .meta({
      description:
        "If <em>true</em>, indicates that you do not have sufficient rights to update the global settings. However, you may still have sufficient rights to update a specific group's setting.",
    })
    .exactOptional(),
  energyCost: z
    .number()
    .meta({
      description:
        'The electricity rate for all devices. This value can be updated by users with sufficient permissions.',
    })
    .exactOptional(),
  energyCostUnit: z
    .string()
    .meta({ description: 'The unit in which the electricity rate is being expressed.' })
    .exactOptional(),
  groupNameFilter: z
    .string()
    .meta({
      description:
        'Regular expression used to filter the groups for which the power consumption will be reported.',
      examples: ['Group [0-9]+'],
    })
    .exactOptional(),
  heatingMargin: z
    .number()
    .meta({
      description:
        'The lowest heating margin among the heating margins of all the devices.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginCoverage: z
    .number()
    .meta({
      description:
        'The percentage of devices whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginDeviceName: z
    .string()
    .meta({
      description:
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginDeviceUrl: z
    .string()
    .meta({
      description:
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
      examples: ['#/hardware-sentry/devices/3/details'],
    })
    .exactOptional(),
  heatingMarginUnit: z
    .string()
    .meta({ description: 'The unit in which the heating margin is being expressed.' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The ID of the global summary (this ID will always be "global").' })
    .exactOptional(),
  totalPowerConsumption: z
    .number()
    .meta({ description: 'The total power consumption of all the devices.' })
    .exactOptional(),
  totalPowerConsumptionUnit: z
    .string()
    .meta({ description: 'The unit in which the total power consumption is being expressed.' })
    .exactOptional(),
  updateTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The data collection time (as an Epoch time, in seconds).' })
    .exactOptional(),
})

export type GlobalSummary = z.infer<typeof GlobalSummarySchema>

export const GroupConfigurationSchema = z
  .object({
    co2Emission: z
      .number()
      .meta({ description: 'Updates the CO<sub>2</sub> emission (unit: kg/kWh).', examples: [0.3] })
      .exactOptional(),
    energyCost: z
      .number()
      .meta({ description: 'Updates the electricity rate (unit: $/kWh).', examples: [0.3] })
      .exactOptional(),
    groupNameFilter: z
      .string()
      .meta({
        description:
          'Updates the regular expression used to filter the groups for which the power consumption should be reported.',
        examples: ['Group [0-9]+'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The deserialized form of the <b>Energy Footprint Update</b> service's request payload.",
  })

export type GroupConfiguration = z.infer<typeof GroupConfigurationSchema>

export const GroupSummarySchema = z.object({
  ambientTemperature: z
    .number()
    .meta({
      description:
        'The average ambient temperature based on the ambient temperatures of the devices attached to the group.',
    })
    .exactOptional(),
  ambientTemperatureUnit: z
    .string()
    .meta({ description: 'The unit in which the ambient temperature value is being expressed.' })
    .exactOptional(),
  co2Emission: z
    .number()
    .meta({
      description:
        'The CO<sub>2</sub> emissions for all devices attached to the group. This value can be updated by users with sufficient permissions.',
    })
    .exactOptional(),
  co2EmissionUnit: z
    .string()
    .meta({
      description:
        'The unit in which the user-defined CO<sub>2</sub> emission value is being expressed.',
    })
    .exactOptional(),
  costUnit: z
    .string()
    .meta({ description: 'The currency in which all energy cost values are being expressed.' })
    .exactOptional(),
  deviceSummaries: z.array(DeviceSummarySchema).exactOptional(),
  editable: z
    .boolean()
    .meta({ description: 'The name of the key used to identify the group in the history table.' })
    .exactOptional(),
  emittedCo2Unit: z
    .string()
    .meta({
      description: 'The unit in which all emitted CO<sub>2</sub> quantities are being expressed.',
    })
    .exactOptional(),
  energyConsumptionUnit: z
    .string()
    .meta({ description: 'The unit in which all energy consumption values are being expressed.' })
    .exactOptional(),
  energyCost: z
    .number()
    .meta({
      description:
        'The electricity rate for all devices attached to the group. This value can be updated by users with sufficient permissions.',
    })
    .exactOptional(),
  energyCostUnit: z
    .string()
    .meta({
      description: 'The unit in which th euser-defined electricity rate value is being expressed.',
    })
    .exactOptional(),
  heatingMargin: z
    .number()
    .meta({
      description:
        'The lowest heating margin among the heating margins of the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginCoverage: z
    .number()
    .meta({
      description:
        'The percentage of devices attached to the group, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginDeviceName: z
    .string()
    .meta({
      description:
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginDeviceUrl: z
    .string()
    .meta({
      description:
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginUnit: z
    .string()
    .meta({ description: 'The unit in which the heating margin of the group is being expressed.' })
    .exactOptional(),
  historyParentIdKey: z.string().exactOptional(),
  id: z
    .string()
    .meta({ description: 'The ID of the group.', examples: ['42'] })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the group.' }).exactOptional(),
  numberOfDevices: z
    .int32()
    .meta({ description: 'The number of devices attached to the group.' })
    .exactOptional(),
  oneDayConfidence: z
    .number()
    .meta({
      description:
        'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    })
    .exactOptional(),
  oneDayCost: z
    .number()
    .meta({
      description:
        'The daily cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneDayEmittedCo2: z
    .number()
    .meta({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the group during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneDayEnergyConsumption: z
    .number()
    .meta({
      description:
        'The quantity of energy consumed by the devices attached to the group during one day.',
    })
    .exactOptional(),
  oneMonthConfidence: z
    .number()
    .meta({
      description:
        'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    })
    .exactOptional(),
  oneMonthCost: z
    .number()
    .meta({
      description:
        'The monthly cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneMonthEmittedCo2: z
    .number()
    .meta({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the group during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneMonthEnergyConsumption: z
    .number()
    .meta({
      description:
        'The quantity of energy consumed by the devices attached to the group during one month.',
    })
    .exactOptional(),
  oneYearConfidence: z
    .number()
    .meta({
      description:
        'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    })
    .exactOptional(),
  oneYearCost: z
    .number()
    .meta({
      description:
        'The yearly cost of the energy consumed by the devices attached to the group.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneYearEmittedCo2: z
    .number()
    .meta({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the group in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneYearEnergyConsumption: z
    .number()
    .meta({
      description:
        'The quantity of energy consumed by the devices attached to the group during one year.',
    })
    .exactOptional(),
  serverId: z
    .int32()
    .meta({ description: 'The ID of the server the group is attached to.', examples: [42] })
    .exactOptional(),
  totalPowerConsumption: z
    .number()
    .meta({ description: 'The total power consumption of the devices attached to the group.' })
    .exactOptional(),
  totalPowerConsumptionUnit: z
    .string()
    .meta({
      description:
        'The unit in which the total power consumption of the devices attached to the group is being expressed.',
    })
    .exactOptional(),
  updateTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The data collection time (as an Epoch time, in seconds).' })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'The link to the group details.',
      examples: ['#/green-it/groups/13/details'],
    })
    .exactOptional(),
})

export type GroupSummary = z.infer<typeof GroupSummarySchema>

export const ReinitializeActionConfigurationSchema = z
  .object({
    resetAlertActions: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'When set to <em>1</em>, removes all manually set Alert Actions and reverts to basic default actions i.e. trigger a PATROL event and annotate a parameter graph.',
        examples: [1],
      })
      .exactOptional(),
    resetAlertAfterNTimes: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'When set to <em>1</em>, resets the number of times thresholds can be breached before triggering an alert to their default values (1 time) for numeric, discrete, connector status and present parameters.',
        examples: [1],
      })
      .exactOptional(),
    resetDebugMode: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'When set to <em>1</em>, deactivates the debug mode when it was manually enabled.',
        examples: [1],
      })
      .exactOptional(),
    resetDiscoveryAndPollingIntervals: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'When set to <em>1</em>, removes all user-defined frequencies for discovery and polling processes to their default values (respectively 1 hour and 2 minutes).',
        examples: [1],
      })
      .exactOptional(),
    resetJavaSettings: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'When set to <em>1</em>, removes the custom Java settings (path and credentials). The KM will try to automatically find a suitable JRE.',
        examples: [1],
      })
      .exactOptional(),
    resetOtherAlertSettings: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'When set to <em>1</em>, reverts any manually performed configuration changes to the default Hardware Sentry values.',
        examples: [1],
      })
      .exactOptional(),
    resetRemovedPausedObjectList: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'When set to <em>1</em>, reactivates the monitoring of all paused or removed objects.',
        examples: [1],
      })
      .exactOptional(),
    resetReportSettings: z
      .union([z.literal(0), z.literal(1)])
      .meta({ description: 'When set to <em>1</em>, clears the report schedule.', examples: [1] })
      .exactOptional(),
    resetThresholds: z
      .union([z.literal(0), z.literal(1)])
      .meta({ description: 'When set to <em>1</em>, resets all thresholds.', examples: [1] })
      .exactOptional(),
  })
  .meta({
    description: "The deserialized form of the <b>Reinitialize</b> service's request payload.",
  })

export type ReinitializeActionConfiguration = z.infer<typeof ReinitializeActionConfigurationSchema>

export const ResultPageSchema = z
  .object({
    items: z
      .array(z.object({}))
      .meta({ description: 'The list of currently accessible results.' })
      .exactOptional(),
    restrictedRights: z
      .boolean()
      .meta({
        description:
          'If <em>true</em>, indicates that you are denied access to part of, or all the results.',
        examples: [false],
      })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The total number of accessible results, including the results not listed in <em>items</em>.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates a list of results.' })

export type ResultPage = z.infer<typeof ResultPageSchema>

export const ServiceSummarySchema = z.object({
  costUnit: z
    .string()
    .meta({ description: 'The currency in which all energy cost values are being expressed.' })
    .exactOptional(),
  deviceSummaries: z
    .array(DeviceSummarySchema)
    .meta({
      description:
        'The list of devices attached to the service.<br><u>Note</u>: when using the <b>Services</b> service, this list is always empty. It is populated only when using the <b>Service Details</b> service.',
    })
    .exactOptional(),
  emittedCo2Unit: z
    .string()
    .meta({
      description: 'The unit in which all CO<sub>2</sub> emission values are being expressed.',
    })
    .exactOptional(),
  energyConsumptionUnit: z
    .string()
    .meta({ description: 'The unit in which all energy consumption values are being expressed.' })
    .exactOptional(),
  heatingMargin: z
    .number()
    .meta({
      description:
        'The lowest heating margin among the heating margins of the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginCoverage: z
    .number()
    .meta({
      description:
        'The percentage of devices attached to the service, whose heating margin could be found.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginDeviceName: z
    .string()
    .meta({
      description:
        'The name of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginDeviceUrl: z
    .string()
    .meta({
      description:
        'The link to the details of the device having the lowest heating margin.<br><u>Note</u>:This field will only be present if a value could be found.',
    })
    .exactOptional(),
  heatingMarginUnit: z
    .string()
    .meta({
      description: 'The unit in which the heating margin of the service is being expressed.',
    })
    .exactOptional(),
  historyParentIdKey: z
    .string()
    .meta({ description: 'The name of the key used to identify the service in the history table.' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The ID of the service.',
      examples: ['2+mc.pncell_dev-tsim.internal.sentrysoftware.net.1f485a2f.0'],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the service.' }).exactOptional(),
  numberOfDevices: z
    .int32()
    .meta({ description: 'The number of devices attached to the service.' })
    .exactOptional(),
  oneDayConfidence: z
    .number()
    .meta({
      description:
        'The confidence score (percentage) for the daily energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    })
    .exactOptional(),
  oneDayCost: z
    .number()
    .meta({
      description:
        'The daily cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneDayEmittedCo2: z
    .number()
    .meta({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the service during one day.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneDayEnergyConsumption: z
    .number()
    .meta({
      description:
        'The quantity of energy consumed by the devices attached to the service during one day.',
    })
    .exactOptional(),
  oneMonthConfidence: z
    .number()
    .meta({
      description:
        'The confidence score (percentage) for the monthly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    })
    .exactOptional(),
  oneMonthCost: z
    .number()
    .meta({
      description:
        'The monthly cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneMonthEmittedCo2: z
    .number()
    .meta({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the service during one month.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneMonthEnergyConsumption: z
    .number()
    .meta({
      description:
        'The quantity of energy consumed by the devices attached to the service during one month.',
    })
    .exactOptional(),
  oneYearConfidence: z
    .number()
    .meta({
      description:
        'The confidence score (percentage) for the yearly energy consumption, energy cost and CO<sub>2</sub> emission values.<br>The lower the confidence score, the more extrapolated the values are.',
    })
    .exactOptional(),
  oneYearCost: z
    .number()
    .meta({
      description:
        'The yearly cost of the energy consumed by the devices attached to the service.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneYearEmittedCo2: z
    .number()
    .meta({
      description:
        'The quantity of CO<sub>2</sub> emitted by the devices attached to the service in one year.<br><u>Note</u>:This field will only be present if a value could be computed.',
    })
    .exactOptional(),
  oneYearEnergyConsumption: z
    .number()
    .meta({
      description:
        'The quantity of energy consumed by the devices attached to the service during one year.',
    })
    .exactOptional(),
  providerId: z
    .string()
    .meta({ description: 'The ID of the server providing the service.', examples: ['42'] })
    .exactOptional(),
  totalPowerConsumption: z
    .number()
    .meta({ description: 'The total power consumption of the devices attached to the service.' })
    .exactOptional(),
  totalPowerConsumptionUnit: z
    .string()
    .meta({
      description:
        'The unit in which the total power consumption of the devices attached to the service is being expressed.',
    })
    .exactOptional(),
  updateTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The data collection time (as an Epoch time, in seconds).' })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'The link to the service details.',
      examples: [
        '#/green-it/services/2+mc.pncell_dev-tsim.internal.sentrysoftware.net.1f485a2f.0/details',
      ],
    })
    .exactOptional(),
})

export type ServiceSummary = z.infer<typeof ServiceSummarySchema>

export const CookieSecurityScheme = { in: 'header', name: 'Cookie', type: 'apiKey' }

export const postHardwareActionsDeviceIdCollectNowHandler = defineHandler({
  param: z.object({
    deviceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ monitorClass: z.string() }),
})

export const postHardwareActionsDeviceIdRediscoverHandler = defineHandler({
  param: z.object({
    deviceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const postHardwareActionsDeviceIdReinitializeHandler = defineHandler({
  param: z.object({
    deviceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: ReinitializeActionConfigurationSchema,
})

export const postHardwareActionsDeviceIdRemoveHandler = defineHandler({
  param: z.object({
    deviceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ monitorClass: z.string(), monitorSid: z.string() }),
})

export const postHardwareActionsDeviceIdResetErrorCountHandler = defineHandler({
  param: z.object({
    deviceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ monitorClass: z.string(), monitorSid: z.string() }),
})

export const getHardwareApplicationsHandler = defineHandler({
  query: z.object({
    page: z.string().default('0').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    sort: z.string().default('name').exactOptional(),
  }),
})

export const getHardwareApplicationsApplicationIdHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
})

export const getHardwareDeviceMonitorsDeviceIdHandler = defineHandler({
  param: z.object({
    deviceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getHardwareDevicesHandler = defineHandler({
  query: z.object({
    page: z.string().default('0').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    sort: z.string().default('name').exactOptional(),
    groupId: z.string().exactOptional(),
    applicationId: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
  }),
})

export const getHardwareDevicesSummaryHandler = defineHandler({})

export const getHardwareDevicesDeviceIdHandler = defineHandler({
  param: z.object({
    deviceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getHardwareDevicesDeviceIdAgentHandler = defineHandler({
  param: z.object({
    deviceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getHardwareDevicesDeviceIdAgentDevicesHandler = defineHandler({
  param: z.object({
    deviceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getHardwareDevicesDeviceIdParameterHistoryHandler = defineHandler({
  param: z.object({
    deviceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    parameterName: z.string(),
    monitorType: z.string(),
    from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    monitorSid: z.string().exactOptional(),
  }),
})

export const getHardwareEnergyUsageDeviceIdHandler = defineHandler({
  param: z.object({
    deviceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    rollPeriod: z
      .enum(['ONE_DAY', 'ONE_WEEK', 'ONE_MONTH', 'SIX_MONTHS', 'ONE_YEAR'])
      .default('ONE_DAY')
      .exactOptional(),
    basis: z.enum(['MONTHLY', 'DAILY', 'HOURLY']).default('HOURLY').exactOptional(),
  }),
})

export const getHardwareGroupsHandler = defineHandler({
  query: z.object({
    page: z.string().default('0').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    sort: z.string().default('name').exactOptional(),
  }),
})

export const getHardwareGroupsGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
})

export const putHardwareGroupsGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  json: GroupConfigurationSchema,
})

export const getHardwareHeatingMarginDevicesHandler = defineHandler({
  query: z.object({
    covered: z.stringbool().default(true).exactOptional(),
    page: z.string().default('0').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    sort: z.string().default('name').exactOptional(),
    groupId: z.string().exactOptional(),
    applicationId: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
  }),
})

export const getHardwareHistoryHandler = defineHandler({
  query: z.object({
    groupId: z.string().exactOptional(),
    applicationId: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
    from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
})

export const getHardwareSearchDevicesHandler = defineHandler({
  query: z.object({
    searchTerms: z.string(),
    groupId: z.string().exactOptional(),
    applicationId: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
    page: z.string().default('0').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
})

export const getHardwareServicesHandler = defineHandler({
  query: z.object({
    page: z.string().default('0').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    sort: z.string().default('name').exactOptional(),
  }),
})

export const getHardwareServicesServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
})
