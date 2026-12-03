import { type } from 'arktype'

export const AccessDeniedSchema = type({ 'message?': 'string' })

export type AccessDeniedSchema = typeof AccessDeniedSchema.infer

export const ForbiddenSchema = type({ 'message?': 'string' })

export type ForbiddenSchema = typeof ForbiddenSchema.infer

export const Android70Schema = type({ 'devices?': 'string[]' })

export type Android70Schema = typeof Android70Schema.infer

export const Android90Schema = type({ 'devices?': 'string[]' })

export type Android90Schema = typeof Android90Schema.infer

export const BrowsersSchema = type({
  'chrome?': 'string[]',
  'firefox?': 'string[]',
  'opera?': 'string[]',
})

export type BrowsersSchema = typeof BrowsersSchema.infer

export const Ios120Schema = type({ 'devices?': 'string[]' })

export type Ios120Schema = typeof Ios120Schema.infer

export const LocationsSchema = type({
  'locations?': type(type({ 'code?': 'string', 'name?': 'string' })).array(),
})

export type LocationsSchema = typeof LocationsSchema.infer

export const OsBrowsersSchema = type({
  'macos mojave?': BrowsersSchema,
  'windows 10?': BrowsersSchema,
})

export type OsBrowsersSchema = typeof OsBrowsersSchema.infer

export const OsDevicesSchema = type({ 'android 7.0?': Android70Schema, 'ios 12.0?': Ios120Schema })

export type OsDevicesSchema = typeof OsDevicesSchema.infer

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

export type ProfilesSchema = typeof ProfilesSchema.infer

export const ResListSchema = type('string[]')

export type ResListSchema = typeof ResListSchema.infer

export const ResolutionsSchema = type({ 'mac_res?': ResListSchema, 'win_res?': ResListSchema })

export type ResolutionsSchema = typeof ResolutionsSchema.infer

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

export type ScreenshotTypeSchema = typeof ScreenshotTypeSchema.infer

export const ScreenshotTestResponseSchema = type({
  'callback_url?': 'string',
  'defer_time?': 'number',
  'screenshots?': type(ScreenshotTypeSchema).array(),
  'test_id?': 'string',
  'test_status?': 'string',
  'url?': 'string',
})

export type ScreenshotTestResponseSchema = typeof ScreenshotTestResponseSchema.infer

export const ScreenshotDetailsSchema = ScreenshotTestResponseSchema

export type ScreenshotDetailsSchema = typeof ScreenshotDetailsSchema.infer

export const ScreenshotNotFoundSchema = type({ 'message?': 'string', 'reason?': 'string' })

export type ScreenshotNotFoundSchema = typeof ScreenshotNotFoundSchema.infer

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

export type ScreenshotPayloadSchema = typeof ScreenshotPayloadSchema.infer

export const StartScreenshotBadRequestSchema = type({ 'message?': 'string' })

export type StartScreenshotBadRequestSchema = typeof StartScreenshotBadRequestSchema.infer

export const StartScreenshotSuccessSchema = type({ 'test_id?': 'string' })

export type StartScreenshotSuccessSchema = typeof StartScreenshotSuccessSchema.infer

export const StopScreenshotNotFoundSchema = type({ 'message?': 'string' })

export type StopScreenshotNotFoundSchema = typeof StopScreenshotNotFoundSchema.infer

export const StopScreenshotSuccessSchema = type({ 'message?': 'string' })

export type StopScreenshotSuccessSchema = typeof StopScreenshotSuccessSchema.infer

export const ZippedScreenshotsSuccessSchema = type({ 'url?': 'string' })

export type ZippedScreenshotsSuccessSchema = typeof ZippedScreenshotsSuccessSchema.infer
