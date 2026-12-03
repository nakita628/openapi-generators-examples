import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SearchSchema } from '../components'

export const customsearchHandler = new Hono()
  .get(
    '/customsearch/v1',
    describeRoute({
      description:
        'Returns metadata about the search performed, metadata about the engine used for the search, and the search results.',
      operationId: 'search.cse.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['cse'],
    }),
    validator(
      'query',
      z.object({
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
        c2coff: z.string().exactOptional(),
        cr: z.string().exactOptional(),
        cx: z.string().exactOptional(),
        dateRestrict: z.string().exactOptional(),
        exactTerms: z.string().exactOptional(),
        excludeTerms: z.string().exactOptional(),
        fileType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        gl: z.string().exactOptional(),
        googlehost: z.string().exactOptional(),
        highRange: z.string().exactOptional(),
        hl: z.string().exactOptional(),
        hq: z.string().exactOptional(),
        imgColorType: z
          .enum(['imgColorTypeUndefined', 'mono', 'gray', 'color', 'trans'])
          .exactOptional(),
        imgDominantColor: z
          .enum([
            'imgDominantColorUndefined',
            'black',
            'blue',
            'brown',
            'gray',
            'green',
            'orange',
            'pink',
            'purple',
            'red',
            'teal',
            'white',
            'yellow',
          ])
          .exactOptional(),
        imgSize: z
          .enum([
            'imgSizeUndefined',
            'HUGE',
            'ICON',
            'LARGE',
            'MEDIUM',
            'SMALL',
            'XLARGE',
            'XXLARGE',
          ])
          .exactOptional(),
        imgType: z
          .enum(['imgTypeUndefined', 'clipart', 'face', 'lineart', 'stock', 'photo', 'animated'])
          .exactOptional(),
        linkSite: z.string().exactOptional(),
        lowRange: z.string().exactOptional(),
        lr: z.string().exactOptional(),
        num: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orTerms: z.string().exactOptional(),
        q: z.string().exactOptional(),
        relatedSite: z.string().exactOptional(),
        rights: z.string().exactOptional(),
        safe: z.enum(['safeUndefined', 'active', 'high', 'medium', 'off']).exactOptional(),
        searchType: z.enum(['searchTypeUndefined', 'image']).exactOptional(),
        siteSearch: z.string().exactOptional(),
        siteSearchFilter: z.enum(['siteSearchFilterUndefined', 'e', 'i']).exactOptional(),
        sort: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customsearch/v1/siterestrict',
    describeRoute({
      description:
        'Returns metadata about the search performed, metadata about the engine used for the search, and the search results. Uses a small set of url patterns.',
      operationId: 'search.cse.siterestrict.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['cse'],
    }),
    validator(
      'query',
      z.object({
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
        c2coff: z.string().exactOptional(),
        cr: z.string().exactOptional(),
        cx: z.string().exactOptional(),
        dateRestrict: z.string().exactOptional(),
        exactTerms: z.string().exactOptional(),
        excludeTerms: z.string().exactOptional(),
        fileType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        gl: z.string().exactOptional(),
        googlehost: z.string().exactOptional(),
        highRange: z.string().exactOptional(),
        hl: z.string().exactOptional(),
        hq: z.string().exactOptional(),
        imgColorType: z
          .enum(['imgColorTypeUndefined', 'mono', 'gray', 'color', 'trans'])
          .exactOptional(),
        imgDominantColor: z
          .enum([
            'imgDominantColorUndefined',
            'black',
            'blue',
            'brown',
            'gray',
            'green',
            'orange',
            'pink',
            'purple',
            'red',
            'teal',
            'white',
            'yellow',
          ])
          .exactOptional(),
        imgSize: z
          .enum([
            'imgSizeUndefined',
            'HUGE',
            'ICON',
            'LARGE',
            'MEDIUM',
            'SMALL',
            'XLARGE',
            'XXLARGE',
          ])
          .exactOptional(),
        imgType: z
          .enum(['imgTypeUndefined', 'clipart', 'face', 'lineart', 'stock', 'photo', 'animated'])
          .exactOptional(),
        linkSite: z.string().exactOptional(),
        lowRange: z.string().exactOptional(),
        lr: z.string().exactOptional(),
        num: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orTerms: z.string().exactOptional(),
        q: z.string().exactOptional(),
        relatedSite: z.string().exactOptional(),
        rights: z.string().exactOptional(),
        safe: z.enum(['safeUndefined', 'active', 'high', 'medium', 'off']).exactOptional(),
        searchType: z.enum(['searchTypeUndefined', 'image']).exactOptional(),
        siteSearch: z.string().exactOptional(),
        siteSearchFilter: z.enum(['siteSearchFilterUndefined', 'e', 'i']).exactOptional(),
        sort: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
