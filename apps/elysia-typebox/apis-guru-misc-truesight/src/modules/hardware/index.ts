import { Elysia, t } from 'elysia'
import {
  GroupConfigurationSchema,
  ReinitializeActionConfigurationSchema,
} from '../../components/schemas'
import { HardwareModel } from './model'

export const hardware = new Elysia()
  .model({
    GroupConfiguration: GroupConfigurationSchema,
    ReinitializeActionConfiguration: ReinitializeActionConfigurationSchema,
  })
  .post('/hardware/actions/:deviceId/collect-now', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.collectNowParams,
    query: HardwareModel.collectNowQuery,
    response: { 200: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Triggers a new collect on a specific device.',
      description:
        'You need to provide the <b>Device ID</b> and <b>Monitor Class</b> parameters to identify the device:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of any device.<br>- Use the <b>/hardware/device-monitors/{deviceId}</b> service in the <b>Device</b> section to retrieve the <b>Monitor Class</b> of a device.',
      operationId: 'collectNow',
    },
  })
  .post('/hardware/actions/:deviceId/rediscover', ({ params }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.rediscoverParams,
    response: { 200: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Triggers a new discovery on a specific device.',
      description:
        'You need to provide the <b>Device ID</b> to identify the device:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of a device.',
      operationId: 'rediscover',
    },
  })
  .post('/hardware/actions/:deviceId/reinitialize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.reinitializeParams,
    body: 'ReinitializeActionConfiguration',
    response: { 200: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: "Sends a 'Reinitialize KM' command.",
      description:
        "Launches a 'Reinitialize KM' command for the following parameters:<br>- resetDiscoveryAndPollingIntervals<br>- resetAlertAfterNTimes<br>- resetAlertActions<br>- resetOtherA<br>- resetSettings<br>- resetDebugMode<br>- resetRemovedPausedObjectList<br>- resetReportSettings<br>- resetJavaSettings<br>- resetThresholds<br><br>You need to provide the <b>Device ID</b> to identify the device:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of a device.",
      operationId: 'reinitialize',
    },
  })
  .post('/hardware/actions/:deviceId/remove', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.removeParams,
    query: HardwareModel.removeQuery,
    response: { 200: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Removes a specific instance from the monitoring environment.',
      description:
        'You need to provide the <b>Device ID</b>, the <b>Monitor Class</b> and the <b>Monitor SID</b> parameters:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of any device.<br>- Use the <b>/hardware/device-monitors/{deviceId}</b> service in the <b>Device</b> section to retrieve the <b>Monitor Class</b> and the <b>Monitor SID</b> for a device.<br><br>(Example:"path":"/MS_HW_MAIN/10025150" where <em>MS_HW_MAIN</em> is the Monitor Class and <em>10025150</em> is the Monitor SID).',
      operationId: 'remove',
    },
  })
  .post('/hardware/actions/:deviceId/reset-error-count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.resetParams,
    query: HardwareModel.resetQuery,
    response: { 200: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Resets the Error Count parameter.',
      description:
        'Sets the Error Count parameter to 0.<br><br>You need to provide the <b>Device ID</b>, the <b>Monitor Class</b> and the <b>Monitor SID</b> parameters:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of any device.<br>- Use the <b>/hardware/device-monitors/{deviceId}</b> service in the <b>Device</b> section to retrieve the <b>Monitor Class</b> and the <b>Monitor SID</b> for a device.<br><br>(Example:"path":"/MS_HW_MAIN/10025150" where <em>MS_HW_MAIN</em> is the Monitor Class and <em>10025150</em> is the monitorSid).',
      operationId: 'reset',
    },
  })
  .get('/hardware/applications', ({ query }) => { throw new Error('Not implemented') }, {
    query: HardwareModel.getApplicationsQuery,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Gets summarized information about all monitored applications.',
      description: 'Lists all the available ApplicationSummary instances.',
      operationId: 'getApplications',
    },
  })
  .get('/hardware/applications/:applicationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.getOneApplicationParams,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Gets detailed information for a specific application.',
      description:
        'You need to provide an <b>Application ID</b>:<br>- use the <b>hardware/applications</b> service to retrieve all available application IDs.',
      operationId: 'getOneApplication',
    },
  })
  .get('/hardware/device-monitors/:deviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.getDeviceMonitorsParams,
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Gets the Monitors for a specific device.',
      description:
        'You need to provide a <b>Device ID</b>:<br>- use the <b>hardware/devices</b> service to get all available device IDs.',
      operationId: 'getDeviceMonitors',
    },
  })
  .get('/hardware/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: HardwareModel.getDevicesQuery,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Gets summarized information about all monitored devices.',
      description:
        'Lists the available DeviceSummary instances.<br><br>If a parent ID (group ID, application ID, or service ID) is provided, the function narrows down the devices list to those attached to the specified parent:<br>- use the <b>hardware/groups</b> service in the <b>Groups</b> section to get all available group IDs.<br>- use the <b>hardware/applications</b> service in the <b>Applications</b> section to get all available application IDs.<br>- use the <b>hardware/services</b> service in the <b>Services</b> section to get all available service IDs.<br><br><b>Note</b>: At most, one parent ID is taken into account according to this order of precedence:<ol><li>group ID</li><li>application ID</li><li>service ID</li></ol>',
      operationId: 'getDevices',
    },
  })
  .get('/hardware/devices-summary', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Gets overall information for all devices.',
      description: 'Lists the GlobalSummary instance for all the monitored devices.',
      operationId: 'getDevicesSummary',
    },
  })
  .get('/hardware/devices/:deviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.getDeviceParams,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Gets detailed information about a specific device.',
      description:
        'You need to provide a <b>Device ID</b>:<br>-use the <b>hardware/devices</b> service to get all available device IDs.',
      operationId: 'getDevice',
    },
  })
  .get('/hardware/devices/:deviceId/agent', ({ params }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.getDeviceAgentParams,
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Gets detailed information about an Agent.',
      description:
        'You need to provide a <b>Device ID</b> to retrieve detailed information about the Agent that Monitors the device:<br>-use the <b>hardware/devices</b> service to get all available device IDs.',
      operationId: 'getDeviceAgent',
    },
  })
  .get('/hardware/devices/:deviceId/agent-devices', ({ params }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.getAgentDevicesParams,
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Gets a list of all the devices monitored by an Agent.',
      description:
        'You need to provide the <b>Device ID</b> of a device to retrieve any other devices monitored by the same Agent:<br>-use the <b>hardware/devices</b> service to get all available device IDs.',
      operationId: 'getAgentDevices',
    },
  })
  .get('/hardware/devices/:deviceId/parameter-history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.getDeviceParameterHistoryParams,
    query: HardwareModel.getDeviceParameterHistoryQuery,
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Gets data history for a parameter of a specific device over a given period.',
      description:
        'You need to provide the <b>Device ID</b>, <b>Parameter Name</b>, <b>Monitor Type</b> and <b>Monitor SID</b>:<br>- use the <b>hardware/devices</b> service to get all available device IDs<br>- use the <b>/hardware/device-monitors/{deviceId}</b> to get the parameter name, the Monitor type and the Monitor SID.<br><br>Finally, define the period for which you wish to retrieve data history.',
      operationId: 'getDeviceParameterHistory',
    },
  })
  .get('/hardware/energy-usage/:deviceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.getDeviceEnergyUsageParams,
    query: HardwareModel.getDeviceEnergyUsageQuery,
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Gets the energy usage for a specific device and a given period.',
      description:
        'You need to provide the device ID:<br>- use the <b>hardware/devices</b> service to get all available device IDs.',
      operationId: 'getDeviceEnergyUsage',
    },
  })
  .get('/hardware/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: HardwareModel.getGroupsQuery,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Gets all group summaries.',
      description: 'Lists the available GroupSummary instances.',
      operationId: 'getGroups',
    },
  })
  .get('/hardware/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.getOneGroupParams,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Gets detailed information about a specific group.',
      description:
        'You need to provide a <b>Device ID</b>:<br>- use the <b>hardware/groups</b> service to get all available group ID.',
      operationId: 'getOneGroup',
    },
  })
  .put('/hardware/groups/:groupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.updateEnergyCostParams,
    body: 'GroupConfiguration',
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Updates the values of the energy footprint parameter for a specific group.',
      description:
        'You need to provide a <b>Device ID</b>:<br>- use the <b>hardware/groups</b> service to get all available group ID.<br><br>If the ID is <em>"global"</em>, then the group being updated is the GlobalSummary.',
      operationId: 'updateEnergyCost',
    },
  })
  .get('/hardware/heating-margin-devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: HardwareModel.getHeatingMarginCoverageQuery,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Gets the heating margin values for each monitored device, when available.',
      description:
        'If a parent ID (group ID, application ID, or service ID) is provided, the function narrows down the devices list to those attached to the specified parent:<br>- use the <b>hardware/groups</b> service in the <b>Groups</b> section to get all available group IDs.<br>- use the <b>hardware/applications</b> service in the <b>Applications</b> section to get all available application IDs.<br>- use the <b>hardware/services</b> service in the <b>Services</b> section to get all available service IDs.<br><br><b>Note</b>: At most, one parent ID is taken into account according to this order of precedence:<ol><li>group ID</li><li>application ID</li><li>service ID</li></ol>',
      operationId: 'getHeatingMarginCoverage',
    },
  })
  .get('/hardware/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: HardwareModel.getHistoryQuery,
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Historical Data'],
      summary: 'Gets historical data for a specific group, application or service.',
      description:
        'Gets the historical data for a specific group, application or service, for a given period.<br><br>If a parent ID (group ID, application ID, or service ID) is provided, the function narrows down the devices list to those attached to the specified parent:<br>- use the <b>hardware/groups</b> service in the <b>Groups</b> section to get all available group IDs.<br>- use the <b>hardware/applications</b> service in the <b>Applications</b> section to get all available application IDs.<br>- use the <b>hardware/services</b> service in the <b>Services</b> section to get all available service IDs.<br><br><b>Note</b>: At most, one parent ID is taken into account according to this order of precedence:<ol><li>group ID</li><li>application ID</li><li>service ID</li></ol>',
      operationId: 'getHistory',
    },
  })
  .get('/hardware/search-devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: HardwareModel.searchDevicesQuery,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Searches devices by name, model, manufacturer or serial number.',
      description:
        'Gets the DeviceSummary instances whose name, model, manufacturer or serial number match the specified criteria.<br><br>If a parent ID (group ID, application ID, or service ID) is provided, the function narrows down the devices list to those attached to the specified parent:<br>- use the <b>hardware/groups</b> service in the <b>Groups</b> section to get all available group IDs.<br>- use the <b>hardware/applications</b> service in the <b>Applications</b> section to get all available application IDs.<br>- use the <b>hardware/services</b> service in the <b>Services</b> section to get all available service IDs.<br><br><b>Note</b>: At most, one parent ID is taken into account according to this order of precedence:<ol><li>group ID</li><li>application ID</li><li>service ID</li></ol>',
      operationId: 'searchDevices',
    },
  })
  .get('/hardware/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: HardwareModel.getServicesQuery,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Services'],
      summary: 'Gets summarized information about all monitored services.',
      description: 'Lists the available ServiceSummary instances.',
      operationId: 'getServices',
    },
  })
  .get('/hardware/services/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: HardwareModel.getOneServiceParams,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Services'],
      summary: 'Gets detailed information about a specific service.',
      description:
        'You need to provide a <b>Service ID</b> ID :<br>- use the <b>hardware/services</b> service to get all available service IDs.',
      operationId: 'getOneService',
    },
  })
