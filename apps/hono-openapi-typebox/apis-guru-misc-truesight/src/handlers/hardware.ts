import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ActionResponseSchema,
  ApplicationSummarySchema,
  DeviceAgentSchema,
  DeviceSummarySchema,
  ErrorResponseSchema,
  GlobalSummarySchema,
  GroupConfigurationSchema,
  GroupSummarySchema,
  ReinitializeActionConfigurationSchema,
  ResultPageSchema,
  ServiceSummarySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const hardwareHandler = new Hono()
  .post(
    '/hardware/actions/:deviceId/collect-now',
    describeRoute({
      description:
        'You need to provide the <b>Device ID</b> and <b>Monitor Class</b> parameters to identify the device:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of any device.<br>- Use the <b>/hardware/device-monitors/{deviceId}</b> service in the <b>Device</b> section to retrieve the <b>Monitor Class</b> of a device.',
      operationId: 'collectNow',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ActionResponseSchema)) } },
          description: 'Successful operation',
        },
        '403': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Forbidden operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Triggers a new collect on a specific device.',
      tags: ['Actions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ monitorClass: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/rediscover',
    describeRoute({
      description:
        'You need to provide the <b>Device ID</b> to identify the device:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of a device.',
      operationId: 'rediscover',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ActionResponseSchema)) } },
          description: 'Successful operation',
        },
        '403': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Forbidden operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Triggers a new discovery on a specific device.',
      tags: ['Actions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/reinitialize',
    describeRoute({
      description:
        "Launches a 'Reinitialize KM' command for the following parameters:<br>- resetDiscoveryAndPollingIntervals<br>- resetAlertAfterNTimes<br>- resetAlertActions<br>- resetOtherA<br>- resetSettings<br>- resetDebugMode<br>- resetRemovedPausedObjectList<br>- resetReportSettings<br>- resetJavaSettings<br>- resetThresholds<br><br>You need to provide the <b>Device ID</b> to identify the device:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of a device.",
      operationId: 'reinitialize',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ActionResponseSchema)) } },
          description: 'Successful operation',
        },
        '403': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Forbidden operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: "Sends a 'Reinitialize KM' command.",
      tags: ['Actions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReinitializeActionConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/remove',
    describeRoute({
      description:
        'You need to provide the <b>Device ID</b>, the <b>Monitor Class</b> and the <b>Monitor SID</b> parameters:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of any device.<br>- Use the <b>/hardware/device-monitors/{deviceId}</b> service in the <b>Device</b> section to retrieve the <b>Monitor Class</b> and the <b>Monitor SID</b> for a device.<br><br>(Example:"path":"/MS_HW_MAIN/10025150" where <em>MS_HW_MAIN</em> is the Monitor Class and <em>10025150</em> is the Monitor SID).',
      operationId: 'remove',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ActionResponseSchema)) } },
          description: 'Successful operation',
        },
        '403': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Forbidden operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Removes a specific instance from the monitoring environment.',
      tags: ['Actions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ monitorClass: Type.String(), monitorSid: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/reset-error-count',
    describeRoute({
      description:
        'Sets the Error Count parameter to 0.<br><br>You need to provide the <b>Device ID</b>, the <b>Monitor Class</b> and the <b>Monitor SID</b> parameters:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of any device.<br>- Use the <b>/hardware/device-monitors/{deviceId}</b> service in the <b>Device</b> section to retrieve the <b>Monitor Class</b> and the <b>Monitor SID</b> for a device.<br><br>(Example:"path":"/MS_HW_MAIN/10025150" where <em>MS_HW_MAIN</em> is the Monitor Class and <em>10025150</em> is the monitorSid).',
      operationId: 'reset',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ActionResponseSchema)) } },
          description: 'Successful operation',
        },
        '403': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Forbidden operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Resets the Error Count parameter.',
      tags: ['Actions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ monitorClass: Type.String(), monitorSid: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/applications',
    describeRoute({
      description: 'Lists all the available ApplicationSummary instances.',
      operationId: 'getApplications',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No applications found',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets summarized information about all monitored applications.',
      tags: ['Applications'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(Type.String({ default: '0' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
          ),
          sort: Type.Optional(Type.String({ default: 'name' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/applications/:applicationId',
    describeRoute({
      description:
        'You need to provide an <b>Application ID</b>:<br>- use the <b>hardware/applications</b> service to retrieve all available application IDs.',
      operationId: 'getOneApplication',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ApplicationSummarySchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No applications found',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets detailed information for a specific application.',
      tags: ['Applications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ applicationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/device-monitors/:deviceId',
    describeRoute({
      description:
        'You need to provide a <b>Device ID</b>:<br>- use the <b>hardware/devices</b> service to get all available device IDs.',
      operationId: 'getDeviceMonitors',
      responses: {
        '200': { content: {}, description: 'Successful operation' },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets the Monitors for a specific device.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices',
    describeRoute({
      description:
        'Lists the available DeviceSummary instances.<br><br>If a parent ID (group ID, application ID, or service ID) is provided, the function narrows down the devices list to those attached to the specified parent:<br>- use the <b>hardware/groups</b> service in the <b>Groups</b> section to get all available group IDs.<br>- use the <b>hardware/applications</b> service in the <b>Applications</b> section to get all available application IDs.<br>- use the <b>hardware/services</b> service in the <b>Services</b> section to get all available service IDs.<br><br><b>Note</b>: At most, one parent ID is taken into account according to this order of precedence:<ol><li>group ID</li><li>application ID</li><li>service ID</li></ol>',
      operationId: 'getDevices',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No devices found',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets summarized information about all monitored devices.',
      tags: ['Devices'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(Type.String({ default: '0' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
          ),
          sort: Type.Optional(Type.String({ default: 'name' })),
          groupId: Type.Optional(Type.String()),
          applicationId: Type.Optional(Type.String()),
          serviceId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices-summary',
    describeRoute({
      description: 'Lists the GlobalSummary instance for all the monitored devices.',
      operationId: 'getDevicesSummary',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(GlobalSummarySchema)) } },
          description: 'Successful operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets overall information for all devices.',
      tags: ['Devices'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId',
    describeRoute({
      description:
        'You need to provide a <b>Device ID</b>:<br>-use the <b>hardware/devices</b> service to get all available device IDs.',
      operationId: 'getDevice',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(DeviceSummarySchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No devices found',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets detailed information about a specific device.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId/agent',
    describeRoute({
      description:
        'You need to provide a <b>Device ID</b> to retrieve detailed information about the Agent that Monitors the device:<br>-use the <b>hardware/devices</b> service to get all available device IDs.',
      operationId: 'getDeviceAgent',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(DeviceAgentSchema)) } },
          description: 'Successful operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets detailed information about an Agent.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId/agent-devices',
    describeRoute({
      description:
        'You need to provide the <b>Device ID</b> of a device to retrieve any other devices monitored by the same Agent:<br>-use the <b>hardware/devices</b> service to get all available device IDs.',
      operationId: 'getAgentDevices',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets a list of all the devices monitored by an Agent.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId/parameter-history',
    describeRoute({
      description:
        'You need to provide the <b>Device ID</b>, <b>Parameter Name</b>, <b>Monitor Type</b> and <b>Monitor SID</b>:<br>- use the <b>hardware/devices</b> service to get all available device IDs<br>- use the <b>/hardware/device-monitors/{deviceId}</b> to get the parameter name, the Monitor type and the Monitor SID.<br><br>Finally, define the period for which you wish to retrieve data history.',
      operationId: 'getDeviceParameterHistory',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets data history for a parameter of a specific device over a given period.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parameterName: Type.String(),
          monitorType: Type.String(),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          monitorSid: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/energy-usage/:deviceId',
    describeRoute({
      description:
        'You need to provide the device ID:<br>- use the <b>hardware/devices</b> service to get all available device IDs.',
      operationId: 'getDeviceEnergyUsage',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets the energy usage for a specific device and a given period.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          rollPeriod: Type.Optional(
            Type.Union(
              [
                Type.Literal('ONE_DAY'),
                Type.Literal('ONE_WEEK'),
                Type.Literal('ONE_MONTH'),
                Type.Literal('SIX_MONTHS'),
                Type.Literal('ONE_YEAR'),
              ],
              { default: 'ONE_DAY' },
            ),
          ),
          basis: Type.Optional(
            Type.Union([Type.Literal('MONTHLY'), Type.Literal('DAILY'), Type.Literal('HOURLY')], {
              default: 'HOURLY',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/groups',
    describeRoute({
      description: 'Lists the available GroupSummary instances.',
      operationId: 'getGroups',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No groups found',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets all group summaries.',
      tags: ['Groups'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(Type.String({ default: '0' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
          ),
          sort: Type.Optional(Type.String({ default: 'name' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/groups/:groupId',
    describeRoute({
      description:
        'You need to provide a <b>Device ID</b>:<br>- use the <b>hardware/groups</b> service to get all available group ID.',
      operationId: 'getOneGroup',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(GroupSummarySchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No groups found',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets detailed information about a specific group.',
      tags: ['Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hardware/groups/:groupId',
    describeRoute({
      description:
        'You need to provide a <b>Device ID</b>:<br>- use the <b>hardware/groups</b> service to get all available group ID.<br><br>If the ID is <em>"global"</em>, then the group being updated is the GlobalSummary.',
      operationId: 'updateEnergyCost',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(GlobalSummarySchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No settings or groups found',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Updates the values of the energy footprint parameter for a specific group.',
      tags: ['Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    validator('json', toStandardSchemaV1(GroupConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/heating-margin-devices',
    describeRoute({
      description:
        'If a parent ID (group ID, application ID, or service ID) is provided, the function narrows down the devices list to those attached to the specified parent:<br>- use the <b>hardware/groups</b> service in the <b>Groups</b> section to get all available group IDs.<br>- use the <b>hardware/applications</b> service in the <b>Applications</b> section to get all available application IDs.<br>- use the <b>hardware/services</b> service in the <b>Services</b> section to get all available service IDs.<br><br><b>Note</b>: At most, one parent ID is taken into account according to this order of precedence:<ol><li>group ID</li><li>application ID</li><li>service ID</li></ol>',
      operationId: 'getHeatingMarginCoverage',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No devices found',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets the heating margin values for each monitored device, when available.',
      tags: ['Devices'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          covered: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(Type.String({ default: '0' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
          ),
          sort: Type.Optional(Type.String({ default: 'name' })),
          groupId: Type.Optional(Type.String()),
          applicationId: Type.Optional(Type.String()),
          serviceId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/history',
    describeRoute({
      description:
        'Gets the historical data for a specific group, application or service, for a given period.<br><br>If a parent ID (group ID, application ID, or service ID) is provided, the function narrows down the devices list to those attached to the specified parent:<br>- use the <b>hardware/groups</b> service in the <b>Groups</b> section to get all available group IDs.<br>- use the <b>hardware/applications</b> service in the <b>Applications</b> section to get all available application IDs.<br>- use the <b>hardware/services</b> service in the <b>Services</b> section to get all available service IDs.<br><br><b>Note</b>: At most, one parent ID is taken into account according to this order of precedence:<ol><li>group ID</li><li>application ID</li><li>service ID</li></ol>',
      operationId: 'getHistory',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets historical data for a specific group, application or service.',
      tags: ['Historical Data'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          groupId: Type.Optional(Type.String()),
          applicationId: Type.Optional(Type.String()),
          serviceId: Type.Optional(Type.String()),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/search-devices',
    describeRoute({
      description:
        'Gets the DeviceSummary instances whose name, model, manufacturer or serial number match the specified criteria.<br><br>If a parent ID (group ID, application ID, or service ID) is provided, the function narrows down the devices list to those attached to the specified parent:<br>- use the <b>hardware/groups</b> service in the <b>Groups</b> section to get all available group IDs.<br>- use the <b>hardware/applications</b> service in the <b>Applications</b> section to get all available application IDs.<br>- use the <b>hardware/services</b> service in the <b>Services</b> section to get all available service IDs.<br><br><b>Note</b>: At most, one parent ID is taken into account according to this order of precedence:<ol><li>group ID</li><li>application ID</li><li>service ID</li></ol>',
      operationId: 'searchDevices',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No devices found',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Searches devices by name, model, manufacturer or serial number.',
      tags: ['Devices'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          searchTerms: Type.String(),
          groupId: Type.Optional(Type.String()),
          applicationId: Type.Optional(Type.String()),
          serviceId: Type.Optional(Type.String()),
          page: Type.Optional(Type.String({ default: '0' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/services',
    describeRoute({
      description: 'Lists the available ServiceSummary instances.',
      operationId: 'getServices',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No services found',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets summarized information about all monitored services.',
      tags: ['Services'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(Type.String({ default: '0' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
          ),
          sort: Type.Optional(Type.String({ default: 'name' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/services/:serviceId',
    describeRoute({
      description:
        'You need to provide a <b>Service ID</b> ID :<br>- use the <b>hardware/services</b> service to get all available service IDs.',
      operationId: 'getOneService',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ServiceSummarySchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No services found',
        },
        '500': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets detailed information about a specific service.',
      tags: ['Services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
