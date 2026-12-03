import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BulkImageSearchRequestSchema,
  CollectionCreateRequestSchema,
  CollectionItemRequestSchema,
  CollectionUpdateRequestSchema,
  CreateAudioRendersRequestSchema,
  CreateCatalogCollectionSchema,
  CreateCatalogCollectionItemsSchema,
  ImageCreateRequestSchema,
  LanguageSchema,
  LicenseAudioRequestSchema,
  LicenseEditorialContentRequestSchema,
  LicenseEditorialVideoContentRequestSchema,
  LicenseImageRequestSchema,
  LicenseSFXRequestSchema,
  LicenseVideoRequestSchema,
  RedownloadImageSchema,
  RedownloadVideoSchema,
  RemoveCatalogCollectionItemsSchema,
  SearchEntitiesRequestSchema,
  UpdateCatalogCollectionSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/ai/audio/descriptors',
    sValidator(
      'query',
      z.object({
        render_speed_over: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        band_id: z.string().exactOptional(),
        band_name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(20),
          )
          .exactOptional(),
        instrument_name: z.string().exactOptional(),
        instrument_id: z.string().exactOptional(),
        tempo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        tempo_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        tempo_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        tag: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/ai/audio/instruments',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        name: z.string().exactOptional(),
        tag: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/ai/audio/renders',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/ai/audio/renders', sValidator('json', CreateAudioRendersRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/audio',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.string().regex(/^[1-9]\d*$/))
            .min(1)
            .max(500),
        ),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/collections',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(100)
          .exactOptional(),
        embed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['share_code', 'share_url'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/audio/collections', sValidator('json', CollectionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/audio/collections/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        embed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['share_code', 'share_url'])),
          )
          .exactOptional(),
        share_code: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/collections/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CollectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/audio/collections/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/audio/collections/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(100)
          .exactOptional(),
        share_code: z.string().exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('oldest').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/collections/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CollectionItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/audio/collections/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        item_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/genres',
    sValidator('query', z.object({ language: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/instruments',
    sValidator('query', z.object({ language: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/licenses',
    sValidator(
      'query',
      z.object({
        audio_id: z.string().exactOptional(),
        license: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        username: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        download_availability: z
          .enum(['all', 'downloadable', 'non_downloadable'])
          .default('all')
          .exactOptional(),
        team_history: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/licenses',
    sValidator(
      'query',
      z.object({
        license: z
          .enum([
            'audio_platform',
            'premier_music_basic',
            'premier_music_extended',
            'premier_music_pro',
            'premier_music_comp',
            'asset_all_music',
          ])
          .exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    ),
    sValidator('json', LicenseAudioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/licenses/:id/downloads',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/moods',
    sValidator('query', z.object({ language: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/search',
    sValidator(
      'query',
      z.object({
        artists: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        bpm: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        bpm_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        bpm_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        duration_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        duration_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        genre: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        is_instrumental: z.stringbool().exactOptional(),
        instruments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        moods: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .default(20)
          .exactOptional(),
        query: z.string().exactOptional(),
        sort: z
          .enum(['score', 'ranking_all', 'artist', 'title', 'bpm', 'freshness', 'duration'])
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        vocal_description: z.string().exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        fields: z.string().exactOptional(),
        library: z.enum(['shutterstock', 'premier']).default('premier').exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        view: z.enum(['minimal', 'full']).default('full').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bulk_search/images',
    sValidator(
      'query',
      z.object({
        added_date: z.iso.date().exactOptional(),
        added_date_start: z.iso.date().exactOptional(),
        aspect_ratio_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().positive(),
          )
          .exactOptional(),
        aspect_ratio_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().positive(),
          )
          .exactOptional(),
        aspect_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().positive(),
          )
          .exactOptional(),
        added_date_end: z.iso.date().exactOptional(),
        category: z.string().exactOptional(),
        color: z.string().exactOptional(),
        contributor: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        contributor_country: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        fields: z.string().exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        height_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        height_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        image_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['photo', 'illustration', 'vector'])),
          )
          .exactOptional(),
        keyword_safe_search: z.stringbool().default(true).exactOptional(),
        language: LanguageSchema.exactOptional(),
        license: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['commercial', 'editorial', 'enhanced']).default('commercial')),
          )
          .exactOptional(),
        model: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orientation: z.enum(['horizontal', 'vertical']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(20),
          )
          .default(20)
          .exactOptional(),
        people_model_released: z.stringbool().exactOptional(),
        people_age: z
          .enum(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older'])
          .exactOptional(),
        people_ethnicity: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'african',
                'african_american',
                'black',
                'brazilian',
                'chinese',
                'caucasian',
                'east_asian',
                'hispanic',
                'japanese',
                'middle_eastern',
                'native_american',
                'pacific_islander',
                'south_asian',
                'southeast_asian',
                'other',
                'NOT african',
                'NOT african_american',
                'NOT black',
                'NOT brazilian',
                'NOT chinese',
                'NOT caucasian',
                'NOT east_asian',
                'NOT hispanic',
                'NOT japanese',
                'NOT middle_eastern',
                'NOT native_american',
                'NOT pacific_islander',
                'NOT south_asian',
                'NOT southeast_asian',
                'NOT other',
              ]),
            ),
          )
          .exactOptional(),
        people_gender: z.enum(['male', 'female', 'both']).exactOptional(),
        people_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(4),
          )
          .exactOptional(),
        region: z.union([z.string(), z.ipv4()]).exactOptional(),
        safe: z.stringbool().default(true).exactOptional(),
        sort: z
          .enum(['newest', 'popular', 'relevance', 'random'])
          .default('popular')
          .exactOptional(),
        spellcheck_query: z.stringbool().default(true).exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        width_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        width_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', BulkImageSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/catalog/collections',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(50),
          )
          .default(20)
          .exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        shared: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/catalog/collections', sValidator('json', CreateCatalogCollectionSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/catalog/collections/:collection_id',
    sValidator('param', z.object({ collection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/catalog/collections/:collection_id',
    sValidator('param', z.object({ collection_id: z.string() })),
    sValidator('json', UpdateCatalogCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/collections/:collection_id/items',
    sValidator('param', z.object({ collection_id: z.string() })),
    sValidator('json', CreateCatalogCollectionItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/catalog/collections/:collection_id/items',
    sValidator('param', z.object({ collection_id: z.string() })),
    sValidator('json', RemoveCatalogCollectionItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/catalog/search',
    sValidator(
      'query',
      z.object({
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .default(20)
          .exactOptional(),
        query: z.string().exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(50),
          )
          .meta({ examples: [['123456', '456789', '13579']] })
          .exactOptional(),
        asset_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['image', 'video', 'audio', 'elements', 'editorial-image', 'editorial-video']),
            ),
          )
          .meta({ examples: [['image', 'editorial-image']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors/:contributor_id',
    sValidator('param', z.object({ contributor_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors/:contributor_id/collections',
    sValidator('param', z.object({ contributor_id: z.string() })),
    sValidator(
      'query',
      z.object({ sort: z.enum(['newest', 'last_updated', 'item_count']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors/:contributor_id/collections/:id',
    sValidator('param', z.object({ contributor_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors/:contributor_id/collections/:id/items',
    sValidator('param', z.object({ contributor_id: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
        sort: z.enum(['newest', 'oldest']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/cv/images', sValidator('json', ImageCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/cv/keywords',
    sValidator('query', z.object({ asset_id: z.union([z.string(), z.string()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cv/similar/images',
    sValidator(
      'query',
      z.object({
        asset_id: z.string(),
        license: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['commercial', 'editorial'])),
          )
          .default(['commercial'])
          .exactOptional(),
        safe: z.stringbool().default(true).exactOptional(),
        language: LanguageSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(20)
          .exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cv/similar/videos',
    sValidator(
      'query',
      z.object({
        asset_id: z.string(),
        license: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['commercial', 'editorial'])),
          )
          .default(['commercial'])
          .exactOptional(),
        safe: z.stringbool().default(true).exactOptional(),
        language: LanguageSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(20)
          .exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/editorial/categories', (c) => { throw new Error('Not implemented') })
  .get('/v2/editorial/images/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/editorial/images/licenses',
    sValidator(
      'query',
      z.object({
        image_id: z.string().exactOptional(),
        license: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        username: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        download_availability: z
          .enum(['all', 'downloadable', 'non_downloadable'])
          .default('all')
          .exactOptional(),
        team_history: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/editorial/images/licenses',
    sValidator('json', LicenseEditorialContentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/livefeeds',
    sValidator(
      'query',
      z.object({
        country: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/livefeeds/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ country: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/livefeeds/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ country: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/search',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.enum(['relevant', 'newest', 'oldest']).default('relevant').exactOptional(),
        category: z.string().exactOptional(),
        country: z.string(),
        supplier_code: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_start: z.iso.date().exactOptional(),
        date_end: z.iso.date().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/updated',
    sValidator(
      'query',
      z.object({
        type: z.enum(['edit', 'addition']),
        date_updated_start: z.iso.datetime({ offset: true }),
        date_updated_end: z.iso.datetime({ offset: true }),
        date_taken_start: z.iso.date().exactOptional(),
        date_taken_end: z.iso.date().exactOptional(),
        cursor: z.string().exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        supplier_code: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(5)),
          )
          .exactOptional(),
        country: z.string(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(100).max(500),
          )
          .default(500)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ country: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/editorial/licenses',
    sValidator('json', LicenseEditorialContentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/livefeeds',
    sValidator(
      'query',
      z.object({
        country: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/livefeeds/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ country: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/livefeeds/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ country: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/search',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.enum(['relevant', 'newest', 'oldest']).default('relevant').exactOptional(),
        category: z.string().exactOptional(),
        country: z.string(),
        supplier_code: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_start: z.iso.date().exactOptional(),
        date_end: z.iso.date().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/updated',
    sValidator(
      'query',
      z.object({
        type: z.enum(['edit', 'addition']),
        date_updated_start: z.iso.datetime({ offset: true }),
        date_updated_end: z.iso.datetime({ offset: true }),
        date_taken_start: z.iso.date().exactOptional(),
        date_taken_end: z.iso.date().exactOptional(),
        cursor: z.string().exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        supplier_code: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(5)),
          )
          .exactOptional(),
        country: z.string(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(100).max(500),
          )
          .default(500)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/editorial/videos/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/editorial/videos/licenses',
    sValidator(
      'query',
      z.object({
        video_id: z.string().exactOptional(),
        license: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        username: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        download_availability: z
          .enum(['all', 'downloadable', 'non_downloadable'])
          .default('all')
          .exactOptional(),
        team_history: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/editorial/videos/licenses',
    sValidator('json', LicenseEditorialVideoContentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/videos/search',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.enum(['relevant', 'newest', 'oldest']).default('relevant').exactOptional(),
        category: z.string().exactOptional(),
        country: z.string(),
        supplier_code: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_start: z.iso.date().exactOptional(),
        date_end: z.iso.date().exactOptional(),
        resolution: z.enum(['4k', 'high_definition', 'standard_definition']).exactOptional(),
        fps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/videos/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ country: z.string(), search_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ country: z.string(), search_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(500),
        ),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/images', sValidator('json', ImageCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/images/categories',
    sValidator('query', z.object({ language: LanguageSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections',
    sValidator(
      'query',
      z.object({
        embed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['share_code', 'share_url'])),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/images/collections', sValidator('json', CollectionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/images/collections/featured',
    sValidator(
      'query',
      z.object({
        embed: z.literal('share_url').exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['photo', 'editorial', 'vector'])),
          )
          .exactOptional(),
        asset_hint: z.enum(['1x', '2x']).default('1x').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/featured/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        embed: z.literal('share_url').exactOptional(),
        asset_hint: z.enum(['1x', '2x']).default('1x').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/featured/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        embed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['share_code', 'share_url'])),
          )
          .exactOptional(),
        share_code: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/collections/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CollectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/images/collections/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(100)
          .exactOptional(),
        share_code: z.string().exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('oldest').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/collections/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CollectionItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/images/collections/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        item_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/licenses',
    sValidator(
      'query',
      z.object({
        image_id: z
          .string()
          .regex(/^[1-9]\d*$/)
          .exactOptional(),
        license: z.string().regex(/^.+$/).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        username: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        download_availability: z
          .enum(['all', 'downloadable', 'non_downloadable'])
          .default('all')
          .exactOptional(),
        team_history: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/licenses',
    sValidator(
      'query',
      z.object({
        subscription_id: z.string().exactOptional(),
        format: z.enum(['eps', 'jpg']).exactOptional(),
        size: z
          .enum(['small', 'medium', 'huge', 'vector', 'custom'])
          .default('huge')
          .exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    ),
    sValidator('json', LicenseImageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/licenses/:id/downloads',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', RedownloadImageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/recommendations',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        max_items: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(20)
          .exactOptional(),
        safe: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/search',
    sValidator(
      'query',
      z.object({
        added_date: z.iso.date().exactOptional(),
        added_date_start: z.iso.date().exactOptional(),
        aspect_ratio_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().positive(),
          )
          .exactOptional(),
        aspect_ratio_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().positive(),
          )
          .exactOptional(),
        aspect_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().positive(),
          )
          .exactOptional(),
        ai_search: z.stringbool().exactOptional(),
        ai_labels_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .default(20)
          .exactOptional(),
        ai_industry: z
          .enum(['automotive', 'cpg', 'finance', 'healthcare', 'retail', 'technology'])
          .exactOptional(),
        ai_objective: z.enum(['awareness', 'traffic', 'conversions']).exactOptional(),
        added_date_end: z.iso.date().exactOptional(),
        category: z.string().exactOptional(),
        color: z.string().exactOptional(),
        contributor: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        contributor_country: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        fields: z.string().exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        height_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        height_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        image_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['photo', 'illustration', 'vector'])),
          )
          .exactOptional(),
        keyword_safe_search: z.stringbool().default(true).exactOptional(),
        language: LanguageSchema.exactOptional(),
        license: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['commercial', 'editorial', 'enhanced']).default('commercial')),
          )
          .exactOptional(),
        model: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orientation: z.enum(['horizontal', 'vertical']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .default(20)
          .exactOptional(),
        people_model_released: z.stringbool().exactOptional(),
        people_age: z
          .enum(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older'])
          .exactOptional(),
        people_ethnicity: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'african',
                'african_american',
                'black',
                'brazilian',
                'chinese',
                'caucasian',
                'east_asian',
                'hispanic',
                'japanese',
                'middle_eastern',
                'native_american',
                'pacific_islander',
                'south_asian',
                'southeast_asian',
                'other',
                'NOT african',
                'NOT african_american',
                'NOT black',
                'NOT brazilian',
                'NOT chinese',
                'NOT caucasian',
                'NOT east_asian',
                'NOT hispanic',
                'NOT japanese',
                'NOT middle_eastern',
                'NOT native_american',
                'NOT pacific_islander',
                'NOT south_asian',
                'NOT southeast_asian',
                'NOT other',
              ]),
            ),
          )
          .exactOptional(),
        people_gender: z.enum(['male', 'female', 'both']).exactOptional(),
        people_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(4),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        region: z.union([z.string(), z.ipv4()]).exactOptional(),
        safe: z.stringbool().default(true).exactOptional(),
        sort: z
          .enum(['newest', 'popular', 'relevance', 'random'])
          .default('popular')
          .exactOptional(),
        spellcheck_query: z.stringbool().default(true).exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        width_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        width_to: z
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
    '/v2/images/search/suggestions',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/images/search/suggestions', sValidator('json', SearchEntitiesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/images/updated',
    sValidator(
      'query',
      z.object({
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['addition', 'deletion', 'edit'])),
          )
          .exactOptional(),
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        interval: z.string().default('1 HOUR').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2000),
          )
          .default(100)
          .exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        language: LanguageSchema.exactOptional(),
        view: z.enum(['minimal', 'full']).default('full').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/:id/similar',
    sValidator('param', z.object({ id: z.string().regex(/^([1-9]\d*)|(U[a-zA-Z0-9]+)$/) })),
    sValidator(
      'query',
      z.object({
        language: LanguageSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(20)
          .exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth/access_token',
    sValidator(
      'json',
      z.object({
        client_id: z.string().meta({ description: 'Client ID (Consumer Key) of your application' }),
        client_secret: z
          .string()
          .meta({ description: 'Client Secret (Consumer Secret) of your application' })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description:
              'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
          })
          .exactOptional(),
        expires: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
          })
          .exactOptional(),
        grant_type: z
          .enum(['authorization_code', 'client_credentials', 'refresh_token'])
          .meta({
            description:
              'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
          }),
        realm: z
          .enum(['customer', 'contributor'])
          .default('customer')
          .meta({ description: "User type to be authorized (usually 'customer')" })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({
            description:
              'Pass this along with grant_type=refresh_token to get a fresh access token',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        client_id: z.string().meta({ description: 'Client ID (Consumer Key) of your application' }),
        client_secret: z
          .string()
          .meta({ description: 'Client Secret (Consumer Secret) of your application' })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description:
              'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
          })
          .exactOptional(),
        expires: z
          .enum(['true', 'false'])
          .default('false')
          .meta({
            description:
              'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
          })
          .exactOptional(),
        grant_type: z
          .enum(['authorization_code', 'client_credentials', 'refresh_token'])
          .meta({
            description:
              'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
          }),
        realm: z
          .enum(['customer', 'contributor'])
          .default('customer')
          .meta({ description: "User type to be authorized (usually 'customer')" })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({
            description:
              'Pass this along with grant_type=refresh_token to get a fresh access token',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth/authorize',
    sValidator(
      'query',
      z.object({
        client_id: z.string(),
        realm: z.enum(['customer', 'contributor']).default('customer').exactOptional(),
        redirect_uri: z.string(),
        response_type: z.literal('code'),
        scope: z.string().default('user.view').exactOptional(),
        state: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sfx',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(500),
        ),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        language: LanguageSchema.exactOptional(),
        library: z.enum(['shutterstock', 'premier', 'premiumbeat']).exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sfx/licenses',
    sValidator(
      'query',
      z.object({
        sfx_id: z
          .string()
          .regex(/^[1-9]\d*$/)
          .exactOptional(),
        license: z.string().regex(/^.+$/).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        username: z.string().regex(/^.+$/).exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        license_id: z.string().regex(/^.+$/).exactOptional(),
        download_availability: z
          .enum(['all', 'downloadable', 'non_downloadable'])
          .default('all')
          .exactOptional(),
        team_history: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/sfx/licenses', sValidator('json', LicenseSFXRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/sfx/licenses/:id/downloads',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sfx/search',
    sValidator(
      'query',
      z.object({
        added_date: z.iso.date().exactOptional(),
        added_date_start: z.iso.date().exactOptional(),
        added_date_end: z.iso.date().exactOptional(),
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        duration_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        duration_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(20)
          .exactOptional(),
        query: z.string().exactOptional(),
        safe: z.stringbool().default(true).exactOptional(),
        sort: z
          .enum(['popular', 'newest', 'relevance', 'random', 'oldest'])
          .default('popular')
          .exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        language: LanguageSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sfx/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: LanguageSchema.exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        library: z.enum(['shutterstock', 'premier', 'premiumbeat']).exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/test',
    sValidator('query', z.object({ text: z.string().default('ok').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/test/validate',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        tag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'user-agent': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user', (c) => { throw new Error('Not implemented') })
  .get('/v2/user/access_token', (c) => { throw new Error('Not implemented') })
  .get('/v2/user/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/videos',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(500),
        ),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/categories',
    sValidator('query', z.object({ language: LanguageSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(100)
          .exactOptional(),
        embed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['share_code', 'share_url'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/videos/collections', sValidator('json', CollectionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/videos/collections/featured',
    sValidator('query', z.object({ embed: z.literal('share_url').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/featured/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ embed: z.literal('share_url').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/featured/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        embed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['share_code', 'share_url'])),
          )
          .exactOptional(),
        share_code: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/collections/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CollectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/videos/collections/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(100)
          .exactOptional(),
        share_code: z.string().exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('oldest').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/collections/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CollectionItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/videos/collections/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        item_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/licenses',
    sValidator(
      'query',
      z.object({
        video_id: z
          .string()
          .regex(/^[1-9]\d*$/)
          .exactOptional(),
        license: z.string().regex(/^.+$/).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
        username: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        download_availability: z
          .enum(['all', 'downloadable', 'non_downloadable'])
          .default('all')
          .exactOptional(),
        team_history: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/licenses',
    sValidator(
      'query',
      z.object({
        subscription_id: z.string().exactOptional(),
        size: z.enum(['web', 'sd', 'hd', '4k']).default('web').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    ),
    sValidator('json', LicenseVideoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/licenses/:id/downloads',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', RedownloadVideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/search',
    sValidator(
      'query',
      z.object({
        added_date: z.iso.date().exactOptional(),
        added_date_start: z.iso.date().exactOptional(),
        added_date_end: z.iso.date().exactOptional(),
        aspect_ratio: z.enum(['4_3', '16_9', 'nonstandard']).exactOptional(),
        category: z.string().exactOptional(),
        contributor: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        contributor_country: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        duration_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        duration_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fps: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        fps_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        fps_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        keyword_safe_search: z.stringbool().default(true).exactOptional(),
        language: LanguageSchema.exactOptional(),
        license: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['commercial', 'editorial']).default('commercial')),
          )
          .exactOptional(),
        model: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .default(20)
          .exactOptional(),
        people_age: z
          .enum(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older'])
          .exactOptional(),
        people_ethnicity: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'african',
                'african_american',
                'black',
                'brazilian',
                'chinese',
                'caucasian',
                'east_asian',
                'hispanic',
                'japanese',
                'middle_eastern',
                'native_american',
                'pacific_islander',
                'south_asian',
                'southeast_asian',
                'other',
              ]),
            ),
          )
          .exactOptional(),
        people_gender: z.enum(['male', 'female', 'both']).exactOptional(),
        people_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(4),
          )
          .exactOptional(),
        people_model_released: z.stringbool().exactOptional(),
        query: z.string().exactOptional(),
        resolution: z.enum(['4k', 'standard_definition', 'high_definition']).exactOptional(),
        safe: z.stringbool().default(true).exactOptional(),
        sort: z
          .enum(['newest', 'popular', 'relevance', 'random'])
          .default('popular')
          .exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/search/suggestions',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/updated',
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        interval: z.string().default('1 HOUR').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2000),
          )
          .default(100)
          .exactOptional(),
        sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        language: LanguageSchema.exactOptional(),
        view: z.enum(['minimal', 'full']).default('full').exactOptional(),
        search_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/:id/similar',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        language: LanguageSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(20)
          .exactOptional(),
        view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
