import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        render_speed_over: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        band_id: Type.Optional(Type.String()),
        band_name: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(Type.Array(Type.String(), { maxItems: 20 })),
        instrument_name: Type.Optional(Type.String()),
        instrument_id: Type.Optional(Type.String()),
        tempo: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tempo_to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tempo_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/ai/audio/instruments',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/ai/audio/renders',
    tbValidator('query', Type.Object({ id: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/ai/audio/renders', tbValidator('json', CreateAudioRendersRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/audio',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Array(Type.String({ pattern: '^[1-9]\\d*$' }), { minItems: 1, maxItems: 500 }),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
        search_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/collections',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 150,
              () => 'must be <= 150',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        embed: Type.Optional(
          Type.Array(Type.Union([Type.Literal('share_code'), Type.Literal('share_url')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/audio/collections', tbValidator('json', CollectionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/audio/collections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        embed: Type.Optional(
          Type.Array(Type.Union([Type.Literal('share_code'), Type.Literal('share_url')])),
        ),
        share_code: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/collections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CollectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/audio/collections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/collections/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 150,
              () => 'must be <= 150',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        share_code: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'oldest' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/collections/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CollectionItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/audio/collections/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ item_id: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/genres',
    tbValidator('query', Type.Object({ language: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/instruments',
    tbValidator('query', Type.Object({ language: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/licenses',
    tbValidator(
      'query',
      Type.Object({
        audio_id: Type.Optional(Type.String()),
        license: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
        ),
        username: Type.Optional(Type.String()),
        start_date: Type.Optional(Type.String({ format: 'date-time' })),
        end_date: Type.Optional(Type.String({ format: 'date-time' })),
        download_availability: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('downloadable'), Type.Literal('non_downloadable')],
            { default: 'all' },
          ),
        ),
        team_history: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/licenses',
    tbValidator(
      'query',
      Type.Object({
        license: Type.Optional(
          Type.Union([
            Type.Literal('audio_platform'),
            Type.Literal('premier_music_basic'),
            Type.Literal('premier_music_extended'),
            Type.Literal('premier_music_pro'),
            Type.Literal('premier_music_comp'),
            Type.Literal('asset_all_music'),
          ]),
        ),
        search_id: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', LicenseAudioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/licenses/:id/downloads',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/moods',
    tbValidator('query', Type.Object({ language: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/search',
    tbValidator(
      'query',
      Type.Object({
        artists: Type.Optional(Type.Array(Type.String())),
        bpm: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        bpm_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        bpm_to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration_to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        genre: Type.Optional(Type.Array(Type.String())),
        is_instrumental: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        instruments: Type.Optional(Type.Array(Type.String())),
        moods: Type.Optional(Type.Array(Type.String())),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('score'),
            Type.Literal('ranking_all'),
            Type.Literal('artist'),
            Type.Literal('title'),
            Type.Literal('bpm'),
            Type.Literal('freshness'),
            Type.Literal('duration'),
          ]),
        ),
        sort_order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        vocal_description: Type.Optional(Type.String()),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
        fields: Type.Optional(Type.String()),
        library: Type.Optional(
          Type.Union([Type.Literal('shutterstock'), Type.Literal('premier')], {
            default: 'premier',
          }),
        ),
        language: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'full' }),
        ),
        search_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bulk_search/images',
    tbValidator(
      'query',
      Type.Object({
        added_date: Type.Optional(Type.String({ format: 'date' })),
        added_date_start: Type.Optional(Type.String({ format: 'date' })),
        aspect_ratio_min: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        aspect_ratio_max: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        aspect_ratio: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        added_date_end: Type.Optional(Type.String({ format: 'date' })),
        category: Type.Optional(Type.String()),
        color: Type.Optional(Type.String()),
        contributor: Type.Optional(Type.Array(Type.String())),
        contributor_country: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Array(Type.String())]),
        ),
        fields: Type.Optional(Type.String()),
        height: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        height_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        height_to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        image_type: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('photo'),
              Type.Literal('illustration'),
              Type.Literal('vector'),
            ]),
          ),
        ),
        keyword_safe_search: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        language: Type.Optional(LanguageSchema),
        license: Type.Optional(
          Type.Array(
            Type.Optional(
              Type.Union(
                [Type.Literal('commercial'), Type.Literal('editorial'), Type.Literal('enhanced')],
                { default: 'commercial' },
              ),
            ),
          ),
        ),
        model: Type.Optional(Type.Array(Type.String())),
        orientation: Type.Optional(
          Type.Union([Type.Literal('horizontal'), Type.Literal('vertical')]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 20,
              () => 'must be <= 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        people_model_released: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        people_age: Type.Optional(
          Type.Union([
            Type.Literal('infants'),
            Type.Literal('children'),
            Type.Literal('teenagers'),
            Type.Literal('20s'),
            Type.Literal('30s'),
            Type.Literal('40s'),
            Type.Literal('50s'),
            Type.Literal('60s'),
            Type.Literal('older'),
          ]),
        ),
        people_ethnicity: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('african'),
              Type.Literal('african_american'),
              Type.Literal('black'),
              Type.Literal('brazilian'),
              Type.Literal('chinese'),
              Type.Literal('caucasian'),
              Type.Literal('east_asian'),
              Type.Literal('hispanic'),
              Type.Literal('japanese'),
              Type.Literal('middle_eastern'),
              Type.Literal('native_american'),
              Type.Literal('pacific_islander'),
              Type.Literal('south_asian'),
              Type.Literal('southeast_asian'),
              Type.Literal('other'),
              Type.Literal('NOT african'),
              Type.Literal('NOT african_american'),
              Type.Literal('NOT black'),
              Type.Literal('NOT brazilian'),
              Type.Literal('NOT chinese'),
              Type.Literal('NOT caucasian'),
              Type.Literal('NOT east_asian'),
              Type.Literal('NOT hispanic'),
              Type.Literal('NOT japanese'),
              Type.Literal('NOT middle_eastern'),
              Type.Literal('NOT native_american'),
              Type.Literal('NOT pacific_islander'),
              Type.Literal('NOT south_asian'),
              Type.Literal('NOT southeast_asian'),
              Type.Literal('NOT other'),
            ]),
          ),
        ),
        people_gender: Type.Optional(
          Type.Union([Type.Literal('male'), Type.Literal('female'), Type.Literal('both')]),
        ),
        people_number: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        region: Type.Optional(Type.Union([Type.String(), Type.String({ format: 'ipv4' })])),
        safe: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('newest'),
              Type.Literal('popular'),
              Type.Literal('relevance'),
              Type.Literal('random'),
            ],
            { default: 'popular' },
          ),
        ),
        spellcheck_query: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
        width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        width_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        width_to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', BulkImageSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/catalog/collections',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 2,
                () => 'must be >= 2',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
        ),
        shared: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/catalog/collections', tbValidator('json', CreateCatalogCollectionSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/catalog/collections/:collection_id',
    tbValidator('param', Type.Object({ collection_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/catalog/collections/:collection_id',
    tbValidator('param', Type.Object({ collection_id: Type.String() })),
    tbValidator('json', UpdateCatalogCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/collections/:collection_id/items',
    tbValidator('param', Type.Object({ collection_id: Type.String() })),
    tbValidator('json', CreateCatalogCollectionItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/catalog/collections/:collection_id/items',
    tbValidator('param', Type.Object({ collection_id: Type.String() })),
    tbValidator('json', RemoveCatalogCollectionItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/catalog/search',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
        collection_id: Type.Optional(
          Type.Array(Type.String(), { maxItems: 50, examples: [['123456', '456789', '13579']] }),
        ),
        asset_type: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('image'),
              Type.Literal('video'),
              Type.Literal('audio'),
              Type.Literal('elements'),
              Type.Literal('editorial-image'),
              Type.Literal('editorial-video'),
            ]),
            { examples: [['image', 'editorial-image']] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors',
    tbValidator('query', Type.Object({ id: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors/:contributor_id',
    tbValidator('param', Type.Object({ contributor_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors/:contributor_id/collections',
    tbValidator('param', Type.Object({ contributor_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union([
            Type.Literal('newest'),
            Type.Literal('last_updated'),
            Type.Literal('item_count'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors/:contributor_id/collections/:id',
    tbValidator('param', Type.Object({ contributor_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors/:contributor_id/collections/:id/items',
    tbValidator('param', Type.Object({ contributor_id: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('newest'), Type.Literal('oldest')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/cv/images', tbValidator('json', ImageCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/cv/keywords',
    tbValidator('query', Type.Object({ asset_id: Type.Union([Type.String(), Type.String()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cv/similar/images',
    tbValidator(
      'query',
      Type.Object({
        asset_id: Type.String(),
        license: Type.Optional(
          Type.Array(Type.Union([Type.Literal('commercial'), Type.Literal('editorial')]), {
            default: ['commercial'],
          }),
        ),
        safe: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        language: Type.Optional(LanguageSchema),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cv/similar/videos',
    tbValidator(
      'query',
      Type.Object({
        asset_id: Type.String(),
        license: Type.Optional(
          Type.Array(Type.Union([Type.Literal('commercial'), Type.Literal('editorial')]), {
            default: ['commercial'],
          }),
        ),
        safe: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        language: Type.Optional(LanguageSchema),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/editorial/categories', (c) => { throw new Error('Not implemented') })
  .get('/v2/editorial/images/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/editorial/images/licenses',
    tbValidator(
      'query',
      Type.Object({
        image_id: Type.Optional(Type.String()),
        license: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
        ),
        username: Type.Optional(Type.String()),
        start_date: Type.Optional(Type.String({ format: 'date-time' })),
        end_date: Type.Optional(Type.String({ format: 'date-time' })),
        download_availability: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('downloadable'), Type.Literal('non_downloadable')],
            { default: 'all' },
          ),
        ),
        team_history: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/editorial/images/licenses',
    tbValidator('json', LicenseEditorialContentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/livefeeds',
    tbValidator(
      'query',
      Type.Object({
        country: Type.String(),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/livefeeds/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ country: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/livefeeds/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ country: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('relevant'), Type.Literal('newest'), Type.Literal('oldest')], {
            default: 'relevant',
          }),
        ),
        category: Type.Optional(Type.String()),
        country: Type.String(),
        supplier_code: Type.Optional(Type.Array(Type.String())),
        date_start: Type.Optional(Type.String({ format: 'date' })),
        date_end: Type.Optional(Type.String({ format: 'date' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/updated',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([Type.Literal('edit'), Type.Literal('addition')]),
        date_updated_start: Type.String({ format: 'date-time' }),
        date_updated_end: Type.String({ format: 'date-time' }),
        date_taken_start: Type.Optional(Type.String({ format: 'date' })),
        date_taken_end: Type.Optional(Type.String({ format: 'date' })),
        cursor: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
        ),
        supplier_code: Type.Optional(Type.Array(Type.String({ maxLength: 5 }))),
        country: Type.String(),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 100,
                () => 'must be >= 100',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ country: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/editorial/licenses',
    tbValidator('json', LicenseEditorialContentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/livefeeds',
    tbValidator(
      'query',
      Type.Object({
        country: Type.String(),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/livefeeds/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ country: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/livefeeds/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ country: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('relevant'), Type.Literal('newest'), Type.Literal('oldest')], {
            default: 'relevant',
          }),
        ),
        category: Type.Optional(Type.String()),
        country: Type.String(),
        supplier_code: Type.Optional(Type.Array(Type.String())),
        date_start: Type.Optional(Type.String({ format: 'date' })),
        date_end: Type.Optional(Type.String({ format: 'date' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/updated',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([Type.Literal('edit'), Type.Literal('addition')]),
        date_updated_start: Type.String({ format: 'date-time' }),
        date_updated_end: Type.String({ format: 'date-time' }),
        date_taken_start: Type.Optional(Type.String({ format: 'date' })),
        date_taken_end: Type.Optional(Type.String({ format: 'date' })),
        cursor: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
        ),
        supplier_code: Type.Optional(Type.Array(Type.String({ maxLength: 5 }))),
        country: Type.String(),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 100,
                () => 'must be >= 100',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/editorial/videos/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/editorial/videos/licenses',
    tbValidator(
      'query',
      Type.Object({
        video_id: Type.Optional(Type.String()),
        license: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
        ),
        username: Type.Optional(Type.String()),
        start_date: Type.Optional(Type.String({ format: 'date-time' })),
        end_date: Type.Optional(Type.String({ format: 'date-time' })),
        download_availability: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('downloadable'), Type.Literal('non_downloadable')],
            { default: 'all' },
          ),
        ),
        team_history: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/editorial/videos/licenses',
    tbValidator('json', LicenseEditorialVideoContentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/videos/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('relevant'), Type.Literal('newest'), Type.Literal('oldest')], {
            default: 'relevant',
          }),
        ),
        category: Type.Optional(Type.String()),
        country: Type.String(),
        supplier_code: Type.Optional(Type.Array(Type.String())),
        date_start: Type.Optional(Type.String({ format: 'date' })),
        date_end: Type.Optional(Type.String({ format: 'date' })),
        resolution: Type.Optional(
          Type.Union([
            Type.Literal('4k'),
            Type.Literal('high_definition'),
            Type.Literal('standard_definition'),
          ]),
        ),
        fps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/videos/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ country: Type.String(), search_id: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ country: Type.String(), search_id: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Array(Type.String(), { maxItems: 500 }),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
        search_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/images', tbValidator('json', ImageCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/images/categories',
    tbValidator('query', Type.Object({ language: Type.Optional(LanguageSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections',
    tbValidator(
      'query',
      Type.Object({
        embed: Type.Optional(
          Type.Array(Type.Union([Type.Literal('share_code'), Type.Literal('share_url')])),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 150,
              () => 'must be <= 150',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/images/collections', tbValidator('json', CollectionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/images/collections/featured',
    tbValidator(
      'query',
      Type.Object({
        embed: Type.Optional(Type.Literal('share_url')),
        type: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('photo'), Type.Literal('editorial'), Type.Literal('vector')]),
          ),
        ),
        asset_hint: Type.Optional(
          Type.Union([Type.Literal('1x'), Type.Literal('2x')], { default: '1x' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/featured/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        embed: Type.Optional(Type.Literal('share_url')),
        asset_hint: Type.Optional(
          Type.Union([Type.Literal('1x'), Type.Literal('2x')], { default: '1x' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/featured/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 150,
              () => 'must be <= 150',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        embed: Type.Optional(
          Type.Array(Type.Union([Type.Literal('share_code'), Type.Literal('share_url')])),
        ),
        share_code: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/collections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CollectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/images/collections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 150,
              () => 'must be <= 150',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        share_code: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'oldest' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/collections/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CollectionItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/images/collections/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ item_id: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/licenses',
    tbValidator(
      'query',
      Type.Object({
        image_id: Type.Optional(Type.String({ pattern: '^[1-9]\\d*$' })),
        license: Type.Optional(Type.String({ pattern: '^.+$' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
        ),
        username: Type.Optional(Type.String()),
        start_date: Type.Optional(Type.String({ format: 'date-time' })),
        end_date: Type.Optional(Type.String({ format: 'date-time' })),
        download_availability: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('downloadable'), Type.Literal('non_downloadable')],
            { default: 'all' },
          ),
        ),
        team_history: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/licenses',
    tbValidator(
      'query',
      Type.Object({
        subscription_id: Type.Optional(Type.String()),
        format: Type.Optional(Type.Union([Type.Literal('eps'), Type.Literal('jpg')])),
        size: Type.Optional(
          Type.Union(
            [
              Type.Literal('small'),
              Type.Literal('medium'),
              Type.Literal('huge'),
              Type.Literal('vector'),
              Type.Literal('custom'),
            ],
            { default: 'huge' },
          ),
        ),
        search_id: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', LicenseImageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/licenses/:id/downloads',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', RedownloadImageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/recommendations',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Array(Type.String()),
        max_items: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        safe: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/search',
    tbValidator(
      'query',
      Type.Object({
        added_date: Type.Optional(Type.String({ format: 'date' })),
        added_date_start: Type.Optional(Type.String({ format: 'date' })),
        aspect_ratio_min: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        aspect_ratio_max: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        aspect_ratio: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ai_search: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ai_labels_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ai_industry: Type.Optional(
          Type.Union([
            Type.Literal('automotive'),
            Type.Literal('cpg'),
            Type.Literal('finance'),
            Type.Literal('healthcare'),
            Type.Literal('retail'),
            Type.Literal('technology'),
          ]),
        ),
        ai_objective: Type.Optional(
          Type.Union([
            Type.Literal('awareness'),
            Type.Literal('traffic'),
            Type.Literal('conversions'),
          ]),
        ),
        added_date_end: Type.Optional(Type.String({ format: 'date' })),
        category: Type.Optional(Type.String()),
        color: Type.Optional(Type.String()),
        contributor: Type.Optional(Type.Array(Type.String())),
        contributor_country: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Array(Type.String())]),
        ),
        fields: Type.Optional(Type.String()),
        height: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        height_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        height_to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        image_type: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('photo'),
              Type.Literal('illustration'),
              Type.Literal('vector'),
            ]),
          ),
        ),
        keyword_safe_search: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        language: Type.Optional(LanguageSchema),
        license: Type.Optional(
          Type.Array(
            Type.Optional(
              Type.Union(
                [Type.Literal('commercial'), Type.Literal('editorial'), Type.Literal('enhanced')],
                { default: 'commercial' },
              ),
            ),
          ),
        ),
        model: Type.Optional(Type.Array(Type.String())),
        orientation: Type.Optional(
          Type.Union([Type.Literal('horizontal'), Type.Literal('vertical')]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        people_model_released: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        people_age: Type.Optional(
          Type.Union([
            Type.Literal('infants'),
            Type.Literal('children'),
            Type.Literal('teenagers'),
            Type.Literal('20s'),
            Type.Literal('30s'),
            Type.Literal('40s'),
            Type.Literal('50s'),
            Type.Literal('60s'),
            Type.Literal('older'),
          ]),
        ),
        people_ethnicity: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('african'),
              Type.Literal('african_american'),
              Type.Literal('black'),
              Type.Literal('brazilian'),
              Type.Literal('chinese'),
              Type.Literal('caucasian'),
              Type.Literal('east_asian'),
              Type.Literal('hispanic'),
              Type.Literal('japanese'),
              Type.Literal('middle_eastern'),
              Type.Literal('native_american'),
              Type.Literal('pacific_islander'),
              Type.Literal('south_asian'),
              Type.Literal('southeast_asian'),
              Type.Literal('other'),
              Type.Literal('NOT african'),
              Type.Literal('NOT african_american'),
              Type.Literal('NOT black'),
              Type.Literal('NOT brazilian'),
              Type.Literal('NOT chinese'),
              Type.Literal('NOT caucasian'),
              Type.Literal('NOT east_asian'),
              Type.Literal('NOT hispanic'),
              Type.Literal('NOT japanese'),
              Type.Literal('NOT middle_eastern'),
              Type.Literal('NOT native_american'),
              Type.Literal('NOT pacific_islander'),
              Type.Literal('NOT south_asian'),
              Type.Literal('NOT southeast_asian'),
              Type.Literal('NOT other'),
            ]),
          ),
        ),
        people_gender: Type.Optional(
          Type.Union([Type.Literal('male'), Type.Literal('female'), Type.Literal('both')]),
        ),
        people_number: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
        region: Type.Optional(Type.Union([Type.String(), Type.String({ format: 'ipv4' })])),
        safe: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('newest'),
              Type.Literal('popular'),
              Type.Literal('relevance'),
              Type.Literal('random'),
            ],
            { default: 'popular' },
          ),
        ),
        spellcheck_query: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
        width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        width_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        width_to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/search/suggestions',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/search/suggestions',
    tbValidator('json', SearchEntitiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/updated',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('addition'), Type.Literal('deletion'), Type.Literal('edit')]),
          ),
        ),
        start_date: Type.Optional(Type.String({ format: 'date' })),
        end_date: Type.Optional(Type.String({ format: 'date' })),
        interval: Type.Optional(Type.String({ default: '1 HOUR' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2000,
              () => 'must be <= 2000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        language: Type.Optional(LanguageSchema),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'full' }),
        ),
        search_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/:id/similar',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^([1-9]\\d*)|(U[a-zA-Z0-9]+)$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        language: Type.Optional(LanguageSchema),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth/access_token',
    tbValidator(
      'json',
      Type.Object({
        client_id: Type.String({ description: 'Client ID (Consumer Key) of your application' }),
        client_secret: Type.Optional(
          Type.String({ description: 'Client Secret (Consumer Secret) of your application' }),
        ),
        code: Type.Optional(
          Type.String({
            description:
              'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
          }),
        ),
        expires: Type.Optional(
          Type.Boolean({
            description:
              'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
            default: false,
          }),
        ),
        grant_type: Type.Union(
          [
            Type.Literal('authorization_code'),
            Type.Literal('client_credentials'),
            Type.Literal('refresh_token'),
          ],
          {
            description:
              'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
          },
        ),
        realm: Type.Optional(
          Type.Union([Type.Literal('customer'), Type.Literal('contributor')], {
            description: "User type to be authorized (usually 'customer')",
            default: 'customer',
          }),
        ),
        refresh_token: Type.Optional(
          Type.String({
            description:
              'Pass this along with grant_type=refresh_token to get a fresh access token',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        client_id: Type.String({ description: 'Client ID (Consumer Key) of your application' }),
        client_secret: Type.Optional(
          Type.String({ description: 'Client Secret (Consumer Secret) of your application' }),
        ),
        code: Type.Optional(
          Type.String({
            description:
              'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
          }),
        ),
        expires: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], {
            description:
              'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
            default: 'false',
          }),
        ),
        grant_type: Type.Union(
          [
            Type.Literal('authorization_code'),
            Type.Literal('client_credentials'),
            Type.Literal('refresh_token'),
          ],
          {
            description:
              'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
          },
        ),
        realm: Type.Optional(
          Type.Union([Type.Literal('customer'), Type.Literal('contributor')], {
            description: "User type to be authorized (usually 'customer')",
            default: 'customer',
          }),
        ),
        refresh_token: Type.Optional(
          Type.String({
            description:
              'Pass this along with grant_type=refresh_token to get a fresh access token',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth/authorize',
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.String(),
        realm: Type.Optional(
          Type.Union([Type.Literal('customer'), Type.Literal('contributor')], {
            default: 'customer',
          }),
        ),
        redirect_uri: Type.String(),
        response_type: Type.Literal('code'),
        scope: Type.Optional(Type.String({ default: 'user.view' })),
        state: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sfx',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Array(Type.String(), { maxItems: 500 }),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
        language: Type.Optional(LanguageSchema),
        library: Type.Optional(
          Type.Union([
            Type.Literal('shutterstock'),
            Type.Literal('premier'),
            Type.Literal('premiumbeat'),
          ]),
        ),
        search_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sfx/licenses',
    tbValidator(
      'query',
      Type.Object({
        sfx_id: Type.Optional(Type.String({ pattern: '^[1-9]\\d*$' })),
        license: Type.Optional(Type.String({ pattern: '^.+$' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
        ),
        username: Type.Optional(Type.String({ pattern: '^.+$' })),
        start_date: Type.Optional(Type.String({ format: 'date-time' })),
        end_date: Type.Optional(Type.String({ format: 'date-time' })),
        license_id: Type.Optional(Type.String({ pattern: '^.+$' })),
        download_availability: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('downloadable'), Type.Literal('non_downloadable')],
            { default: 'all' },
          ),
        ),
        team_history: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/sfx/licenses', tbValidator('json', LicenseSFXRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/sfx/licenses/:id/downloads',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sfx/search',
    tbValidator(
      'query',
      Type.Object({
        added_date: Type.Optional(Type.String({ format: 'date' })),
        added_date_start: Type.Optional(Type.String({ format: 'date' })),
        added_date_end: Type.Optional(Type.String({ format: 'date' })),
        duration: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration_to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
        safe: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('popular'),
              Type.Literal('newest'),
              Type.Literal('relevance'),
              Type.Literal('random'),
              Type.Literal('oldest'),
            ],
            { default: 'popular' },
          ),
        ),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
        language: Type.Optional(LanguageSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sfx/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        language: Type.Optional(LanguageSchema),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
        library: Type.Optional(
          Type.Union([
            Type.Literal('shutterstock'),
            Type.Literal('premier'),
            Type.Literal('premiumbeat'),
          ]),
        ),
        search_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/test',
    tbValidator('query', Type.Object({ text: Type.Optional(Type.String({ default: 'ok' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/test/validate',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        tag: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('header', Type.Object({ 'user-agent': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user', (c) => { throw new Error('Not implemented') })
  .get('/v2/user/access_token', (c) => { throw new Error('Not implemented') })
  .get('/v2/user/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/videos',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Array(Type.String(), { minItems: 1, maxItems: 500 }),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
        search_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/categories',
    tbValidator('query', Type.Object({ language: Type.Optional(LanguageSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 150,
              () => 'must be <= 150',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        embed: Type.Optional(
          Type.Array(Type.Union([Type.Literal('share_code'), Type.Literal('share_url')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/videos/collections', tbValidator('json', CollectionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/videos/collections/featured',
    tbValidator('query', Type.Object({ embed: Type.Optional(Type.Literal('share_url')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/featured/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ embed: Type.Optional(Type.Literal('share_url')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/featured/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 150,
              () => 'must be <= 150',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        embed: Type.Optional(
          Type.Array(Type.Union([Type.Literal('share_code'), Type.Literal('share_url')])),
        ),
        share_code: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/collections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CollectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/videos/collections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 150,
              () => 'must be <= 150',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        share_code: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'oldest' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/collections/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CollectionItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/videos/collections/:id/items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ item_id: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/licenses',
    tbValidator(
      'query',
      Type.Object({
        video_id: Type.Optional(Type.String({ pattern: '^[1-9]\\d*$' })),
        license: Type.Optional(Type.String({ pattern: '^.+$' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
        ),
        username: Type.Optional(Type.String()),
        start_date: Type.Optional(Type.String({ format: 'date-time' })),
        end_date: Type.Optional(Type.String({ format: 'date-time' })),
        download_availability: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('downloadable'), Type.Literal('non_downloadable')],
            { default: 'all' },
          ),
        ),
        team_history: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/licenses',
    tbValidator(
      'query',
      Type.Object({
        subscription_id: Type.Optional(Type.String()),
        size: Type.Optional(
          Type.Union(
            [Type.Literal('web'), Type.Literal('sd'), Type.Literal('hd'), Type.Literal('4k')],
            { default: 'web' },
          ),
        ),
        search_id: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', LicenseVideoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/licenses/:id/downloads',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', RedownloadVideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/search',
    tbValidator(
      'query',
      Type.Object({
        added_date: Type.Optional(Type.String({ format: 'date' })),
        added_date_start: Type.Optional(Type.String({ format: 'date' })),
        added_date_end: Type.Optional(Type.String({ format: 'date' })),
        aspect_ratio: Type.Optional(
          Type.Union([Type.Literal('4_3'), Type.Literal('16_9'), Type.Literal('nonstandard')]),
        ),
        category: Type.Optional(Type.String()),
        contributor: Type.Optional(Type.Array(Type.String())),
        contributor_country: Type.Optional(Type.Array(Type.String())),
        duration: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        duration_to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fps: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fps_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fps_to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        keyword_safe_search: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        language: Type.Optional(LanguageSchema),
        license: Type.Optional(
          Type.Array(
            Type.Optional(
              Type.Union([Type.Literal('commercial'), Type.Literal('editorial')], {
                default: 'commercial',
              }),
            ),
          ),
        ),
        model: Type.Optional(Type.Array(Type.String())),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        people_age: Type.Optional(
          Type.Union([
            Type.Literal('infants'),
            Type.Literal('children'),
            Type.Literal('teenagers'),
            Type.Literal('20s'),
            Type.Literal('30s'),
            Type.Literal('40s'),
            Type.Literal('50s'),
            Type.Literal('60s'),
            Type.Literal('older'),
          ]),
        ),
        people_ethnicity: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('african'),
              Type.Literal('african_american'),
              Type.Literal('black'),
              Type.Literal('brazilian'),
              Type.Literal('chinese'),
              Type.Literal('caucasian'),
              Type.Literal('east_asian'),
              Type.Literal('hispanic'),
              Type.Literal('japanese'),
              Type.Literal('middle_eastern'),
              Type.Literal('native_american'),
              Type.Literal('pacific_islander'),
              Type.Literal('south_asian'),
              Type.Literal('southeast_asian'),
              Type.Literal('other'),
            ]),
          ),
        ),
        people_gender: Type.Optional(
          Type.Union([Type.Literal('male'), Type.Literal('female'), Type.Literal('both')]),
        ),
        people_number: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        people_model_released: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        query: Type.Optional(Type.String()),
        resolution: Type.Optional(
          Type.Union([
            Type.Literal('4k'),
            Type.Literal('standard_definition'),
            Type.Literal('high_definition'),
          ]),
        ),
        safe: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('newest'),
              Type.Literal('popular'),
              Type.Literal('relevance'),
              Type.Literal('random'),
            ],
            { default: 'popular' },
          ),
        ),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/search/suggestions',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/updated',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(Type.String({ format: 'date' })),
        end_date: Type.Optional(Type.String({ format: 'date' })),
        interval: Type.Optional(Type.String({ default: '1 HOUR' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2000,
              () => 'must be <= 2000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        language: Type.Optional(LanguageSchema),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'full' }),
        ),
        search_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/:id/similar',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        language: Type.Optional(LanguageSchema),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        view: Type.Optional(
          Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
