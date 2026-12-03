import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const customsearchHandler = new Hono()
  .get(
    '/customsearch/v1',
    sValidator(
      'query',
      type({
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
        'num?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orTerms?': 'string',
        'q?': 'string',
        'relatedSite?': 'string',
        'rights?': 'string',
        'safe?': "'safeUndefined' | 'active' | 'high' | 'medium' | 'off'",
        'searchType?': "'searchTypeUndefined' | 'image'",
        'siteSearch?': 'string',
        'siteSearchFilter?': "'siteSearchFilterUndefined' | 'e' | 'i'",
        'sort?': 'string',
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customsearch/v1/siterestrict',
    sValidator(
      'query',
      type({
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
        'num?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orTerms?': 'string',
        'q?': 'string',
        'relatedSite?': 'string',
        'rights?': 'string',
        'safe?': "'safeUndefined' | 'active' | 'high' | 'medium' | 'off'",
        'searchType?': "'searchTypeUndefined' | 'image'",
        'siteSearch?': 'string',
        'siteSearchFilter?': "'siteSearchFilterUndefined' | 'e' | 'i'",
        'sort?': 'string',
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
