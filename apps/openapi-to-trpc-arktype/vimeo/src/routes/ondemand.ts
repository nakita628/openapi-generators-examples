import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OnDemandGenreSchema,
  OnDemandPageSchema,
  OnDemandPromotionCodeSchema,
  OnDemandPromotionSchema,
  OnDemandRegionSchema,
  OnDemandSeasonSchema,
  OnDemandVideoSchema,
  PictureSchema,
  UserSchema,
  VideoSchema,
} from '../components'

const t = initTRPC.create()

export const ondemandRouter = t.router({
  getOndemandGenres: t.procedure.output(type(OnDemandGenreSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOndemandGenresGenreId: t.procedure
    .input(type({ genre_id: 'string' }))
    .output(OnDemandGenreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandGenresGenreIdPages: t.procedure
    .input(
      type({
        genre_id: 'string',
        'direction?': "'asc' | 'desc'",
        'filter?': "'country' | 'my_region'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date' | 'name' | 'publish.time' | 'videos'",
      }),
    )
    .output(type(OnDemandPageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandGenresGenreIdPagesOndemandId: t.procedure
    .input(type({ genre_id: 'string', ondemand_id: 'number' }))
    .output(OnDemandPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandId: t.procedure
    .input(type({ ondemand_id: 'number' }))
    .output(OnDemandPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandId: t.procedure.input(type({ ondemand_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOndemandPagesOndemandId: t.procedure
    .input(
      type({
        ondemand_id: 'number',
        'link?': type('string').describe(
          "The custom string to use in this On Demand page's Vimeo URL.",
        ),
        'preorder?': type({
          'active?': type('boolean').describe(
            'If set to true, you will enable pre-orders on the On Demand page.',
          ),
          'publish_time?': type('string').describe(
            'The time that the On Demand page will be published. *Required if `preorder.active` is `true`.',
          ),
        }),
        'publish?': type({
          'active?': type('boolean').describe('Whether to publish the On Demand page.'),
        }),
        'publish_when_ready?': type('boolean').describe(
          'Whether to publish the On Demand page automatically after all videos are finished transcoding.',
        ),
      }),
    )
    .output(OnDemandPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdBackgrounds: t.procedure
    .input(type({ ondemand_id: 'number', 'page?': 'number', 'per_page?': 'number' }))
    .output(type(PictureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOndemandPagesOndemandIdBackgrounds: t.procedure
    .input(type({ ondemand_id: 'number' }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdBackgroundsBackgroundId: t.procedure
    .input(type({ background_id: 'number', ondemand_id: 'number' }))
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdBackgroundsBackgroundId: t.procedure
    .input(type({ background_id: 'number', ondemand_id: 'number' }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOndemandPagesOndemandIdBackgroundsBackgroundId: t.procedure
    .input(
      type({
        background_id: 'number',
        ondemand_id: 'number',
        'active?': type('boolean').describe(
          'Whether to make this background the active background.',
        ),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdGenres: t.procedure
    .input(type({ ondemand_id: 'number' }))
    .output(type(OnDemandGenreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdGenresGenreId: t.procedure
    .input(type({ genre_id: 'string', ondemand_id: 'number' }))
    .output(OnDemandGenreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdGenresGenreId: t.procedure
    .input(type({ genre_id: 'string', ondemand_id: 'number' }))
    .output(OnDemandGenreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdGenresGenreId: t.procedure
    .input(type({ genre_id: 'string', ondemand_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdLikes: t.procedure
    .input(
      type({
        ondemand_id: 'number',
        'direction?': "'asc' | 'desc'",
        'filter?': "'extra' | 'main' | 'trailer'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?': "'alphabetical' | 'date'",
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPictures: t.procedure
    .input(type({ ondemand_id: 'number', 'page?': 'number', 'per_page?': 'number' }))
    .output(type(PictureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOndemandPagesOndemandIdPictures: t.procedure
    .input(type({ ondemand_id: 'number' }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPicturesPosterId: t.procedure
    .input(type({ ondemand_id: 'number', poster_id: 'number' }))
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOndemandPagesOndemandIdPicturesPosterId: t.procedure
    .input(
      type({
        ondemand_id: 'number',
        poster_id: 'number',
        'active?': type('boolean').describe('Whether to make this picture the active picture.'),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPromotions: t.procedure
    .input(
      type({
        ondemand_id: 'number',
        filter: "'batch' | 'default' | 'single' | 'vip'",
        'page?': 'number',
        'per_page?': 'number',
      }),
    )
    .output(OnDemandPromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOndemandPagesOndemandIdPromotions: t.procedure
    .input(
      type({
        ondemand_id: 'number',
        'access_type?': type("'default' | 'vip'").describe(
          'The promotion access type, which is a purchase option that isn\'t available on the container. VIP promotions always make the content free of charge. If you use this type, you must further define the promotion with the `download` or `stream_period` fields.\n\nOption descriptions:\n * `default` - Promotions grant discount on the existing purchase options for an On Demand Container.\n * `vip` - Promotions can be used to grant free access to VOD content before it is released, or to offer a purchase option that isn\'t available on the container. "vip" promotions will always make the content free, and must be further defined with the `download` or `stream_period` fields.\n',
        ),
        'code?': type('string').describe(
          'The promotion code. This field is ignored for batch promotions.',
        ),
        'discount_type?': type("'free' | 'percent'").describe(
          'The type of discount offered by the promo code. When `access_type` is `vip`, the value of this field must be `free`.\n\nOption descriptions:\n * `free` - Reduces the price to zero.\n * `percent` - Reduces the price by an amount defined in the "percent_off" field.\n',
        ),
        download: type('boolean').describe(
          'Whether the promotion grants download access to VOD content. This is necessary only when not previously defined in the On Demand container or when `access_type` is `vip` or `product_type` is `buy`.',
        ),
        'end_time?': type('string').describe(
          "The end of the promotion period. If you don't specify a value, the promotion will never expire.",
        ),
        'label?': type('string').describe(
          'The description of a batch promotion. This field is ignored for single promotions.',
        ),
        'percent_off?': type('number').describe(
          'The percentage of the discount by using this promo code. This field is applicable only when `discount_type` is `percent`.',
        ),
        'product_type?': type(
          "'any' | 'buy' | 'buy_episode' | 'rent' | 'rent_episode' | 'subscribe'",
        ).describe(
          'The type of transaction to which the promotion applies. When `access_type` is `default`, the default value is `any`, but the default value is `rent` when `access_type` is `vip`. Also, when `access_type` is `vip`, the only valid product types are `buy` and `rent`.',
        ),
        'start_time?': type('string').describe(
          "The start of the promotion period. If you don't specify a value, the start time defaults to the time that the promotion was created.",
        ),
        stream_period: type(
          "'1_week' | '1_year' | '24_hour' | '30_day' | '3_month' | '48_hour' | '6_month' | '72_hour'",
        ).describe(
          'The amount of time that a user has access to the VOD content upon redeeming a promo code. This field is necessary only when not defined in the On Demand container or when creating promotions when `access_type` is `vip` or `product_type` is `rent`.',
        ),
        total: type('number').describe(
          'The number of promotions to generate when `type` is `batch`, or the number of uses of the promotion when `type` is `single`.',
        ),
        type: type("'batch' | 'single'").describe(
          'The type of promotion. When `access_type` is `vip`, the value for this field must be `batch`.\n\nOption descriptions:\n * `batch` - Generates many random promo codes with one use each.\n * `single` - Generates one promo code that can be used many times.\n',
        ),
      }),
    )
    .output(OnDemandPromotionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPromotionsPromotionId: t.procedure
    .input(type({ ondemand_id: 'number', promotion_id: 'number' }))
    .output(OnDemandPromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdPromotionsPromotionId: t.procedure
    .input(type({ ondemand_id: 'number', promotion_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdPromotionsPromotionIdCodes: t.procedure
    .input(
      type({
        ondemand_id: 'number',
        promotion_id: 'number',
        'page?': 'number',
        'per_page?': 'number',
      }),
    )
    .output(OnDemandPromotionCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdRegions: t.procedure
    .input(type({ ondemand_id: 'number' }))
    .output(type(OnDemandRegionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdRegions: t.procedure
    .input(
      type({
        ondemand_id: 'number',
        countries: type('string[]').describe('An array of country codes.'),
      }),
    )
    .output(OnDemandRegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdRegions: t.procedure
    .input(
      type({
        ondemand_id: 'number',
        'countries?': type('string[]').describe('An array of country codes.'),
      }),
    )
    .output(type(OnDemandRegionSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdRegionsCountry: t.procedure
    .input(type({ country: 'string', ondemand_id: 'number' }))
    .output(OnDemandRegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdRegionsCountry: t.procedure
    .input(type({ country: 'string', ondemand_id: 'number' }))
    .output(OnDemandRegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdRegionsCountry: t.procedure
    .input(type({ country: 'string', ondemand_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdSeasons: t.procedure
    .input(
      type({
        ondemand_id: 'number',
        'direction?': "'asc' | 'desc'",
        'filter?': "'viewable'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?': "'date' | 'manual'",
      }),
    )
    .output(type(OnDemandSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdSeasonsSeasonId: t.procedure
    .input(type({ ondemand_id: 'number', season_id: 'number' }))
    .output(OnDemandSeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdSeasonsSeasonIdVideos: t.procedure
    .input(
      type({
        ondemand_id: 'number',
        season_id: 'number',
        'filter?': "'viewable'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?': "'date' | 'default' | 'manual' | 'name' | 'purchase_time' | 'release_date'",
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdVideos: t.procedure
    .input(
      type({
        ondemand_id: 'number',
        'direction?': "'asc' | 'desc'",
        'filter?':
          "'all' | 'buy' | 'expiring_soon' | 'extra' | 'main' | 'main.viewable' | 'rent' | 'trailer' | 'unwatched' | 'viewable' | 'watched'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?':
          "'date' | 'default' | 'episode' | 'manual' | 'name' | 'purchase_time' | 'release_date'",
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandPagesOndemandIdVideosVideoId: t.procedure
    .input(type({ ondemand_id: 'number', video_id: 'number' }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOndemandPagesOndemandIdVideosVideoId: t.procedure
    .input(
      type({
        ondemand_id: 'number',
        video_id: 'number',
        'buy?': type({
          'price?': type({
            'AUD?': type('number').describe('The purchase price of this video in AUD.'),
            'CAD?': type('number').describe('The purchase price of this video in CAD.'),
            'CHF?': type('number').describe('The purchase price of this video in CHF.'),
            'DKK?': type('number').describe('The purchase price of this video in DKK.'),
            'EUR?': type('number').describe('The purchase price of this video in EUR.'),
            'GBP?': type('number').describe('The purchase price of this video in GBP.'),
            'JPY?': type('number').describe('The purchase price of this video in JPY.'),
            'KRW?': type('number').describe('The purchase price of this video in KRW.'),
            'NOK?': type('number').describe('The purchase price of this video in NOK.'),
            'PLN?': type('number').describe('The purchase price of this video in PLN.'),
            'SEK?': type('number').describe('The purchase price of this video in SEK.'),
            'USD?': type('number').describe(
              'The purchase price of this video in USD. *Required if `buy.active` is true.',
            ),
          }),
        }),
        'position?': type('number').describe(
          'The position of this video in the On Demand collection.',
        ),
        'release_year?': type('number').describe('The video release year.'),
        'rent?': type({
          'price?': type({
            'AUD?': type('number').describe('The rental price of this video in AUD.'),
            'CAD?': type('number').describe('The rental price of this video in CAD.'),
            'CHF?': type('number').describe('The rental price of this video in CHF.'),
            'DKK?': type('number').describe('The rental price of this video in DKK.'),
            'EUR?': type('number').describe('The rental price of this video in EUR.'),
            'GBP?': type('number').describe('The rental price of this video in GBP.'),
            'JPY?': type('number').describe('The rental price of this video in JPY.'),
            'KRW?': type('number').describe('The rental price of this video in KRW.'),
            'NOK?': type('number').describe('The rental price of this video in NOK.'),
            'PLN?': type('number').describe('The rental price of this video in PLN.'),
            'SEK?': type('number').describe('The rental price of this video in SEK.'),
            'USD?': type('number').describe(
              'The rental price of this video in USD. *Required if `rent.active` is true.',
            ),
          }),
        }),
        type: type("'extra' | 'main' | 'trailer'").describe(
          'The type of video that you are adding to the On Demand page.',
        ),
      }),
    )
    .output(OnDemandVideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOndemandPagesOndemandIdVideosVideoId: t.procedure
    .input(type({ ondemand_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOndemandRegions: t.procedure.output(type(OnDemandRegionSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOndemandRegionsCountry: t.procedure
    .input(type({ country: 'string' }))
    .output(OnDemandRegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
