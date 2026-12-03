import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AmpUrlSchema = z
  .object({
    ampUrl: z
      .string()
      .meta({ description: "The AMP URL pointing to the publisher's web server." })
      .exactOptional(),
    cdnAmpUrl: z
      .string()
      .meta({
        description:
          'The [AMP Cache URL](/amp/cache/overview#amp-cache-url-format) pointing to the cached document in the Google AMP Cache.',
      })
      .exactOptional(),
    originalUrl: z.string().meta({ description: 'The original non-AMP URL.' }).exactOptional(),
  })
  .meta({ description: 'AMP URL response for a requested URL.' })
  .meta({ ref: 'AmpUrl' })

export type AmpUrl = z.infer<typeof AmpUrlSchema>

export const AmpUrlErrorSchema = z
  .object({
    errorCode: z
      .enum([
        'ERROR_CODE_UNSPECIFIED',
        'INPUT_URL_NOT_FOUND',
        'NO_AMP_URL',
        'APPLICATION_ERROR',
        'URL_IS_VALID_AMP',
        'URL_IS_INVALID_AMP',
      ])
      .meta({ description: 'The error code of an API call.' })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({ description: 'An optional descriptive error message.' })
      .exactOptional(),
    originalUrl: z.string().meta({ description: 'The original non-AMP URL.' }).exactOptional(),
  })
  .meta({ description: "AMP URL Error resource for a requested URL that couldn't be found." })
  .meta({ ref: 'AmpUrlError' })

export type AmpUrlError = z.infer<typeof AmpUrlErrorSchema>

export const BatchGetAmpUrlsRequestSchema = z
  .object({
    lookupStrategy: z
      .enum(['FETCH_LIVE_DOC', 'IN_INDEX_DOC'])
      .meta({ description: 'The lookup_strategy being requested.' })
      .exactOptional(),
    urls: z
      .array(z.string())
      .meta({
        description:
          'List of URLs to look up for the paired AMP URLs. The URLs are case-sensitive. Up to 50 URLs per lookup (see [Usage Limits](/amp/cache/reference/limits)).',
      })
      .exactOptional(),
  })
  .meta({ description: 'AMP URL request for a batch of URLs.' })
  .meta({ ref: 'BatchGetAmpUrlsRequest' })

export type BatchGetAmpUrlsRequest = z.infer<typeof BatchGetAmpUrlsRequestSchema>

export const BatchGetAmpUrlsResponseSchema = z
  .object({
    ampUrls: z
      .array(AmpUrlSchema)
      .meta({
        description:
          'For each URL in BatchAmpUrlsRequest, the URL response. The response might not be in the same order as URLs in the batch request. If BatchAmpUrlsRequest contains duplicate URLs, AmpUrl is generated only once.',
      })
      .exactOptional(),
    urlErrors: z
      .array(AmpUrlErrorSchema)
      .meta({ description: 'The errors for requested URLs that have no AMP URL.' })
      .exactOptional(),
  })
  .meta({ description: 'Batch AMP URL response.' })
  .meta({ ref: 'BatchGetAmpUrlsResponse' })

export type BatchGetAmpUrlsResponse = z.infer<typeof BatchGetAmpUrlsResponseSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())
