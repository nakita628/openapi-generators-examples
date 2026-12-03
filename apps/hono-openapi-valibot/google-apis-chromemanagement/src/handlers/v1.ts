import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GoogleChromeManagementV1CountChromeAppRequestsResponseSchema,
  GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema,
  GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema,
  GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema,
  GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema,
  GoogleChromeManagementV1CountChromeVersionsResponseSchema,
  GoogleChromeManagementV1CountInstalledAppsResponseSchema,
  GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema,
  GoogleChromeManagementV1ListTelemetryDevicesResponseSchema,
  GoogleChromeManagementV1ListTelemetryEventsResponseSchema,
  GoogleChromeManagementV1ListTelemetryUsersResponseSchema,
  GoogleChromeManagementV1TelemetryUserSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/:customer/apps:countChromeAppRequests',
    describeRoute({
      description: 'Generate summary of app installation requests.',
      operationId: 'chromemanagement.customers.apps.countChromeAppRequests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromeManagementV1CountChromeAppRequestsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.appdetails.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.appdetails.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          orderBy: v.string(),
          orgUnitId: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:customer/reports:countChromeBrowsersNeedingAttention',
    describeRoute({
      description:
        'Count of Chrome Browsers that have been recently enrolled, have new policy to be synced, or have no recent activity.',
      operationId: 'chromemanagement.customers.reports.countChromeBrowsersNeedingAttention',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          orgUnitId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:customer/reports:countChromeDevicesReachingAutoExpirationDate',
    describeRoute({
      description:
        'Generate report of the number of devices expiring in each month of the selected time frame. Devices are grouped by auto update expiration date and model. Further information can be found [here](https://support.google.com/chrome/a/answer/10564947).',
      operationId:
        'chromemanagement.customers.reports.countChromeDevicesReachingAutoExpirationDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxAueDate: v.string(),
          minAueDate: v.string(),
          orgUnitId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:customer/reports:countChromeDevicesThatNeedAttention',
    describeRoute({
      description:
        'Counts of ChromeOS devices that have not synced policies or have lacked user activity in the past 28 days, are out of date, or are not complaint. Further information can be found here https://support.google.com/chrome/a/answer/10564947',
      operationId: 'chromemanagement.customers.reports.countChromeDevicesThatNeedAttention',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          orgUnitId: v.string(),
          readMask: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:customer/reports:countChromeHardwareFleetDevices',
    describeRoute({
      description:
        'Counts of devices with a specific hardware specification from the requested hardware type (for example model name, processor type). Further information can be found here https://support.google.com/chrome/a/answer/10564947',
      operationId: 'chromemanagement.customers.reports.countChromeHardwareFleetDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          orgUnitId: v.string(),
          readMask: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:customer/reports:countChromeVersions',
    describeRoute({
      description: 'Generate report of installed Chrome versions.',
      operationId: 'chromemanagement.customers.reports.countChromeVersions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromeManagementV1CountChromeVersionsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          orgUnitId: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:customer/reports:countInstalledApps',
    describeRoute({
      description: 'Generate report of app installations.',
      operationId: 'chromemanagement.customers.reports.countInstalledApps',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromeManagementV1CountInstalledAppsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          orgUnitId: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:customer/reports:findInstalledAppDevices',
    describeRoute({
      description:
        'Generate report of managed Chrome browser devices that have a specified app installed.',
      operationId: 'chromemanagement.customers.reports.findInstalledAppDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          appId: v.string(),
          appType: v.picklist([
            'APP_TYPE_UNSPECIFIED',
            'EXTENSION',
            'APP',
            'THEME',
            'HOSTED_APP',
            'ANDROID_APP',
          ]),
          filter: v.string(),
          orderBy: v.string(),
          orgUnitId: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name',
    describeRoute({
      description: 'Get telemetry user.',
      operationId: 'chromemanagement.customers.telemetry.users.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleChromeManagementV1TelemetryUserSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          readMask: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/telemetry/devices',
    describeRoute({
      description: 'List all telemetry devices.',
      operationId: 'chromemanagement.customers.telemetry.devices.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromeManagementV1ListTelemetryDevicesResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          readMask: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/telemetry/events',
    describeRoute({
      description: 'List telemetry events.',
      operationId: 'chromemanagement.customers.telemetry.events.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromeManagementV1ListTelemetryEventsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          readMask: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/telemetry/users',
    describeRoute({
      description: 'List all telemetry users.',
      operationId: 'chromemanagement.customers.telemetry.users.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromeManagementV1ListTelemetryUsersResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          readMask: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
