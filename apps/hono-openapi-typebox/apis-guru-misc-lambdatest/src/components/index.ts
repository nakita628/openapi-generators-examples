import { Type, type Static } from 'typebox'

export const AccessDeniedSchema = Type.Object(
  { message: Type.Optional(Type.String({ examples: ['Unauthorized'] })) },
  { ref: 'AccessDenied' },
)

export type AccessDenied = Static<typeof AccessDeniedSchema>

export const ForbiddenSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        examples: ['Screenshot API is supported only in our premium plans. Please upgrade.'],
      }),
    ),
  },
  { ref: 'Forbidden' },
)

export type Forbidden = Static<typeof ForbiddenSchema>

export const Android70Schema = Type.Object(
  {
    devices: Type.Optional(
      Type.Array(Type.String(), {
        examples: [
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
  },
  { ref: 'android-7.0' },
)

export type Android70 = Static<typeof Android70Schema>

export const Android90Schema = Type.Object(
  { devices: Type.Optional(Type.Array(Type.String(), { examples: [['galaxy s9 plus']] })) },
  { ref: 'android-9.0' },
)

export type Android90 = Static<typeof Android90Schema>

export const BrowsersSchema = Type.Object(
  {
    chrome: Type.Optional(Type.Array(Type.String(), { examples: [['76', '75']] })),
    firefox: Type.Optional(Type.Array(Type.String(), { examples: [['67', '66']] })),
    opera: Type.Optional(Type.Array(Type.String(), { examples: [['55', '54']] })),
  },
  { ref: 'browsers' },
)

export type Browsers = Static<typeof BrowsersSchema>

export const Ios120Schema = Type.Object(
  {
    devices: Type.Optional(
      Type.Array(Type.String(), { examples: [['iphone xr', 'iphone xs', 'iphone xs max']] }),
    ),
  },
  { ref: 'ios-12.0' },
)

export type Ios120 = Static<typeof Ios120Schema>

export const LocationsSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Optional(Type.String({ examples: ['US'] })),
          name: Type.Optional(Type.String({ examples: ['United States'] })),
        }),
      ),
    ),
  },
  { ref: 'locations' },
)

export type Locations = Static<typeof LocationsSchema>

export const OsBrowsersSchema = Type.Object(
  { 'macos mojave': Type.Optional(BrowsersSchema), 'windows 10': Type.Optional(BrowsersSchema) },
  { ref: 'os-browsers' },
)

export type OsBrowsers = Static<typeof OsBrowsersSchema>

export const OsDevicesSchema = Type.Object(
  { 'android 7.0': Type.Optional(Android70Schema), 'ios 12.0': Type.Optional(Ios120Schema) },
  { ref: 'os-devices' },
)

export type OsDevices = Static<typeof OsDevicesSchema>

export const ProfilesSchema = Type.Object(
  {
    profiles: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(Type.String({ examples: ['lambda-login'] })),
          profile_config: Type.Optional(
            Type.Object({
              credentials: Type.Optional(
                Type.Object({
                  password: Type.Optional(Type.String({ examples: ['password'] })),
                  username: Type.Optional(Type.String({ examples: ['name'] })),
                }),
              ),
              locators: Type.Optional(
                Type.Object({
                  password: Type.Optional(
                    Type.Object({
                      type: Type.Optional(Type.String({ examples: ['name'] })),
                      value: Type.Optional(Type.String({ examples: ['password'] })),
                    }),
                  ),
                  submit: Type.Optional(
                    Type.Object({
                      type: Type.Optional(Type.String({ examples: ['css'] })),
                      value: Type.Optional(Type.String({ examples: ['button.btn-lg'] })),
                    }),
                  ),
                  username: Type.Optional(
                    Type.Object({
                      type: Type.Optional(Type.String({ examples: ['name'] })),
                      value: Type.Optional(Type.String({ examples: ['email'] })),
                    }),
                  ),
                }),
              ),
              login_url: Type.Optional(
                Type.String({ examples: ['https://accounts.lambdatest.com/login'] }),
              ),
              profile_name: Type.Optional(Type.String({ examples: ['lambda-login'] })),
            }),
          ),
        }),
      ),
    ),
  },
  { ref: 'profiles' },
)

export type Profiles = Static<typeof ProfilesSchema>

export const ResListSchema = Type.Array(Type.String(), {
  ref: 'res_list',
  examples: [['1024x768', '1280x1024']],
})

export type ResList = Static<typeof ResListSchema>

export const ResolutionsSchema = Type.Object(
  { mac_res: Type.Optional(ResListSchema), win_res: Type.Optional(ResListSchema) },
  { ref: 'resolutions' },
)

export type Resolutions = Static<typeof ResolutionsSchema>

export const ScreenshotTypeSchema = Type.Object(
  {
    activity_id: Type.Optional(Type.String({ examples: ['ACT100968331562237283340194'] })),
    browser: Type.Optional(Type.String({ examples: ['chrome'] })),
    browser_version: Type.Optional(Type.String({ examples: ['76'] })),
    os: Type.Optional(Type.String({ examples: ['windows 10'] })),
    resolution: Type.Optional(Type.String({ examples: ['1024x768'] })),
    screenshot_url: Type.Optional(
      Type.String({
        examples: [
          'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
        ],
      }),
    ),
    status: Type.Optional(Type.String({ examples: ['completed'] })),
    thumbnail_url: Type.Optional(
      Type.String({
        examples: [
          'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
        ],
      }),
    ),
  },
  { ref: 'screenshot-type' },
)

export type ScreenshotType = Static<typeof ScreenshotTypeSchema>

export const ScreenshotTestResponseSchema = Type.Object(
  {
    callback_url: Type.Optional(Type.String({ examples: ['https://www.example.com'] })),
    defer_time: Type.Optional(Type.Number({ examples: [5] })),
    screenshots: Type.Optional(Type.Array(ScreenshotTypeSchema)),
    test_id: Type.Optional(Type.String({ examples: ['TES100968331562237283314836'] })),
    test_status: Type.Optional(Type.String({ examples: ['completed'] })),
    url: Type.Optional(Type.String({ examples: ['https://www.lambdatest.com'] })),
  },
  { ref: 'screenshot-test-response' },
)

export type ScreenshotTestResponse = Static<typeof ScreenshotTestResponseSchema>

export const ScreenshotDetailsSchema = ScreenshotTestResponseSchema

export type ScreenshotDetails = Static<typeof ScreenshotDetailsSchema>

export const ScreenshotNotFoundSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ examples: ['No data found'] })),
    reason: Type.Optional(Type.String({ examples: ['test_id is invalid'] })),
  },
  { ref: 'screenshot-not-found' },
)

export type ScreenshotNotFound = Static<typeof ScreenshotNotFoundSchema>

export const ScreenshotPayloadSchema = Type.Object(
  {
    callback_url: Type.Optional(Type.String({ examples: ['https://www.example.com'] })),
    configs: Type.Optional(
      Type.Object({
        'macos mojave': Type.Optional(BrowsersSchema),
        'windows 10': Type.Optional(BrowsersSchema),
      }),
    ),
    defer_time: Type.Optional(Type.Number({ examples: [5] })),
    email: Type.Optional(Type.Boolean({ examples: [true] })),
    mac_res: Type.Optional(Type.String({ examples: ['1024x768'] })),
    password: Type.Optional(Type.String({ examples: ['password'] })),
    tunnel: Type.Optional(Type.Boolean({ examples: [true] })),
    tunnel_identifier: Type.Optional(Type.String({ examples: ['tunnel'] })),
    url: Type.Optional(Type.String({ examples: ['https://www.lambdatest.com'] })),
    username: Type.Optional(Type.String({ examples: ['admin'] })),
    win_res: Type.Optional(Type.String({ examples: ['1366X768'] })),
  },
  { ref: 'screenshot-payload' },
)

export type ScreenshotPayload = Static<typeof ScreenshotPayloadSchema>

export const StartScreenshotBadRequestSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        examples: [
          "The os, browser, browser_version combination is either unsupported or doesn't exist. Please try again with a different combination.",
        ],
      }),
    ),
  },
  { ref: 'start-screenshot-bad-request' },
)

export type StartScreenshotBadRequest = Static<typeof StartScreenshotBadRequestSchema>

export const StartScreenshotSuccessSchema = Type.Object(
  { test_id: Type.Optional(Type.String({ examples: ['TES100968331562243938913767'] })) },
  { ref: 'start-screenshot-success' },
)

export type StartScreenshotSuccess = Static<typeof StartScreenshotSuccessSchema>

export const StopScreenshotNotFoundSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ examples: ['No active Screenshot test found for this test_id'] }),
    ),
  },
  { ref: 'stop-screenshot-not-found' },
)

export type StopScreenshotNotFound = Static<typeof StopScreenshotNotFoundSchema>

export const StopScreenshotSuccessSchema = Type.Object(
  { message: Type.Optional(Type.String({ examples: ['Test stopped successfully'] })) },
  { ref: 'stop-screenshot-success' },
)

export type StopScreenshotSuccess = Static<typeof StopScreenshotSuccessSchema>

export const ZippedScreenshotsSuccessSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({
        examples: [
          'https://s3-screenshots.s3.amazonaws.com/screenshots/TES1009632231568637527345629.zip',
        ],
      }),
    ),
  },
  { ref: 'zipped-screenshots-success' },
)

export type ZippedScreenshotsSuccess = Static<typeof ZippedScreenshotsSuccessSchema>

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
