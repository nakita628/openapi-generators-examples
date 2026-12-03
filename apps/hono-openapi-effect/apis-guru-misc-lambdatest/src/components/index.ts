import { Schema } from 'effect'

export const AccessDeniedSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] })),
}).annotate({ identifier: 'AccessDenied' })

export type AccessDenied = Schema.Schema.Type<typeof AccessDeniedSchema>

export const ForbiddenSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Screenshot API is supported only in our premium plans. Please upgrade.',
      ],
    }),
  ),
}).annotate({ identifier: 'Forbidden' })

export type Forbidden = Schema.Schema.Type<typeof ForbiddenSchema>

export const Android70Schema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [
        [
          'galaxy j7 max',
          'galaxy s8',
          'galaxy s8+',
          'galaxy tab s3 9.3',
          'huawei honor 6x',
          'nexus 5x',
          'nexus 6p',
          'oppo r9',
        ],
      ],
    }),
  ),
}).annotate({ identifier: 'android-7.0' })

export type Android70 = Schema.Schema.Type<typeof Android70Schema>

export const Android90Schema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['galaxy s9 plus']] }),
  ),
}).annotate({ identifier: 'android-9.0' })

export type Android90 = Schema.Schema.Type<typeof Android90Schema>

export const BrowsersSchema = Schema.Struct({
  chrome: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['76', '75']] }),
  ),
  firefox: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['67', '66']] }),
  ),
  opera: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['55', '54']] }),
  ),
}).annotate({ identifier: 'browsers' })

export type Browsers = Schema.Schema.Type<typeof BrowsersSchema>

export const Ios120Schema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['iphone xr', 'iphone xs', 'iphone xs max']],
    }),
  ),
}).annotate({ identifier: 'ios-12.0' })

export type Ios120 = Schema.Schema.Type<typeof Ios120Schema>

export const LocationsSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['United States'] })),
      }),
    ),
  ),
}).annotate({ identifier: 'locations' })

export type Locations = Schema.Schema.Type<typeof LocationsSchema>

export const OsBrowsersSchema = Schema.Struct({
  'macos mojave': Schema.optionalKey(BrowsersSchema),
  'windows 10': Schema.optionalKey(BrowsersSchema),
}).annotate({ identifier: 'os-browsers' })

export type OsBrowsers = Schema.Schema.Type<typeof OsBrowsersSchema>

export const OsDevicesSchema = Schema.Struct({
  'android 7.0': Schema.optionalKey(Android70Schema),
  'ios 12.0': Schema.optionalKey(Ios120Schema),
}).annotate({ identifier: 'os-devices' })

export type OsDevices = Schema.Schema.Type<typeof OsDevicesSchema>

export const ProfilesSchema = Schema.Struct({
  profiles: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['lambda-login'] })),
        profile_config: Schema.optionalKey(
          Schema.Struct({
            credentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['password'] }),
                ),
                username: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['name'] }),
                ),
              }),
            ),
            locators: Schema.optionalKey(
              Schema.Struct({
                password: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['name'] }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['password'] }),
                    ),
                  }),
                ),
                submit: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['css'] }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['button.btn-lg'] }),
                    ),
                  }),
                ),
                username: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['name'] }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
                    ),
                  }),
                ),
              }),
            ),
            login_url: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['https://accounts.lambdatest.com/login'],
              }),
            ),
            profile_name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['lambda-login'] }),
            ),
          }),
        ),
      }),
    ),
  ),
}).annotate({ identifier: 'profiles' })

export type Profiles = Schema.Schema.Type<typeof ProfilesSchema>

export const ResListSchema = Schema.Array(Schema.String)
  .annotate({ jsonSchemaExamples: [['1024x768', '1280x1024']] })
  .annotate({ identifier: 'res_list' })

export type ResList = Schema.Schema.Type<typeof ResListSchema>

export const ResolutionsSchema = Schema.Struct({
  mac_res: Schema.optionalKey(ResListSchema),
  win_res: Schema.optionalKey(ResListSchema),
}).annotate({ identifier: 'resolutions' })

export type Resolutions = Schema.Schema.Type<typeof ResolutionsSchema>

export const ScreenshotTypeSchema = Schema.Struct({
  activity_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['ACT100968331562237283340194'] }),
  ),
  browser: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['chrome'] })),
  browser_version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['76'] })),
  os: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['windows 10'] })),
  resolution: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1024x768'] })),
  screenshot_url: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
      ],
    }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['completed'] })),
  thumbnail_url: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
      ],
    }),
  ),
}).annotate({ identifier: 'screenshot-type' })

export type ScreenshotType = Schema.Schema.Type<typeof ScreenshotTypeSchema>

export const ScreenshotTestResponseSchema = Schema.Struct({
  callback_url: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://www.example.com'] }),
  ),
  defer_time: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [5] })),
  screenshots: Schema.optionalKey(Schema.Array(ScreenshotTypeSchema)),
  test_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['TES100968331562237283314836'] }),
  ),
  test_status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['completed'] })),
  url: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://www.lambdatest.com'] }),
  ),
}).annotate({ identifier: 'screenshot-test-response' })

export type ScreenshotTestResponse = Schema.Schema.Type<typeof ScreenshotTestResponseSchema>

export const ScreenshotDetailsSchema = ScreenshotTestResponseSchema

export type ScreenshotDetails = Schema.Schema.Type<typeof ScreenshotDetailsSchema>

export const ScreenshotNotFoundSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['No data found'] })),
  reason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['test_id is invalid'] }),
  ),
}).annotate({ identifier: 'screenshot-not-found' })

export type ScreenshotNotFound = Schema.Schema.Type<typeof ScreenshotNotFoundSchema>

export const ScreenshotPayloadSchema = Schema.Struct({
  callback_url: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://www.example.com'] }),
  ),
  configs: Schema.optionalKey(
    Schema.Struct({
      'macos mojave': Schema.optionalKey(BrowsersSchema),
      'windows 10': Schema.optionalKey(BrowsersSchema),
    }),
  ),
  defer_time: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [5] })),
  email: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  mac_res: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1024x768'] })),
  password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['password'] })),
  tunnel: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  tunnel_identifier: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['tunnel'] })),
  url: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://www.lambdatest.com'] }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
  win_res: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1366X768'] })),
}).annotate({ identifier: 'screenshot-payload' })

export type ScreenshotPayload = Schema.Schema.Type<typeof ScreenshotPayloadSchema>

export const StartScreenshotBadRequestSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        "The os, browser, browser_version combination is either unsupported or doesn't exist. Please try again with a different combination.",
      ],
    }),
  ),
}).annotate({ identifier: 'start-screenshot-bad-request' })

export type StartScreenshotBadRequest = Schema.Schema.Type<typeof StartScreenshotBadRequestSchema>

export const StartScreenshotSuccessSchema = Schema.Struct({
  test_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['TES100968331562243938913767'] }),
  ),
}).annotate({ identifier: 'start-screenshot-success' })

export type StartScreenshotSuccess = Schema.Schema.Type<typeof StartScreenshotSuccessSchema>

export const StopScreenshotNotFoundSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['No active Screenshot test found for this test_id'],
    }),
  ),
}).annotate({ identifier: 'stop-screenshot-not-found' })

export type StopScreenshotNotFound = Schema.Schema.Type<typeof StopScreenshotNotFoundSchema>

export const StopScreenshotSuccessSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Test stopped successfully'] }),
  ),
}).annotate({ identifier: 'stop-screenshot-success' })

export type StopScreenshotSuccess = Schema.Schema.Type<typeof StopScreenshotSuccessSchema>

export const ZippedScreenshotsSuccessSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'https://s3-screenshots.s3.amazonaws.com/screenshots/TES1009632231568637527345629.zip',
      ],
    }),
  ),
}).annotate({ identifier: 'zipped-screenshots-success' })

export type ZippedScreenshotsSuccess = Schema.Schema.Type<typeof ZippedScreenshotsSuccessSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const ObjectExampleExample = {
  summary: 'Screenshot Test',
  value: {
    configs: {
      'android 9.0': { devices: ['galaxy s9 plus'] },
      'ios 12.0': { devices: ['iphone xr', 'iphone xs', 'iphone xs max'] },
      'macos mojave': {
        chrome: ['76', '75'],
        firefox: ['67', '66'],
        opera: ['58', '57'],
        safari: ['12'],
      },
      'windows 10': {
        chrome: ['76', '75'],
        firefox: ['67', '66'],
        ie: ['11'],
        opera: ['58', '57'],
      },
    },
    defer_time: 5,
    email: true,
    layout: 'portrait',
    mac_res: '1024x768',
    smart_scroll: true,
    url: 'https://www.lambdatest.com',
    win_res: '1366X768',
  },
}
export const ObjectExample2Example = {
  summary: 'Screenshot Test with Tunnel',
  value: {
    configs: {
      'android 9.0': { devices: ['galaxy s9 plus'] },
      'ios 12.0': { devices: ['iphone xr', 'iphone xs', 'iphone xs max'] },
      'macos mojave': {
        chrome: ['76', '75'],
        firefox: ['67', '66'],
        opera: ['58', '57'],
        safari: ['12'],
      },
      'windows 10': {
        chrome: ['76', '75'],
        firefox: ['67', '66'],
        ie: ['11'],
        opera: ['58', '57'],
      },
    },
    defer_time: 5,
    email: true,
    layout: 'portrait',
    mac_res: '1024x768',
    smart_scroll: true,
    tunnel: true,
    url: 'https://www.lambdatest.com',
    win_res: '1366X768',
  },
}
export const ObjectExample3Example = {
  summary: 'Screenshot Test with Basic Authentication',
  value: {
    configs: {
      'android 9.0': { devices: ['galaxy s9 plus'] },
      'ios 12.0': { devices: ['iphone xr', 'iphone xs', 'iphone xs max'] },
      'macos mojave': { chrome: ['76', '75'], firefox: ['67', '66'], opera: ['58', '57'] },
      'windows 10': {
        chrome: ['76', '75'],
        firefox: ['67', '66'],
        ie: ['11'],
        opera: ['58', '57'],
      },
    },
    defer_time: 5,
    email: true,
    layout: 'portrait',
    mac_res: '1024x768',
    password: 'password',
    smart_scroll: true,
    url: 'https://httpbin.org/basic-auth/username/password',
    username: 'username',
    win_res: '1366X768',
  },
}
export const ObjectExample4Example = {
  summary: 'Screenshot Test with Callback Url',
  value: {
    callbackurl: 'https://www.example.com',
    configs: {
      'android 9.0': { devices: ['galaxy s9 plus'] },
      'ios 12.0': { devices: ['iphone xr', 'iphone xs', 'iphone xs max'] },
      'macos mojave': { chrome: ['76', '75'], firefox: ['67', '66'], opera: null },
      'windows 10': {
        chrome: ['76', '75'],
        firefox: ['67', '66'],
        ie: ['11'],
        opera: ['58', '57'],
      },
    },
    defer_time: 5,
    email: true,
    mac_res: '1024x768',
    url: 'https://www.lambdatest.com',
    win_res: '1366X768',
  },
}
export const ObjectExample5Example = {
  summary: 'Screenshot Test with Login',
  value: {
    configs: {
      'macos mojave': { chrome: ['76', '75'], firefox: ['67', '66'] },
      'windows 10': {
        chrome: ['76', '75'],
        firefox: ['67', '66'],
        ie: ['11'],
        opera: ['58', '57'],
      },
    },
    defer_time: 5,
    email: true,
    mac_res: '1024x768',
    profile_id: 'lambda-login',
    url: 'https://www.lambdatest.com',
    win_res: '1366X768',
  },
}
export const ObjectExample6Example = {
  summary: 'Screenshot Test with Geolocation',
  value: {
    configs: {
      'macos mojave': { chrome: ['76', '75'], firefox: ['67', '66'] },
      'windows 10': {
        chrome: ['76', '75'],
        firefox: ['67', '66'],
        ie: ['11'],
        opera: ['58', '57'],
      },
    },
    country_code: 'US',
    defer_time: 5,
    email: true,
    mac_res: '1024x768',
    url: 'https://www.lambdatest.com',
    win_res: '1366X768',
  },
}
