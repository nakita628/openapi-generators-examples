import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  FollowUserCreateSchema,
  QuerymetrictypesItemsSchema,
  QueryvideopinmetrictypesItemsSchema,
  TopPinsSortBySchema,
  TopVideoPinsSortBySchema,
  UserFollowingFeedTypeSchema,
  UserWebsiteCreateSchema,
} from '../components'

export const userAccountHandler = new Hono()
  .get(
    '/user_account',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        from_claimed_content: Type.Optional(
          Type.Union([Type.Literal('OTHER'), Type.Literal('CLAIMED'), Type.Literal('BOTH')], {
            default: 'BOTH',
          }),
        ),
        pin_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('ORGANIC_IMAGE'),
              Type.Literal('ORGANIC_PRODUCT'),
              Type.Literal('ORGANIC_VIDEO'),
              Type.Literal('ADS_STANDARD'),
              Type.Literal('ADS_PRODUCT'),
              Type.Literal('ADS_VIDEO'),
              Type.Literal('ADS_IDEA'),
            ],
            { default: 'ALL' },
          ),
        ),
        app_types: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('MOBILE'),
              Type.Literal('TABLET'),
              Type.Literal('WEB'),
            ],
            { default: 'ALL' },
          ),
        ),
        content_type: Type.Optional(
          Type.Union([Type.Literal('ALL'), Type.Literal('PAID'), Type.Literal('ORGANIC')], {
            default: 'ALL',
          }),
        ),
        source: Type.Optional(
          Type.Union([Type.Literal('ALL'), Type.Literal('YOUR_PINS'), Type.Literal('OTHER_PINS')], {
            default: 'ALL',
          }),
        ),
        metric_types: Type.Optional(Type.Array(QuerymetrictypesItemsSchema)),
        split_field: Type.Optional(
          Type.Union(
            [
              Type.Literal('NO_SPLIT'),
              Type.Literal('APP_TYPE'),
              Type.Literal('OWNED_CONTENT'),
              Type.Literal('SOURCE'),
              Type.Literal('PIN_FORMAT'),
            ],
            { default: 'NO_SPLIT' },
          ),
        ),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics/top_pins',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        sort_by: TopPinsSortBySchema,
        from_claimed_content: Type.Optional(
          Type.Union([Type.Literal('OTHER'), Type.Literal('CLAIMED'), Type.Literal('BOTH')], {
            default: 'BOTH',
          }),
        ),
        pin_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('ORGANIC_IMAGE'),
              Type.Literal('ORGANIC_PRODUCT'),
              Type.Literal('ORGANIC_VIDEO'),
              Type.Literal('ADS_STANDARD'),
              Type.Literal('ADS_PRODUCT'),
              Type.Literal('ADS_VIDEO'),
              Type.Literal('ADS_IDEA'),
            ],
            { default: 'ALL' },
          ),
        ),
        app_types: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('MOBILE'),
              Type.Literal('TABLET'),
              Type.Literal('WEB'),
            ],
            { default: 'ALL' },
          ),
        ),
        content_type: Type.Optional(
          Type.Union([Type.Literal('ALL'), Type.Literal('PAID'), Type.Literal('ORGANIC')], {
            default: 'ALL',
          }),
        ),
        source: Type.Optional(
          Type.Union([Type.Literal('ALL'), Type.Literal('YOUR_PINS'), Type.Literal('OTHER_PINS')], {
            default: 'ALL',
          }),
        ),
        metric_types: Type.Optional(Type.Array(QuerymetrictypesItemsSchema)),
        num_of_pins: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        created_in_last_n_days: Type.Optional(Type.Literal(30)),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics/top_video_pins',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        sort_by: TopVideoPinsSortBySchema,
        from_claimed_content: Type.Optional(
          Type.Union([Type.Literal('OTHER'), Type.Literal('CLAIMED'), Type.Literal('BOTH')], {
            default: 'BOTH',
          }),
        ),
        pin_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('ORGANIC_IMAGE'),
              Type.Literal('ORGANIC_PRODUCT'),
              Type.Literal('ORGANIC_VIDEO'),
              Type.Literal('ADS_STANDARD'),
              Type.Literal('ADS_PRODUCT'),
              Type.Literal('ADS_VIDEO'),
              Type.Literal('ADS_IDEA'),
            ],
            { default: 'ALL' },
          ),
        ),
        app_types: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('MOBILE'),
              Type.Literal('TABLET'),
              Type.Literal('WEB'),
            ],
            { default: 'ALL' },
          ),
        ),
        content_type: Type.Optional(
          Type.Union([Type.Literal('ALL'), Type.Literal('PAID'), Type.Literal('ORGANIC')], {
            default: 'ALL',
          }),
        ),
        source: Type.Optional(
          Type.Union([Type.Literal('ALL'), Type.Literal('YOUR_PINS'), Type.Literal('OTHER_PINS')], {
            default: 'ALL',
          }),
        ),
        metric_types: Type.Optional(Type.Array(QueryvideopinmetrictypesItemsSchema)),
        num_of_pins: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        created_in_last_n_days: Type.Optional(Type.Literal(30)),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user_account/businesses', (c) => { throw new Error('Not implemented') })
  .get(
    '/user_account/followers',
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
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
    '/user_account/following',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        explicit_following: Type.Optional(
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
        feed_type: Type.Optional(UserFollowingFeedTypeSchema),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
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
    '/user_account/following/boards',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        explicit_following: Type.Optional(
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
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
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
    '/user_account/following/:username',
    tbValidator('param', Type.Object({ username: Type.String({ pattern: '(?!^\\d+$)^.+$' }) })),
    tbValidator('json', FollowUserCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/websites',
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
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
    '/user_account/websites',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', UserWebsiteCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_account/websites',
    tbValidator('query', Type.Object({ website: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/websites/verification',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
