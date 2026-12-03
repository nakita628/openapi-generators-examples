import * as v from 'valibot'

export const AccessDeniedSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] })) })),
  v.metadata({ ref: 'AccessDenied' }),
)

export type AccessDenied = v.InferOutput<typeof AccessDeniedSchema>

export const ForbiddenSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.metadata({
          examples: ['Screenshot API is supported only in our premium plans. Please upgrade.'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Forbidden' }),
)

export type Forbidden = v.InferOutput<typeof ForbiddenSchema>

export const Android70Schema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(
        v.array(v.string()),
        v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'android-7.0' }),
)

export type Android70 = v.InferOutput<typeof Android70Schema>

export const Android90Schema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(v.array(v.string()), v.metadata({ examples: [['galaxy s9 plus']] })),
    }),
  ),
  v.metadata({ ref: 'android-9.0' }),
)

export type Android90 = v.InferOutput<typeof Android90Schema>

export const BrowsersSchema = v.pipe(
  v.partial(
    v.object({
      chrome: v.pipe(v.array(v.string()), v.metadata({ examples: [['76', '75']] })),
      firefox: v.pipe(v.array(v.string()), v.metadata({ examples: [['67', '66']] })),
      opera: v.pipe(v.array(v.string()), v.metadata({ examples: [['55', '54']] })),
    }),
  ),
  v.metadata({ ref: 'browsers' }),
)

export type Browsers = v.InferOutput<typeof BrowsersSchema>

export const Ios120Schema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(
        v.array(v.string()),
        v.metadata({ examples: [['iphone xr', 'iphone xs', 'iphone xs max']] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ios-12.0' }),
)

export type Ios120 = v.InferOutput<typeof Ios120Schema>

export const LocationsSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.array(
        v.partial(
          v.object({
            code: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['United States'] })),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'locations' }),
)

export type Locations = v.InferOutput<typeof LocationsSchema>

export const OsBrowsersSchema = v.pipe(
  v.partial(v.object({ 'macos mojave': BrowsersSchema, 'windows 10': BrowsersSchema })),
  v.metadata({ ref: 'os-browsers' }),
)

export type OsBrowsers = v.InferOutput<typeof OsBrowsersSchema>

export const OsDevicesSchema = v.pipe(
  v.partial(v.object({ 'android 7.0': Android70Schema, 'ios 12.0': Ios120Schema })),
  v.metadata({ ref: 'os-devices' }),
)

export type OsDevices = v.InferOutput<typeof OsDevicesSchema>

export const ProfilesSchema = v.pipe(
  v.partial(
    v.object({
      profiles: v.array(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['lambda-login'] })),
            profile_config: v.partial(
              v.object({
                credentials: v.partial(
                  v.object({
                    password: v.pipe(v.string(), v.metadata({ examples: ['password'] })),
                    username: v.pipe(v.string(), v.metadata({ examples: ['name'] })),
                  }),
                ),
                locators: v.partial(
                  v.object({
                    password: v.partial(
                      v.object({
                        type: v.pipe(v.string(), v.metadata({ examples: ['name'] })),
                        value: v.pipe(v.string(), v.metadata({ examples: ['password'] })),
                      }),
                    ),
                    submit: v.partial(
                      v.object({
                        type: v.pipe(v.string(), v.metadata({ examples: ['css'] })),
                        value: v.pipe(v.string(), v.metadata({ examples: ['button.btn-lg'] })),
                      }),
                    ),
                    username: v.partial(
                      v.object({
                        type: v.pipe(v.string(), v.metadata({ examples: ['name'] })),
                        value: v.pipe(v.string(), v.metadata({ examples: ['email'] })),
                      }),
                    ),
                  }),
                ),
                login_url: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['https://accounts.lambdatest.com/login'] }),
                ),
                profile_name: v.pipe(v.string(), v.metadata({ examples: ['lambda-login'] })),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'profiles' }),
)

export type Profiles = v.InferOutput<typeof ProfilesSchema>

export const ResListSchema = v.pipe(
  v.pipe(v.array(v.string()), v.metadata({ examples: [['1024x768', '1280x1024']] })),
  v.metadata({ ref: 'res_list' }),
)

export type ResList = v.InferOutput<typeof ResListSchema>

export const ResolutionsSchema = v.pipe(
  v.partial(v.object({ mac_res: ResListSchema, win_res: ResListSchema })),
  v.metadata({ ref: 'resolutions' }),
)

export type Resolutions = v.InferOutput<typeof ResolutionsSchema>

export const ScreenshotTypeSchema = v.pipe(
  v.partial(
    v.object({
      activity_id: v.pipe(v.string(), v.metadata({ examples: ['ACT100968331562237283340194'] })),
      browser: v.pipe(v.string(), v.metadata({ examples: ['chrome'] })),
      browser_version: v.pipe(v.string(), v.metadata({ examples: ['76'] })),
      os: v.pipe(v.string(), v.metadata({ examples: ['windows 10'] })),
      resolution: v.pipe(v.string(), v.metadata({ examples: ['1024x768'] })),
      screenshot_url: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
          ],
        }),
      ),
      status: v.pipe(v.string(), v.metadata({ examples: ['completed'] })),
      thumbnail_url: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'screenshot-type' }),
)

export type ScreenshotType = v.InferOutput<typeof ScreenshotTypeSchema>

export const ScreenshotTestResponseSchema = v.pipe(
  v.partial(
    v.object({
      callback_url: v.pipe(v.string(), v.metadata({ examples: ['https://www.example.com'] })),
      defer_time: v.pipe(v.number(), v.metadata({ examples: [5] })),
      screenshots: v.array(ScreenshotTypeSchema),
      test_id: v.pipe(v.string(), v.metadata({ examples: ['TES100968331562237283314836'] })),
      test_status: v.pipe(v.string(), v.metadata({ examples: ['completed'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['https://www.lambdatest.com'] })),
    }),
  ),
  v.metadata({ ref: 'screenshot-test-response' }),
)

export type ScreenshotTestResponse = v.InferOutput<typeof ScreenshotTestResponseSchema>

export const ScreenshotDetailsSchema = ScreenshotTestResponseSchema

export type ScreenshotDetails = v.InferOutput<typeof ScreenshotDetailsSchema>

export const ScreenshotNotFoundSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.metadata({ examples: ['No data found'] })),
      reason: v.pipe(v.string(), v.metadata({ examples: ['test_id is invalid'] })),
    }),
  ),
  v.metadata({ ref: 'screenshot-not-found' }),
)

export type ScreenshotNotFound = v.InferOutput<typeof ScreenshotNotFoundSchema>

export const ScreenshotPayloadSchema = v.pipe(
  v.partial(
    v.object({
      callback_url: v.pipe(v.string(), v.metadata({ examples: ['https://www.example.com'] })),
      configs: v.partial(
        v.object({ 'macos mojave': BrowsersSchema, 'windows 10': BrowsersSchema }),
      ),
      defer_time: v.pipe(v.number(), v.metadata({ examples: [5] })),
      email: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      mac_res: v.pipe(v.string(), v.metadata({ examples: ['1024x768'] })),
      password: v.pipe(v.string(), v.metadata({ examples: ['password'] })),
      tunnel: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      tunnel_identifier: v.pipe(v.string(), v.metadata({ examples: ['tunnel'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['https://www.lambdatest.com'] })),
      username: v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
      win_res: v.pipe(v.string(), v.metadata({ examples: ['1366X768'] })),
    }),
  ),
  v.metadata({ ref: 'screenshot-payload' }),
)

export type ScreenshotPayload = v.InferOutput<typeof ScreenshotPayloadSchema>

export const StartScreenshotBadRequestSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            "The os, browser, browser_version combination is either unsupported or doesn't exist. Please try again with a different combination.",
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'start-screenshot-bad-request' }),
)

export type StartScreenshotBadRequest = v.InferOutput<typeof StartScreenshotBadRequestSchema>

export const StartScreenshotSuccessSchema = v.pipe(
  v.partial(
    v.object({
      test_id: v.pipe(v.string(), v.metadata({ examples: ['TES100968331562243938913767'] })),
    }),
  ),
  v.metadata({ ref: 'start-screenshot-success' }),
)

export type StartScreenshotSuccess = v.InferOutput<typeof StartScreenshotSuccessSchema>

export const StopScreenshotNotFoundSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['No active Screenshot test found for this test_id'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'stop-screenshot-not-found' }),
)

export type StopScreenshotNotFound = v.InferOutput<typeof StopScreenshotNotFoundSchema>

export const StopScreenshotSuccessSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.metadata({ examples: ['Test stopped successfully'] })),
    }),
  ),
  v.metadata({ ref: 'stop-screenshot-success' }),
)

export type StopScreenshotSuccess = v.InferOutput<typeof StopScreenshotSuccessSchema>

export const ZippedScreenshotsSuccessSchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'https://s3-screenshots.s3.amazonaws.com/screenshots/TES1009632231568637527345629.zip',
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'zipped-screenshots-success' }),
)

export type ZippedScreenshotsSuccess = v.InferOutput<typeof ZippedScreenshotsSuccessSchema>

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
