import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchSchema } from '../components'

const t = initTRPC.create()

export const customsearchRouter = t.router({
  getCustomsearchV1: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'c2coff?': 'string',
        'cr?': 'string',
        'cx?': 'string',
        'dateRestrict?': 'string',
        'exactTerms?': 'string',
        'excludeTerms?': 'string',
        'fileType?': 'string',
        'filter?': 'string',
        'gl?': 'string',
        'googlehost?': 'string',
        'highRange?': 'string',
        'hl?': 'string',
        'hq?': 'string',
        'imgColorType?': "'imgColorTypeUndefined' | 'mono' | 'gray' | 'color' | 'trans'",
        'imgDominantColor?':
          "'imgDominantColorUndefined' | 'black' | 'blue' | 'brown' | 'gray' | 'green' | 'orange' | 'pink' | 'purple' | 'red' | 'teal' | 'white' | 'yellow'",
        'imgSize?':
          "'imgSizeUndefined' | 'HUGE' | 'ICON' | 'LARGE' | 'MEDIUM' | 'SMALL' | 'XLARGE' | 'XXLARGE'",
        'imgType?':
          "'imgTypeUndefined' | 'clipart' | 'face' | 'lineart' | 'stock' | 'photo' | 'animated'",
        'linkSite?': 'string',
        'lowRange?': 'string',
        'lr?': 'string',
        'num?': 'number.integer',
        'orTerms?': 'string',
        'q?': 'string',
        'relatedSite?': 'string',
        'rights?': 'string',
        'safe?': "'safeUndefined' | 'active' | 'high' | 'medium' | 'off'",
        'searchType?': "'searchTypeUndefined' | 'image'",
        'siteSearch?': 'string',
        'siteSearchFilter?': "'siteSearchFilterUndefined' | 'e' | 'i'",
        'sort?': 'string',
        'start?': 'number.integer',
      }),
    )
    .output(SearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomsearchV1Siterestrict: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'c2coff?': 'string',
        'cr?': 'string',
        'cx?': 'string',
        'dateRestrict?': 'string',
        'exactTerms?': 'string',
        'excludeTerms?': 'string',
        'fileType?': 'string',
        'filter?': 'string',
        'gl?': 'string',
        'googlehost?': 'string',
        'highRange?': 'string',
        'hl?': 'string',
        'hq?': 'string',
        'imgColorType?': "'imgColorTypeUndefined' | 'mono' | 'gray' | 'color' | 'trans'",
        'imgDominantColor?':
          "'imgDominantColorUndefined' | 'black' | 'blue' | 'brown' | 'gray' | 'green' | 'orange' | 'pink' | 'purple' | 'red' | 'teal' | 'white' | 'yellow'",
        'imgSize?':
          "'imgSizeUndefined' | 'HUGE' | 'ICON' | 'LARGE' | 'MEDIUM' | 'SMALL' | 'XLARGE' | 'XXLARGE'",
        'imgType?':
          "'imgTypeUndefined' | 'clipart' | 'face' | 'lineart' | 'stock' | 'photo' | 'animated'",
        'linkSite?': 'string',
        'lowRange?': 'string',
        'lr?': 'string',
        'num?': 'number.integer',
        'orTerms?': 'string',
        'q?': 'string',
        'relatedSite?': 'string',
        'rights?': 'string',
        'safe?': "'safeUndefined' | 'active' | 'high' | 'medium' | 'off'",
        'searchType?': "'searchTypeUndefined' | 'image'",
        'siteSearch?': 'string',
        'siteSearchFilter?': "'siteSearchFilterUndefined' | 'e' | 'i'",
        'sort?': 'string',
        'start?': 'number.integer',
      }),
    )
    .output(SearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
