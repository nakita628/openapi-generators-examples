import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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

export const hardwareHandler = new Hono()
  .post(
    '/hardware/actions/:deviceId/collect-now',
    describeRoute({
      description:
        'You need to provide the <b>Device ID</b> and <b>Monitor Class</b> parameters to identify the device:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of any device.<br>- Use the <b>/hardware/device-monitors/{deviceId}</b> service in the <b>Device</b> section to retrieve the <b>Monitor Class</b> of a device.',
      operationId: 'collectNow',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ActionResponseSchema)) } },
          description: 'Successful operation',
        },
        '403': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Forbidden operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Triggers a new collect on a specific device.',
      tags: ['Actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ monitorClass: Schema.String }))),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ActionResponseSchema)) } },
          description: 'Successful operation',
        },
        '403': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Forbidden operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Triggers a new discovery on a specific device.',
      tags: ['Actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ActionResponseSchema)) } },
          description: 'Successful operation',
        },
        '403': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Forbidden operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: "Sends a 'Reinitialize KM' command.",
      tags: ['Actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(ReinitializeActionConfigurationSchema)),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ActionResponseSchema)) } },
          description: 'Successful operation',
        },
        '403': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Forbidden operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Removes a specific instance from the monitoring environment.',
      tags: ['Actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ monitorClass: Schema.String, monitorSid: Schema.String }),
      ),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ActionResponseSchema)) } },
          description: 'Successful operation',
        },
        '403': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Forbidden operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Resets the Error Count parameter.',
      tags: ['Actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ monitorClass: Schema.String, monitorSid: Schema.String }),
      ),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No applications found',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets summarized information about all monitored applications.',
      tags: ['Applications'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ApplicationSummarySchema)) },
          },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No applications found',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets detailed information for a specific application.',
      tags: ['Applications'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets the Monitors for a specific device.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No devices found',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets summarized information about all monitored devices.',
      tags: ['Devices'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(GlobalSummarySchema)) } },
          description: 'Successful operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(DeviceSummarySchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No devices found',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets detailed information about a specific device.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(DeviceAgentSchema)) } },
          description: 'Successful operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets detailed information about an Agent.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets a list of all the devices monitored by an Agent.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets data history for a parameter of a specific device over a given period.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parameterName: Schema.String,
          monitorType: Schema.String,
          from: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          to: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          monitorSid: Schema.optionalKey(Schema.String),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets the energy usage for a specific device and a given period.',
      tags: ['Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No groups found',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets all group summaries.',
      tags: ['Groups'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(GroupSummarySchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No groups found',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets detailed information about a specific group.',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(GlobalSummarySchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No settings or groups found',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Updates the values of the energy footprint parameter for a specific group.',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GroupConfigurationSchema)),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No devices found',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets the heating margin values for each monitored device, when available.',
      tags: ['Devices'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets historical data for a specific group, application or service.',
      tags: ['Historical Data'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          to: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No devices found',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Searches devices by name, model, manufacturer or serial number.',
      tags: ['Devices'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ResultPageSchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No services found',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets summarized information about all monitored services.',
      tags: ['Services'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ServiceSummarySchema)) } },
          description: 'Successful operation',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'No services found',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Gets detailed information about a specific service.',
      tags: ['Services'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
