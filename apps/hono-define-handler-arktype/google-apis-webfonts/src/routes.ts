import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AxisSchema = type({
  'end?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('maximum value'),
  'start?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('minimum value'),
  'tag?': type('string').describe('tag name.'),
}).describe('Metadata for a variable font axis.')

export type Axis = typeof AxisSchema.infer

export const WebfontSchema = type({
  'axes?': type(AxisSchema).array().describe('Axis for variable fonts.'),
  'category?': type('string').describe('The category of the font.'),
  'family?': type('string').describe('The name of the font.'),
  'files?': type({ '[string]': 'string' }).describe(
    'The font files (with all supported scripts) for each one of the available variants, as a key : value map.',
  ),
  'kind?': type('string').describe(
    'This kind represents a webfont object in the webfonts service.',
  ),
  'lastModified?': type('string').describe(
    'The date (format "yyyy-MM-dd") the font was modified for the last time.',
  ),
  'menu?': type('string').describe(
    'Font URL for menu subset, a subset of the font that is enough to display the font name',
  ),
  'subsets?': type('string[]').describe('The scripts supported by the font.'),
  'variants?': type('string[]').describe('The available variants for the font.'),
  'version?': type('string').describe('The font version.'),
}).describe('Metadata describing a family of fonts.')

export type Webfont = typeof WebfontSchema.infer

export const WebfontListSchema = type({
  'items?': type(WebfontSchema)
    .array()
    .describe('The list of fonts currently served by the Google Fonts API.'),
  'kind?': type('string').describe(
    'This kind represents a list of webfont objects in the webfonts service.',
  ),
}).describe('Response containing the list of fonts currently served by the Google Fonts API.')

export type WebfontList = typeof WebfontListSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const getV1WebfontsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'capability?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'CAPABILITY_UNSPECIFIED' | 'WOFF2' | 'VF'").array(),
      ),
      'family?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': "'SORT_UNDEFINED' | 'ALPHA' | 'DATE' | 'POPULARITY' | 'STYLE' | 'TRENDING'",
      'subset?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebfontListSchema['~standard'] },
})
