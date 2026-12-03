import { t } from 'elysia'

export const AccessDeniedSchema = t.Object({
  message: t.Optional(t.String({ example: 'Unauthorized' })),
})

export const ForbiddenSchema = t.Object({
  message: t.Optional(
    t.String({ example: 'Screenshot API is supported only in our premium plans. Please upgrade.' }),
  ),
})

export const Android70Schema = t.Object({
  devices: t.Optional(
    t.Array(t.String(), {
      example: [
        'galaxy j7 max',
        'galaxy s8',
        'galaxy s8+',
        'galaxy tab s3 9.3',
        'huawei honor 6x',
        'nexus 5x',
        'nexus 6p',
        'oppo r9',
      ],
    }),
  ),
})

export const Android90Schema = t.Object({
  devices: t.Optional(t.Array(t.String(), { example: ['galaxy s9 plus'] })),
})

export const BrowsersSchema = t.Object({
  chrome: t.Optional(t.Array(t.String(), { example: ['76', '75'] })),
  firefox: t.Optional(t.Array(t.String(), { example: ['67', '66'] })),
  opera: t.Optional(t.Array(t.String(), { example: ['55', '54'] })),
})

export const Ios120Schema = t.Object({
  devices: t.Optional(
    t.Array(t.String(), { example: ['iphone xr', 'iphone xs', 'iphone xs max'] }),
  ),
})

export const LocationsSchema = t.Object({
  locations: t.Optional(
    t.Array(
      t.Object({
        code: t.Optional(t.String({ example: 'US' })),
        name: t.Optional(t.String({ example: 'United States' })),
      }),
    ),
  ),
})

export const OsBrowsersSchema = t.Object({
  'macos mojave': t.Optional(BrowsersSchema),
  'windows 10': t.Optional(BrowsersSchema),
})

export const OsDevicesSchema = t.Object({
  'android 7.0': t.Optional(Android70Schema),
  'ios 12.0': t.Optional(Ios120Schema),
})

export const ProfilesSchema = t.Object({
  profiles: t.Optional(
    t.Array(
      t.Object({
        name: t.Optional(t.String({ example: 'lambda-login' })),
        profile_config: t.Optional(
          t.Object({
            credentials: t.Optional(
              t.Object({
                password: t.Optional(t.String({ example: 'password' })),
                username: t.Optional(t.String({ example: 'name' })),
              }),
            ),
            locators: t.Optional(
              t.Object({
                password: t.Optional(
                  t.Object({
                    type: t.Optional(t.String({ example: 'name' })),
                    value: t.Optional(t.String({ example: 'password' })),
                  }),
                ),
                submit: t.Optional(
                  t.Object({
                    type: t.Optional(t.String({ example: 'css' })),
                    value: t.Optional(t.String({ example: 'button.btn-lg' })),
                  }),
                ),
                username: t.Optional(
                  t.Object({
                    type: t.Optional(t.String({ example: 'name' })),
                    value: t.Optional(t.String({ example: 'email' })),
                  }),
                ),
              }),
            ),
            login_url: t.Optional(t.String({ example: 'https://accounts.lambdatest.com/login' })),
            profile_name: t.Optional(t.String({ example: 'lambda-login' })),
          }),
        ),
      }),
    ),
  ),
})

export const ResListSchema = t.Array(t.String(), { example: ['1024x768', '1280x1024'] })

export const ResolutionsSchema = t.Object({
  mac_res: t.Optional(ResListSchema),
  win_res: t.Optional(ResListSchema),
})

export const ScreenshotTypeSchema = t.Object({
  activity_id: t.Optional(t.String({ example: 'ACT100968331562237283340194' })),
  browser: t.Optional(t.String({ example: 'chrome' })),
  browser_version: t.Optional(t.String({ example: '76' })),
  os: t.Optional(t.String({ example: 'windows 10' })),
  resolution: t.Optional(t.String({ example: '1024x768' })),
  screenshot_url: t.Optional(
    t.String({
      example:
        'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
    }),
  ),
  status: t.Optional(t.String({ example: 'completed' })),
  thumbnail_url: t.Optional(
    t.String({
      example:
        'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
    }),
  ),
})

export const ScreenshotTestResponseSchema = t.Object({
  callback_url: t.Optional(t.String({ example: 'https://www.example.com' })),
  defer_time: t.Optional(t.Number({ example: 5 })),
  screenshots: t.Optional(t.Array(ScreenshotTypeSchema)),
  test_id: t.Optional(t.String({ example: 'TES100968331562237283314836' })),
  test_status: t.Optional(t.String({ example: 'completed' })),
  url: t.Optional(t.String({ example: 'https://www.lambdatest.com' })),
})

export const ScreenshotDetailsSchema = ScreenshotTestResponseSchema

export const ScreenshotNotFoundSchema = t.Object({
  message: t.Optional(t.String({ example: 'No data found' })),
  reason: t.Optional(t.String({ example: 'test_id is invalid' })),
})

export const ScreenshotPayloadSchema = t.Object({
  callback_url: t.Optional(t.String({ example: 'https://www.example.com' })),
  configs: t.Optional(
    t.Object({
      'macos mojave': t.Optional(BrowsersSchema),
      'windows 10': t.Optional(BrowsersSchema),
    }),
  ),
  defer_time: t.Optional(t.Number({ example: 5 })),
  email: t.Optional(t.Boolean({ example: true })),
  mac_res: t.Optional(t.String({ example: '1024x768' })),
  password: t.Optional(t.String({ example: 'password' })),
  tunnel: t.Optional(t.Boolean({ example: true })),
  tunnel_identifier: t.Optional(t.String({ example: 'tunnel' })),
  url: t.Optional(t.String({ example: 'https://www.lambdatest.com' })),
  username: t.Optional(t.String({ example: 'admin' })),
  win_res: t.Optional(t.String({ example: '1366X768' })),
})

export const StartScreenshotBadRequestSchema = t.Object({
  message: t.Optional(
    t.String({
      example:
        "The os, browser, browser_version combination is either unsupported or doesn't exist. Please try again with a different combination.",
    }),
  ),
})

export const StartScreenshotSuccessSchema = t.Object({
  test_id: t.Optional(t.String({ example: 'TES100968331562243938913767' })),
})

export const StopScreenshotNotFoundSchema = t.Object({
  message: t.Optional(t.String({ example: 'No active Screenshot test found for this test_id' })),
})

export const StopScreenshotSuccessSchema = t.Object({
  message: t.Optional(t.String({ example: 'Test stopped successfully' })),
})

export const ZippedScreenshotsSuccessSchema = t.Object({
  url: t.Optional(
    t.String({
      example:
        'https://s3-screenshots.s3.amazonaws.com/screenshots/TES1009632231568637527345629.zip',
    }),
  ),
})
