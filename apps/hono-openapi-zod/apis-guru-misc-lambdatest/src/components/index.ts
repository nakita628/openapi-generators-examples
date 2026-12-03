import * as z from 'zod'

export const AccessDeniedSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Unauthorized'] })
      .exactOptional(),
  })
  .meta({ ref: 'AccessDenied' })

export type AccessDenied = z.infer<typeof AccessDeniedSchema>

export const ForbiddenSchema = z
  .object({
    message: z
      .string()
      .meta({
        examples: ['Screenshot API is supported only in our premium plans. Please upgrade.'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Forbidden' })

export type Forbidden = z.infer<typeof ForbiddenSchema>

export const Android70Schema = z
  .object({
    devices: z
      .array(z.string())
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ ref: 'android-7.0' })

export type Android70 = z.infer<typeof Android70Schema>

export const Android90Schema = z
  .object({
    devices: z
      .array(z.string())
      .meta({ examples: [['galaxy s9 plus']] })
      .exactOptional(),
  })
  .meta({ ref: 'android-9.0' })

export type Android90 = z.infer<typeof Android90Schema>

export const BrowsersSchema = z
  .object({
    chrome: z
      .array(z.string())
      .meta({ examples: [['76', '75']] })
      .exactOptional(),
    firefox: z
      .array(z.string())
      .meta({ examples: [['67', '66']] })
      .exactOptional(),
    opera: z
      .array(z.string())
      .meta({ examples: [['55', '54']] })
      .exactOptional(),
  })
  .meta({ ref: 'browsers' })

export type Browsers = z.infer<typeof BrowsersSchema>

export const Ios120Schema = z
  .object({
    devices: z
      .array(z.string())
      .meta({ examples: [['iphone xr', 'iphone xs', 'iphone xs max']] })
      .exactOptional(),
  })
  .meta({ ref: 'ios-12.0' })

export type Ios120 = z.infer<typeof Ios120Schema>

export const LocationsSchema = z
  .object({
    locations: z
      .array(
        z.object({
          code: z
            .string()
            .meta({ examples: ['US'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['United States'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'locations' })

export type Locations = z.infer<typeof LocationsSchema>

export const OsBrowsersSchema = z
  .object({
    'macos mojave': BrowsersSchema.exactOptional(),
    'windows 10': BrowsersSchema.exactOptional(),
  })
  .meta({ ref: 'os-browsers' })

export type OsBrowsers = z.infer<typeof OsBrowsersSchema>

export const OsDevicesSchema = z
  .object({
    'android 7.0': Android70Schema.exactOptional(),
    'ios 12.0': Ios120Schema.exactOptional(),
  })
  .meta({ ref: 'os-devices' })

export type OsDevices = z.infer<typeof OsDevicesSchema>

export const ProfilesSchema = z
  .object({
    profiles: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ examples: ['lambda-login'] })
            .exactOptional(),
          profile_config: z
            .object({
              credentials: z
                .object({
                  password: z
                    .string()
                    .meta({ examples: ['password'] })
                    .exactOptional(),
                  username: z
                    .string()
                    .meta({ examples: ['name'] })
                    .exactOptional(),
                })
                .exactOptional(),
              locators: z
                .object({
                  password: z
                    .object({
                      type: z
                        .string()
                        .meta({ examples: ['name'] })
                        .exactOptional(),
                      value: z
                        .string()
                        .meta({ examples: ['password'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  submit: z
                    .object({
                      type: z
                        .string()
                        .meta({ examples: ['css'] })
                        .exactOptional(),
                      value: z
                        .string()
                        .meta({ examples: ['button.btn-lg'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  username: z
                    .object({
                      type: z
                        .string()
                        .meta({ examples: ['name'] })
                        .exactOptional(),
                      value: z
                        .string()
                        .meta({ examples: ['email'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              login_url: z
                .string()
                .meta({ examples: ['https://accounts.lambdatest.com/login'] })
                .exactOptional(),
              profile_name: z
                .string()
                .meta({ examples: ['lambda-login'] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'profiles' })

export type Profiles = z.infer<typeof ProfilesSchema>

export const ResListSchema = z
  .array(z.string())
  .meta({ examples: [['1024x768', '1280x1024']] })
  .meta({ ref: 'res_list' })

export type ResList = z.infer<typeof ResListSchema>

export const ResolutionsSchema = z
  .object({ mac_res: ResListSchema.exactOptional(), win_res: ResListSchema.exactOptional() })
  .meta({ ref: 'resolutions' })

export type Resolutions = z.infer<typeof ResolutionsSchema>

export const ScreenshotTypeSchema = z
  .object({
    activity_id: z
      .string()
      .meta({ examples: ['ACT100968331562237283340194'] })
      .exactOptional(),
    browser: z
      .string()
      .meta({ examples: ['chrome'] })
      .exactOptional(),
    browser_version: z
      .string()
      .meta({ examples: ['76'] })
      .exactOptional(),
    os: z
      .string()
      .meta({ examples: ['windows 10'] })
      .exactOptional(),
    resolution: z
      .string()
      .meta({ examples: ['1024x768'] })
      .exactOptional(),
    screenshot_url: z
      .string()
      .meta({
        examples: [
          'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
        ],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['completed'] })
      .exactOptional(),
    thumbnail_url: z
      .string()
      .meta({
        examples: [
          'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'screenshot-type' })

export type ScreenshotType = z.infer<typeof ScreenshotTypeSchema>

export const ScreenshotTestResponseSchema = z
  .object({
    callback_url: z
      .string()
      .meta({ examples: ['https://www.example.com'] })
      .exactOptional(),
    defer_time: z
      .number()
      .meta({ examples: [5] })
      .exactOptional(),
    screenshots: z.array(ScreenshotTypeSchema).exactOptional(),
    test_id: z
      .string()
      .meta({ examples: ['TES100968331562237283314836'] })
      .exactOptional(),
    test_status: z
      .string()
      .meta({ examples: ['completed'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['https://www.lambdatest.com'] })
      .exactOptional(),
  })
  .meta({ ref: 'screenshot-test-response' })

export type ScreenshotTestResponse = z.infer<typeof ScreenshotTestResponseSchema>

export const ScreenshotDetailsSchema = ScreenshotTestResponseSchema

export type ScreenshotDetails = z.infer<typeof ScreenshotDetailsSchema>

export const ScreenshotNotFoundSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['No data found'] })
      .exactOptional(),
    reason: z
      .string()
      .meta({ examples: ['test_id is invalid'] })
      .exactOptional(),
  })
  .meta({ ref: 'screenshot-not-found' })

export type ScreenshotNotFound = z.infer<typeof ScreenshotNotFoundSchema>

export const ScreenshotPayloadSchema = z
  .object({
    callback_url: z
      .string()
      .meta({ examples: ['https://www.example.com'] })
      .exactOptional(),
    configs: z
      .object({
        'macos mojave': BrowsersSchema.exactOptional(),
        'windows 10': BrowsersSchema.exactOptional(),
      })
      .exactOptional(),
    defer_time: z
      .number()
      .meta({ examples: [5] })
      .exactOptional(),
    email: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    mac_res: z
      .string()
      .meta({ examples: ['1024x768'] })
      .exactOptional(),
    password: z
      .string()
      .meta({ examples: ['password'] })
      .exactOptional(),
    tunnel: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    tunnel_identifier: z
      .string()
      .meta({ examples: ['tunnel'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['https://www.lambdatest.com'] })
      .exactOptional(),
    username: z
      .string()
      .meta({ examples: ['admin'] })
      .exactOptional(),
    win_res: z
      .string()
      .meta({ examples: ['1366X768'] })
      .exactOptional(),
  })
  .meta({ ref: 'screenshot-payload' })

export type ScreenshotPayload = z.infer<typeof ScreenshotPayloadSchema>

export const StartScreenshotBadRequestSchema = z
  .object({
    message: z
      .string()
      .meta({
        examples: [
          "The os, browser, browser_version combination is either unsupported or doesn't exist. Please try again with a different combination.",
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'start-screenshot-bad-request' })

export type StartScreenshotBadRequest = z.infer<typeof StartScreenshotBadRequestSchema>

export const StartScreenshotSuccessSchema = z
  .object({
    test_id: z
      .string()
      .meta({ examples: ['TES100968331562243938913767'] })
      .exactOptional(),
  })
  .meta({ ref: 'start-screenshot-success' })

export type StartScreenshotSuccess = z.infer<typeof StartScreenshotSuccessSchema>

export const StopScreenshotNotFoundSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['No active Screenshot test found for this test_id'] })
      .exactOptional(),
  })
  .meta({ ref: 'stop-screenshot-not-found' })

export type StopScreenshotNotFound = z.infer<typeof StopScreenshotNotFoundSchema>

export const StopScreenshotSuccessSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Test stopped successfully'] })
      .exactOptional(),
  })
  .meta({ ref: 'stop-screenshot-success' })

export type StopScreenshotSuccess = z.infer<typeof StopScreenshotSuccessSchema>

export const ZippedScreenshotsSuccessSchema = z
  .object({
    url: z
      .string()
      .meta({
        examples: [
          'https://s3-screenshots.s3.amazonaws.com/screenshots/TES1009632231568637527345629.zip',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'zipped-screenshots-success' })

export type ZippedScreenshotsSuccess = z.infer<typeof ZippedScreenshotsSuccessSchema>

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
