import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessDeniedSchema = type({ 'message?': 'string' })

export type AccessDenied = typeof AccessDeniedSchema.infer

export const ForbiddenSchema = type({ 'message?': 'string' })

export type Forbidden = typeof ForbiddenSchema.infer

export const Android70Schema = type({ 'devices?': 'string[]' })

export type Android70 = typeof Android70Schema.infer

export const Android90Schema = type({ 'devices?': 'string[]' })

export type Android90 = typeof Android90Schema.infer

export const BrowsersSchema = type({
  'chrome?': 'string[]',
  'firefox?': 'string[]',
  'opera?': 'string[]',
})

export type Browsers = typeof BrowsersSchema.infer

export const Ios120Schema = type({ 'devices?': 'string[]' })

export type Ios120 = typeof Ios120Schema.infer

export const LocationsSchema = type({
  'locations?': type(type({ 'code?': 'string', 'name?': 'string' })).array(),
})

export type Locations = typeof LocationsSchema.infer

export const OsBrowsersSchema = type({
  'macos mojave?': BrowsersSchema,
  'windows 10?': BrowsersSchema,
})

export type OsBrowsers = typeof OsBrowsersSchema.infer

export const OsDevicesSchema = type({ 'android 7.0?': Android70Schema, 'ios 12.0?': Ios120Schema })

export type OsDevices = typeof OsDevicesSchema.infer

export const ProfilesSchema = type({
  'profiles?': type(
    type({
      'name?': 'string',
      'profile_config?': type({
        'credentials?': type({ 'password?': 'string', 'username?': 'string' }),
        'locators?': type({
          'password?': type({ 'type?': 'string', 'value?': 'string' }),
          'submit?': type({ 'type?': 'string', 'value?': 'string' }),
          'username?': type({ 'type?': 'string', 'value?': 'string' }),
        }),
        'login_url?': 'string',
        'profile_name?': 'string',
      }),
    }),
  ).array(),
})

export type Profiles = typeof ProfilesSchema.infer

export const ResListSchema = type('string[]')

export type ResList = typeof ResListSchema.infer

export const ResolutionsSchema = type({ 'mac_res?': ResListSchema, 'win_res?': ResListSchema })

export type Resolutions = typeof ResolutionsSchema.infer

export const ScreenshotTypeSchema = type({
  'activity_id?': 'string',
  'browser?': 'string',
  'browser_version?': 'string',
  'os?': 'string',
  'resolution?': 'string',
  'screenshot_url?': 'string',
  'status?': 'string',
  'thumbnail_url?': 'string',
})

export type ScreenshotType = typeof ScreenshotTypeSchema.infer

export const ScreenshotTestResponseSchema = type({
  'callback_url?': 'string',
  'defer_time?': 'number',
  'screenshots?': type(ScreenshotTypeSchema).array(),
  'test_id?': 'string',
  'test_status?': 'string',
  'url?': 'string',
})

export type ScreenshotTestResponse = typeof ScreenshotTestResponseSchema.infer

export const ScreenshotDetailsSchema = ScreenshotTestResponseSchema

export type ScreenshotDetails = typeof ScreenshotDetailsSchema.infer

export const ScreenshotNotFoundSchema = type({ 'message?': 'string', 'reason?': 'string' })

export type ScreenshotNotFound = typeof ScreenshotNotFoundSchema.infer

export const ScreenshotPayloadSchema = type({
  'callback_url?': 'string',
  'configs?': type({ 'macos mojave?': BrowsersSchema, 'windows 10?': BrowsersSchema }),
  'defer_time?': 'number',
  'email?': 'boolean',
  'mac_res?': 'string',
  'password?': 'string',
  'tunnel?': 'boolean',
  'tunnel_identifier?': 'string',
  'url?': 'string',
  'username?': 'string',
  'win_res?': 'string',
})

export type ScreenshotPayload = typeof ScreenshotPayloadSchema.infer

export const StartScreenshotBadRequestSchema = type({ 'message?': 'string' })

export type StartScreenshotBadRequest = typeof StartScreenshotBadRequestSchema.infer

export const StartScreenshotSuccessSchema = type({ 'test_id?': 'string' })

export type StartScreenshotSuccess = typeof StartScreenshotSuccessSchema.infer

export const StopScreenshotNotFoundSchema = type({ 'message?': 'string' })

export type StopScreenshotNotFound = typeof StopScreenshotNotFoundSchema.infer

export const StopScreenshotSuccessSchema = type({ 'message?': 'string' })

export type StopScreenshotSuccess = typeof StopScreenshotSuccessSchema.infer

export const ZippedScreenshotsSuccessSchema = type({ 'url?': 'string' })

export type ZippedScreenshotsSuccess = typeof ZippedScreenshotsSuccessSchema.infer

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

export const postHandler = defineHandler({
  json: { '~standard': ScreenshotPayloadSchema['~standard'] },
  response: { '~standard': StartScreenshotSuccessSchema['~standard'] },
})

export const getDevicesHandler = defineHandler({
  query: { '~standard': type({ 'os?': 'string' })['~standard'] },
  response: { '~standard': OsDevicesSchema['~standard'] },
})

export const getLocationsHandler = defineHandler({
  response: { '~standard': LocationsSchema['~standard'] },
})

export const getOsBrowsersHandler = defineHandler({
  query: { '~standard': type({ 'os?': 'string' })['~standard'] },
  response: { '~standard': OsBrowsersSchema['~standard'] },
})

export const getProfilesHandler = defineHandler({
  response: { '~standard': ProfilesSchema['~standard'] },
})

export const getResolutionsHandler = defineHandler({
  response: { '~standard': ResolutionsSchema['~standard'] },
})

export const putStopTestIdHandler = defineHandler({
  param: { '~standard': type({ test_id: 'string' })['~standard'] },
  response: { '~standard': StopScreenshotSuccessSchema['~standard'] },
})

export const getTestIdHandler = defineHandler({
  param: { '~standard': type({ test_id: 'string' })['~standard'] },
  response: { '~standard': ScreenshotTestResponseSchema['~standard'] },
})

export const getTestIdZipHandler = defineHandler({
  param: { '~standard': type({ test_id: 'string' })['~standard'] },
  response: { '~standard': ZippedScreenshotsSuccessSchema['~standard'] },
})
