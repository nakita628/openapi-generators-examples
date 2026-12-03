import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AxisSchema = z
  .object({
    end: z.float32().meta({ description: 'maximum value' }).exactOptional(),
    start: z.float32().meta({ description: 'minimum value' }).exactOptional(),
    tag: z.string().meta({ description: 'tag name.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for a variable font axis.' })

export type Axis = z.infer<typeof AxisSchema>

export const WebfontSchema = z
  .object({
    axes: z.array(AxisSchema).meta({ description: 'Axis for variable fonts.' }).exactOptional(),
    category: z.string().meta({ description: 'The category of the font.' }).exactOptional(),
    family: z.string().meta({ description: 'The name of the font.' }).exactOptional(),
    files: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The font files (with all supported scripts) for each one of the available variants, as a key : value map.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This kind represents a webfont object in the webfonts service.' })
      .exactOptional(),
    lastModified: z
      .string()
      .meta({
        description: 'The date (format "yyyy-MM-dd") the font was modified for the last time.',
      })
      .exactOptional(),
    menu: z
      .string()
      .meta({
        description:
          'Font URL for menu subset, a subset of the font that is enough to display the font name',
      })
      .exactOptional(),
    subsets: z
      .array(z.string())
      .meta({ description: 'The scripts supported by the font.' })
      .exactOptional(),
    variants: z
      .array(z.string())
      .meta({ description: 'The available variants for the font.' })
      .exactOptional(),
    version: z.string().meta({ description: 'The font version.' }).exactOptional(),
  })
  .meta({ description: 'Metadata describing a family of fonts.' })

export type Webfont = z.infer<typeof WebfontSchema>

export const WebfontListSchema = z
  .object({
    items: z
      .array(WebfontSchema)
      .meta({ description: 'The list of fonts currently served by the Google Fonts API.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description: 'This kind represents a list of webfont objects in the webfonts service.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response containing the list of fonts currently served by the Google Fonts API.',
  })

export type WebfontList = z.infer<typeof WebfontListSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const getV1WebfontsHandler = defineHandler({
  query: z.object({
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
    capability: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['CAPABILITY_UNSPECIFIED', 'WOFF2', 'VF'])),
      )
      .exactOptional(),
    family: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .enum(['SORT_UNDEFINED', 'ALPHA', 'DATE', 'POPULARITY', 'STYLE', 'TRENDING'])
      .exactOptional(),
    subset: z.string().exactOptional(),
  }),
  response: WebfontListSchema,
})
