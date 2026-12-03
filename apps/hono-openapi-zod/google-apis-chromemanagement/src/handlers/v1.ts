import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxAueDate: z.string().exactOptional(),
        minAueDate: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ customer: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appId: z.string().exactOptional(),
        appType: z
          .enum(['APP_TYPE_UNSPECIFIED', 'EXTENSION', 'APP', 'THEME', 'HOSTED_APP', 'ANDROID_APP'])
          .exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
